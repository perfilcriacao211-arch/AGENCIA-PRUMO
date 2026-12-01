import {
  AGENCY_CONFIG,
  type BillingMode,
  type DemoCategory,
  type PackageConfig,
  type PackageId,
  type StandaloneServiceConfig,
  type StandaloneServiceId,
} from '../config/agencyConfig';

export interface SelectionState {
  selectedPackageId: PackageId | null;
  selectedServiceIds: StandaloneServiceId[];
}

export interface CustomerFormData {
  name: string;
  company: string;
  industry: string;
  city: string;
  notes: string;
}

export interface SelectedItemSummary {
  id: string;
  name: string;
  priceCents: number;
  billingMode: BillingMode;
  kind: 'package' | 'service';
}

export interface TotalsSummary {
  oneTimeCents: number;
  monthlyCents: number;
  showAdBudgetNotice: boolean;
  items: SelectedItemSummary[];
}

export const INITIAL_SELECTION_STATE: SelectionState = {
  selectedPackageId: null,
  selectedServiceIds: [],
};

export const INITIAL_CUSTOMER_FORM: CustomerFormData = {
  name: '',
  company: '',
  industry: '',
  city: '',
  notes: '',
};

export function formatBRL(cents: number): string {
  const safeCents = Number.isFinite(cents) ? Math.round(cents) : 0;
  const isNegative = safeCents < 0;
  const absCents = Math.abs(safeCents);
  const integerPart = Math.floor(absCents / 100);
  const decimalPart = String(absCents % 100).padStart(2, '0');
  const formattedInt = integerPart
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${isNegative ? '-' : ''}R$ ${formattedInt},${decimalPart}`;
}

export function getPackageById(id: PackageId | null): PackageConfig | undefined {
  if (!id) return undefined;
  return AGENCY_CONFIG.packages.find((pkg) => pkg.id === id);
}

export function getServiceById(id: StandaloneServiceId): StandaloneServiceConfig | undefined {
  return AGENCY_CONFIG.standaloneServices.find((srv) => srv.id === id);
}

export function isServiceIncludedInPackage(
  state: SelectionState,
  serviceId: StandaloneServiceId
): boolean {
  if (serviceId !== 'perfil-em-dia') return false;
  const pkg = getPackageById(state.selectedPackageId);
  return Boolean(pkg?.includesProfileReview);
}

export function selectPackage(
  state: SelectionState,
  packageId: PackageId | null
): { state: SelectionState; notice: string | null } {
  if (packageId === null || state.selectedPackageId === packageId) {
    // Clicking the already-selected package or passing null deselects it
    const nextPackageId = state.selectedPackageId === packageId ? null : packageId;
    return {
      state: {
        ...state,
        selectedPackageId: nextPackageId,
      },
      notice: null,
    };
  }

  const targetPkg = getPackageById(packageId);
  if (!targetPkg) {
    return { state, notice: null };
  }

  const hadPerfilEmDia = state.selectedServiceIds.includes('perfil-em-dia');
  const nextServiceIds = targetPkg.includesProfileReview
    ? state.selectedServiceIds.filter((id) => id !== 'perfil-em-dia')
    : state.selectedServiceIds;

  const notice =
    targetPkg.includesProfileReview && hadPerfilEmDia
      ? `O serviço Perfil em Dia já está incluído no pacote ${targetPkg.name}, por isso a cobrança avulsa de ${formatBRL(59000)} foi removida.`
      : null;

  return {
    state: {
      selectedPackageId: packageId,
      selectedServiceIds: nextServiceIds,
    },
    notice,
  };
}

export function toggleStandaloneService(
  state: SelectionState,
  serviceId: StandaloneServiceId
): { state: SelectionState; notice: string | null } {
  if (isServiceIncludedInPackage(state, serviceId)) {
    const pkg = getPackageById(state.selectedPackageId);
    return {
      state,
      notice: `O Perfil em Dia já está incluído no pacote ${pkg?.name ?? 'selecionado'}.`,
    };
  }

  const exists = state.selectedServiceIds.includes(serviceId);
  const nextServiceIds = exists
    ? state.selectedServiceIds.filter((id) => id !== serviceId)
    : [...state.selectedServiceIds, serviceId];

  return {
    state: {
      ...state,
      selectedServiceIds: nextServiceIds,
    },
    notice: null,
  };
}

export function removeSelectedItem(
  state: SelectionState,
  kind: 'package' | 'service',
  id: string
): SelectionState {
  if (kind === 'package' && state.selectedPackageId === id) {
    return {
      ...state,
      selectedPackageId: null,
    };
  }
  if (kind === 'service') {
    return {
      ...state,
      selectedServiceIds: state.selectedServiceIds.filter((sId) => sId !== id),
    };
  }
  return state;
}

export function canOfferPresencaLocalUpgrade(state: SelectionState): {
  eligible: boolean;
  currentTotalCents: number;
  targetPriceCents: number;
  savingsCents: number;
} {
  const vitrine = getPackageById('vitrine-digital');
  const perfil = getServiceById('perfil-em-dia');
  const presenca = getPackageById('presenca-local');

  if (!vitrine || !perfil || !presenca) {
    return { eligible: false, currentTotalCents: 0, targetPriceCents: 0, savingsCents: 0 };
  }

  const eligible =
    state.selectedPackageId === 'vitrine-digital' &&
    state.selectedServiceIds.includes('perfil-em-dia');

  const currentTotalCents = vitrine.priceCents + perfil.priceCents;
  const targetPriceCents = presenca.priceCents;
  const savingsCents = currentTotalCents - targetPriceCents;

  return {
    eligible,
    currentTotalCents,
    targetPriceCents,
    savingsCents,
  };
}

export function upgradeToPresencaLocal(state: SelectionState): SelectionState {
  const { eligible } = canOfferPresencaLocalUpgrade(state);
  if (!eligible) return state;

  return {
    selectedPackageId: 'presenca-local',
    selectedServiceIds: state.selectedServiceIds.filter((id) => id !== 'perfil-em-dia'),
  };
}

export function clearSelection(): SelectionState {
  return {
    selectedPackageId: null,
    selectedServiceIds: [],
  };
}

export function calculateTotals(state: SelectionState): TotalsSummary {
  const items: SelectedItemSummary[] = [];
  let oneTimeCents = 0;
  let monthlyCents = 0;

  const pkg = getPackageById(state.selectedPackageId);
  if (pkg) {
    items.push({
      id: pkg.id,
      name: pkg.name,
      priceCents: pkg.priceCents,
      billingMode: pkg.billingMode,
      kind: 'package',
    });
    if (pkg.billingMode === 'unico') {
      oneTimeCents += pkg.priceCents;
    } else {
      monthlyCents += pkg.priceCents;
    }
  }

  // Deduplicate and respect inclusion rule
  const seen = new Set<StandaloneServiceId>();
  for (const serviceId of state.selectedServiceIds) {
    if (seen.has(serviceId)) continue;
    seen.add(serviceId);
    if (isServiceIncludedInPackage(state, serviceId)) continue;

    const srv = getServiceById(serviceId);
    if (!srv) continue;

    items.push({
      id: srv.id,
      name: srv.name,
      priceCents: srv.priceCents,
      billingMode: srv.billingMode,
      kind: 'service',
    });

    if (srv.billingMode === 'unico') {
      oneTimeCents += srv.priceCents;
    } else {
      monthlyCents += srv.priceCents;
    }
  }

  return {
    oneTimeCents,
    monthlyCents,
    showAdBudgetNotice: state.selectedPackageId === 'captacao-local',
    items,
  };
}

export function buildProposalWhatsAppMessage(
  state: SelectionState,
  customer: CustomerFormData
): string {
  const totals = calculateTotals(state);
  if (totals.items.length === 0) {
    return AGENCY_CONFIG.generalWhatsAppMessage;
  }

  const lines: string[] = [
    `Olá, ${AGENCY_CONFIG.brand.attendant}! Vim pelo site da ${AGENCY_CONFIG.brand.name} e gostaria de uma proposta.`,
  ];

  const optionalFields: string[] = [];
  if (customer.name.trim()) optionalFields.push(`Nome: ${customer.name.trim()}`);
  if (customer.company.trim()) optionalFields.push(`Empresa: ${customer.company.trim()}`);
  if (customer.industry.trim()) optionalFields.push(`Ramo: ${customer.industry.trim()}`);
  if (customer.city.trim()) optionalFields.push(`Cidade: ${customer.city.trim()}`);
  if (customer.notes.trim()) optionalFields.push(`Observação: ${customer.notes.trim()}`);

  if (optionalFields.length > 0) {
    lines.push('');
    lines.push(...optionalFields);
  }

  lines.push('');
  lines.push('Serviços escolhidos:');
  for (const item of totals.items) {
    const formattedPrice = formatBRL(item.priceCents);
    if (item.billingMode === 'unico') {
      lines.push(`• ${item.name} — ${formattedPrice} | pagamento único`);
    } else {
      lines.push(`• ${item.name} — ${formattedPrice}/mês`);
    }
  }

  lines.push('');
  if (totals.oneTimeCents > 0) {
    lines.push(`Total em pagamento único: ${formatBRL(totals.oneTimeCents)}`);
  }
  if (totals.monthlyCents > 0) {
    lines.push(`Mensalidade: ${formatBRL(totals.monthlyCents)}/mês`);
  }
  if (totals.showAdBudgetNotice) {
    lines.push(`Observação de mídia: ${AGENCY_CONFIG.adBudgetNotice}`);
  }

  lines.push('');
  lines.push('Quero combinar os próximos passos.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `${AGENCY_CONFIG.brand.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDemoWhatsAppMessage(demoCategory: DemoCategory): string {
  const topic = AGENCY_CONFIG.demos.whatsAppTopics[demoCategory];
  return `Olá, ${AGENCY_CONFIG.brand.attendant}! Vi a demonstração de ${topic} da ${AGENCY_CONFIG.brand.name} e quero entender como aplicar essa solução no meu negócio.`;
}

export function buildDemoWhatsAppUrl(demoCategory: DemoCategory): string {
  return buildWhatsAppUrl(buildDemoWhatsAppMessage(demoCategory));
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(AGENCY_CONFIG.generalWhatsAppMessage);
}

export function buildInstagramWhatsAppMessage(selectedSegment?: DemoCategory | null): string {
  if (!selectedSegment) {
    return AGENCY_CONFIG.instagramBio.defaultWhatsAppMessage;
  }

  const segment = AGENCY_CONFIG.instagramBio.segments.find(
    (item) => item.category === selectedSegment
  );
  if (!segment) {
    return AGENCY_CONFIG.instagramBio.defaultWhatsAppMessage;
  }

  return `Olá! Vim pelo Instagram, vi o exemplo de ${segment.whatsappSegmentLabel} e queria ver como a Prumo pode ajudar meu negócio.`;
}

export function buildInstagramWhatsAppUrl(selectedSegment?: DemoCategory | null): string {
  return buildWhatsAppUrl(buildInstagramWhatsAppMessage(selectedSegment));
}
