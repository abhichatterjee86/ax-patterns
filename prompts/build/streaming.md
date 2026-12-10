Build the "Streaming response" AI interaction pattern into my product.

What it does: Show the answer as it is written, so waiting feels like reading.
The moment: Wait - "Is it still working?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Message sent - The person sees: His message, and the composer (the box where he types) locked to a Stop button. The AI: Receives the ask. When: 0 s.
2. Waiting - The person sees: 3 quiet dots where the answer will be. Stop is already there. The AI: Thinks before the first word. When: 0 to 1.2 s. Screen reader says: "Generating a response".
3. Still working - The person sees: Only on a slow answer: "Still working - long answers take a moment." The AI: Still thinking. When: after 4 s.
4. First words - The person sees: The answer starts in place, with a caret (a blinking line) at its end. The AI: Sends the first tokens (pieces of words). When: 1.2 s.
5. Streaming - The person sees: Text grows in whole words. The page does not jump; it follows only if he has not scrolled away. The AI: Writes the rest. When: 1.2 to 5 s.
6. Done - The person sees: The caret goes, Stop becomes the composer again, and Copy, Retry and feedback appear. The AI: Finished. When: 5 s. Screen reader says: "Response complete".
7. Stopped - The person sees: Everything written so far stays, with a note that he stopped it and a Continue button. The AI: Stops at once. When: on Stop. Screen reader says: "Response stopped".
8. Error - The person sees: What was written stays. A plain line says the connection was lost, with Retry. The AI: The stream broke. When: any time. Screen reader says: "Response failed".

## The parts it needs

- The ask: Stays on screen, so the answer is read against what was asked.
- Status line: Says what is happening and for how long: "Generating · 2.1 s".
- Growing answer: Text lands in whole words, in its final position - no jumping.
- Caret: Shows where new text will appear, and that it is still coming.
- Stop: Always visible while the answer is written. Keeps what is there.
- Composer: Comes back the moment the answer ends, ready for a follow-up.

## Rules

- Do: A Stop button for the whole time the answer is written.
- Avoid: No way to stop. If step 1 is wrong, the person has to wait for all 3.
- Do: Stopping keeps every word already written, and says so.
- Avoid: Stopping throws the partial answer away, so Stop feels like losing work.

## Wording

- Name the wait honestly: "Generating", then the time. Never a fake progress bar.
- After a few seconds of silence, say something specific: "Reading your 3 files", not "Processing…".
- Label the button "Stop", not "Cancel" - nothing is cancelled, the text stays.
- On an error, keep the text and say what broke in 1 line: "Connection lost after 2.1 s. What was written is kept."

## Accessibility

- The chat history is a log with aria-live off. The streaming text is never a live region (the part of the page a screen reader announces on its own). Screen readers would re-read it or drop it, token by token.
- A hidden status region, set to polite (it waits for a pause) and atomic (it reads the whole message), announces only 4 things: "Generating a response", "Response complete", "Response stopped" and "Response failed".
- Stop is a real button. Focus stays in the composer while the answer streams and returns there when Stop goes away.
- Under reduced motion (a device setting that turns off animation), text appears in sentence chunks, not word by word. The caret does not blink.
- Do not auto-scroll if the person has scrolled up to read - offer a "Jump to latest" button instead.

## On each device

- Phone: The Stop button replaces Send in the same spot, at least 44 px. The keyboard closes when the answer starts, so more of it is visible.
- Tablet: Same as the phone in portrait. In landscape the answer column keeps its reading width rather than stretching edge to edge.
- Desktop: Text streams into a column of about 70 characters. Esc stops the answer, and Stop stays visible even when the answer scrolls past the window.

## Do not use this pattern when

- The output is a table, chart or form that only makes sense when complete. Show a skeleton (a grey outline of the shape to come), then the whole thing. (Use Generative UI and structured output instead.)
- The AI is working for minutes on a task, not writing - show steps instead of text. (Use Thinking and processing steps instead.)
- The answer is under 1 second. Streaming then only adds flicker.

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/streaming (AX Patterns, CC BY 4.0)
