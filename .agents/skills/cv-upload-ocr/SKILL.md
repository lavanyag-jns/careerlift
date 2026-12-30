---
name: cv-upload-ocr
description: Use when building or editing CV uploads, PDF/DOCX extraction, JPG/PNG CV photo uploads, OCR for scanned PDFs and images, or /cv/upload and /cv/[id]/review-ocr in src/app/cv/ or src/lib/cv/.
---
Load when: You edit CV file uploads, text extraction, image preprocessing, OCR fallback, or the OCR review screen.
Skip when: You edit login, AI prompts/routing, voice recording, or account deletion.

## Purpose
Validate PDF, DOCX, JPG, and PNG CV uploads, extract text, run OCR on CV photos and scanned PDFs, and send extracted text to user review per `docs/PRD.md` Layer 3 Feature #4.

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