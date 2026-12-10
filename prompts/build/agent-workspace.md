Build the "Agent workspace and management" AI interaction pattern into my product.

What it does: Give people 1 place to see, start and manage the agents working for them.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Workspace - The person sees: A count by status, then 1 row per agent: name, what it is doing, time, status. The AI: Agents keep working. When: on open.
2. Needs you - The person sees: The agent waiting for a person sits first and says so in words. The AI: That agent is paused. When: while it waits. Screen reader says: "1 agent needs you".
3. Hunt for it - The person sees: With newest first, the waiting agent is at the bottom - on a phone, off the bottom of the screen. The AI: Still paused.
4. Open it - The person sees: The agent's work so far and its question. Pause and Stop are always there. The AI: Paused. When: on tap.
5. Answer - The person sees: The person approves. The row changes to Running. The AI: Resumes. When: on tap.
6. Back to list - The person sees: The count updates: "None need you". The AI: Agents keep working. Screen reader says: "Supplier check is running again".

## The parts it needs

- Count: How many agents are in each status, needs-you first.
- Status in words: Needs you, Stopped, Running, Done - with an icon, not colour alone.
- Needs you first: Agents waiting for a person sort to the top.
- What it is doing: A line of progress: "Step 3 of 5 · drafting reminders".
- New agent: Start an agent from the same place you manage them.

## Rules

- Do: Sorted by what needs a person. The waiting agent is the first thing seen.
- Avoid: Newest first. The agent that has waited longest sinks to the bottom.
- Do: Status in words and an icon. It reads the same in any colour.
- Avoid: A dot alone. Needs you and Stopped are both warm colours and look alike.

## Wording

- Name agents by their job, not a model name: "Invoice chaser", "Supplier check".
- Use the same 4 status words everywhere: "Needs you", "Stopped", "Running", "Done".
- Write progress as step and action: "Step 3 of 5 · drafting reminders".
- Say why an agent stopped, in 1 line: "Card declined at checkout".

## Accessibility

- Status is a word in each row's name, not only a colour or icon.
- Announce "1 agent needs you" politely when an agent starts waiting, not on every progress change.
- Each row is 1 link or button, at least 44 px tall, named by the agent and its status.
- When an agent opens beside the list, move focus to its heading, and back to the row on close.

## On each device

- Phone: A list, with agents that need you first. Opening 1 fills the screen, with a back link to the list. Waiting agents also send a notification.
- Tablet: As on desktop.
- Desktop: The list on the left, the open agent on the right. People can work down the list without losing their place.

## Do not use this pattern when

- People run 1 task at a time. Keep its status in the chat. (Use Long-running tasks and notifications instead.)
- The only thing to do is say yes to 1 action. Send the question to the person, not to a dashboard. (Use Approval gate instead.)
- Agents run on a timetable and people only want the results. (Use Scheduled and background agents instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/agent-workspace (AX Patterns, CC BY 4.0)
