import { useState, type ReactNode } from "react";

interface AccordionItem {
  question: string;
  answer: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className = "" }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={["divide-y divide-ink/10", className].join(" ")}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-display text-lg text-ink">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={[
                  "shrink-0 text-xl text-gold transition-transform duration-300",
                  isOpen ? "rotate-45" : "",
                ].join(" ")}
              >
                +
              </span>
            </button>
            <div
              className={[
                "grid overflow-hidden transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
            >
              <div className="min-h-0 text-ink-soft">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
