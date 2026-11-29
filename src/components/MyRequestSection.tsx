import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
  Trash2,
  X,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  buildGeneralWhatsAppUrl,
  buildProposalWhatsAppMessage,
  buildWhatsAppUrl,
  calculateTotals,
  canOfferPresencaLocalUpgrade,
  formatBRL,
  type CustomerFormData,
  type SelectionState,
} from '../utils/pricing';

interface MyRequestSectionProps {
  selection: SelectionState;
  customer: CustomerFormData;
  notice: string | null;
  onDismissNotice: () => void;
  onCustomerChange: (next: CustomerFormData) => void;
  onRemoveItem: (kind: 'package' | 'service', id: string) => void;
  onUpgradeToPresencaLocal: () => void;
  onClearSelection: () => void;
}

export const MyRequestSection: React.FC<MyRequestSectionProps> = ({
  selection,
  customer,
  notice,
  onDismissNotice,
  onCustomerChange,
  onRemoveItem,
  onUpgradeToPresencaLocal,
  onClearSelection,
}) => {
  const [copied, setCopied] = useState(false);

  const totals = calculateTotals(selection);
  const upgradeOffer = canOfferPresencaLocalUpgrade(selection);
  const hasSelection = totals.items.length > 0;

  const whatsAppMessage = buildProposalWhatsAppMessage(selection, customer);
  const whatsAppUrl = hasSelection
    ? buildWhatsAppUrl(whatsAppMessage)
    : buildGeneralWhatsAppUrl();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback via textarea if clipboard permission is blocked
      const el = document.createElement('textarea');
      el.value = whatsAppMessage;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const updateField = (field: keyof CustomerFormData, value: string) => {
    onCustomerChange({
      ...customer,
      [field]: value,
    });
  };

  return (
    <section
      id="minha-solicitacao"
      className="scroll-mt-20 py-14 sm:py-20 border-b border-ivory-border bg-ivory-warm/50"
    >
      <div id="contato" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-medium text-copper mb-2">
            Minha solicitação · Fale com Allan
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-petrol-deep tracking-tight text-balance">
            Revise os itens e envie seu pedido de proposta pelo WhatsApp
          </h2>
          <p className="text-base text-slate-body mt-3 leading-relaxed">
            Sem cobrança no site. Você confere o valor total e abre a conversa pronta pelo WhatsApp {AGENCY_CONFIG.brand.whatsappDisplay}.
          </p>
        </div>

        {notice && (
          <div
            role="status"
            data-testid="selection-notice"
            className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-copper/40 bg-copper-soft px-4 py-3.5 text-sm text-petrol-deep"
          >
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-copper shrink-0 mt-0.5" aria-hidden="true" />
              <span>{notice}</span>
            </div>
            <button
              type="button"
              onClick={onDismissNotice}
              aria-label="Fechar aviso"
              className="p-1 text-petrol-deep hover:text-copper cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {upgradeOffer.eligible && (
          <div
            data-testid="upgrade-offer-banner"
            className="mb-6 rounded-xl border-2 border-copper bg-petrol-deep text-ivory p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-copper-soft">
                Economia disponível na sua seleção
              </p>
              <p className="text-base sm:text-lg font-semibold text-ivory">
                Vitrine Digital + Perfil em Dia somam {formatBRL(upgradeOffer.currentTotalCents)}.
              </p>
              <p className="text-sm text-ivory/85">
                Trocando pelo pacote Presença Local, você leva os dois serviços por{' '}
                <strong className="font-semibold text-ivory tabular-nums">
                  {formatBRL(upgradeOffer.targetPriceCents)}
                </strong>{' '}
                e economiza{' '}
                <strong className="font-semibold text-copper-soft tabular-nums">
                  {formatBRL(upgradeOffer.savingsCents)}
                </strong>
                .
              </p>
            </div>

            <button
              type="button"
              onClick={onUpgradeToPresencaLocal}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Trocar para Presença Local (-{formatBRL(upgradeOffer.savingsCents)})</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selected items & totals */}
          <div className="lg:col-span-6 rounded-xl border border-ivory-border bg-white p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-ivory-border">
              <h3 className="font-display text-xl font-semibold text-petrol-deep">
                Itens selecionados
              </h3>
              {hasSelection && (
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-muted hover:text-petrol-deep py-1.5 px-2.5 rounded-md hover:bg-ivory-warm transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpar seleção</span>
                </button>
              )}
            </div>

            {!hasSelection ? (
              <div className="py-6 space-y-3" data-testid="empty-selection-state">
                <p className="text-base font-medium text-petrol-deep">
                  Nenhum pacote ou serviço selecionado ainda.
                </p>
                <p className="text-sm text-slate-body leading-relaxed">
                  Escolha um pacote principal ou adicione serviços avulsos acima para calcular o investimento. Se preferir, fale direto com {AGENCY_CONFIG.brand.attendant} para receber uma orientação rápida.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-ivory-border" data-testid="selected-items-list">
                {totals.items.map((item) => (
                  <li
                    key={`${item.kind}-${item.id}`}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-petrol-deep text-sm sm:text-base">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-muted mt-0.5">
                        {item.kind === 'package' ? 'Pacote principal' : 'Serviço avulso'} ·{' '}
                        {item.billingMode === 'unico' ? 'pagamento único' : 'mensalidade'}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-semibold text-petrol-deep text-sm sm:text-base tabular-nums whitespace-nowrap">
                        {formatBRL(item.priceCents)}
                        {item.billingMode === 'mensal' ? '/mês' : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.kind, item.id)}
                        aria-label={`Remover ${item.name}`}
                        className="w-10 h-10 rounded-lg border border-ivory-border hover:bg-ivory-warm flex items-center justify-center text-slate-muted hover:text-petrol-deep transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Totals breakdown */}
            {hasSelection && (
              <div className="pt-4 border-t border-ivory-border space-y-2.5" data-testid="totals-summary">
                {totals.oneTimeCents > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-body">
                      Pagamento único
                    </span>
                    <span
                      className="font-display text-xl font-bold text-petrol-deep tabular-nums"
                      data-testid="total-onetime"
                    >
                      {formatBRL(totals.oneTimeCents)}
                    </span>
                  </div>
                )}

                {totals.monthlyCents > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-body">
                      Mensalidade
                    </span>
                    <span
                      className="font-display text-xl font-bold text-petrol-deep tabular-nums"
                      data-testid="total-monthly"
                    >
                      {formatBRL(totals.monthlyCents)}/mês
                    </span>
                  </div>
                )}

                {totals.showAdBudgetNotice && (
                  <p
                    data-testid="ad-budget-notice"
                    className="mt-2 p-3 rounded-lg bg-ivory-warm text-xs text-slate-body flex items-start gap-2"
                  >
                    <Info className="w-4 h-4 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{AGENCY_CONFIG.adBudgetNotice}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Optional customer fields + WhatsApp & copy actions */}
          <div className="lg:col-span-6 rounded-xl border border-ivory-border bg-white p-5 sm:p-7 space-y-5">
            <div className="pb-4 border-b border-ivory-border">
              <h3 className="font-display text-xl font-semibold text-petrol-deep">
                Seus dados (todos opcionais)
              </h3>
              <p className="text-sm text-slate-body mt-1">
                Preencha só o que quiser incluir na mensagem. Você pode enviar direto sem preencher nada.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="req-name"
                  className="block text-xs font-medium text-slate-body mb-1"
                >
                  Seu nome
                </label>
                <input
                  id="req-name"
                  type="text"
                  value={customer.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Ex.: Carlos Eduardo"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/40 text-sm text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="req-company"
                  className="block text-xs font-medium text-slate-body mb-1"
                >
                  Empresa
                </label>
                <input
                  id="req-company"
                  type="text"
                  value={customer.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Ex.: Pizzaria Central"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/40 text-sm text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="req-industry"
                  className="block text-xs font-medium text-slate-body mb-1"
                >
                  Ramo
                </label>
                <input
                  id="req-industry"
                  type="text"
                  value={customer.industry}
                  onChange={(e) => updateField('industry', e.target.value)}
                  placeholder="Ex.: Restaurante, hotel, oficina"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/40 text-sm text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="req-city"
                  className="block text-xs font-medium text-slate-body mb-1"
                >
                  Cidade
                </label>
                <input
                  id="req-city"
                  type="text"
                  value={customer.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Ex.: Campo Grande/MS"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/40 text-sm text-ink"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="req-notes"
                  className="block text-xs font-medium text-slate-body mb-1"
                >
                  Observação
                </label>
                <textarea
                  id="req-notes"
                  rows={2}
                  value={customer.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Ex.: Quero melhorar pedidos pelo celular"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory/40 text-sm text-ink"
                />
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-submit-link"
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 min-h-[50px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {hasSelection
                    ? 'Enviar solicitação pelo WhatsApp'
                    : 'Fale com Allan'}
                </span>
                <ExternalLink className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
              </a>

              {hasSelection && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] rounded-lg border border-petrol-deep text-petrol-deep hover:bg-ivory-warm font-semibold text-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-copper shrink-0" aria-hidden="true" />
                      <span>Solicitação copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copiar solicitação</span>
                    </>
                  )}
                </button>
              )}

              <p className="text-xs text-slate-muted text-center">
                Pedido de proposta sem cobrança no site · WhatsApp {AGENCY_CONFIG.brand.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
