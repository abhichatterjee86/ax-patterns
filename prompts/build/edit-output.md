Build the "Edit output and revert to AI" AI interaction pattern into my product.

What it does: Let people edit what the AI made directly, and get the AI's version back.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Draft - The person sees: The AI's note streams in (arrives word by word), with "Click to edit". The AI: Writes. When: 0-2 s. Screen reader says: "Generating a response".
2. Editing - The person sees: She types over the date, in place, with a caret (the blinking text cursor). The AI: Idle. When: on click.
3. Marked as hers - The person sees: Her change is underlined. "1 edit by you" and "Revert to AI version" sit under the text. The AI: Idle. When: when she stops typing. Screen reader says: "1 edit saved".
4. Ask for more - The person sees: "Add a line about lunch". The AI: Starts.
5. AI changes the text - The person sees: The new line writes in. Her date stays as she wrote it. The AI: Writes around her edit. Screen reader says: "Generating a response".
6. Revert - The person sees: If she changes her mind, "Revert to AI version" brings the AI's words back. The AI: Idle. When: on tap.
7. Done - The person sees: "Your edit is kept" and "I kept your date change" - or "AI version restored · Undo". The AI: Idle. When: when done. Screen reader says: "Response complete, or AI version restored".

## The parts it needs

- Her edit: Marked with an underline, so she and the AI both know it is hers.
- Edit count: "1 edit by you" - and later, "Your edit is kept".
- Revert to AI version: Brings back the AI's words for that part. 1 tap, with Undo after it.
- Click to edit: Says the text is editable in place. No copy and paste to another app.

## Rules

- Do: The AI works around her edit and says so.
- Avoid: The AI rewrote from its own version. Her fix is gone, and nothing said so.
- Do: The way back is next to the edit and brings back exactly what the AI wrote.
- Avoid: Asking again writes a new text, not the old one. The AI's version is lost.

## Wording

- Mark the person's edits in words: "1 edit by you".
- When the AI changes edited text, say what it kept: "I kept your date change."
- Name the way back exactly: "Revert to AI version", then offer "Undo".

## Accessibility

- The editable text is a real text field with a name, so screen readers say it can be edited.
- Mark edited parts with more than colour: an underline, and "edited by you" for screen readers.
- "Revert to AI version" is a real button. After it, announce "AI version restored" and keep focus on the text.
- Undo works from the keyboard, as in any text field.

## On each device

- Phone: Tap a sentence to edit it in place, with the keyboard up. "Revert to AI version" sits under the text, not in a menu.
- Tablet: As on the phone. With a keyboard attached, undo works from the keyboard too.
- Desktop: Click anywhere to type. Edited parts are marked; hover or focus on 1 shows "Edited by you" and Revert for that part.

## Do not use this pattern when

- The whole answer is wrong. Ask again. (Use Regenerate, edit and branches instead.)
- The change is about the whole text - shorter, more formal. (Use Adjust length and tone instead.)
- People need every version of a long document, not only the AI's and theirs. (Use Version history and checkpoints instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/edit-output (AX Patterns, CC BY 4.0)
