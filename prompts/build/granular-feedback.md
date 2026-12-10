Build the "Granular feedback" AI interaction pattern into my product.

What it does: Let people say what was wrong, not only thumbs up or down.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Answer - The person sees: The answer, with copy and 2 thumbs under it. The AI: Idle. When: when done. Screen reader says: "Response complete".
2. Rated - The person sees: The thumb fills. A small form opens below the answer, not over it. The AI: Idle. When: on tap. Screen reader says: "Feedback form opened".
3. Reason - The person sees: 4 or 5 reasons as chips (small pill-shaped buttons). 1 tap picks 1. The AI: Idle. When: on tap.
4. Note - The person sees: An optional note, and "Send this chat with my feedback", off until ticked. The AI: Idle. When: optional.
5. Sent - The person sees: The form closes. 1 line says what was sent. The AI: Idle. When: on Send. Screen reader says: "Feedback sent".

## The parts it needs

- Thumbs: 1 tap for good or bad. Always there, never in the way.
- Reasons: A short list of the common failures, in plain words. 1 tap.
- Note: Optional. For the detail no chip can hold.
- Share this chat: Off until people tick it. Says what else goes with the feedback.
- Send: Works with a reason alone. The note is never required.

## Rules

- Do: 1 tap names the problem. The note is there for those who want it.
- Avoid: An empty, required text box. Most people close it, so the team learns nothing.
- Do: Sharing the chat is a separate choice, off until people tick it.
- Avoid: Pre-ticked. People send private chats and files without meaning to, and stop giving feedback once they notice.

## Wording

- Ask a short question that matches the thumb: "What was wrong?" or "What was good?".
- Name reasons by what people saw: "Out of date", "Not what I asked". Not "Hallucination" or "Low quality".
- Say what else is sent, in 1 line, next to the choice: "Send this chat with my feedback".
- Thank people in 1 line and say what was sent. Do not promise a fix you cannot make.

## Accessibility

- Name the buttons "Good answer" and "Bad answer", and show their pressed state with aria-pressed (the code that tells a screen reader a button is on).
- Move focus into the form when it opens, and back to the thumb when it closes. Escape closes it.
- Reason chips are a group of toggle buttons with a visible label, not colour alone.
- Announce "Feedback sent" in the polite status region (the part of the page a screen reader reads out on its own). Do not use a toast (a small message that pops up and fades) that disappears before people read it.

## On each device

- Phone: The form opens in place under the answer, or as a short bottom sheet (a panel that slides up from the bottom). Chips wrap to 2 rows. The keyboard opens only if people tap the note.
- Tablet: As on the phone.
- Desktop: The thumbs show on hover and focus, and always on the latest answer. The form opens under the answer, never as a full-page modal (a box that blocks the rest of the page).

## Do not use this pattern when

- People want to fix this answer now, not report it. (Use Regenerate, edit and branches instead.)
- The answer was blocked or failed - say why and offer a way on first. (Use Error, refusal and limits instead.)
- People judge many small items in a row, like 20 suggestions. A form on each one slows them down. A thumb is enough there.

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/granular-feedback (AX Patterns, CC BY 4.0)
