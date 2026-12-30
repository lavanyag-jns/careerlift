---
name: auth-session-guard
description: Use when building or editing login, email OTP, Google Sign-In, sessions, logout, or route guards in src/app/auth/, src/app/dashboard/, src/app/cv/, src/app/cover-letter/, src/app/settings/, or src/lib/auth/.
---
Load when: You edit sign-in screens, OTP verification, Google Sign-In, session checks, or protected routes.
Skip when: You edit AI prompts, file parsing, OCR, audio recording, or account deletion endpoints.

## Purpose
Implement mandatory passwordless 6-digit email OTP sign-in (with Google Sign-In as an additional option), server session checks, and logout per `docs/PRD.md` Layer 3 Feature #2.

## Steps
1. Stop if the Auth/Email OTP provider is still unconfirmed in `AGENTS.md` Layer 2. Request written approval before installing any package.
2. Build email OTP as the mandatory sign-in path. Enforce a 6-digit code, 10-minute expiry, and 3 requests per 15 minutes per email (PRD v0.3 Layer 4).
3. Add Google Sign-In as an additional option using the same user session format.
4. Check the verified server session on every protected route and API handler. Redirect unauthenticated page requests to `/auth`.
5. Validate email and OTP payloads with `Zod` on the server.
6. Clear the server session cookie on logout and redirect to `/`.
7. Return plain-English error messages for invalid codes, expired codes, and rate limits. Do not reveal whether an email exists.
8. Hand off user record ownership and deletion rules to `data-privacy-security`.

## Done checklist
- [ ] Does an unauthenticated request to `/dashboard` or `/cv/upload` redirect to `/auth`? (yes/no)
- [ ] Does a valid 6-digit OTP create a verified session and open `/dashboard`? (yes/no)
- [ ] Does an expired or reused OTP return a rejection error? (yes/no)
- [ ] Does the 4th OTP request within 15 minutes return a rate-limit error? (yes/no)
- [ ] Does logout invalidate the session and block back-button access to protected data? (yes/no)
- [ ] Do Vitest auth tests pass with zero logged OTP codes or tokens? (yes/no)

## Example
A graduate enters `amina@gmail.com` on `/auth`. The server sends a 6-digit OTP, rejects a wrong code twice, accepts the real code within 10 minutes, creates the session, and opens `/dashboard`.