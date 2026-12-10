Build the "Inline action on selection" AI interaction pattern into my product.

What it does: Act on the text or object a person has selected, right where it is.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Reading - The person sees: His letter. No AI on screen. The AI: Idle. When: 0 s.
2. Selects - The person sees: 1 sentence highlighted. The AI: Idle.
3. Menu by the text - The person sees: A small menu: "Ask about this text", then Shorter, Friendlier, Fix spelling. The AI: Idle. When: on selection, or on a shortcut. Screen reader says: "AI actions available".
4. Picks - The person sees: He taps Shorter, or types his own ask: "Sound more confident". "Rewriting 1 sentence" shows. The AI: Rewrites only the selection. When: on tap.
5. Preview - The person sees: The new sentence under the actions, with Replace, Insert below, Try again and Discard. His text is unchanged. The AI: Idle - waits for him. When: about 1 s. Screen reader says: "Suggestion ready".
6. Replaced - The person sees: The new sentence is in, briefly highlighted. "1 sentence replaced · Undo". The AI: Idle. When: on tap. Screen reader says: "Text replaced".

## The parts it needs

- Selection: What the AI will work on, and nothing else. The rest of the text stays as it is.
- Preset actions: 3 or 4 short actions that fit the selection. 1 tap each.
- Ask about this text: A field for anything the presets don't cover. It already works on the selection only.
- Preview: The new version, shown beside the old one. Nothing changes until he chooses.
- Result actions: Replace, Insert below, Try again, Discard. Each says what it does to his text.

## Rules

- Do: A preview first. He chooses to replace, add below, or throw it away.
- Avoid: The text swaps at once. He never read the new sentence before it went in.
- Do: A few actions that fit 1 sentence, and a field for anything else.
- Avoid: Every AI action in the product. People scan, give up, or pick one that makes no sense for 1 sentence.

## Wording

- Name presets with short words: "Shorter", "Friendlier", "Fix spelling".
- Say what the field acts on: "Ask about this text", not "Ask AI".
- Name result buttons by what they do to the text: "Replace", "Insert below", "Discard".
- After a change, say what changed in 1 line: "1 sentence replaced · Undo".

## Accessibility

- The menu opens from the keyboard on a selection too, not only when the mouse button is released.
- When the menu opens, focus moves into it. Escape closes it and puts focus back on the selection.
- Announce "Suggestion ready" when the preview appears, and read the new text before the buttons.
- On touch screens, buttons in the sheet are at least 44 px. The menu never covers the system's copy and paste menu.

## On each device

- Phone: The menu opens as a sheet at the bottom, by the thumb. The preview shows in the sheet, so the text stays in view above it.
- Tablet: As on desktop, kept clear of the system's own copy and paste menu.
- Desktop: A small floating menu appears by the selection. The preview opens in the same menu, so the eye never leaves the text.

## Do not use this pattern when

- The job is about the whole thing, like summarising a long email. (Use Quick actions instead.)
- People start from nothing - there is no text to select yet. (Use Prompt composer instead.)
- People want to change the AI's answer by hand, word by word. (Use Edit output and revert to AI instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/inline-action (AX Patterns, CC BY 4.0)
