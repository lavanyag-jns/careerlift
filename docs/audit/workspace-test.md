Ran list current workspace files
Analyzed PRD.md:L1-340
Analyzed AGENTS.md:L1-110
Analyzed SKILL.md:L1-30
Analyzed SKILL.md:L1-30
Analyzed SKILL.md:L1-29
Analyzed SKILL.md:L1-29
Analyzed SKILL.md:L1-26

### What This Project Is

**CareerLift (v0.3)** is a mobile-friendly web application for Nigerian fresh graduates (final-year students and NYSC/post-NYSC applicants) to improve their CVs and generate tailored cover letters.

Per [docs/PRD.md](file:///c:/Users/91725/Desktop/careerlift/docs/PRD.md) and [AGENTS.md](file:///c:/Users/91725/Desktop/careerlift/AGENTS.md), its core v0.3 scope includes:
- **Public Landing Demo (`/`):** A static Before/After sample CV preview with zero login or AI calls.
- **Upfront Authentication (`/auth`):** Mandatory passwordless 6-digit Email OTP sign-in (with Google Sign-In as an additional option) and server-side session guards.
- **CV Upload & OCR (`/cv/upload`, `/cv/[id]/ocr-review`):** Upload of text-based PDF/DOCX, scanned PDFs, and CV photos (JPG/JPEG/PNG, up to 5 MB / 4 pages) with an editable OCR review step before AI analysis.
- **Grounded AI CV Review & Rewrites (`/cv/[id]/analysis`):** Four-category 0–100 scoring, Nigerian bio-data hygiene checks, side-by-side Accept/Edit/Reject rewrite suggestions with `[add number or outcome]` prompts (zero fabricated facts), and offline local-storage draft backup.
- **Voice Input & Speech-to-Text:** Mobile microphone recording converted to an editable transcript (never auto-submitted) for CV edits and cover letter setup.
- **Cover Letter Generator (`/cover-letter/new`, `/cover-letter/[id]`):** Dual-mode input (pasted/dictated job description or target role only), 3 tone presets (`Formal`, `Confident`, `Startup / Direct`), and a scam-fee caution banner.
- **AI Classifier, Routing & Quotas:** Pre-routing classifier (`QUICK_FIX`, `CV_REWRITE`, `COVER_LETTER`) with Gemini primary (8s timeout) → DeepSeek fallback (18s ceiling), guarded by a unified **3 AI requests/day** free user cap.
- **ATS Export & Data Privacy (`/cv/[id]/export`, `/dashboard`, `/settings`):** Single-column PDF/DOCX export, saved documents dashboard, user-only ownership checks, and immediate document/account deletion with 30-day backup purge.
- **Planned Tech Stack:** Next.js 15 (App Router), TypeScript 5, Prisma 6, PostgreSQL 16, Zod, ESLint, Prettier, Vitest, and Playwright on Node.js 24 LTS.

---

### What Is Missing Before I Can Build It

The workspace currently contains [docs/PRD.md](file:///c:/Users/91725/Desktop/careerlift/docs/PRD.md), [AGENTS.md](file:///c:/Users/91725/Desktop/careerlift/AGENTS.md), all 5 `SKILL.md` files under `.agents/skills/`, and two audit files under `docs/audit/`. Four sets of items are missing before implementation can begin:

#### 1. Unconfirmed Providers, Models & Package Approvals (`AGENTS.md` Layer 2)
`AGENTS.md` forbids installing unconfirmed packages without written approval. Still needed:
- **Auth & Email OTP provider** (plus Google Sign-In setup)
- **Gemini & DeepSeek SDKs and exact model IDs** (and per-label settings for `QUICK_FIX`, `CV_REWRITE`, `COVER_LETTER`)
- **PDF & DOCX** parsing and export packages
- **OCR** provider/library (for scanned PDFs and CV photos)
- **Speech-to-Text (STT)** provider/API
- **File/object storage** provider (and confirmation of hosting)
- **Exact minor versions** for Next.js, TypeScript, Prisma, and PostgreSQL

#### 2. Repository Scaffolding, Database & Environment Setup
No application code or tooling exists yet (and `AGENTS.md` prohibits auto-scaffolding top-level directories without written approval):
- **Git & App scaffold:** No `.git`, `package.json`, `tsconfig.json`, `src/app/`, `src/lib/`, ESLint/Prettier, or Vitest/Playwright configuration.
- **Database & Secrets:** No `prisma/schema.prisma`, `.env.example`, PostgreSQL database connection, or server-side `.env` API keys.

#### 3. Test Fixtures & Referenced Context Docs
- **Test fixtures (`tests/fixtures/`):** Missing the **20-CV golden test set** (10 PDF, 10 DOCX) and **3 prompt-injection test CVs** referenced in `docs/PRD.md` and `AGENTS.md`.
- **Audit / context artifacts:** `docs/audit/` does not yet contain a `conflict-audit.md` or `workspace-test.md`, and the PRD lists `[TBC]` links for Figma wireframes, brand/tone guide, versioned AI prompt library, analytics plan, and NDPA legal copy.

#### 4. Open Product & Policy Decisions (`docs/PRD.md` Open Questions)
- **Voice audio policy:** Immediate discard vs. temporary retention after transcription, max audio file size, and daily audio cap.
- **Legal & ownership details:** Exact NDPA sign-up consent wording, launch date, and Design/Engineering owners.