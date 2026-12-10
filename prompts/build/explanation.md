Build the "Explanation" AI interaction pattern into my product.

What it does: Say why the AI did this, in words a person can act on.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Checking - The person sees: "Checking" with dots on the new expense. The AI: Checks. When: 0-1 s. Screen reader says: "Checking your expense".
2. Flagged - The person sees: "Needs review" in amber, with a Why? button beside it. The AI: Done. When: when done. Screen reader says: "1 expense needs review".
3. Why - The person sees: Each reason with its numbers, the rule it comes from, and what to do next. The AI: - When: on tap. Screen reader says: "Explanation opened".
4. Acts - The person sees: People do what the explanation said - here, add a reason. The AI: -
5. Resolved - The person sees: The expense moves on, or - without a usable reason - comes back flagged again. The AI: - Screen reader says: "Sent for approval".

## The parts it needs

- The decision: "Needs review" - what the AI decided, in amber, in words.
- Why?: 1 tap from the decision. Always there when the AI decides something.
- Reasons: 2 or 3, in plain words, with the real numbers: KSh 4,200 against a KSh 3,000 limit.
- Where it comes from: The rule or data behind the reason, linked, so people can check it.
- What to do: The next step, and who makes the final decision.

## Rules

- Do: The reason, with the numbers and the rule. People know what is wrong.
- Avoid: A model score says how sure the AI is, not why. People cannot act on it.
- Do: Ends with what people can do, and who makes the final decision.
- Avoid: A reason with no way on. People feel judged by a machine and stop trusting it.

## Wording

- Start each reason with the fact, then the rule: "KSh 4,200 is over the KSh 3,000 limit."
- Use the person's numbers and names, not model terms like score, feature or weight.
- Give 2 or 3 reasons at most. Put the rest behind a link.
- End with the next step: "To send it, add a reason."

## Accessibility

- Name the button with the item: "Why does Taxi, KSh 4,200 need review?".
- Announce "Explanation opened", and move focus to the first reason.
- Write reasons as a real list, so screen readers say how many there are.
- Do not use amber alone for the decision - always say it in words.

## On each device

- Phone: Why? sits next to the flag. The explanation opens in place under the item, so the numbers and the fix are on 1 screen.
- Tablet: As on desktop.
- Desktop: Why? opens a popover (a small card that floats over the page) next to the item. Longer detail - the full rule, past cases - sits behind a link in the popover.

## Do not use this pattern when

- People want to see the AI's steps while it works, not the reason for a result. (Use Thinking and processing steps instead.)
- People need to check where facts came from. (Use Citations and sources instead.)
- People need to know how sure the AI is, more than why. (Use Confidence display instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/explanation (AX Patterns, CC BY 4.0)
