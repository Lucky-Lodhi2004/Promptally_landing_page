"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/site";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="text-center text-[32px] sm:text-[38px] font-black tracking-[-0.03em] text-[#16161a]">
        Questions about Promptally
      </h2>

      <div className="mt-10 space-y-1">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl transition-colors ${
                isOpen ? "bg-black/[0.035]" : "hover:bg-black/[0.03]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-[16px] font-bold text-[#16161a]">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#5a5a62] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#f28c28]" : ""
                  }`}
                />
              </button>
              <div
                id={`faq-panel-${idx}`}
                className={isOpen ? "px-5 pb-5 text-[15px] leading-relaxed text-[#5a5a62]" : "hidden"}
              >
                {item.a}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
