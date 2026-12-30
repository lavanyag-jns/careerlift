---
name: voice-speech-to-text
description: MANUAL skill. Use when building or editing microphone permissions, voice recording, audio validation, or speech-to-text transcription in src/components/voice/ or src/lib/voice/.
---
Load when: MANUAL only. The user invokes `voice-speech-to-text` by name to work on voice input or speech-to-text.
Skip when: The user does not invoke this skill, or the task only edits auth, AI prompts, CV upload/OCR, or deletion.

## Purpose
Record voice input on mobile browsers, validate audio, convert speech to an editable transcript, and block accidental auto-submission per `docs/PRD.md` Layer 3 (Voice Input & Speech-to-Text).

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