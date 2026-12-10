# Streaming response - review checklist

Show the answer as it is written, so waiting feels like reading.

## Every state is designed

- [ ] Message sent: His message, and the composer (the box where he types) locked to a Stop button.
- [ ] Waiting: 3 quiet dots where the answer will be. Stop is already there.
- [ ] Still working: Only on a slow answer: "Still working - long answers take a moment."
- [ ] First words: The answer starts in place, with a caret (a blinking line) at its end.
- [ ] Streaming: Text grows in whole words. The page does not jump; it follows only if he has not scrolled away.
- [ ] Done: The caret goes, Stop becomes the composer again, and Copy, Retry and feedback appear.
- [ ] Stopped: Everything written so far stays, with a note that he stopped it and a Continue button.
- [ ] Error: What was written stays. A plain line says the connection was lost, with Retry.

## Every part is there

- [ ] The ask - Stays on screen, so the answer is read against what was asked.
- [ ] Status line - Says what is happening and for how long: "Generating · 2.1 s".
- [ ] Growing answer - Text lands in whole words, in its final position - no jumping.
- [ ] Caret - Shows where new text will appear, and that it is still coming.
- [ ] Stop - Always visible while the answer is written. Keeps what is there.
- [ ] Composer - Comes back the moment the answer ends, ready for a follow-up.

## Do

- [ ] A Stop button for the whole time the answer is written.
- [ ] Stopping keeps every word already written, and says so.

## Wording

- [ ] Name the wait honestly: "Generating", then the time. Never a fake progress bar.
- [ ] After a few seconds of silence, say something specific: "Reading your 3 files", not "Processing…".
- [ ] Label the button "Stop", not "Cancel" - nothing is cancelled, the text stays.
- [ ] On an error, keep the text and say what broke in 1 line: "Connection lost after 2.1 s. What was written is kept."

## Accessibility

- [ ] The chat history is a log with aria-live off. The streaming text is never a live region (the part of the page a screen reader announces on its own). Screen readers would re-read it or drop it, token by token.
- [ ] A hidden status region, set to polite (it waits for a pause) and atomic (it reads the whole message), announces only 4 things: "Generating a response", "Response complete", "Response stopped" and "Response failed".
- [ ] Stop is a real button. Focus stays in the composer while the answer streams and returns there when Stop goes away.
- [ ] Under reduced motion (a device setting that turns off animation), text appears in sentence chunks, not word by word. The caret does not blink.
- [ ] Do not auto-scroll if the person has scrolled up to read - offer a "Jump to latest" button instead.

Source: https://axpatterns.design/patterns/streaming (AX Patterns, CC BY 4.0)
