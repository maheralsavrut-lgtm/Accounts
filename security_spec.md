# Security Specification & Payload-First Verification (Phase 0)

## 1. Data Invariants
1. **Identity Isolation:** A user can read, create, update, or delete `/users/{userId}` ONLY when `request.auth.uid == userId`. No other user or unauthenticated visitor may read or list `/users`.
2. **Immutable Core Identity:** `uid`, `generatedAccountId`, and `createdAt` on `/users/{userId}` are immutable after creation.
3. **Zero PII in Public Lookups:** `/publicProfiles/{normalizedUsername}` MUST contain only `username`, `displayName`, and `updatedAt` — never `uid`, `email`, or `authProviders`.
4. **Zero-PII Availability Checks:** `/usernameLocks/{normalizedUsername}` MUST contain only `state` (`active` | `reserved`) and `updatedAt`, and `allow list` MUST be `false` to prevent bulk enumeration.
5. **Atomic Username Ownership:** Claiming or switching a username MUST atomically synchronize `/usernames/{normalizedUsername}`, `/usernameLocks/{normalizedUsername}`, `/publicProfiles/{normalizedUsername}`, and `/users/{userId}` using `existsAfter` / `getAfter` invariants.
6. **Reserved Name Protection:** System routes and BLACK BOX brand terms are rejected both in client/server validation and in Firestore rules regex/reserved checks.
7. **Temporal Integrity:** All `createdAt` and `updatedAt` fields MUST equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-User Profile Read:** Authenticated User B attempts `get(/users/{userA_uid})` -> `PERMISSION_DENIED`.
2. **Profile List Scraping:** Authenticated User B attempts `list(/users)` -> `PERMISSION_DENIED`.
3. **Self-Assigned Admin / Shadow Field:** User A sends `{ ..., isAdmin: true, role: "superadmin" }` on `/users/{userA_uid}` -> `PERMISSION_DENIED` (`keys().hasOnly(...)` rejects shadow fields).
4. **UID Spoofing on Create:** User A tries creating `/users/{userA_uid}` with `uid: "victim_uid"` -> `PERMISSION_DENIED`.
5. **Immutable Account ID Tampering:** User A updates `/users/{userA_uid}` attempting to change `generatedAccountId` or `createdAt` -> `PERMISSION_DENIED`.
6. **Direct Claim of Taken Username:** User B tries creating `/usernames/maheramin` when `/usernames/maheramin` already exists for User A -> `PERMISSION_DENIED`.
7. **Hijacking Reserved Previous Username:** User B tries updating `/usernames/oldname` (`ownerUid: A, status: "reserved"`) -> `PERMISSION_DENIED`.
8. **Orphaned Public Profile Spoof:** User B tries writing `/publicProfiles/maheramin` directly without owning `/usernames/maheramin` -> `PERMISSION_DENIED`.
9. **PII Injection into Public Profile:** User A tries adding `email` or `uid` to `/publicProfiles/maheramin` -> `PERMISSION_DENIED` (`hasOnly(['username', 'displayName', 'updatedAt'])`).
10. **Username Bulk Scraping:** Unauthenticated or authenticated caller attempts `list(/publicProfiles)` or `list(/usernameLocks)` -> `PERMISSION_DENIED`.
11. **Oversized Payload / Resource Poisoning:** Attacker sends a 1.5KB string in `displayName` or `username` -> `PERMISSION_DENIED` (`.size()` checks reject).
12. **Client-Forged Timestamp:** User creates or updates a document with `updatedAt: "2099-01-01T00:00:00Z"` instead of `request.time` -> `PERMISSION_DENIED`.
