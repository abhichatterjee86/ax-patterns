Build the "Proactive nudges" AI interaction pattern into my product.

What it does: Let the AI offer help at the right moment, and make it easy to say no.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Working - The person sees: Only the work. The AI watches for 1 clear signal - here, length. The AI: Watching.
2. A pause - The person sees: The person stops typing. Nothing appears yet. The AI: Waits about 1 s. When: after typing stops.
3. The nudge - The person sees: 1 small card below the work: why now, 1 offer, yes, not now, stop these tips. The AI: Waits for an answer, or none. When: at a pause. Screen reader says: "Suggestion: shorten this email".
4. Answer - The person sees: 1 tap either way. Ignoring it is also an answer - it fades when typing starts again. The AI: Idle. When: on tap.
5. Doing it - The person sees: "Shortening to 5 lines", in place. The AI: Writes.
6. Recorded - The person sees: "Shortened to 5 lines · Undo", or "Not now · I won't suggest this again for this email". The AI: Idle. When: when done. Screen reader says: "Email shortened, or Suggestion dismissed".

## The parts it needs

- Why now: The fact that triggered it: "This email is 412 words."
- 1 specific offer: What it will do, with a number: shorten to 5 lines.
- Accept: Names the action. Does it in place, with Undo after.
- Not now: 1 tap. The nudge does not come back for this piece of work.
- Stop these tips: Turns this kind of nudge off for good, without a trip to settings.

## Rules

- Do: Waits for a pause, and sits below the work.
- Avoid: Same offer, but it arrives mid-sentence and covers the text. People lose their place.
- Do: Says why it is showing and what it will do.
- Avoid: A vague offer that is a sales pitch in disguise. People learn to close every nudge without reading.

## Wording

- Start with the fact that triggered it: "This email is 412 words."
- Make 1 offer, as a question with a number: "Shorten it to 5 lines?"
- Use "Not now" to refuse, and "Stop these tips" to turn it off. Never "No, I like long emails".
- Record the answer in the past tense: "Shortened to 5 lines · Undo".

## Accessibility

- Announce the nudge once through a live region (the part of the page a screen reader announces on its own), without interrupting: "Suggestion: shorten this email". Never move focus to it.
- Make it reachable as the next item after the text field, and dismissable with Escape.
- Do not hide it on a timer while a screen reader user may still be reaching it. Hide it when typing starts.
- Buttons are at least 44 px on touch screens, and name the action: Shorten, Not now.

## On each device

- Phone: The nudge is 1 line above the keyboard with 1 action and an X. Never a pop-up over the text being typed.
- Tablet: As on desktop.
- Desktop: A small card under the text or in the margin. It never takes focus, and it goes away when typing starts again.

## Do not use this pattern when

- People are in the middle of typing or a task with a deadline - wait, or offer it when they ask. (Use Inline action on selection instead.)
- The offer is general, like "Need help?" - show example asks instead. (Use Suggested prompts instead.)
- The AI would act, not just offer - ask first, before acting. (Use Approval gate instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/proactive-nudges (AX Patterns, CC BY 4.0)
