Build the "Regenerate, edit and branches" AI interaction pattern into my product.

What it does: Try again, or change the ask, without losing the last try.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. First answer - The person sees: The answer streams in (arrives word by word). The AI: Writes. When: 0-1 s. Screen reader says: "Generating a response".
2. Actions - The person sees: Try again and Copy appear under the answer; a pencil sits by the ask. The AI: Idle. When: when done. Screen reader says: "Response complete".
3. Try again or edit - The person sees: Try again replays the same ask. Edit opens the ask in place, with Cancel and Send. The AI: Idle. When: on tap.
4. New version - The person sees: A new answer streams in the same place. The AI: Writes again. Screen reader says: "Generating a response".
5. 2 of 2 - The person sees: Arrows and "2 / 2" under the answer. Both versions are kept. The AI: Idle. When: when done. Screen reader says: "Version 2 of 2".
6. Back to 1 - The person sees: The first answer, unchanged. Anything after it follows the version on screen. The AI: Idle. When: on tap. Screen reader says: "Version 1 of 2".

## The parts it needs

- Try again: Replays the same ask for a fresh answer. 1 tap, under every answer.
- Edit the ask: Opens the ask in place, so 1 detail can change without retyping.
- Version switch: "2 / 2" with arrows. Every try is kept and 1 tap away.
- The new version: Arrives in the same place as the old one, so comparing is easy.

## Rules

- Do: Every try is kept. People can go back to the one they liked.
- Avoid: The new answer replaces the old one. People stop trying again, in case they lose a good one.
- Do: Editing the ask changes 1 detail and keeps the old answer as a version.
- Avoid: There is no edit, so people retype the whole ask. The thread fills with near-copies.

## Wording

- Say "Try again", not "Regenerate". It says what people get.
- Show versions as "2 / 2" with arrows. No version names to learn.
- If trying again will remove later messages in a branch (a side path of the chat), say so before it happens: "Messages after this will move to version 1."

## Accessibility

- Try again is a button named "Try again"; the arrows are named "Previous version" and "Next version".
- Announce the version on change: "Version 1 of 2".
- The edit field takes focus when it opens; Escape cancels and returns focus to the pencil.
- Actions that only show on hover also show on focus, and are always visible on touch screens.

## On each device

- Phone: Try again sits in a row under the answer, 44 px tall. The pencil appears under the ask on tap or long press. Version arrows sit at the end of the row.
- Tablet: As on the phone, with the actions always visible rather than on tap.
- Desktop: Actions appear on hover and stay for the latest answer. Arrows show "2 / 2". A "Branch in new chat" option suits long chats.

## Do not use this pattern when

- People want to change a part of the answer, not all of it. (Use Edit output and revert to AI instead.)
- People want shorter, longer or a different tone - give them those as 1 tap. (Use Adjust length and tone instead.)
- People need to compare several options side by side at once. (Use Variations instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/regenerate-and-branches (AX Patterns, CC BY 4.0)
