Build the "Long-running tasks and notifications" AI interaction pattern into my product.

What it does: Let people leave a long task and be told when it is done.
The moment: Wait - "Is it still working?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asks - The person sees: Her ask in the chat. The AI: Plans the work. When: 0 s.
2. Says how long - The person sees: "This takes about 10 minutes. It keeps going if you close the app." A Notify me switch is on. Start. The AI: Waits for Start. When: before it starts.
3. Running - The person sees: "Searching supplier sites · 4 of 10", a bar, "You can leave", and Stop. The AI: Works in the cloud (on a server, not on her phone). When: minutes. Screen reader says: "Research started. About 10 minutes".
4. She leaves - The person sees: Another app. A small live status at the top: "Research · 6 of 10". The AI: Keeps working.
5. Told - The person sees: A notification: "Supplier research is ready" with the result in 1 line - or "needs you" with the question. The AI: Done, or paused for 1 answer. When: when it ends or needs her. Screen reader says: "Supplier research is ready".
6. Opens - The person sees: The result, "Done in 9 min", with the table - or the question with Allow once and Skip this site. The AI: Idle, or goes on after her answer. When: on tap.
7. No notice - The person sees: Without a notification she comes back by chance at 11:40: "Waiting for you since 9:51 - 2 hours". The AI: Stuck, or long done. When: hours later.

## The parts it needs

- Name and time: "Supplier research · about 10 min". A time people can plan around.
- Live progress: "4 of 10", with a bar. Real progress, so a glance says how far it got.
- Leave and be told: Says leaving is safe and that a notification will come when it ends or needs her.
- Stop: Always there while it runs. Stopping says what was kept.

## Rules

- Do: Names the task and its state, with the result in 1 line. She knows before she taps.
- Avoid: "An update" could mean done, failed or waiting. She has to open the app to find out.
- Do: A question is news too. The notification asks it, so the task waits minutes, not hours.
- Avoid: The task stopped for 1 answer and told no one. 2 hours were lost.

## Wording

- Give the time before it starts, as people would say it: "about 10 minutes".
- Say plainly that leaving is safe: "It keeps going if you close the app."
- Title the notification with the task and its state: "Supplier research is ready", "Supplier research needs you". Put the result or the question in the body.
- Send 1 notification when it ends or needs an answer - not 1 per step.

## Accessibility

- Announce the start with the time: "Research started. About 10 minutes".
- Tapping the notification opens the result or the question. Focus lands on its title, not at the top of the chat.
- Progress has a text count ("4 of 10") as well as a bar.
- Never rely on sound alone. The notification text and the chat both carry the news.

## On each device

- Phone: The phone starts the task, follows it and answers it. The work runs in the cloud. A notification, also on the lock screen, opens straight to the result or the question.
- Tablet: As on the phone.
- Desktop: The task keeps running in its tab or a task list. A system notification appears when it ends, and the result shows next to the chat.

## Do not use this pattern when

- The answer comes within about 10 seconds. People will wait for it. (Use Specific loading messages instead.)
- People want to watch each step and step in. (Use Watch mode and takeover instead.)
- The task should run again and again on a schedule. (Use Scheduled and background agents instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/long-running-tasks (AX Patterns, CC BY 4.0)
