import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Car,
  Check,
  ExternalLink,
  Hammer,
  Hotel,
  MessageCircle,
  Utensils,
} from 'lucide-react';
import { AGENCY_CONFIG, type DemoCategory } from '../config/agencyConfig';
import { buildInstagramWhatsAppUrl } from '../utils/pricing';
import { BrandMark } from './BrandMark';
import { DemosSection } from './DemosSection';

interface InstagramPageProps {
  onNavigate: (to: string) => void;
}

const SEGMENT_ICONS: Record<DemoCategory, React.ReactNode> = {
  restaurante: <Utensils className="w-5 h-5 text-copper shrink-0" aria-hidden="true" />,
  hotel: <Hotel className="w-5 h-5 text-copper shrink-0" aria-hidden="true" />,
  'lava-jato': <Car className="w-5 h-5 text-copper shrink-0" aria-hidden="true" />,
  marcenaria: <Hammer className="w-5 h-5 text-copper shrink-0" aria-hidden="true" />,
};

export const InstagramPage: React.FC<InstagramPageProps> = ({ onNavigate }) => {
  const [selectedSegment, setSelectedSegment] = useState<DemoCategory | null>(null);
  const [demoSteps, setDemoSteps] = useState<Record<DemoCategory, 'form' | 'preview'>>({
    restaurante: 'form',
    hotel: 'form',
    'lava-jato': 'form',
    marcenaria: 'form',
  });

  const bio = AGENCY_CONFIG.instagramBio;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChooseSegment = (category: DemoCategory) => {
    setSelectedSegment(category);
    setDemoSteps((prev) => ({ ...prev, [category]: 'form' }));
    requestAnimationFrame(() => {
      scrollToSection('instagram-demo');
    });
  };

  const handleStepChange = (category: DemoCategory, step: 'form' | 'preview') => {
    setDemoSteps((prev) => ({ ...prev, [category]: step }));
  };

  const handleLinkNavigate = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(to);
  };

  const whatsAppHref = buildInstagramWhatsAppUrl(selectedSegment);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      {/* Compact minimal header for mobile bio visitors */}
      <header className="bg-ivory border-b border-ivory-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkNavigate(e, '/')}
            aria-label="Agência Prumo — página inicial"
            className="shrink-0"
          >
            <BrandMark />
          </a>

          <a
            href="/#pacotes"
            onClick={(e) => handleLinkNavigate(e, '/#pacotes')}
            className="text-xs sm:text-sm font-medium text-petrol-deep hover:text-copper hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-1.5"
          >
            Ver serviços e preços
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. First Screen */}
        <section className="pt-6 pb-10 sm:pt-12 sm:pb-14 border-b border-ivory-border bg-ivory">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-[1.75rem] sm:text-4xl font-semibold text-petrol-deep leading-[1.14] tracking-tight text-balance mb-3 sm:mb-4 max-w-2xl">
              {bio.heroTitle}
            </h1>

            <p className="text-[15px] sm:text-lg text-slate-body leading-snug sm:leading-relaxed max-w-2xl mb-5 sm:mb-7">
              {bio.heroSubtitle}
            </p>

            <button
              type="button"
              onClick={() => scrollToSection('segmentos')}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors cursor-pointer"
            >
              <span>{bio.heroPrimaryCta}</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <ul className="mt-6 pt-5 border-t border-ivory-border grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 text-xs sm:text-sm text-petrol-deep font-medium">
              {bio.moments.map((moment) => (
                <li key={moment} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-copper shrink-0" aria-hidden="true" />
                  <span>{moment}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. Segment Choice */}
        <section
          id="segmentos"
          className="scroll-mt-4 py-10 sm:py-14 border-b border-ivory-border bg-ivory-warm/45"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-6 sm:mb-8">
              <p className="text-xs sm:text-sm font-medium text-copper mb-1.5">
                Demonstração prática
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-petrol-deep tracking-tight">
                {bio.segmentsTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-body mt-2 leading-relaxed">
                {bio.segmentsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bio.segments.map((segment) => {
                const isSelected = selectedSegment === segment.category;
                return (
                  <article
                    key={segment.category}
                    data-testid={`ig-segment-${segment.category}`}
                    className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isSelected
                        ? 'border-petrol-deep bg-white ring-2 ring-petrol-deep/20'
                        : 'border-ivory-border bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-2.5">
                        {SEGMENT_ICONS[segment.category]}
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-petrol-deep leading-snug">
                          {segment.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-body leading-relaxed">
                        {segment.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChooseSegment(segment.category)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 min-h-[44px] rounded-lg font-semibold text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-petrol-deep text-ivory hover:bg-petrol'
                          : 'bg-copper text-ivory hover:bg-copper-dark'
                      }`}
                    >
                      <span>{segment.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active interactive demo rendered directly without duplicate segment selector */}
        {selectedSegment && (
          <div id="instagram-demo" className="scroll-mt-4">
            <div className="bg-ivory pt-8 px-4 sm:px-6 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-copper">
                  Exemplo interativo selecionado
                </p>
                <p className="text-sm text-slate-body">
                  Preencha abaixo e veja como a mensagem chega ao WhatsApp da empresa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('segmentos')}
                className="text-xs sm:text-sm font-semibold text-petrol-deep hover:text-copper underline underline-offset-4 cursor-pointer py-2"
              >
                Trocar segmento
              </button>
            </div>

            <DemosSection
              activeTab={selectedSegment}
              onTabChange={setSelectedSegment}
              steps={demoSteps}
              onStepChange={handleStepChange}
              hideHeader
              hideTabSelector
              sectionId="instagram-demo-panel"
            />
          </div>
        )}

        {/* 3. Where Prumo helps more */}
        <section className="py-12 sm:py-16 border-b border-ivory-border bg-ivory">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-petrol-deep tracking-tight mb-6 sm:mb-8">
              {bio.moreHelpTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {bio.moreHelpBlocks.map((block) => (
                <article
                  key={block.title}
                  className="rounded-xl border border-ivory-border bg-white p-5 space-y-2.5"
                >
                  <h3 className="font-display text-lg font-semibold text-petrol-deep leading-snug">
                    {block.title}
                  </h3>
                  <p className="text-sm text-slate-body leading-relaxed">
                    {block.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Final Conversion */}
        <section className="py-12 sm:py-16 bg-petrol-deep text-ivory">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ivory tracking-tight text-balance">
              {bio.finalCtaTitle}
            </h2>

            {selectedSegment && (
              <p className="text-sm text-ivory/85">
                A mensagem já vai indicar o exemplo de{' '}
                <strong className="font-semibold text-copper-soft">
                  {bio.segments.find((s) => s.category === selectedSegment)?.title}
                </strong>
                .
              </p>
            )}

            <div className="flex flex-col items-center gap-3 pt-1">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="instagram-whatsapp-cta"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-4 min-h-[50px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{bio.finalCtaButton}</span>
                <ExternalLink className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
              </a>

              <a
                href="/#pacotes"
                onClick={(e) => handleLinkNavigate(e, '/#pacotes')}
                className="text-sm font-medium text-ivory/85 hover:text-ivory underline underline-offset-4 py-2"
              >
                {bio.finalSecondaryLink}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-petrol-deep border-t border-ivory/15 text-ivory/70 py-5 px-4 sm:px-6 text-xs text-center">
        {AGENCY_CONFIG.brand.name} · Atendimento com {AGENCY_CONFIG.brand.attendant} · WhatsApp{' '}
        {AGENCY_CONFIG.brand.whatsappDisplay}
      </footer>
    </div>
  );
};
