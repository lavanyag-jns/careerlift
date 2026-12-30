---
name: data-privacy-security
description: MANUAL skill. Use when building or editing user ownership checks, /settings deletion, retention cleanup, or logging utilities in src/app/settings/, src/app/api/account/, or src/lib/privacy/.
---
Load when: MANUAL only. The user invokes `data-privacy-security` by name to work on privacy, deletion, retention, or PII-free logging.
Skip when: The user does not invoke this skill, or the task only edits auth sign-in, AI prompts, CV parsing/OCR, or voice recording.

## Purpose
Enforce user-only access to CVs, CV photos, OCR files, cover letters, and voice recordings, execute immediate deletion with 30-day backup purge hooks, and keep PII out of logs per `docs/PRD.md` Layer 3 Feature #3 and Layer 4 (`Privacy`).

## Steps
1. Verify authenticated user ID matches `record.userId` on every database query, file read, update, and delete handler. Return `404` or `403` on mismatch.
2. When a user deletes one CV, CV photo, cover letter, or voice recording, delete both the database record and any configured storage object immediately.
3. When a user confirms account deletion on `/settings`, delete the user record, all linked CVs, CV photos, OCR text, cover letters, and voice recordings immediately, invalidate active sessions, and trigger the 30-day backup purge schedule (PRD v0.3 Layer 4).
4. Strip raw CV text, OCR text, voice audio, transcripts, email addresses, phone numbers, and tokens from all error handlers and server logs.
5. Follow `AGENTS.md` Layer 3 for `.env` secret handling and Layer 4 for database migration approvals. Do not repeat those rules here.

## Done checklist
- [ ] Does User A attempting to read or delete User B's CV or cover letter return `403` or `404`? (yes/no)
- [ ] Does single-item delete remove both database rows and configured file-storage objects? (yes/no)
- [ ] Does account deletion invalidate the session and clear CVs, photos, OCR text, letters, and audio? (yes/no)
- [ ] Do error logs emit zero raw CV text, emails, phone numbers, audio, or transcripts in tests? (yes/no)
- [ ] Does the deletion confirmation modal require an explicit user click before calling the endpoint? (yes/no)

## Example
A graduate opens `/settings`, taps "Delete Account", confirms in the modal, and loses access immediately as their session invalidates and all saved CVs, CV photos, cover letters, and audio records are removed from primary storage.