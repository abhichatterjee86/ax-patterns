Build the "Draft mode and review" AI interaction pattern into my product.

What it does: Hold AI changes as a draft until a person reviews and accepts them.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask, and the text as it is. The AI: Starts. When: 0 s.
2. Suggesting - The person sees: "Suggesting changes" with dots. The text does not move. The AI: Works. Screen reader says: "Suggesting changes".
3. Draft - The person sees: Each change marked in place - old text crossed out, new text underlined - and "3 to review · nothing is changed yet". The AI: Waits. When: when ready. Screen reader says: "Draft ready. 3 changes to review".
4. Accept - The person sees: The change becomes plain text. The review moves to the next change. The AI: Idle. When: on tap.
5. Reject - The person sees: The old text comes back. A line records what was rejected. The AI: Idle. When: on tap.
6. Reviewed - The person sees: The draft is gone. A past-tense line: "2 accepted · 1 rejected". The AI: Idle. When: after the last change. Screen reader says: "Changes applied".

## The parts it needs

- Draft status: Says it is a draft, how many changes are left, and that "nothing is changed yet".
- Marked change: Old text crossed out, new text underlined, in place. The change under review has a ring.
- Reject and Accept: 1 decision per change. Reject is as easy to reach as Accept.
- Accept all: A quiet shortcut for when every change is fine. Not the main button.

## Rules

- Do: Each change is marked where it happens, so a wrong date stands out.
- Avoid: It is a draft, but the changes are not marked. People cannot see the date moved, so they accept all.
- Do: Each change can be kept or dropped on its own.
- Avoid: Only all or nothing. To drop 1 bad change, people lose the 2 good ones, or keep the bad one.

## Wording

- Say it is a draft and that nothing has changed yet: "Draft · 3 to review · nothing is changed yet".
- Name each change in a few words: "14 March to 15 March", not "Edit 2".
- Use the plain verbs Accept and Reject. Keep "Accept all" smaller than the per-change buttons.
- Record the result in the past tense: "2 accepted · 1 rejected".

## Accessibility

- Do not rely on colour or strike-through alone. Give each change a text name, like "Suggested: 15, was 14".
- Accept and Reject are real buttons, at least 44 px, named with the change they act on.
- Announce "Draft ready. 3 changes to review" when the draft appears, and the count as it goes down.
- After a decision, move focus to the next change, not back to the top of the page.

## On each device

- Phone: Changes are marked in the text. A review card at the bottom shows 1 change at a time, with Reject and Accept by the thumb.
- Tablet: As on the phone, or as on desktop when the keyboard is attached.
- Desktop: Changes are marked in the text, and each has its own Accept and Reject on hover and focus. Accept all and Reject all sit at the top of the draft.

## Do not use this pattern when

- The AI writes something new from nothing - there is nothing to compare with. (Use Side pane and artifacts instead.)
- The change is small, safe and easy to undo, like a tone tweak on a chat answer. (Use Adjust length and tone instead.)
- People need to go back to an older whole version, not judge single changes. (Use Version history and checkpoints instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/draft-mode (AX Patterns, CC BY 4.0)
