import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/data/infrastructure-reseaux";

export function FaqList({ faq }: { faq: FaqEntry[] }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {faq.map((entry) => (
        <details key={entry.question} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-base font-bold text-foreground [&::-webkit-details-marker]:hidden">
            <h3>{entry.question}</h3>
            <ChevronDown
              className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.answer}</p>
        </details>
      ))}
    </div>
  );
}
