Build the "Quick actions" AI interaction pattern into my product.

What it does: 1-tap asks for the common jobs: summarise, rewrite, translate, explain.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Item with actions - The person sees: The thread, with Summarise, Draft a reply and Translate as chips under the subject. The AI: Idle. When: 0 s.
2. 1 tap - The person sees: The chip he tapped turns dark. A sheet opens at the bottom. The AI: Starts work on this thread. When: on tap.
3. Working - The person sees: "Summarising 14 replies" in the sheet. The AI: Reads the thread. When: 1-3 s. Screen reader says: "Summarising 14 replies".
4. Result - The person sees: "Summary of 14 replies" and 3 short points. A draft is marked "Not sent". The AI: Writes.
5. Next actions - The person sees: Copy and Draft a reply under a summary. Shorter and Review and send under a draft. The AI: Idle. When: when done. Screen reader says: "Done".

## The parts it needs

- Action chips: 2 to 4 named jobs, on the item they act on. 1 tap each.
- Result title: What it is and what it came from: "Summary of 14 replies".
- Result: Short and easy to scan. Points for a summary, a draft for a reply.
- Next actions: The likely next jobs, like Draft a reply. A draft is never sent by itself.

## Rules

- Do: Each action names the job in 1 or 2 words, right on the item.
- Avoid: 1 sparkle with no label. People can't tell what it does until they tap, so most never do.
- Do: The action makes a draft. Sending is still his own tap.
- Avoid: 1 tap wrote and sent a reply in his name. A quick action should never send.

## Wording

- Name each action with a plain verb: "Summarise", "Draft a reply", "Translate".
- Title the result with what it is and what it came from: "Summary of 14 replies".
- Say plainly when nothing went out: "Not sent".
- Show 2 to 4 actions. Put the rest behind More, not in the row.

## Accessibility

- Actions are real buttons with text labels. An icon alone is not enough.
- Announce the work and the end: "Summarising 14 replies", then "Done".
- Move focus to the result's title when it opens, and back to the action when it closes.
- On phones, each action is at least 44 px tall, with space between them.

## On each device

- Phone: 2 or 3 actions sit as chips under the subject, by the thumb. The result opens in a sheet at the bottom, with the thread still above it.
- Tablet: As on desktop in landscape, as on the phone in portrait.
- Desktop: The actions sit at the top of the item. The result opens in a side panel, so the original stays in view to check against.

## Do not use this pattern when

- The job is about 1 part of the item, like 1 sentence. (Use Inline action on selection instead.)
- The jobs vary too much to name in 1 or 2 words. (Use Prompt composer instead.)
- The action would send, post or delete something. That needs a check first. (Use Approval gate instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/quick-actions (AX Patterns, CC BY 4.0)
