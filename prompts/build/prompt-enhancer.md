Build the "Prompt enhancer" AI interaction pattern into my product.

What it does: Offer to improve the ask before it is sent, and show the change.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Short ask - The person sees: Her own words in the box, with Enhance and Generate below. The AI: Idle. When: 0 s.
2. Enhancing - The person sees: "Improving your prompt" in the box. Nothing is generated yet. The AI: Rewrites the ask. When: on tap, about 1 s. Screen reader says: "Improving your prompt".
3. Change shown - The person sees: The fuller ask replaces hers in the box. Added words are underlined. "Enhanced · 2 additions" and Undo sit below. The AI: Idle - waits for her. Screen reader says: "Prompt enhanced. 2 additions".
4. Keep or undo - The person sees: She edits it, keeps it, or taps Undo and sees "Back to your words". The AI: Idle. When: on tap. Screen reader says: ""Back to your prompt" after Undo".
5. Generate - The person sees: She taps Generate. The ask on screen is the ask that is used. The AI: Generates. When: on tap. Screen reader says: "Generating an image".
6. Result - The person sees: The poster, with a line saying what it was made from: "Made from the enhanced prompt". The AI: Idle. When: when done. Screen reader says: "Image ready".

## The parts it needs

- Enhance: 1 button in the box. It runs only when tapped, never in secret.
- Marked additions: The words the AI added are underlined, so people see what changed and what stayed.
- What changed, and Undo: "Enhanced · 2 additions" in 1 line. Undo brings back her exact words.
- Generate: Still her tap. The rewrite never runs by itself.

## Rules

- Do: The rewrite is in the box. Added words are marked and Undo is 1 tap away.
- Avoid: The rewrite runs in the background. When the result is odd, people can't see why or go back.
- Do: Keeps her words and adds detail she can check at a glance.
- Avoid: Adds a fact she never gave - a sale. If she misses it, a wrong offer goes in the window.

## Wording

- Name the button for what it does: "Enhance" or "Improve prompt". Not "Magic".
- Say what changed in 1 line: "Enhanced · 2 additions".
- Keep the person's words and their order. Add detail, but never new facts like prices, names or dates.
- Use the same plain name for the way back every time: "Undo" or "Show original".

## Accessibility

- Announce "Improving your prompt" when it starts and "Prompt enhanced. 2 additions" when it ends.
- Mark added words with an underline as well as colour, and tell screen readers they are added text.
- Keep focus in the prompt box after the rewrite, so people can read and edit it with the keyboard.
- Undo is a real button, and the usual undo keys work too.

## On each device

- Phone: Enhance sits in the tool row of the box. The rewrite fills the box and grows it. Undo sits right under the text, by the thumb.
- Tablet: As on the phone. In landscape there is room to show the original above the rewrite.
- Desktop: As on the phone, with room for a "Show original" link beside Undo, so people can compare before they choose.

## Do not use this pattern when

- The AI needs a few exact values. Ask for them with fields instead of guessing them. (Use Structured prompt instead.)
- The exact words matter, like a quote, a name or a line of code. A rewrite can break them.
- People want to change the result, not the ask - shorter, warmer, more formal. (Use Adjust length and tone instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/prompt-enhancer (AX Patterns, CC BY 4.0)
