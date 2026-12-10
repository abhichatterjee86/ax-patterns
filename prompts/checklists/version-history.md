# Version history and checkpoints - review checklist

Keep every version the AI made, and let people go back to any of them.

## Every state is designed

- [ ] Version 1: The first draft, labelled v1.
- [ ] New version: Each change the AI makes is a new version number. The old one is kept.
- [ ] History: A list, newest first: version number, the ask that made it, and "Now" on the current one.
- [ ] Preview: The old version shows in place, with "Previewing version 2" and Restore. Nothing has changed yet.
- [ ] Restored: The old version comes back as a new version. Every version stays in the list.
- [ ] No history: Only the latest version. Anything the AI removed has to be written again.

## Every part is there

- [ ] Version list - Every version, newest first. A restore never removes anything from it.
- [ ] What made it - The ask behind each version, so people find the one they want by what they asked.
- [ ] Now - Marks the version people are looking at in the document.
- [ ] Preview - "Previewing version 2" - the old version shows in place before anything changes.
- [ ] Restore - Brings the old version back as a new version. Safe to try.

## Do

- [ ] Each version names the ask that made it. People find the right one at a glance.
- [ ] Restore adds a new version. People can go back to version 3 if they change their mind.

## Wording

- [ ] Label each version with the ask that made it: "Make it shorter". Add the time in smaller text.
- [ ] Say "Restore", not "Revert" or "Roll back".
- [ ] Say what restore does before and after: "Restores as a new version", "Version 3 is still in History".
- [ ] If checkpoints (saved copies you can go back to) keep only the AI's changes, say so: "Checkpoints save the AI's changes, not yours."

## Accessibility

- [ ] The list is a list of buttons, each named with its number and ask: "Version 2, Make it warmer".
- [ ] Announce "Previewing version 2" when a preview opens, and "Version 2 restored as version 4" after Restore.
- [ ] Restore is a real button, reachable by keyboard, at least 44 px.
- [ ] Mark the current version with text ("Now"), not only colour.

Source: https://axpatterns.design/patterns/version-history (AX Patterns, CC BY 4.0)
