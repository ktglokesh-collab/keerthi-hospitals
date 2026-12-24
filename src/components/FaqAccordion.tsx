'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#d9e1eb] rounded-2xl border border-[#d9e1eb] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#f8fafc]"
            >
              <span className="text-base font-semibold text-[#0d1b2a]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#5a6c82] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0a66a6]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#3b4c61]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
