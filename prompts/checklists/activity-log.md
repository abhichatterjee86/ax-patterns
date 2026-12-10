# Activity log and undo - review checklist

Record every action an agent took, and let people undo the ones they can.

## Every state is designed

- [ ] Report: A header with the count, the time span and how long undo works. Then 1 line per action.
- [ ] Find it: Each line has a time, a past-tense verb and the target. Steps that only read something say "Nothing changed".
- [ ] Undo: The person taps Undo on 1 line. Lines that can't be undone say so, and offer a fix instead.
- [ ] Undone: The line is struck through, "Undone by you", and a new line records the undo.

## Every part is there

- [ ] Header - How many actions, when, and how long undo works.
- [ ] 1 line per action - Time, past-tense verb and target. Steps that only read something are listed too, marked "Nothing changed".
- [ ] Undo - On each line that can be reversed. Undoes that line only.
- [ ] Can't undo - Said in words on lines that can't be reversed, like a sent email.

## Do

- [ ] 1 line per action, each with its own undo.
- [ ] Says it can't be undone and offers the next best thing.

## Wording

- [ ] Write each line as a past-tense verb and its target: "Declined Design review with Ama".
- [ ] Say how long undo works, once, in the header: "Undo works for 24 hours".
- [ ] For actions that can't be reversed, say so: "Sent · can't undo". Offer a fix if there is one.
- [ ] Record the undo as a new line, starting with "You": "You accepted Design review again".

## Accessibility

- [ ] Mark the log up as an ordered list, oldest first, with the time in each item's text.
- [ ] Each Undo button names its action: "Undo: Declined Design review with Ama".
- [ ] Announce "Action undone" politely after an undo, and keep focus on that line.
- [ ] Struck-through text also says "Undone by you" in words, for people who can't see the line.

Source: https://axpatterns.design/patterns/activity-log (AX Patterns, CC BY 4.0)
