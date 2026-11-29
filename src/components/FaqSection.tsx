import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(AGENCY_CONFIG.faqs[0].id);

  return (
    <section id="duvidas" className="py-14 sm:py-20 border-b border-ivory-border bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-medium text-copper mb-2">Dúvidas frequentes</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-petrol-deep tracking-tight">
            Respostas diretas antes de falar com a gente
          </h2>
        </div>

        <div className="divide-y divide-ivory-border border-y border-ivory-border">
          {AGENCY_CONFIG.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[56px]"
                >
                  <span className="font-semibold text-petrol-deep text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-copper shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-5 pr-8 text-sm sm:text-base text-slate-body leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
