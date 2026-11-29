import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { buildGeneralWhatsAppUrl } from '../utils/pricing';

const NAV_LINKS = [
  { href: '#demonstracoes', label: 'Demonstrações' },
  { href: '#pacotes', label: 'Pacotes' },
  { href: '#servicos-avulsos', label: 'Serviços avulsos' },
  { href: '#contato', label: 'Contato' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-ivory-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#inicio"
          aria-label="Agência Prumo — voltar ao início"
          className="shrink-0"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-body"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-petrol-deep hover:underline underline-offset-4 decoration-copper transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-ivory bg-petrol-deep hover:bg-petrol rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Falar com Allan
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-ivory-border text-petrol-deep hover:bg-ivory-warm transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu móvel"
          className="md:hidden border-t border-ivory-border bg-ivory px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-3 text-base font-medium text-petrol-deep hover:bg-ivory-warm rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-ivory-border">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-ivory bg-petrol-deep hover:bg-petrol rounded-lg transition-colors"
            >
              Falar com Allan
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
