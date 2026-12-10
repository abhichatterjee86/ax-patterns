Build the "Variations" AI interaction pattern into my product.

What it does: Offer 2 to 4 versions to pick from, side by side.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Starts work. When: 0 s.
2. Writing - The person sees: "Writing 3 versions", with all 3 filling in at once. The AI: Writes 3 versions. When: 0.5-3 s. Screen reader says: "Generating a response".
3. Pick 1 - The person sees: "3 versions - pick 1 to use." Each has a label, the text and "Use this". "3 more" sits below. The AI: Idle. When: when all are done. Screen reader says: "3 versions ready".
4. Picking - The person sees: The chosen version lifts. The others fade. The AI: Idle. When: on tap.
5. Kept - The person sees: The pick becomes the answer. "2 other versions" opens the rest again. The AI: Idle. When: after the tap. Screen reader says: "Version 2 chosen".

## The parts it needs

- Label: Says how this version is different: "Short", "Warm", "With details".
- The set: 2 to 4 versions, side by side or stacked, all the same size.
- Use this: Picks 1. The others fold away but are kept.
- More: A new set from the same ask, when none of these fits.

## Rules

- Do: Each version is clearly different, and its label says how. Choosing is quick.
- Avoid: 3 versions that differ by 1 word. People cannot see the difference and pick at random.
- Do: The pick becomes the answer. The others are folded, not gone.
- Avoid: Picking deletes the rest. If the pick was wrong, people must ask again.

## Wording

- Label each version by how it differs: "Short", "Warm", "With details" - not "Option 1".
- Say the count and the job at the top: "3 versions - pick 1 to use."
- Name the buttons for what they do: "Use this", "3 more".

## Accessibility

- Mark up the set as a list. Each version's name starts with its label and place: "Warm, 2 of 3".
- Announce "3 versions ready" once, when all are done - not each version as it finishes.
- "Use this" is a real button named with the label: "Use the Warm version".
- After a pick, move focus to the kept version. "2 other versions" is a button that says if it is open or closed.

## On each device

- Phone: Versions stack in 1 column, 2 lines each, with the label on top. 3 fit on 1 screen. 6 do not, and people stop comparing.
- Tablet: 2 or 3 side by side. Images sit in a 2 x 2 grid.
- Desktop: 3 or 4 side by side, so the eye moves across and compares. Hover shows the full text of a long version.

## Do not use this pattern when

- There is 1 right answer - a fact, a sum, a date. Several versions only cause doubt.
- People want 1 more try, not a set to compare. (Use Regenerate, edit and branches instead.)
- People already know the change they want - shorter, more formal. (Use Adjust length and tone instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/variations (AX Patterns, CC BY 4.0)
