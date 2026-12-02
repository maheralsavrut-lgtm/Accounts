import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { normalizeUsername, sanitizeDisplayName, validateUsername } from './validation';

export interface PublicProfileData {
  username: string;
  displayName: string;
  updatedAt?: unknown;
}

export interface OwnedUsernameItem {
  normalizedUsername: string;
  status: 'active' | 'reserved';
}

export type AvailabilityStatus =
  | { status: 'available'; normalized: string }
  | { status: 'taken'; normalized: string }
  | { status: 'reclaimable'; normalized: string }
  | {
      status: 'invalid';
      normalized: string;
      reason: 'invalidLength' | 'invalidChars' | 'invalidEdges' | 'invalidConsecutive' | 'reserved';
    };

export async function checkUsernameAvailability(
  rawUsername: string,
  currentUid?: string | null
): Promise<AvailabilityStatus> {
  const validation = validateUsername(rawUsername);
  if (!validation.valid) {
    return {
      status: 'invalid',
      normalized: validation.normalized,
      reason: validation.reason,
    };
  }

  const normalized = validation.normalized;
  const lockPath = `usernameLocks/${normalized}`;
  try {
    const lockSnap = await getDoc(doc(db, 'usernameLocks', normalized));
    if (!lockSnap.exists()) {
      return { status: 'available', normalized };
    }

    // If the user is signed in, check if they personally own the reserved handle
    if (currentUid) {
      try {
        const ownSnap = await getDoc(doc(db, 'usernames', normalized));
        if (ownSnap.exists() && ownSnap.data().ownerUid === currentUid) {
          return { status: 'reclaimable', normalized };
        }
      } catch {
        // Permission denied means owned by another account
      }
    }

    return { status: 'taken', normalized };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, lockPath);
  }
}

export async function getPublicProfile(rawUsername: string): Promise<PublicProfileData | null> {
  const validation = validateUsername(rawUsername);
  if (!validation.valid) {
    return null;
  }

  const normalized = validation.normalized;
  const path = `publicProfiles/${normalized}`;
  try {
    const snap = await getDoc(doc(db, 'publicProfiles', normalized));
    if (!snap.exists()) {
      return null;
    }
    const data = snap.data();
    return {
      username: String(data.username || normalized),
      displayName: String(data.displayName || normalized),
      updatedAt: data.updatedAt,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function getOwnedUsernames(uid: string): Promise<OwnedUsernameItem[]> {
  try {
    const q = query(collection(db, 'usernames'), where('ownerUid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      normalizedUsername: String(d.data().normalizedUsername || d.id),
      status: d.data().status === 'active' ? 'active' : 'reserved',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'usernames');
  }
}

export async function changeUsernameTransaction(params: {
  uid: string;
  displayName: string;
  currentUsername: string;
  newRawUsername: string;
}): Promise<string> {
  const validation = validateUsername(params.newRawUsername);
  if (!validation.valid) {
    throw new Error(`INVALID_USERNAME:${validation.reason}`);
  }

  const nextUsername = validation.normalized;
  const oldUsername = normalizeUsername(params.currentUsername);
  if (nextUsername === oldUsername) {
    return nextUsername;
  }

  const safeDisplayName = sanitizeDisplayName(params.displayName) || nextUsername;

  try {
    await runTransaction(db, async (tx) => {
      const userRef = doc(db, 'users', params.uid);
      const oldUsernameRef = doc(db, 'usernames', oldUsername);
      const oldLockRef = doc(db, 'usernameLocks', oldUsername);
      const oldPublicRef = doc(db, 'publicProfiles', oldUsername);

      const newUsernameRef = doc(db, 'usernames', nextUsername);
      const newLockRef = doc(db, 'usernameLocks', nextUsername);
      const newPublicRef = doc(db, 'publicProfiles', nextUsername);

      const [userSnap, oldUsernameSnap, newUsernameSnap, newLockSnap] = await Promise.all([
        tx.get(userRef),
        tx.get(oldUsernameRef),
        tx.get(newUsernameRef),
        tx.get(newLockRef),
      ]);

      if (!userSnap.exists()) {
        throw new Error('USER_NOT_FOUND');
      }

      if (newUsernameSnap.exists()) {
        const ownerUid = newUsernameSnap.data().ownerUid;
        if (ownerUid !== params.uid) {
          throw new Error('USERNAME_TAKEN');
        }
        // Reclaiming own reserved username
        tx.update(newUsernameRef, {
          status: 'active',
          updatedAt: serverTimestamp(),
        });
        tx.update(newLockRef, {
          state: 'active',
          updatedAt: serverTimestamp(),
        });
      } else {
        if (newLockSnap.exists()) {
          throw new Error('USERNAME_TAKEN');
        }
        tx.set(newUsernameRef, {
          ownerUid: params.uid,
          normalizedUsername: nextUsername,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        tx.set(newLockRef, {
          state: 'active',
          updatedAt: serverTimestamp(),
        });
      }

      tx.set(newPublicRef, {
        username: nextUsername,
        displayName: safeDisplayName,
        updatedAt: serverTimestamp(),
      });

      // Keep the previous username reserved under the same ownerUid (prevent immediate hijacking)
      if (oldUsernameSnap.exists() && oldUsernameSnap.data().ownerUid === params.uid) {
        tx.update(oldUsernameRef, {
          status: 'reserved',
          updatedAt: serverTimestamp(),
        });
        tx.update(oldLockRef, {
          state: 'reserved',
          updatedAt: serverTimestamp(),
        });
      }
      tx.delete(oldPublicRef);

      tx.update(userRef, {
        username: nextUsername,
        updatedAt: serverTimestamp(),
      });
    });

    return nextUsername;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === 'USERNAME_TAKEN' ||
        error.message === 'USER_NOT_FOUND' ||
        error.message.startsWith('INVALID_USERNAME:'))
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `usernames/${nextUsername}`);
  }
}
