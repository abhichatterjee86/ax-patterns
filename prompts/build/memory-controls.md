Build the "Memory controls" AI interaction pattern into my product.

What it does: Show what the AI remembers about a person, and let them change or forget it.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Starts. When: 0 s.
2. Answer - The person sees: The answer, and under it "Used 2 memories". The AI: Writes. Screen reader says: "Generating a response".
3. Memory list - The person sees: Each memory as 1 plain sentence. A dot marks the ones used in this answer. Edit and delete on each. The AI: Idle. When: on tap. Screen reader says: "Memory, 3 items".
4. Changed - The person sees: Delete crosses out the memory with Undo. Pause greys the list: "Nothing new is saved or used." The AI: Idle. When: on tap. Screen reader says: "Memory deleted, or Memory paused".
5. New answer - The person sees: The next answer no longer uses the old fact, and says which memories it used. The AI: Writes. Screen reader says: "Response complete".
6. Silent memory - The person sees: The AI uses old facts with no sign and no list. People can only ask. The AI: -

## The parts it needs

- Memory used: "Used 2 memories" under the answer. Shows memory at work, at the moment it matters.
- 1 memory: A plain sentence people can read and judge. A dot shows it was used in this answer.
- Edit and delete: On every memory. Delete gives Undo for a few seconds.
- Pause: Stops using and saving memory without deleting it. Different from Delete all.

## Rules

- Do: Shows memory was used, right under the answer, 1 tap from the list.
- Avoid: Memory works silently. People find out by surprise, and the list is 4 levels deep.
- Do: Each memory is a sentence people can read, fix, or delete on its own.
- Avoid: Memories as data codes, and only Delete all. People cannot fix 1 fact without losing every one.

## Wording

- Write each memory as 1 short sentence about the person: "Runs before work, around 6:00".
- Say how many memories were used: "Used 2 memories". Not "Personalised for you".
- Explain Pause in 1 line: "Nothing new is saved or used. Your memories are kept."
- Before Delete all, say what goes and that it cannot be undone.

## Accessibility

- Name edit and delete with the memory: "Delete: Hurt his left knee in August".
- Announce "Memory deleted" with an Undo button that stays until focus moves on.
- The Pause switch has a visible text state ("On", "Paused"), not only colour or position.
- Do not show "used in this answer" by colour alone - add text or a label to the dot for screen readers.

## On each device

- Phone: The "Used 2 memories" link opens a bottom sheet with the list. Edit and delete sit at the end of each row, at least 44 px.
- Tablet: As on the phone, or as a side panel in landscape.
- Desktop: The link opens a popover (a small card that floats over the page) by the answer. The full list, with search, Pause and Delete all, lives in Settings.

## Do not use this pattern when

- People want 1 chat that is not saved or remembered at all. (Use Temporary chat instead.)
- The question is whether data is used to train the AI, not what it remembers about 1 person. (Use Consent and data controls instead.)
- The AI only uses the current chat and remembers nothing after it - there is nothing to control.

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/memory-controls (AX Patterns, CC BY 4.0)
