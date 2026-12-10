# Approval gate - review checklist

Before an agent does something it cannot undo, show it and ask for a yes.

## Every state is designed

- [ ] Asked: The ask.
- [ ] Working: Safe steps run without asking - finding, reading, drafting.
- [ ] Asks first: The agent pauses: "Waiting for you", what it will do, to whom, and whether it can be undone.
- [ ] Opens 1: Preview on a row opens the real email (or the file names) under it. Nothing is sent by opening it.
- [ ] Unticks 1: The person unticks an item. The question and the button count again: "Send 2 emails?". The rest stays ready.
- [ ] Edits first: Edit first opens the draft in place to change it. The button becomes "Save and send 3".
- [ ] Answer: The person approves what is ticked, saves the edit and approves, or declines.
- [ ] Doing it: The action runs, with its name: "Sending 3 emails".
- [ ] Recorded: A past-tense line stays in the chat and names what was left out: "Approved · 2 emails sent · Hart & Co skipped", "Approved with edits · 3 emails sent" or "Declined · nothing was sent".

## Every part is there

- [ ] Paused status - "Waiting for you" - the agent has stopped and will not go on alone.
- [ ] Exactly what - The action and its targets, in full, with the real count: "Send 3 emails?". The count follows the ticks.
- [ ] Can it be undone - 1 line on the consequence, in amber when it cannot be undone.
- [ ] Approve - Names the action and counts what is ticked - "Send 2 emails" - so a tap is a clear choice, not a reflex.
- [ ] Decline - Always there. Declining skips this step and nothing runs.
- [ ] A tick on each item - Every item of a batch starts ticked. Unticking 1 leaves it out without cancelling the rest.
- [ ] Preview - Opens the real thing under its row - the email's subject and words, or the file names - before anything happens.
- [ ] Edit first - Opens the draft in place to change it. Nothing runs until the edit is saved.

## Do

- [ ] Each item has a tick. Leaving 1 out keeps the rest, and the button counts again.
- [ ] Says what, to whom, and that it is final. The button names the action.
- [ ] Safe steps run on their own. The gate appears only before the step that cannot be undone.

## Wording

- [ ] Ask as a question with the real numbers: "Send 3 emails?", "Move 42 files to Archive?".
- [ ] Name the action on the approve button. Not "OK", "Continue" or "Yes".
- [ ] Count what is ticked, in the question and on the button: "Send 2 emails?", "Send 2 emails". Never "Send selected".
- [ ] Say whether it can be undone, in 1 line, before the buttons.
- [ ] Record the answer in the past tense, with no end punctuation, and name what was left out: "Approved · 2 emails sent · Hart & Co skipped", "Declined · nothing was sent".

## Accessibility

- [ ] Announce "Needs your approval" in the polite status region (the part of the page a screen reader reads out on its own, without interrupting) when the gate appears.
- [ ] Do not steal focus. Make the gate the next stop for the Tab key, and reachable from a notification.
- [ ] Approve and decline are real buttons, at least 44 px, with the action in their names.
- [ ] Each tick is a real checkbox labelled with its item ("Hart & Co, £640"). When 1 changes, announce the new count politely: "2 of 3 selected".
- [ ] Preview is a button with aria-expanded that controls the region under its row. Opening it does not move focus.
- [ ] Never pre-select approve for actions that cannot be undone, and never accept on Enter by default.

Source: https://axpatterns.design/patterns/approval-gate (AX Patterns, CC BY 4.0)
