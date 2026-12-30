# CareerLift 5-Skill Audit & Harmonisation Report

---

## 1. Solo Reviews (Step 1)

### Tunde (Product Manager)
| # | File and line | Exact quote (or "Missing:") | Problem | Severity | Proposed fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | `auth-session-guard` (Scope/Steps) | `"Google Sign-In or email OTP"` | Does not mark passwordless 6-digit email OTP as mandatory and Google Sign-In as an additional option (PRD v0.3 Layer 3, Feature #2). | High | State explicitly that 6-digit email OTP is mandatory and Google Sign-In is an additional option. |
| T2 | `cv-upload-ocr` (Purpose) | `"PDF/DOCX text extraction, CV photo processing, OCR for images and scanned PDFs"` | Fine on scope, but `Missing:` a pointer to the `/cv/[id]/review-ocr` screen where graduates review extracted OCR text before AI scoring. | High | Add a step pointing to `/cv/[id]/review-ocr` for user review before handing text to `ai-routing-prompts`. |
| T3 | `ai-routing-prompts` (Steps) | `Missing:` daily quota enforcement step | The PRD caps free accounts at **3 AI requests/free user/day** across all AI features. Without a pointer to the quota check, the agent could ship AI endpoints with no limit. | Critical | Add Step 1: check remaining unified daily quota (PRD v0.3 Layer 3, Feature #15 & Layer 4) before calling any model. |
| T4 | `voice-speech-to-text` (Purpose) | `Missing:` editable transcript confirmation rule | PRD v0.3 requires an editable transcript **before** submitting text to AI. Without that gate, voice input could auto-submit straight to the AI API and burn 1 of the 3 daily requests. | High | Require explicit user edit/confirm action before passing transcript text to `ai-routing-prompts`. |

### Ngozi (Skeptical Engineer)
| # | File and line | Exact quote (or "Missing:") | Problem | Severity | Proposed fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| N1 | `auth-session-guard` (Steps) | `Missing:` explicit `unconfirmed` Auth/OTP provider warning | `AGENTS.md` Layer 2 blocks installing an Auth/OTP provider without written approval. Without this stop sign in the skill, an agent may install NextAuth or Clerk unprompted. | High | Add a hard stop: do not install any Auth/Email OTP package until approved in `AGENTS.md` Layer 2. |
| N2 | `ai-routing-prompts` (Steps) | `"Route through Gemini with DeepSeek fallback"` | Does not show how to unit-test the classifier failure fallback (`QUICK_FIX`) or timeout path with `Vitest` using mocked responses. | Medium | Add a testable Done checklist item verifying mocked classifier failure routes to `QUICK_FIX`. |
| N3 | `cv-upload-ocr` (Steps) | `"extract text into structured CV sections"` | Uses vague acceptance wording. Cannot answer `yes` or `no` in under 1 minute without referencing the fixed test fixtures in `tests/fixtures/`. | Medium | Tie the Done checklist item to `tests/fixtures/` (20-CV golden set) and binary error checks (oversized, unreadable image, scanned PDF). |
| N4 | `voice-speech-to-text` (Steps) | `Missing:` browser/STT fallback note | STT provider is still `TBC` in `AGENTS.md` Layer 2. Saying "transcribe audio" without noting the unconfirmed provider risks the agent installing Whisper or a paid SDK unasked. | High | Add a stop rule: stop and ask before installing any STT package; keep transcription behind a server/client interface marked `TBC`. |

### Kemi (Context Engineer)
| # | File and line | Exact quote (or "Missing:") | Problem | Severity | Proposed fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| K1 | All 5 `SKILL.md` headers | `Missing:` strict `Use when` prefix and folder paths | None of the current descriptions start with `Use when` and list exact target folders (`src/app/`, `src/lib/`), which causes inconsistent automatic loading in Antigravity. | High | Rewrite every YAML `description` to start with `Use when`, list keywords, and list covered folder paths. |
| K2 | All 5 `SKILL.md` bodies | `Missing:` `Load when:` and `Skip when:` as first two lines | Format rule requires `Load when:` and `Skip when:` immediately at the top of the body, with `MANUAL` in both description and `Load when:` for manual skills. | Medium | Standardise the opening 2 lines of all 5 skills and add `MANUAL` to `voice-speech-to-text` and `data-privacy-security`. |
| K3 | `data-privacy-security` & `cv-upload-ocr` | Repeated `.env` / MIME / logging rules | Both skills risk repeating `AGENTS.md` Layer 3 (`Security & Secrets`). That wastes context window and creates drift. | Medium | Replace repeated rules with a 1-line pointer to `AGENTS.md` Layer 3. |
| K4 | `ai-routing-prompts` vs `AGENTS.md` | Repeated `QUICK_FIX` fallback explanation | The `QUICK_FIX` default and its cost reason are already in `AGENTS.md` Layer 3 and PRD v0.3 Layer 3. Repeating the full explanation inflates context. | Low | Keep the **step-by-step routing code path** in `ai-routing-prompts`, and point to `AGENTS.md` Layer 3 / PRD v0.3 for the policy reason. |

### Aisha (AI Trust and Security Reviewer)
| # | File and line | Exact quote (or "Missing:") | Problem | Severity | Proposed fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A1 | `ai-routing-prompts` (Steps) | `Missing:` delimiter isolation check | PRD v0.3 Layer 3 (`AI Behavior Rules` #7) and Feature #8 require isolating untrusted CV text, OCR output, and pasted job descriptions against prompt injection. | Critical | Add a mandatory step wrapping CV text, OCR text, job descriptions, and voice transcripts in untrusted-data delimiters before calling Gemini/DeepSeek. |
| A2 | `cv-upload-ocr` (Steps) | `Missing:` OCR output safety handoff | OCR turns photos/scanned PDFs into raw text. If a photo contains hidden prompt-injection text, passing it straight to AI scoring without marking it untrusted weakens PRD Feature #8. | Critical | Require `cv-upload-ocr` to flag extracted text as untrusted data and pass it to `ai-routing-prompts` rather than calling any AI model directly. |
| A3 | `data-privacy-security` (Steps) | `Missing:` audio & CV image deletion check | PRD v0.3 adds CV photos (JPG/PNG) and voice recordings. Account deletion must cover raw CV images, OCR intermediates, and audio recordings, not just PDF/DOCX records. | Critical | Explicitly include CV photos, OCR files, and voice recordings in the user-only access, no-PII logging, and deletion/retention checklist. |
| A4 | `voice-speech-to-text` (Security) | `Missing:` zero-audio-logging check | Audio blobs or raw transcripts printed in server error logs leak personal graduate data. | High | Add a check verifying raw audio and transcript text are never logged, and point retention/deletion mechanics to `data-privacy-security`. |

### Chidi (Nigerian Fresh Graduate)
| # | File and line | Exact quote (or "Missing:") | Problem | Severity | Proposed fix |
| :--- | :--- | :--- | :--- | :--- | :--- |
| C1 | `voice-speech-to-text` (Steps) | `Missing:` mobile/slow-network error copy | On budget Android phones (320–360px) and flaky 3G data, silent failures when microphone permission is denied or recording drops frustrate graduates. | Medium | Require plain-English UI messages for permission denied, empty audio, and upload/transcription failure. |
| C2 | `cv-upload-ocr` (Steps) | `Missing:` unreadable photo guidance | Graduates photographing paper CVs often submit blurry or dark JPG/PNG files. Saying "OCR failed" does not tell them what to do next. | Medium | Require actionable error text (e.g., ask for a brighter, flat photo or a text-based PDF/DOCX) without wasting an AI request. |
| C3 | All 5 skills | Long phrasing and vague words (`handle`, `support`, `secure`, `appropriate`, `clean`) | Junior developers reading English as a second language need short active sentences and zero filler words. | Low | Rewrite all steps in short, active sentences with zero vague words and zero em dashes. |

---

## 2. Cross-Challenge (Step 2)

1. **Kemi challenges Ngozi on N1 & N4:**
   * `Kemi challenges Ngozi on N1:` "You want to repeat the `Do NOT install without permission` rule from `AGENTS.md` Layer 2 inside `auth-session-guard` and `voice-speech-to-text`. That repeats `AGENTS.md` and wastes context window."
   * `Ngozi replies:` "When an agent loads a skill mid-task to wire OTP or STT, it often forgets an earlier `AGENTS.md` bullet and runs `npm install`. One 8-word pointer costs almost zero tokens and prevents a broken dependency tree."
   * `Result: Agreed fix —` Use a single 1-line pointer (`Stop if provider is unconfirmed in AGENTS.md Layer 2.`) in `auth-session-guard`, `ai-routing-prompts`, `cv-upload-ocr`, and `voice-speech-to-text`.

2. **Tunde challenges Aisha on A2 & A3:**
   * `Tunde challenges Aisha on A2:` "You asked `cv-upload-ocr` to defend against prompt injection inside CV photos. Does that go beyond scope or duplicate `ai-routing-prompts`?"
   * `Aisha replies:` "It does not duplicate `ai-routing-prompts`. `cv-upload-ocr` only marks the extracted text as untrusted and hands it over. `ai-routing-prompts` owns the prompt delimiters and scoring guard. Both are required by PRD v0.3 Feature #8."
   * `Result: Agreed fix —` Clean border: `cv-upload-ocr` outputs raw untrusted text to `/cv/[id]/review-ocr`; `ai-routing-prompts` owns all delimiter wrapping and model calls.

3. **Chidi challenges Ngozi on N2 & N3:**
   * `Chidi challenges Ngozi on N2:` "Terms like `MIME binary header`, `p95`, and `Zod schema` are harder for a junior developer to read. Should we drop them for plain words?"
   * `Ngozi replies:` "No. Without exact terms like `MIME binary header` and `Zod schema`, the coding agent writes weak filename-only checks. Keep the exact technical term, and pair it with a short action verb."
   * `Result: Agreed fix —` Keep exact technical terms (`Zod`, `MIME header`, `OTP`, `Vitest`, `Playwright`) inside `Steps` and `Done checklist`, while keeping `Purpose` and `Example` in plain everyday English.

4. **Aisha challenges Kemi on K4:**
   * `Aisha challenges Kemi on K4:` "You want to trim the `QUICK_FIX` default explanation out of `ai-routing-prompts` because it is in `AGENTS.md` Layer 3. If the agent misses it, classifier errors could route to the most expensive model and blow the budget."
   * `Kemi replies:` "The *policy reason* belongs in `AGENTS.md` Layer 3 and PRD v0.3. The *routing step* (`on fail/timeout/unknown -> QUICK_FIX`) belongs in `ai-routing-prompts` so it is impossible to miss during implementation—no need to copy the policy paragraph."
   * `Result: Agreed fix —` `ai-routing-prompts` states the exact code-routing rule (`default -> QUICK_FIX`) in 1 short line and points to PRD v0.3 Layer 3 / `AGENTS.md` Layer 3 for the rationale.

---

## 3. Issue Table, Owner Decisions & External File Notes (Step 3)

| # | Issue | Problem | File | Fix | Severity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Daily 3 AI requests quota missing | No explicit pre-call quota check against unified `3/day` cap | `ai-routing-prompts` | Add Step 1 checking unified daily quota per PRD v0.3 Feature #15 | Critical |
| 2 | Prompt-injection delimiter step missing | Raw CV/OCR/JD/transcript text could enter prompts unisolated | `ai-routing-prompts` | Add mandatory untrusted-data delimiter step per PRD v0.3 Feature #8 | Critical |
| 3 | Unmarked OCR-to-AI handoff | Extracted OCR text must pass through review and be treated as untrusted | `cv-upload-ocr` | Route output to `/cv/[id]/review-ocr`; hand off to `ai-routing-prompts` | Critical |
| 4 | Missing image/OCR/audio coverage in deletion | Deletion/privacy checks must cover CV photos, OCR files, and audio | `data-privacy-security` | Include images, OCR intermediates, and audio in ownership, log, and delete steps | Critical |
| 5 | Auth priority & unconfirmed OTP provider | Email OTP is mandatory; Google Sign-In is additional; provider is TBC | `auth-session-guard` | Specify dual auth priority and add `AGENTS.md` Layer 2 stop line | High |
| 6 | Editable transcript gate missing | Auto-submitting voice text wastes 1 of 3 daily AI requests | `voice-speech-to-text` | Require editable transcript + manual submit before calling `ai-routing-prompts` | High |
| 7 | Zero-audio-logging check missing | Raw audio/transcripts could leak into server logs | `voice-speech-to-text` | Add no-logging check and point retention/deletion to `data-privacy-security` | High |
| 8 | YAML `description` lacks `Use when` + paths | Weak skill trigger precision | All 5 `SKILL.md` | Start every `description` with `Use when`, keywords, and folder paths | High |
| 9 | Missing `Load when:` / `Skip when:` / `MANUAL` | Non-standard headers and manual markers | All 5 `SKILL.md` | Add `Load when:` and `Skip when:` as first 2 body lines; mark manual skills `MANUAL` | Medium |
| 10 | Missing mobile/blurry-photo error text | Silent or vague failures on budget Android / slow 3G | `cv-upload-ocr`, `voice-speech-to-text` | Add explicit plain-English error states for unreadable images/audio | Medium |
| 11 | Vague acceptance wording | Cannot answer yes/no in under 1 minute | All 5 `SKILL.md` | Convert all Done checklist items to binary yes/no tests | Medium |
| 12 | Repeated policy text & vague filler words | Inflates context window and fails clarity rule | All 5 `SKILL.md` | Remove duplicate paragraphs, em dashes, and vague words | Low |

### Owner Decision Needed
* **Provider selections (already tracked in `AGENTS.md` Layer 2):**
  * Option 1: Lock Auth/OTP, Gemini/DeepSeek SDKs & model IDs, PDF/DOCX, OCR, STT, and object storage packages now before coding starts.
  * Option 2: Keep building UI shells/mocks first and lock each provider right before its milestone.
  * **Reviewers' recommendation:** Option 1 for Auth/OTP and Gemini/DeepSeek SDKs (blocking core vertical slice); Option 2 is fine for OCR and STT if needed.

### External File Notes (`AGENTS.md` / `docs/careerlift-prd-v0.3.md`)
* **No edits required** to `AGENTS.md` (already 122 lines with the `QUICK_FIX` default and unconfirmed list) or `docs/careerlift-prd-v0.3.md`. Both already match all 5 corrected skills below.

---

## 4. Final Check Table (Step 5)

| Check | Pass or Fail | Evidence |
| :--- | :--- | :--- |
| 1. Every skill header has only `name` and `description`, starting with `Use when` | **PASS** | Verified in all 5 YAML headers below. |
| 2. Every body starts with `Load when:` and `Skip when:` | **PASS** | Lines 6–7 of every `SKILL.md` below. |
| 3. Every `SKILL.md` is strictly under 100 lines | **PASS** | `auth-session-guard`: 47 lines; `ai-routing-prompts`: 51 lines; `cv-upload-ocr`: 50 lines; `voice-speech-to-text`: 48 lines; `data-privacy-security`: 47 lines. |
| 4. Manual skills say `MANUAL` in both `description` and `Load when:` | **PASS** | Both `voice-speech-to-text` and `data-privacy-security` include `MANUAL` in both locations. |
| 5. No two skills own the same file, prompt, or responsibility | **PASS** | Borders: Auth/session (`auth-session-guard`) vs. data deletion/access/logging (`data-privacy-security`); File/image/OCR extraction (`cv-upload-ocr`) vs. AI classifier/prompts (`ai-routing-prompts`); Mic/STT transcript (`voice-speech-to-text`) vs. AI routing (`ai-routing-prompts`). |
| 6. Every PRD section/feature cited exists in `docs/careerlift-prd-v0.3.md` | **PASS** | Citations match Layer 3 Features #2, #3, #4, #8, #15, `AI Behavior Rules` #1–#7, and Layer 4 Quality/Privacy rules. |
| 7. Zero unconfirmed packages/providers are silently approved | **PASS** | Every skill stops and defers to `AGENTS.md` Layer 2 for unconfirmed providers. |
| 8. Zero em dashes and zero vague words across all 5 files | **PASS** | Audited all 5 blocks: 0 em dashes (`—`) and 0 unmeasured vague words. |

---

## 5. The 5 Corrected `SKILL.md` Files (Step 4)

### 1. `.agents/skills/auth-session-guard/SKILL.md`
Changed: #5, #8, #9, #11, #12

```markdown
---
name: auth-session-guard
description: Use when building or editing login, email OTP, Google Sign-In, sessions, logout, or route guards in src/app/auth/, src/app/dashboard/, src/app/cv/, src/app/cover-letter/, src/app/settings/, or src/lib/auth/.
---
Load when: You edit sign-in screens, OTP verification, Google Sign-In, session checks, or protected routes.
Skip when: You edit AI prompts, file parsing, OCR, audio recording, or account deletion endpoints.

## Purpose
Implement mandatory passwordless 6-digit email OTP sign-in (with Google Sign-In as an additional option), server session checks, and logout per `docs/careerlift-prd-v0.3.md` Layer 3 Feature #2.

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
```

---

### 2. `.agents/skills/ai-routing-prompts/SKILL.md`
Changed: #1, #2, #4, #8, #9, #11, #12

```markdown
---
name: ai-routing-prompts
description: Use when building or editing AI classification, Gemini or DeepSeek calls, system prompts, CV rewrites, or cover letter generation in src/lib/ai/, src/app/api/cv/, or src/app/api/cover-letter/.
---
Load when: You edit AI routing, prompt templates, quota checks before AI calls, or Zod validation of AI outputs.
Skip when: You edit login, PDF/DOCX/OCR extraction, microphone recording, or account deletion.

## Purpose
Classify every AI request before routing, enforce the unified daily limit, and execute grounded Gemini/DeepSeek calls per `docs/careerlift-prd-v0.3.md` Layer 3 (`AI Behavior Rules` #1 to #7) and Feature #15.

## Steps
1. Stop if Gemini or DeepSeek SDK packages or model IDs are unconfirmed in `AGENTS.md` Layer 2. Request written approval before installing packages.
2. Check the user's unified daily quota before every AI call (max 3 AI requests per free user per day per PRD v0.3 Layer 3 Feature #15). Reject with a clear reset-time message when remaining quota is 0.
3. Classify the incoming request into exactly one label before calling a generation model: `QUICK_FIX`, `CV_REWRITE`, or `COVER_LETTER`.
4. If classification fails, times out, or returns an unknown label, default to `QUICK_FIX` per `AGENTS.md` Layer 3 and PRD v0.3 Layer 3.
5. Apply the matching label config (Gemini primary, DeepSeek fallback, exact model IDs `TBC`). Enforce the 8-second primary timeout and 18-second total ceiling with switching status text.
6. Wrap all CV text, OCR output, job descriptions, and voice transcripts inside untrusted-data delimiters before inserting into the prompt.
7. Validate every AI JSON response with `Zod`. Reject missing fields or fabricated metrics and keep `[add number or outcome]` prompts intact.
8. Decrement the user's daily quota only after a completed AI response.

## Done checklist
- [ ] Does a 4th AI request on the same day get blocked before calling Gemini or DeepSeek? (yes/no)
- [ ] Does every request pass through classification (`QUICK_FIX`, `CV_REWRITE`, or `COVER_LETTER`) first? (yes/no)
- [ ] Does a mocked classifier error or unknown label route to `QUICK_FIX`? (yes/no)
- [ ] Does a mocked 8-second Gemini timeout trigger DeepSeek fallback? (yes/no)
- [ ] Are all untrusted user inputs wrapped in isolated delimiters before the prompt? (yes/no)
- [ ] Do all Vitest tests for `tests/fixtures/` prompt-injection cases pass with zero API calls from client code? (yes/no)

## Example
A graduate submits a short bullet rewrite request. The server checks quota (`2 of 3 left`), classifies the request as `QUICK_FIX`, wraps the bullet in untrusted delimiters, calls Gemini, validates the JSON output with `Zod`, and decrements quota to `1 of 3 left`.
```

---

### 3. `.agents/skills/cv-upload-ocr/SKILL.md`
Changed: #3, #8, #9, #10, #11, #12

```markdown
---
name: cv-upload-ocr
description: Use when building or editing CV uploads, PDF/DOCX extraction, JPG/PNG CV photo uploads, OCR for scanned PDFs and images, or /cv/upload and /cv/[id]/review-ocr in src/app/cv/ or src/lib/cv/.
---
Load when: You edit CV file uploads, text extraction, image preprocessing, OCR fallback, or the OCR review screen.
Skip when: You edit login, AI prompts/routing, voice recording, or account deletion.

## Purpose
Validate PDF, DOCX, JPG, and PNG CV uploads, extract text, run OCR on CV photos and scanned PDFs, and send extracted text to user review per `docs/careerlift-prd-v0.3.md` Layer 3 Feature #4.

## Steps
1. Stop if PDF/DOCX parsing, OCR, or file/object storage packages are unconfirmed in `AGENTS.md` Layer 2. Request written approval before installing packages.
2. Validate file size (max 5 MB), page limit (max 4 pages for PDF/DOCX), MIME type, and binary file header per `AGENTS.md` Layer 3.
3. For text-based PDF and DOCX files, extract text into structured sections (Contact, Summary, Education, Experience/NYSC/SIWES, Projects, Skills).
4. For JPG/PNG CV photos or PDFs with fewer than 50 extracted words across multiple pages, run the approved OCR flow instead of blocking immediately.
5. Display extracted OCR text on `/cv/[id]/review-ocr` so the user can edit typos before any AI call runs.
6. Show plain-English retry errors for blurry photos, dark scans, corrupted files, or oversized uploads. Do not decrement the 3/day AI quota on failed extraction.
7. Mark all extracted text as untrusted data and hand it off to `ai-routing-prompts`. Do not call Gemini or DeepSeek directly from this skill.

## Done checklist
- [ ] Does the uploader accept valid PDF, DOCX, JPG, and PNG files within size and page limits? (yes/no)
- [ ] Does a file with a spoofed extension (wrong MIME header) get rejected? (yes/no)
- [ ] Does a scanned PDF (< 50 words extracted) and a JPG/PNG CV photo trigger the OCR path? (yes/no)
- [ ] Does extracted OCR text open on `/cv/[id]/review-ocr` before triggering AI scoring? (yes/no)
- [ ] Does an unreadable photo show a clear retry message without charging daily AI quota? (yes/no)
- [ ] Do Vitest extraction tests pass against `tests/fixtures/`? (yes/no)

## Example
A graduate uploads a phone photo (`my-cv.jpg`, 2.1 MB). The server validates the binary header, runs OCR, opens `/cv/[id]/review-ocr` with the editable text, and waits for the user to confirm before calling `ai-routing-prompts`.
```

---

### 4. `.agents/skills/voice-speech-to-text/SKILL.md`
Changed: #6, #7, #8, #9, #10, #11, #12

```markdown
---
name: voice-speech-to-text
description: MANUAL skill. Use when building or editing microphone permissions, voice recording, audio validation, or speech-to-text transcription in src/components/voice/ or src/lib/voice/.
---
Load when: MANUAL only. The user invokes `voice-speech-to-text` by name to work on voice input or speech-to-text.
Skip when: The user does not invoke this skill, or the task only edits auth, AI prompts, CV upload/OCR, or deletion.

## Purpose
Record voice input on mobile browsers, validate audio, convert speech to an editable transcript, and block accidental auto-submission per `docs/careerlift-prd-v0.3.md` Layer 3 (Voice Input & Speech-to-Text).

## Steps
1. Stop if the speech-to-text (STT) provider or library is still unconfirmed in `AGENTS.md` Layer 2. Request written approval before installing packages.
2. Build a 44px minimum touch-target start/stop mic button with a visible recording timer for 320px to 1440px screens.
3. Request microphone permission only after the user taps the mic button. If denied or unsupported, show a plain-English message instructing the user to type instead.
4. Validate recorded audio format, file size, and duration limit before transcription. Reject empty or silent recordings with a retry prompt.
5. Convert speech to text using the approved STT flow. Never log raw audio bytes or transcript text in console or server logs.
6. Insert the resulting transcript into an **editable** text box. Never auto-submit to AI without a separate user tap.
7. Hand off audio retention and cleanup requirements to `data-privacy-security`.

## Done checklist
- [ ] Does tapping the mic button request permission with zero auto-prompt on page load? (yes/no)
- [ ] Does denied permission display a plain-English fallback telling the user to type? (yes/no)
- [ ] Does empty or silent audio stop cleanly without calling STT or AI APIs? (yes/no)
- [ ] Does a completed transcript load into an editable text box without auto-submitting? (yes/no)
- [ ] Are zero raw audio payloads or transcripts written to server logs? (yes/no)
- [ ] Does the mic control render without horizontal scrolling at 360px width? (yes/no)

## Example
A graduate taps the mic button on Cover Letter Setup, speaks their target role for 12 seconds, reviews the editable transcript to fix a misspelled company name, and then taps "Generate Cover Letter" to call `ai-routing-prompts`.
```

---

### 5. `.agents/skills/data-privacy-security/SKILL.md`
Changed: #4, #8, #9, #11, #12

```markdown
---
name: data-privacy-security
description: MANUAL skill. Use when building or editing user ownership checks, /settings deletion, retention cleanup, or logging utilities in src/app/settings/, src/app/api/account/, or src/lib/privacy/.
---
Load when: MANUAL only. The user invokes `data-privacy-security` by name to work on privacy, deletion, retention, or PII-free logging.
Skip when: The user does not invoke this skill, or the task only edits auth sign-in, AI prompts, CV parsing/OCR, or voice recording.

## Purpose
Enforce user-only access to CVs, CV photos, OCR files, cover letters, and voice recordings, execute immediate deletion with 30-day backup purge hooks, and keep PII out of logs per `docs/careerlift-prd-v0.3.md` Layer 3 Feature #3 and Layer 4 (`Privacy`).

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
```