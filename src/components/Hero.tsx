import React from 'react';
import { ArrowDownRight, ArrowRight, Play } from 'lucide-react';
import { AGENCY_CONFIG, type DemoCategory } from '../config/agencyConfig';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  onOpenDemos: () => void;
  onSelectDemoShortcut: (category: DemoCategory) => void;
}

const SEGMENT_SHORTCUTS: {
  category: DemoCategory;
  title: string;
  subtitle: string;
}[] = [
  {
    category: 'restaurante',
    title: 'Restaurantes',
    subtitle: 'Cardápio e pedido',
  },
  {
    category: 'hotel',
    title: 'Hotéis e pousadas',
    subtitle: 'Consulta de reserva',
  },
  {
    category: 'lava-jato',
    title: 'Lava-jatos e oficinas',
    subtitle: 'Agendamento rápido',
  },
  {
    category: 'marcenaria',
    title: 'Lojas e serviços',
    subtitle: 'Orçamento organizado',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenDemos,
  onSelectDemoShortcut,
}) => {
  return (
    <section
      id="inicio"
      className="pt-5 pb-12 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-24 border-b border-ivory-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[2.85rem] font-semibold text-petrol-deep leading-[1.12] tracking-tight text-balance mb-3 sm:mb-5">
              {AGENCY_CONFIG.hero.title}
            </h1>

            <p className="text-[15px] sm:text-lg text-slate-body leading-snug sm:leading-relaxed max-w-2xl mb-4 sm:mb-7">
              {AGENCY_CONFIG.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={onOpenDemos}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-[15px] sm:text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                <span>{AGENCY_CONFIG.hero.primaryCta}</span>
              </button>

              <a
                href="#pacotes"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] rounded-lg border border-petrol-deep text-petrol-deep hover:bg-petrol-deep hover:text-ivory font-semibold text-[15px] sm:text-base transition-colors whitespace-nowrap"
              >
                <span>{AGENCY_CONFIG.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-ivory-border grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-sm text-slate-body">
              {SEGMENT_SHORTCUTS.map((shortcut) => (
                <button
                  key={shortcut.category}
                  type="button"
                  onClick={() => onSelectDemoShortcut(shortcut.category)}
                  data-testid={`hero-shortcut-${shortcut.category}`}
                  className="group text-left p-2.5 sm:p-3 rounded-lg border border-ivory-border bg-ivory-warm/50 hover:bg-ivory-warm hover:border-copper/60 transition-colors cursor-pointer flex flex-col justify-between gap-1 min-h-[64px]"
                >
                  <span className="flex items-center justify-between gap-1.5 font-semibold text-petrol-deep text-[13px] sm:text-sm leading-tight">
                    <span>{shortcut.title}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-copper shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-xs text-slate-muted leading-snug">
                    {shortcut.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <figure className="w-full rounded-xl overflow-hidden border border-ivory-border bg-ivory-warm flex flex-col">
              <div className="relative flex-1 min-h-[250px] sm:min-h-[320px]">
                <ImageWithFallback
                  src={AGENCY_CONFIG.hero.imageUrl}
                  alt={AGENCY_CONFIG.hero.imageAlt}
                  className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="px-4 py-3 bg-petrol-deep text-ivory text-xs sm:text-sm flex items-center justify-between gap-2">
                <span>Do Google para uma conversa clara no WhatsApp.</span>
                <span className="text-copper-soft font-medium whitespace-nowrap tabular-nums">
                  {AGENCY_CONFIG.brand.whatsappDisplay}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
