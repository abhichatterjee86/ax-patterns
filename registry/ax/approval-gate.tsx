"use client";

import * as React from "react";

/*
  Approval gate - AX Patterns (https://axpatterns.design/patterns/approval-gate)
  Before an agent does something it cannot undo, show it and ask for a yes.

  - The question and the approve button count what is ticked ("Send 2 emails").
  - Every item starts ticked; unticking 1 keeps the rest.
  - Preview opens the real thing under its row. Nothing runs by opening it.
  - Approve is never pre-selected and never fires on Enter by default.
  - The answer stays as a past-tense record.
*/

export type ApprovalItem = {
  id: string;
  /* the target, in full: "Lumen Studio · £1,200" */
  label: string;
  /* the real thing that will be sent or changed */
  preview?: React.ReactNode;
};

export type ApprovalGateProps = {
  items: ApprovalItem[];
  /* names the action with the real count: (n) => `Send ${n} emails` */
  action: (count: number) => string;
  /* past tense for the record: (n) => `${n} emails sent` */
  done: (count: number) => string;
  /* 1 line on the consequence: "Emails can't be unsent." */
  consequence?: string;
  /* shows the consequence in amber */
  irreversible?: boolean;
  declineLabel?: string;
  declinedRecord?: string;
  onApprove: (ids: string[]) => void | Promise<void>;
  onDecline: () => void;
  /* shows "Edit first"; open your own editor from here */
  onEdit?: () => void;
  className?: string;
};

type Phase = "asking" | "running" | "approved" | "declined";

const button =
  "inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

export function ApprovalGate({
  items,
  action,
  done,
  consequence,
  irreversible = false,
  declineLabel = "Don't do it",
  declinedRecord = "Declined · nothing was done",
  onApprove,
  onDecline,
  onEdit,
  className,
}: ApprovalGateProps) {
  const uid = React.useId();
  const [ticked, setTicked] = React.useState<string[]>(() => items.map((i) => i.id));
  const [open, setOpen] = React.useState<string | null>(null);
  const [phase, setPhase] = React.useState<Phase>("asking");
  const [said, setSaid] = React.useState("Needs your approval");

  const count = ticked.length;
  const skipped = items.filter((i) => !ticked.includes(i.id));

  function toggle(id: string) {
    setTicked((now) => {
      const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
      setSaid(`${next.length} of ${items.length} selected`);
      return next;
    });
  }

  async function approve() {
    setPhase("running");
    await onApprove(items.filter((i) => ticked.includes(i.id)).map((i) => i.id));
    setPhase("approved");
    setSaid("Done");
  }

  function decline() {
    setPhase("declined");
    setSaid("Skipped");
    onDecline();
  }

  const status = (
    <span role="status" aria-live="polite" className="sr-only">
      {said}
    </span>
  );

  if (phase === "approved" || phase === "declined") {
    const record =
      phase === "declined"
        ? declinedRecord
        : [
            "Approved",
            done(count),
            ...skipped.map((s) => `${s.label.split(" · ")[0]} skipped`),
          ].join(" · ");
    return (
      <p className={["text-sm text-muted-foreground", className].filter(Boolean).join(" ")}>
        {record}
        {status}
      </p>
    );
  }

  return (
    <section
      aria-labelledby={`${uid}-q`}
      className={["bg-card text-card-foreground shadow-sm rounded-lg border p-4", className]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
        {phase === "running" ? "Working" : "Waiting for you"}
      </p>
      <h3 id={`${uid}-q`} className="text-base mt-1 font-semibold">
        {phase === "running" ? `${action(count)}…` : `${action(count)}?`}
      </h3>

      <ul className="mt-3 divide-y rounded-md border">
        {items.map((item) => {
          const isOpen = open === item.id;
          return (
            <li key={item.id}>
              <div className="flex items-center gap-3 px-3">
                <label className="min-h-11 text-sm flex flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    className="accent-primary size-4"
                    checked={ticked.includes(item.id)}
                    disabled={phase === "running"}
                    onChange={() => toggle(item.id)}
                  />
                  <span
                    className={ticked.includes(item.id) ? "" : "text-muted-foreground line-through"}
                  >
                    {item.label}
                  </span>
                </label>
                {item.preview && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-${item.id}`}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    className="min-h-11 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md px-2 underline-offset-4 outline-none hover:underline focus-visible:ring-2"
                  >
                    {isOpen ? "Hide" : "Preview"}
                  </button>
                )}
              </div>
              {item.preview && (
                <div
                  id={`${uid}-${item.id}`}
                  role="region"
                  aria-label={`Preview: ${item.label}`}
                  hidden={!isOpen}
                  className="bg-muted/50 text-sm border-t px-3 py-3"
                >
                  {item.preview}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {consequence && (
        <p
          className={[
            "text-sm mt-3",
            irreversible ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground",
          ].join(" ")}
        >
          {consequence}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={approve}
          disabled={count === 0 || phase === "running"}
          className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}
        >
          {action(count)}
        </button>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            disabled={phase === "running"}
            className={`${button} bg-background hover:bg-accent hover:text-accent-foreground border`}
          >
            Edit first
          </button>
        )}
        <button
          type="button"
          onClick={decline}
          disabled={phase === "running"}
          className={`${button} hover:bg-accent hover:text-accent-foreground`}
        >
          {declineLabel}
        </button>
      </div>
      {status}
    </section>
  );
}
