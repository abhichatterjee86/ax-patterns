# Granular feedback - review checklist

Let people say what was wrong, not only thumbs up or down.

## Every state is designed

- [ ] Answer: The answer, with copy and 2 thumbs under it.
- [ ] Rated: The thumb fills. A small form opens below the answer, not over it.
- [ ] Reason: 4 or 5 reasons as chips (small pill-shaped buttons). 1 tap picks 1.
- [ ] Note: An optional note, and "Send this chat with my feedback", off until ticked.
- [ ] Sent: The form closes. 1 line says what was sent.

## Every part is there

- [ ] Thumbs - 1 tap for good or bad. Always there, never in the way.
- [ ] Reasons - A short list of the common failures, in plain words. 1 tap.
- [ ] Note - Optional. For the detail no chip can hold.
- [ ] Share this chat - Off until people tick it. Says what else goes with the feedback.
- [ ] Send - Works with a reason alone. The note is never required.

## Do

- [ ] 1 tap names the problem. The note is there for those who want it.
- [ ] Sharing the chat is a separate choice, off until people tick it.

## Wording

- [ ] Ask a short question that matches the thumb: "What was wrong?" or "What was good?".
- [ ] Name reasons by what people saw: "Out of date", "Not what I asked". Not "Hallucination" or "Low quality".
- [ ] Say what else is sent, in 1 line, next to the choice: "Send this chat with my feedback".
- [ ] Thank people in 1 line and say what was sent. Do not promise a fix you cannot make.

## Accessibility

- [ ] Name the buttons "Good answer" and "Bad answer", and show their pressed state with aria-pressed (the code that tells a screen reader a button is on).
- [ ] Move focus into the form when it opens, and back to the thumb when it closes. Escape closes it.
- [ ] Reason chips are a group of toggle buttons with a visible label, not colour alone.
- [ ] Announce "Feedback sent" in the polite status region (the part of the page a screen reader reads out on its own). Do not use a toast (a small message that pops up and fades) that disappears before people read it.

Source: https://axpatterns.design/patterns/granular-feedback (AX Patterns, CC BY 4.0)
