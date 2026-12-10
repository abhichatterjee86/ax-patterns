Build the "Escalation and human handoff" AI interaction pattern into my product.

What it does: Hand over to a person cleanly when the AI should not go on.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The problem. The AI: Reads it. When: 0 s.
2. AI tries - The person sees: The assistant, marked AI, finds what it can: 2 payments, 4 minutes apart. The AI: Answers. Screen reader says: "Generating a response".
3. Can't go on - The person sees: The person asks for a human. Or the AI says what it can't do and offers a person: "Shall I pass this to them?" The AI: Stops trying. When: as soon as it knows.
4. Handoff - The person sees: Who it goes to, that it is a person, the wait, and what they will see. The AI: Hands over the chat and a short summary. Screen reader says: "Connecting you to a person".
5. Person joins - The person sees: A clear change of voice: "Otieno · Billing team". The first message uses the facts. The AI: Silent. When: after the wait. Screen reader says: "Otieno from Billing joined".
6. Solved - The person sees: What the person did, in 1 past-tense line. The AI: Silent.

## The parts it needs

- Where it goes: The team, and that it is a person. While waiting, the wait time.
- What they will see: The facts the AI found, and the chat so far. The person can check it is right.
- Who is talking: The person's name and team, clearly not the AI.
- First message: Uses the facts, so the person never repeats the story.
- AI label: The assistant is marked AI from the start.

## Rules

- Do: Says who, how long, and what is passed on.
- Avoid: "An agent" could be another bot. No wait time, and no sign the story goes with her.
- Do: The AI says what it can't do and offers a person straight away.
- Avoid: The AI loops. The person has to guess the magic words to reach a human.

## Wording

- Say what the AI can't do, then offer a person: "I can't refund payments. A person in Billing can."
- Name the team and say it is a person: "Passing you to Billing - a person will reply here."
- Give the wait in minutes or place in line, not "shortly".
- The human's first message uses the facts already found, so it is clear they read them.

## Accessibility

- Announce "Connecting you to a person" and then who joined, in the polite status region (the part of the page a screen reader reads out on its own, without interrupting).
- Name every speaker in text, not only with an avatar or colour.
- Keep focus in the composer (the box where people type) through the handoff, so people can keep typing.
- Don't time people out while they wait. If the chat must close, say so and offer another way.

## On each device

- Phone: The handoff happens in the same thread. The person can leave the app - the reply arrives as a notification, with the chat kept.
- Tablet: As on the phone.
- Desktop: As on the phone. If the wait is long, offer another way in the same card - "Email me when Billing replies".

## Do not use this pattern when

- The AI only needs 1 more detail to go on. Ask 1 clear question instead.
- The AI can do it, but the action is risky. Ask the person for a yes instead. (Use Approval gate instead.)
- Nobody is on hand to pick it up. Don't promise a person - say what they can do next. (Use Error, refusal and limits instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/escalation (AX Patterns, CC BY 4.0)
