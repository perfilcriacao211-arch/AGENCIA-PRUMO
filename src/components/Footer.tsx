import React from 'react';
import { MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import { buildGeneralWhatsAppUrl } from '../utils/pricing';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-petrol-deep text-ivory py-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-ivory/15">
          <div className="space-y-2">
            <BrandMark tone="light" />
            <p className="text-sm text-ivory/80 max-w-md">
              Marketing local para restaurantes, hotéis, lojas, oficinas, lava-jatos e prestadores de serviço.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-sm">
            <a href="#demonstracoes" className="text-ivory/85 hover:text-ivory transition-colors">
              Demonstrações
            </a>
            <a href="#pacotes" className="text-ivory/85 hover:text-ivory transition-colors">
              Pacotes
            </a>
            <a href="#servicos-avulsos" className="text-ivory/85 hover:text-ivory transition-colors">
              Serviços avulsos
            </a>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {AGENCY_CONFIG.brand.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ivory/65">
          <span>
            {AGENCY_CONFIG.brand.name} · Atendimento com {AGENCY_CONFIG.brand.attendant}
          </span>
          <span>
            Valores de referência conforme proposta vigente. Sem cobrança automática pelo site.
          </span>
        </div>
      </div>
    </footer>
  );
};
