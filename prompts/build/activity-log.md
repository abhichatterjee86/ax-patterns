Build the "Activity log and undo" AI interaction pattern into my product.

What it does: Record every action an agent took, and let people undo the ones they can.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Report - The person sees: A header with the count, the time span and how long undo works. Then 1 line per action. The AI: Idle. When: when the task ends. Screen reader says: "Task complete".
2. Find it - The person sees: Each line has a time, a past-tense verb and the target. Steps that only read something say "Nothing changed". The AI: Idle.
3. Undo - The person sees: The person taps Undo on 1 line. Lines that can't be undone say so, and offer a fix instead. The AI: Reverses that 1 action. When: on tap.
4. Undone - The person sees: The line is struck through, "Undone by you", and a new line records the undo. The AI: Idle. When: about 1 s. Screen reader says: "Action undone".

## The parts it needs

- Header: How many actions, when, and how long undo works.
- 1 line per action: Time, past-tense verb and target. Steps that only read something are listed too, marked "Nothing changed".
- Undo: On each line that can be reversed. Undoes that line only.
- Can't undo: Said in words on lines that can't be reversed, like a sent email.

## Rules

- Do: 1 line per action, each with its own undo.
- Avoid: "Undo all" throws away the 2 changes he wanted to keep, and still can't unsend the email.
- Do: Says it can't be undone and offers the next best thing.
- Avoid: An Undo that can't really unsend the email. People think it's fixed when it isn't.

## Wording

- Write each line as a past-tense verb and its target: "Declined Design review with Ama".
- Say how long undo works, once, in the header: "Undo works for 24 hours".
- For actions that can't be reversed, say so: "Sent · can't undo". Offer a fix if there is one.
- Record the undo as a new line, starting with "You": "You accepted Design review again".

## Accessibility

- Mark the log up as an ordered list, oldest first, with the time in each item's text.
- Each Undo button names its action: "Undo: Declined Design review with Ama".
- Announce "Action undone" politely after an undo, and keep focus on that line.
- Struck-through text also says "Undone by you" in words, for people who can't see the line.

## On each device

- Phone: The log sits in the thread under the result, newest action last. Each Undo is a 44 px target at the end of its line.
- Tablet: As on desktop.
- Desktop: The chat on the left, the log in a pane on the right. Times sit in a fixed column so the eye can scan them.

## Do not use this pattern when

- The action can't be undone and matters - ask before it, not only log after it. (Use Approval gate instead.)
- The agent only reads and answers. There is nothing to undo - show its steps instead. (Use Thinking and processing steps instead.)
- People want to go back to a whole earlier version of 1 document. (Use Version history and checkpoints instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/activity-log (AX Patterns, CC BY 4.0)
