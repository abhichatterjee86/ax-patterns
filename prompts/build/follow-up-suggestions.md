Build the "Follow-up suggestions" AI interaction pattern into my product.

What it does: Offer the next 2 or 3 asks, so the conversation keeps moving.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Answer - The person sees: The answer streams in (arrives word by word). No suggestions yet. The AI: Writes. When: 0-2 s. Screen reader says: "Generating a response".
2. Suggestions - The person sees: "Ask next" and 3 short asks under the answer, about this answer. The AI: Idle. When: when the answer is done. Screen reader says: "Response complete".
3. Tap - The person sees: The tapped suggestion fills in. The AI: Idle. When: on tap.
4. Add to it - The person sees: If a tap fills the box, the person can add words before sending. The AI: Idle. When: optional.
5. Next answer - The person sees: The suggestion becomes the person's ask. The old suggestions are gone. The AI: Writes. Screen reader says: "Generating a response".
6. New suggestions - The person sees: 3 new asks under the new answer only. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Label: "Ask next" - says these are questions to send, not part of the answer.
- Specific ask: Comes from this answer, in the person's own words, ready to send.
- Something to do: Not only questions: "Quiz me on this", "Make a checklist".
- The box: Always there. Suggestions help. They never replace typing.

## Rules

- Do: Each suggestion comes from this answer and goes somewhere new.
- Avoid: "Tell me more" fits any answer, so it teaches nothing and gets a longer copy.
- Do: Only the latest answer has suggestions. Old ones go once 1 is used.
- Avoid: Suggestions stay under every old answer. The thread fills with buttons that no longer fit.

## Wording

- Write each one as the person would ask it: "How is type 1 different from type 2?"
- Give 3 at most. Mix a deeper ask, a wider ask, and something to do: "Quiz me on this".
- Never "Tell me more" or "Anything else?" - they fit every answer, so they help with none.
- If a suggestion is paid for, label it "Sponsored".

## Accessibility

- Make suggestions a list of real buttons named by their text, after the answer in reading order, under the heading "Ask next".
- Do not read each suggestion aloud when it appears. "Response complete" is enough; people find them by moving on.
- When a tap fills the box, move focus to the box with the caret (the typing cursor) at the end.
- When old suggestions are removed, keep focus on the new message, not the top of the page.

## On each device

- Phone: Suggestions stack as full-width rows under the answer, each at least 44 px tall, so they are easy to tap with a thumb.
- Tablet: A wrapping row of pills (small rounded buttons) under the answer.
- Desktop: A wrapping row of pills under the latest answer. A long suggestion shows in full on hover and focus.

## Do not use this pattern when

- The person is deep in a focused task, like writing. Suggestions pull them away.
- No answer has been given yet - help people start instead. (Use Suggested prompts instead.)
- People want to change this answer, not ask a new question. (Use Adjust length and tone instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/follow-up-suggestions (AX Patterns, CC BY 4.0)
