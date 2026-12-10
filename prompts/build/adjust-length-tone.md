Build the "Adjust length and tone" AI interaction pattern into my product.

What it does: Change how long or how formal an answer is with 1 control, not a new ask.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Draft - The person sees: The reply streams in (arrives word by word). The AI: Writes. When: 0-2 s. Screen reader says: "Generating a response".
2. Controls - The person sees: Shorter, Longer, More formal and More friendly sit under the reply. The AI: Idle. When: when done. Screen reader says: "Response complete".
3. Press - The person sees: The pressed control fills in; the others fade. The AI: Idle. When: on tap.
4. Rewrite in place - The person sees: The new version writes over the old one, in the same place. The AI: Rewrites. Screen reader says: "Rewriting".
5. Changed - The person sees: Facts that stayed are marked. "45 → 26 words" and Undo sit under the reply. The AI: Idle. When: when done. Screen reader says: "Shorter. 26 words".

## The parts it needs

- Controls: 1 tap each, named by the result: Shorter, Longer, More formal, More friendly.
- In place: The new version replaces the old one where it was. No second message.
- Kept facts: Amounts, names and promises that stayed are marked, so nobody has to re-check.
- Change and Undo: "45 → 26 words" shows what happened. Undo brings the old version back.

## Rules

- Do: 1 tap, rewritten in place, with the change in numbers and Undo.
- Avoid: Typing the change makes a second near-copy. The thread grows, and there is no Undo.
- Do: Shorter, but every fact stays, and the kept facts are marked.
- Avoid: Shorter by dropping the offer. The refund is gone, and nothing says so.

## Wording

- Name controls by the result: "Shorter", "Longer", "More formal", "More friendly", so people know what they get before they tap.
- Show the change in numbers: "45 → 26 words".
- Keep names, amounts, dates and promises the same in every version, and mark them.
- Offer "Undo" right after a change, in the same place.

## Accessibility

- Controls are real buttons with clear names. The one just used says it is pressed.
- Announce the result once, politely: "Shorter. 26 words." Do not read the new text out.
- Keep focus on the control after a change, so people can press it again or press Undo.
- Mark kept facts with more than colour: a background, and the word "kept" for screen readers.

## On each device

- Phone: The controls sit in 1 row under the answer and scroll sideways if needed, each 44 px tall. Undo sits next to the word count.
- Tablet: As on the phone, with all controls visible.
- Desktop: A row under the answer, or on the selection toolbar (the small bar that appears over highlighted text) to change only part of a text. A slider suits length when people want fine steps.

## Do not use this pattern when

- The content is wrong. A new tone will not fix it. (Use Regenerate, edit and branches instead.)
- People want to fix 1 word or 1 number. (Use Edit output and revert to AI instead.)
- People do not know yet how it should sound. (Use Variations instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/adjust-length-tone (AX Patterns, CC BY 4.0)
