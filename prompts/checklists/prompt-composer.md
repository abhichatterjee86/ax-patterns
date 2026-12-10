# Prompt composer - review checklist

A box that grows with the ask and keeps its tools within reach.

## Every state is designed

- [ ] Empty: A short hint, the tools on the left, the mic and a greyed Send on the right.
- [ ] Focused: The box lifts slightly. On a phone the keyboard opens.
- [ ] Typing: Words appear. Send turns on with the first character.
- [ ] Grows: The box grows to about 6 lines, then scrolls inside itself.
- [ ] File added: The file appears as a chip with its name, size and an x to remove it.
- [ ] Ready: Send is fully on. Enter sends on desktop. On a phone, only the button does.
- [ ] Sent: The box clears into the conversation and Send becomes Stop.

## Every part is there

- [ ] Tools button - Files, images and modes in 1 place, so the box stays clean.
- [ ] The input - Grows with the ask up to about 6 lines, then scrolls inside itself.
- [ ] Context chip - Shows what is attached - name and size - and lets people remove it.
- [ ] Mode chip - Says how the AI will work in plain words, not a model name.
- [ ] Voice - Speaking is 1 tap away, for when typing is slow.
- [ ] Send - Off until there is something to send. Becomes Stop while the AI works.

## Do

- [ ] The box grows, so people can read and fix what they wrote before sending.
- [ ] Send is clearly off until there is something to send.

## Wording

- [ ] Make the hint an invitation, not an instruction: "Ask anything" or "What should we work on?" - never "Enter your prompt".
- [ ] Name modes by what they do - "Fast", "Thinking", "Research" - not by model names people have to learn.
- [ ] Show the file name and size on the chip, so people can see they attached the right thing.
- [ ] Keep the hint short enough that it never wraps on a phone.

## Accessibility

- [ ] The input is a real textarea with a visible label, or an aria-label (a name only screen readers hear), like "Message".
- [ ] Send and the tools button are real buttons with names. The disabled Send uses aria-disabled (a tag that tells a screen reader it is off), so it can still be found.
- [ ] Announce attached files and errors in a polite status region (the part of the page a screen reader announces on its own): "tickets.csv attached".
- [ ] Never send on Enter on a phone - people use Return for new lines and lose half-written asks.
- [ ] Keep focus in the input after sending, so a follow-up can be typed at once.

Source: https://axpatterns.design/patterns/prompt-composer (AX Patterns, CC BY 4.0)
