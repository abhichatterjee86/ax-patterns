Build the "Approval gate" AI interaction pattern into my product.

What it does: Before an agent does something it cannot undo, show it and ask for a yes.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Starts work. When: 0 s.
2. Working - The person sees: Safe steps run without asking - finding, reading, drafting. The AI: Works. Screen reader says: "Working".
3. Asks first - The person sees: The agent pauses: "Waiting for you", what it will do, to whom, and whether it can be undone. The AI: Paused - does nothing until answered. When: before the action. Screen reader says: "Needs your approval".
4. Opens 1 - The person sees: Preview on a row opens the real email (or the file names) under it. Nothing is sent by opening it. The AI: Paused. When: on tap.
5. Unticks 1 - The person sees: The person unticks an item. The question and the button count again: "Send 2 emails?". The rest stays ready. The AI: Paused. When: on tap. Screen reader says: "2 of 3 selected".
6. Edits first - The person sees: Edit first opens the draft in place to change it. The button becomes "Save and send 3". The AI: Paused - waits for the saved edit. When: on tap. Screen reader says: "Editing".
7. Answer - The person sees: The person approves what is ticked, saves the edit and approves, or declines. The AI: Paused. When: on tap.
8. Doing it - The person sees: The action runs, with its name: "Sending 3 emails". The AI: Acts.
9. Recorded - The person sees: A past-tense line stays in the chat and names what was left out: "Approved · 2 emails sent · Hart & Co skipped", "Approved with edits · 3 emails sent" or "Declined · nothing was sent". The AI: Idle. When: when done. Screen reader says: "Done, or Skipped".

## The parts it needs

- Paused status: "Waiting for you" - the agent has stopped and will not go on alone.
- Exactly what: The action and its targets, in full, with the real count: "Send 3 emails?". The count follows the ticks.
- Can it be undone: 1 line on the consequence, in amber when it cannot be undone.
- Approve: Names the action and counts what is ticked - "Send 2 emails" - so a tap is a clear choice, not a reflex.
- Decline: Always there. Declining skips this step and nothing runs.
- A tick on each item: Every item of a batch starts ticked. Unticking 1 leaves it out without cancelling the rest.
- Preview: Opens the real thing under its row - the email's subject and words, or the file names - before anything happens.
- Edit first: Opens the draft in place to change it. Nothing runs until the edit is saved.

## Rules

- Do: Each item has a tick. Leaving 1 out keeps the rest, and the button counts again.
- Avoid: All or nothing. To skip 1 client, the person must cancel the whole run and start again.
- Do: Says what, to whom, and that it is final. The button names the action.
- Avoid: "Continue? OK" says nothing about what will happen. People tap it without reading.
- Do: Safe steps run on their own. The gate appears only before the step that cannot be undone.
- Avoid: A gate on every step. By the 4th, people approve without reading - including the 1 that matters.

## Wording

- Ask as a question with the real numbers: "Send 3 emails?", "Move 42 files to Archive?".
- Name the action on the approve button. Not "OK", "Continue" or "Yes".
- Count what is ticked, in the question and on the button: "Send 2 emails?", "Send 2 emails". Never "Send selected".
- Say whether it can be undone, in 1 line, before the buttons.
- Record the answer in the past tense, with no end punctuation, and name what was left out: "Approved · 2 emails sent · Hart & Co skipped", "Declined · nothing was sent".

## Accessibility

- Announce "Needs your approval" in the polite status region (the part of the page a screen reader reads out on its own, without interrupting) when the gate appears.
- Do not steal focus. Make the gate the next stop for the Tab key, and reachable from a notification.
- Approve and decline are real buttons, at least 44 px, with the action in their names.
- Each tick is a real checkbox labelled with its item ("Hart & Co, £640"). When 1 changes, announce the new count politely: "2 of 3 selected".
- Preview is a button with aria-expanded that controls the region under its row. Opening it does not move focus.
- Never pre-select approve for actions that cannot be undone, and never accept on Enter by default.

## On each device

- Phone: The gate sits at the bottom of the thread, by the thumb. Each row is a full-width tap target for its tick; Preview opens 1 item at a time. It can also arrive as a push notification when the agent works in the background.
- Tablet: As on the phone.
- Desktop: The gate sits in the thread above the composer. Each item's Preview opens the full email or command under its row; there is room to show 2 previews at once.

## Do not use this pattern when

- The step is safe and undoable, like reading or drafting. Asking every time trains people to approve without looking. (Use Autonomy dial instead.)
- People want to see the whole plan before anything starts. (Use Intent preview and plan instead.)
- People want to watch and step in while it works. (Use Watch mode and takeover instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/approval-gate (AX Patterns, CC BY 4.0)
