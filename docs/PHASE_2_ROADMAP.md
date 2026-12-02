# BLACK BOX Accounts — Phase 2 Ecosystem Roadmap

> **Scope Note:** All items in this document are **planned future capabilities** and are intentionally **not implemented** in Phase 1.

## 1. Future Ecosystem Integrations
Phase 1 establishes a clean, permanent identity foundation (`Firebase UID` + `generatedAccountId` + customizable `username`). Phase 2 will connect BLACK BOX products to this single identity:
- **Doki** — Document & knowledge workspace integration
- **BB Store** — Digital storefront & software distribution
- **Tune** — Audio & media experiences
- **Graphia** — Visual & design tooling
- **Motion** — Interactive motion & creative services

## 2. Planned Phase 2 Capabilities
- **Unified Ecosystem SSO & Product Entitlements:** Scoped OAuth/OIDC tokens and per-product access roles backed by server-verified claims.
- **Wallet & BX Points Ledger:** Server-authoritative transaction ledger for BX balances, rewards, and optional user-to-user creative support/gifting (strictly out of Phase 1 scope).
- **Enhanced Security:** Hardware security keys (WebAuthn / passkeys), TOTP 2FA, active device/session management, and audit logs.
- **Expanded Profile Preferences:** Product-specific preferences and verified ecosystem badges.

## 3. Architectural Readiness Without Premature Complexity
- Permanent `users/{uid}` documents key every account by immutable Firebase UID, never by mutable username.
- Public profile lookups (`publicProfiles/{normalizedUsername}`) are cleanly decoupled from private account data (`users/{uid}`).
- Future ecosystem services can attach subcollections or server-verified entitlement records without migrating Phase 1 identity keys.
