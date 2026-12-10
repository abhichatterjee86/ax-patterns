Build the "Version history and checkpoints" AI interaction pattern into my product.

What it does: Keep every version the AI made, and let people go back to any of them.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Version 1 - The person sees: The first draft, labelled v1. The AI: Writes. When: 0-1 s. Screen reader says: "Version 1 saved".
2. New version - The person sees: Each change the AI makes is a new version number. The old one is kept. The AI: Writes. When: each ask. Screen reader says: "Version 3 saved".
3. History - The person sees: A list, newest first: version number, the ask that made it, and "Now" on the current one. The AI: Idle. When: on tap. Screen reader says: "Version history, 3 versions".
4. Preview - The person sees: The old version shows in place, with "Previewing version 2" and Restore. Nothing has changed yet. The AI: Idle. When: on tap.
5. Restored - The person sees: The old version comes back as a new version. Every version stays in the list. The AI: Idle. When: on Restore. Screen reader says: "Version 2 restored as version 4".
6. No history - The person sees: Only the latest version. Anything the AI removed has to be written again. The AI: Idle.

## The parts it needs

- Version list: Every version, newest first. A restore never removes anything from it.
- What made it: The ask behind each version, so people find the one they want by what they asked.
- Now: Marks the version people are looking at in the document.
- Preview: "Previewing version 2" - the old version shows in place before anything changes.
- Restore: Brings the old version back as a new version. Safe to try.

## Rules

- Do: Each version names the ask that made it. People find the right one at a glance.
- Avoid: Only times. People open every version to find the one they want.
- Do: Restore adds a new version. People can go back to version 3 if they change their mind.
- Avoid: Restore throws away later versions. People stop restoring, in case they lose work.

## Wording

- Label each version with the ask that made it: "Make it shorter". Add the time in smaller text.
- Say "Restore", not "Revert" or "Roll back".
- Say what restore does before and after: "Restores as a new version", "Version 3 is still in History".
- If checkpoints (saved copies you can go back to) keep only the AI's changes, say so: "Checkpoints save the AI's changes, not yours."

## Accessibility

- The list is a list of buttons, each named with its number and ask: "Version 2, Make it warmer".
- Announce "Previewing version 2" when a preview opens, and "Version 2 restored as version 4" after Restore.
- Restore is a real button, reachable by keyboard, at least 44 px.
- Mark the current version with text ("Now"), not only colour.

## On each device

- Phone: History opens as a full sheet over the document. Tapping a version opens a full-width preview with Restore at the top.
- Tablet: As on desktop: the list sits beside the document.
- Desktop: History sits beside the document, so people can click through versions and see each one in place. Show changes can mark what moved between 2 versions.

## Do not use this pattern when

- The output is a short chat answer - versions under the answer are enough. (Use Regenerate, edit and branches instead.)
- People need to judge each small change before it lands. (Use Draft mode and review instead.)
- People need a record of what an agent did in the world, like emails sent. Those cannot be restored. (Use Activity log and undo instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/version-history (AX Patterns, CC BY 4.0)
