# Stop generation - review checklist

Let people stop the AI and keep what is already there.

## Every state is designed

- [ ] Sent: Send turns into Stop at once - before the first word arrives.
- [ ] Streaming: The answer streams in (arrives word by word). Stop stays in the same place.
- [ ] Stop pressed: Stop shows it was pressed.
- [ ] Stopped: Every word written so far stays, with a short note and Continue or Try again.
- [ ] Continued: The answer picks up from the last word - not from the start.
- [ ] Done: The full answer, and Send is back.

## Every part is there

- [ ] Stop button - Where Send was, with a word and a square. Works from the very first moment.
- [ ] The partial answer - Stays on screen exactly as written. Nothing is thrown away.
- [ ] The caret - The blinking mark at the end of the text. It shows the AI is still writing, and it goes the moment Stop is pressed.
- [ ] The composer - Stays usable, so people can type the next ask straight away.

## Do

- [ ] Stopping keeps every word, so the useful part is still there.
- [ ] Stop takes Send's place, so the finger is already on it.

## Wording

- [ ] Label it "Stop", with a square icon. Not "Cancel", which sounds like the answer will be thrown away.
- [ ] After stopping, say what happened in 1 line: "You stopped this answer. What is written is kept."
- [ ] Offer 2 ways on: "Continue" picks up where it ended; "Try again" starts fresh.

## Accessibility

- [ ] Stop is a real button with the name "Stop generating", and it takes the focus Send had.
- [ ] Escape stops on a keyboard, from anywhere in the conversation.
- [ ] Announce "Response stopped" once in the polite status region (the part of the page a screen reader reads out on its own). Do not read the partial text out again.
- [ ] Stop is at least 44 by 44 px on touch screens.

Source: https://axpatterns.design/patterns/stop-generation (AX Patterns, CC BY 4.0)
