---
name: ai-routing-prompts
description: Use when building or editing AI classification, Gemini or DeepSeek calls, system prompts, CV rewrites, or cover letter generation in src/lib/ai/, src/app/api/cv/, or src/app/api/cover-letter/.
---
Load when: You edit AI routing, prompt templates, quota checks before AI calls, or Zod validation of AI outputs.
Skip when: You edit login, PDF/DOCX/OCR extraction, microphone recording, or account deletion.

## Purpose
Classify every AI request before routing, enforce the unified daily limit, and execute grounded Gemini/DeepSeek calls per `docs/PRD.md` Layer 3 (`AI Behavior Rules` #1 to #7) and Feature #15.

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