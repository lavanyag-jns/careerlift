# AGENTS.md — CareerLift

> **Ownership:** This file governs *how* coding agents build CareerLift. All product scope, features, AI behaviour rules, and quality thresholds live in `docs/PRD.md`.

## → LAYER 1: Context & Orientation

### Project Summary
CareerLift is a mobile-friendly web application for Nigerian fresh graduates to revise CVs (PDF/DOCX, scanned PDFs, CV photos) and generate tailored cover letters with optional voice input. Read the PRD linked below for all product requirements.

### Context Map
Read these files before planning any change (do not copy requirements into this file):
- `docs/PRD.md` — Source of truth for scope, features, AI rules, OCR, Voice Input, and limits.
- `prisma/schema.prisma` — Database schema (provisional until setup).
- `.env.example` — Required environment variable names (zero real values).
- `tests/fixtures/` — 20-CV golden test set and 3 prompt-injection fixtures (provisional — not yet populated).

### Agent Skills (`.agents/skills/`)
- `auth-session-guard` *(Automatic)* — Google Sign-In, email OTP, sessions, protected routes, logout.
- `ai-routing-prompts` *(Automatic)* — AI system prompts, Gemini/DeepSeek routing, failover, output validation.
- `cv-upload-ocr` *(Automatic)* — CV PDF/DOCX/image uploads, text extraction, OCR, extraction errors.
- `voice-speech-to-text` *(Manual)* — Mic permissions, recording, audio validation, speech-to-text, transcripts.
- `data-privacy-security` *(Manual)* — Data ownership, access control, CV/audio privacy, deletion, PII-free logs.

---

## → LAYER 2: Environment & Structure

### Tech Stack, Versions & Installations
- **Runtime & Package Manager:** Node.js `24 LTS`, `npm`.
- **Core Stack:** Next.js `15.x` (App Router), TypeScript `5.x`, Prisma `6.x`, PostgreSQL (`16` target; exact minor versions to be confirmed before installation).
- **Validation & Code Quality:** `Zod`, `ESLint`, `Prettier`, `tsc --noEmit`.
- **Testing:** `Vitest` (unit/integration), `Playwright` (end-to-end).
- **Hosting (Provisional):** Vercel (pending confirmation for West Africa latency, cost, and timeouts).
- **Unconfirmed (Do NOT install without permission):** Auth/Email OTP provider, Gemini & DeepSeek SDKs/model IDs, PDF/DOCX parsing & export packages, OCR library/provider, Speech-to-Text provider/API, file/object storage provider.

### Commands (Provisional until repo setup)
- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Format check: `npx prettier --check .`
- Type check: `npx tsc --noEmit`
- Unit/Integration tests: `npx vitest run`
- End-to-end tests: `npx playwright test`
- Prisma client: `npx prisma generate`
- Create migration (DO NOT apply): `npx prisma migrate dev --create-only --name <name>`

### Folder Structure (Provisional — Do NOT auto-create)
Folders and files are organised manually in Google Antigravity during setup. Never auto-scaffold or move top-level directories without written approval. Expected layout:
- `docs/` — PRD (`PRD.md`), `careerlift-prd-v0.2.md` (archived), and `audit/`.
- `.agents/skills/` — Lean skill files (`<skill-name>/SKILL.md`).
- `prisma/` — `schema.prisma` and migration files.
- `src/app/` — Next.js App Router pages and server route handlers.
- `src/lib/` — Server helpers (AI orchestration, CV parsing, OCR, STT, validation, auth).
- `tests/` — Vitest unit/integration tests, Playwright E2E specs, and `fixtures/`.

---

## → LAYER 3: Standards & Safety

### Coding Conventions
- Enable TypeScript `strict: true`; reject `any` types (`@typescript-eslint/no-explicit-any`).
- Declare explicit return types on all exported server functions and API handlers.
- Validate every external input (request bodies, query params, env vars, AI JSON outputs) with `Zod` before use.
- Follow the PRD's language, tone, and grounding rules (`docs/PRD.md`, Layer 3 → `AI Behavior Rules`).
- Format with `Prettier` and pass `ESLint` with zero errors.

### Security & Secrets
- Store API keys, database URLs, and auth secrets exclusively in `.env` (server-side only; never prefix with `NEXT_PUBLIC_`).
- Check authenticated server sessions on every protected route and database query so users access only their own records.
- Validate uploaded CV documents, images (JPG/PNG), OCR files, and audio recordings by MIME type and binary file header—not filename extension alone—and wrap untrusted text/transcripts in isolated prompt delimiters per PRD Layer 3/4.
- Never log raw CV text, OCR output, voice transcripts, audio files, emails, phone numbers, tokens, or secrets in console output or error logs.

---

## → LAYER 4: Boundaries & Hard Stops

1. **Database migrations:** May create migration files (`--create-only`), must **never** apply migrations (`prisma migrate deploy` / `db push`) without explicit written permission.
2. **Git & pushing:** May commit changes to feature branches, must **never** push to GitHub without explicit written permission.
3. **Small changes:** Each step changes **one feature only** and must not exceed **300 changed lines** (`git diff --stat`); split larger tasks into smaller steps.
4. **AI model calls:** All Gemini and DeepSeek API calls must execute on the **server only**. Never expose API keys or call AI APIs from client/browser code.
5. **Installing packages:** Ask for written permission before installing any package or tool outside the approved Layer 2 tech stack.
6. **Testing:** Run relevant tests after every change. Never declare a task complete until all required tests pass.
7. **Secrets protection:** Never stage, commit, log, or push secret keys, tokens, or `.env` files to GitHub.
8. **PRD scope lock:** Never build features outside `docs/PRD.md`.
9. **Destructive & DB permissions:** Ask for written permission before deleting files or modifying database data/schemas.
10. **No destructive actions:** Never run destructive commands (`rm -rf`, `git reset --hard`, `git push --force`, dropping tables/volumes) without explicit approval.

---

## → LAYER 5: Agent Workflow & Definition of Done

### Step-by-Step Workflow
1. Read `AGENTS.md`, the relevant section of `docs/PRD.md`, and any applicable skill in `.agents/skills/`.
2. Write a short numbered plan naming exact files to edit, confirming **1 feature** and **≤ 300 changed lines**. Pause for approval if it requires a package install, file deletion, or migration apply.
3. Build one small piece at a time, then pause and report progress before starting the next piece.

### Definition of Done (Verification Loop)
Before reporting any task complete, execute this loop and fix failures until every step passes:
1. Run `npx tsc --noEmit` (0 errors).
2. Run `npm run lint` and `npx prettier --check .` (0 errors).
3. Run relevant `npx vitest run` tests (and `npx playwright test` for UI/flow edits) — 100% pass.
4. Verify `git diff --stat` is **≤ 300 changed lines** and `git status` shows zero staged `.env` or secret files.

### Reporting & Self-Update
End every task with a fixed report containing:
- **Files changed:** exact paths + added/removed line count.
- **Commands run:** exact command + `PASS` / `FAIL`.
- **Permissions / blockers needed:** pending approvals (installs, migrations, pushes, unconfirmed providers).
- **AGENTS.md updates:** flag any outdated path, version, or command in this file and wait for human approval before editing `AGENTS.md`.