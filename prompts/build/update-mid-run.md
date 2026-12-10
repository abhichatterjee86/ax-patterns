Build the "Update mid-run" AI interaction pattern into my product.

What it does: Let people add to or correct the ask while the AI is still working.
The moment: Wait - "Is it still working?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asks - The person sees: Her ask in the chat. The AI: Starts work. When: 0 s.
2. Working - The person sees: "Checking venues · 3 of 12" with a bar. The composer (the box where she types) says "Add to the task", with Stop beside it. The AI: Works. When: minutes. Screen reader says: "Researching".
3. Types a change - The person sees: Her change in the composer. Update appears next to Stop. The AI: Keeps working.
4. Update sent - The person sees: Her message in the thread, "Added while working". In the work card: "Got it - only step-free venues. Keeping the 7 already checked." The AI: Takes it in without stopping. When: on tap. Screen reader says: "Update added to the task".
5. Uses it - The person sees: "Checking step-free access". The count keeps going from where it was. The AI: Works with the change.
6. Queued - The person sees: If it can't be used now: her message in a drawer (a small panel that slides open), "Queued · runs after this task", with Edit and Remove. The AI: Finishes the run first. When: on tap. Screen reader says: "Message queued".
7. Starts again - The person sees: The old way: "Sending stops the work". The count drops to 0 and 7 checked venues are lost. The AI: Starts over. When: on tap. Screen reader says: "Stopped. Starting again".
8. Answer - The person sees: 5 venues, marked "Includes your update · step-free only". The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- The update: Her message in the thread, marked "Added while working".
- Got it: 1 line that says what was taken in and what was kept.
- Progress that keeps going: The count carries on from where it was. Nothing resets.
- Stop: Still there. Updating and stopping are 2 different buttons.
- Add to the task: The composer's placeholder (the grey hint text in the box) while it works, so people know they can add to it.

## Rules

- Do: The change joins the running work. What was done is kept, and it says so.
- Avoid: The only way to add a detail is to stop. Minutes of work are thrown away.
- Do: If the update can't be used now, say so and show where it waits.
- Avoid: The message was sent mid-run and quietly ignored. The answer misses it.

## Wording

- Change the composer's placeholder while it works: "Add to the task".
- Name the button for what will happen: "Update" when it joins the work, "Queue" when it waits.
- Confirm in 1 line what was taken in and what was kept: "Got it - only step-free venues. Keeping the 7 already checked."
- Mark the answer: "Includes your update".

## Accessibility

- People can still move keyboard focus to the composer while the AI works. Stop and Update are separate buttons with their own names.
- Announce "Update added to the task" or "Message queued" when it is sent.
- Don't move focus to the work card when the update is taken in.
- Queued messages are a list people can reach by keyboard, with Edit and Remove on each.

## On each device

- Phone: The composer stays open while the AI works, with Stop and Update side by side, each at least 44 px. The update shows in the thread right under the ask.
- Tablet: As on the phone.
- Desktop: As on the phone. Enter sends the update into the running work; a second shortcut can queue it instead.

## Do not use this pattern when

- The answer takes a few seconds. Stopping and asking again costs little. (Use Stop generation instead.)
- The change throws out the whole ask. Start a new version instead. (Use Regenerate, edit and branches instead.)
- People should agree the plan before any work starts. (Use Intent preview and plan instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/update-mid-run (AX Patterns, CC BY 4.0)
