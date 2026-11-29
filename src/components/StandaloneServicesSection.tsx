import React from 'react';
import { Check, Plus } from 'lucide-react';
import { AGENCY_CONFIG, type StandaloneServiceId } from '../config/agencyConfig';
import {
  formatBRL,
  isServiceIncludedInPackage,
  type SelectionState,
} from '../utils/pricing';

interface StandaloneServicesSectionProps {
  selection: SelectionState;
  onToggleService: (serviceId: StandaloneServiceId) => void;
}

export const StandaloneServicesSection: React.FC<StandaloneServicesSectionProps> = ({
  selection,
  onToggleService,
}) => {
  return (
    <section id="servicos-avulsos" className="scroll-mt-20 py-14 sm:py-20 border-b border-ivory-border bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-copper mb-2">Serviços avulsos</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-petrol-deep tracking-tight text-balance">
            Contrate apenas o que o seu negócio precisa agora
          </h2>
          <p className="text-base text-slate-body mt-3 leading-relaxed">
            Todos os serviços abaixo podem ser combinados com um pacote ou contratados individualmente, sem precisar fechar um plano mensal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {AGENCY_CONFIG.standaloneServices.map((service) => {
            const included = isServiceIncludedInPackage(selection, service.id);
            const selected = selection.selectedServiceIds.includes(service.id);

            return (
              <article
                key={service.id}
                data-testid={`service-card-${service.id}`}
                className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                  included
                    ? 'border-copper/50 bg-copper-soft/50'
                    : selected
                      ? 'border-petrol-deep bg-ivory-warm ring-1 ring-petrol-deep'
                      : 'border-ivory-border bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-muted mb-2">
                    <span>
                      {service.subtitle ? service.subtitle : service.billingLabel}
                    </span>
                    {service.subtitle && (
                      <span>{service.billingLabel}</span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-semibold text-petrol-deep leading-snug">
                    {service.name}
                  </h3>

                  <div className="mt-2.5 mb-3 flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-bold text-petrol-deep tabular-nums">
                      {formatBRL(service.priceCents)}
                    </span>
                    <span className="text-xs text-slate-muted">
                      {service.billingMode === 'mensal' ? '/mês' : 'pagamento único'}
                    </span>
                  </div>

                  <p className="text-sm text-slate-body leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-ivory-border">
                  {included ? (
                    <div
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-petrol-deep/10 text-petrol-deep text-sm font-semibold flex items-center justify-center gap-2"
                      aria-label={`${service.name}: incluído no pacote selecionado`}
                    >
                      <Check className="w-4 h-4 text-copper shrink-0" aria-hidden="true" />
                      <span>Incluído no pacote</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      aria-pressed={selected}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-petrol-deep text-ivory hover:bg-petrol'
                          : 'border border-petrol-deep text-petrol-deep hover:bg-petrol-deep hover:text-ivory'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Adicionado (remover)</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Adicionar à solicitação</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
