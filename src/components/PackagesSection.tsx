import React from 'react';
import { Check, Info } from 'lucide-react';
import { AGENCY_CONFIG, type PackageId } from '../config/agencyConfig';
import { formatBRL } from '../utils/pricing';

interface PackagesSectionProps {
  selectedPackageId: PackageId | null;
  onSelectPackage: (packageId: PackageId) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  selectedPackageId,
  onSelectPackage,
}) => {
  return (
    <section id="pacotes" className="scroll-mt-20 py-14 sm:py-20 border-b border-ivory-border bg-ivory-warm/45">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-copper mb-2">Pacotes principais</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-petrol-deep tracking-tight text-balance">
            Escolha a estrutura certa para o momento da sua empresa
          </h2>
          <p className="text-base text-slate-body mt-3 leading-relaxed">
            Você pode começar por um pacote completo ou contratar somente serviços avulsos logo abaixo. Ao selecionar outro pacote, o anterior é substituído automaticamente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {AGENCY_CONFIG.packages.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isRecommended = Boolean(pkg.recommended);

            return (
              <article
                key={pkg.id}
                data-testid={`package-card-${pkg.id}`}
                className={`rounded-xl flex flex-col justify-between p-6 sm:p-7 transition-colors ${
                  isRecommended
                    ? 'bg-petrol-deep text-ivory border-2 border-copper'
                    : 'bg-white text-ink border border-ivory-border'
                } ${
                  isSelected && !isRecommended
                    ? 'ring-2 ring-petrol-deep'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[24px] mb-3">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isRecommended ? 'text-copper-soft' : 'text-copper'
                      }`}
                    >
                      {pkg.recommendedLabel ?? pkg.billingLabel}
                    </span>
                    {isSelected && (
                      <span
                        className={`text-xs font-semibold ${
                          isRecommended ? 'text-ivory' : 'text-petrol-deep'
                        }`}
                      >
                        Selecionado
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-2xl font-semibold tracking-tight ${
                      isRecommended ? 'text-ivory' : 'text-petrol-deep'
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  <div className="mt-4 pb-5 border-b border-current/15">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className={`font-display text-3xl sm:text-[2.1rem] font-bold tabular-nums ${
                          isRecommended ? 'text-ivory' : 'text-petrol-deep'
                        }`}
                      >
                        {formatBRL(pkg.priceCents)}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          isRecommended ? 'text-ivory/80' : 'text-slate-muted'
                        }`}
                      >
                        {pkg.billingMode === 'mensal' ? 'por mês' : 'pagamento único'}
                      </span>
                    </div>

                    {pkg.adBudgetNote && (
                      <p
                        className={`mt-3 text-xs leading-relaxed flex items-start gap-1.5 ${
                          isRecommended ? 'text-ivory/85' : 'text-slate-body'
                        }`}
                      >
                        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-copper" aria-hidden="true" />
                        <span>{pkg.adBudgetNote}</span>
                      </p>
                    )}
                  </div>

                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      isRecommended ? 'text-ivory/90' : 'text-slate-body'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5 text-copper"
                          aria-hidden="true"
                        />
                        <span className={isRecommended ? 'text-ivory/90' : 'text-slate-body'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-current/15">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    aria-pressed={isSelected}
                    className={`w-full px-5 py-3.5 min-h-[48px] rounded-lg font-semibold text-sm sm:text-base transition-colors cursor-pointer ${
                      isSelected
                        ? isRecommended
                          ? 'bg-ivory text-petrol-deep hover:bg-ivory-warm'
                          : 'bg-petrol-deep text-ivory hover:bg-petrol'
                        : isRecommended
                          ? 'bg-copper text-ivory hover:bg-copper-dark'
                          : 'border border-petrol-deep text-petrol-deep hover:bg-petrol-deep hover:text-ivory'
                    }`}
                  >
                    {isSelected ? 'Pacote selecionado (clique para remover)' : 'Selecionar pacote'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
