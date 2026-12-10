Build the "Disclaimer" AI interaction pattern into my product.

What it does: Say what the AI may get wrong, once, in the right place, in plain words.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The question. The AI: Starts. When: 0 s.
2. Pop-up (avoid) - The person sees: A pop-up before every answer. People tap I understand without reading. The AI: Waits. When: every time. Screen reader says: "Dialog: AI can make mistakes".
3. Answer - The person sees: The answer streams in (it arrives word by word). The quiet line under the composer (the box people type in) is always there. The AI: Writes. Screen reader says: "Generating a response".
4. Caveat - The person sees: For high-stakes topics only: 1 line in amber at the end of the answer, about this answer, with a next step. The AI: Writes. When: end of the answer.
5. Done - The person sees: The caveat stays with the answer, so it is there when people come back or share it. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Caveat in the answer: About this answer and this topic, in 1 line, in amber. Only when the stakes are high.
- Next step: Where to check or get help. A warning with no next step only worries people.
- Quiet line: 1 short, general line under the composer. Always there, never in the way.

## Rules

- Do: About this answer, where people are reading, with what differs.
- Avoid: The same grey line under every answer. After a day, people stop seeing it.
- Do: Gives a next step people can take.
- Avoid: A pop-up before every answer. People tap through it without reading and learn to ignore it.

## Wording

- Say what may be wrong and why: "Deposit rules differ by city and state." Not only "AI can make mistakes".
- Give 1 next step: "Find free tenant help near you", "Check with your pharmacist".
- Keep the quiet line under 8 words: "AI can make mistakes. Check important info."
- Write it for people, not for lawyers. Put the legal text behind a link.

## Accessibility

- Do not rely on amber alone. Start the caveat with a warning icon that has a text name, like "Caution".
- Keep the caveat inside the answer's text, so it is read in order with the answer.
- The quiet line must pass 4.5:1 contrast (the colour difference between text and background), even though it is quiet.
- Never trap keyboard focus (so people cannot tab out) in a pop-up that blocks every answer. If a 1-time notice is needed, people dismiss it once and never see it again.

## On each device

- Phone: The caveat is part of the answer, so it scrolls with it. The quiet line under the composer may wrap to 2 lines - keep it short.
- Tablet: As on desktop.
- Desktop: The quiet line sits centred under the composer. The caveat sits at the end of the answer, with its link.

## Do not use this pattern when

- People need to know which content the AI made, not what it may get wrong. (Use AI label and disclosure instead.)
- The AI cannot or should not answer at all - say so, and offer a way on. (Use Error, refusal and limits instead.)
- People need to see how sure the AI is about each part. (Use Confidence display instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/disclaimer (AX Patterns, CC BY 4.0)
