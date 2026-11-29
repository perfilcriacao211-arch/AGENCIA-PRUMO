import { AGENCY_CONFIG } from '../config/agencyConfig';
import { formatBRL } from './pricing';

export type DeliveryMode = 'entrega' | 'retirada';

export interface RestaurantOrderInput {
  quantities: Record<string, number>;
  notes: string;
  deliveryMode: DeliveryMode;
  customerName: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
}

export interface HotelInquiryInput {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface CarWashBookingInput {
  service: string;
  vehicleType: string;
  date: string;
  timeSlot: string;
}

export interface WoodworkingQuoteInput {
  furnitureType: string;
  description: string;
}

export function formatIsoDateBR(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function calculateRestaurantTotals(
  quantities: Record<string, number>,
  deliveryMode: DeliveryMode
): {
  subtotalCents: number;
  deliveryFeeCents: number;
  totalCents: number;
  itemCount: number;
} {
  let subtotalCents = 0;
  let itemCount = 0;

  for (const item of AGENCY_CONFIG.demos.restaurant.menu) {
    const qty = Math.max(0, Math.floor(quantities[item.id] ?? 0));
    if (qty > 0) {
      subtotalCents += item.priceCents * qty;
      itemCount += qty;
    }
  }

  const deliveryFeeCents =
    deliveryMode === 'entrega' && itemCount > 0
      ? AGENCY_CONFIG.demos.restaurant.deliveryFeeCents
      : 0;

  return {
    subtotalCents,
    deliveryFeeCents,
    totalCents: subtotalCents + deliveryFeeCents,
    itemCount,
  };
}

export function validateRestaurantOrder(input: RestaurantOrderInput): string | null {
  const { itemCount } = calculateRestaurantTotals(input.quantities, input.deliveryMode);
  if (itemCount === 0) {
    return 'Selecione pelo menos 1 item do cardápio para testar o pedido.';
  }
  if (!input.customerName.trim()) {
    return 'Informe um nome (pode ser fictício) para identificar o pedido.';
  }
  if (input.deliveryMode === 'entrega') {
    if (!input.street.trim() || !input.number.trim() || !input.neighborhood.trim()) {
      return 'Para entrega, preencha rua, número e bairro (pode usar dados de exemplo).';
    }
  }
  return null;
}

export function buildRestaurantPreviewMessage(input: RestaurantOrderInput): string {
  const totals = calculateRestaurantTotals(input.quantities, input.deliveryMode);
  const lines: string[] = [
    `*Pedido demonstrativo ${AGENCY_CONFIG.demos.restaurant.sampleOrderNumber}*`,
    `Estabelecimento: ${AGENCY_CONFIG.demos.restaurant.businessName}`,
    `Cliente: ${input.customerName.trim()}`,
    '',
    'Itens:',
  ];

  for (const item of AGENCY_CONFIG.demos.restaurant.menu) {
    const qty = Math.max(0, Math.floor(input.quantities[item.id] ?? 0));
    if (qty > 0) {
      lines.push(`• ${qty}x ${item.name} — ${formatBRL(item.priceCents * qty)}`);
    }
  }

  if (input.notes.trim()) {
    lines.push('');
    lines.push(`Observações: ${input.notes.trim()}`);
  }

  lines.push('');
  if (input.deliveryMode === 'entrega') {
    const addressParts = [
      `${input.street.trim()}, nº ${input.number.trim()}`,
      input.neighborhood.trim(),
    ];
    if (input.complement.trim()) {
      addressParts.push(input.complement.trim());
    }
    lines.push('Modalidade: Entrega');
    lines.push(`Endereço: ${addressParts.join(' — ')}`);
    lines.push(`Taxa de entrega: ${formatBRL(totals.deliveryFeeCents)}`);
  } else {
    lines.push('Modalidade: Retirada no balcão (sem taxa de entrega)');
  }

  lines.push(`Total do pedido: ${formatBRL(totals.totalCents)}`);
  lines.push('Pagamento: combinado diretamente com o restaurante pelo WhatsApp.');

  return lines.join('\n');
}

export function validateHotelInquiry(input: HotelInquiryInput): string | null {
  if (!input.checkIn || !input.checkOut) {
    return 'Escolha as datas de entrada e saída.';
  }
  if (input.checkOut <= input.checkIn) {
    return 'A data de saída deve ser posterior à data de entrada.';
  }
  if (input.guests < 1) {
    return 'Informe pelo menos 1 hóspede.';
  }
  return null;
}

export function buildHotelPreviewMessage(input: HotelInquiryInput): string {
  const room =
    AGENCY_CONFIG.demos.hotel.rooms.find((r) => r.id === input.roomId) ??
    AGENCY_CONFIG.demos.hotel.rooms[0];

  return [
    '*Consulta de disponibilidade (Demonstração)*',
    `Hospedagem: ${AGENCY_CONFIG.demos.hotel.businessName}`,
    `Quarto de interesse: ${room.name}`,
    `Entrada: ${formatIsoDateBR(input.checkIn)}`,
    `Saída: ${formatIsoDateBR(input.checkOut)}`,
    `Hóspedes: ${input.guests} ${input.guests === 1 ? 'pessoa' : 'pessoas'}`,
    '',
    'Mensagem enviada para consulta. A confirmação de vaga e valores é feita pela recepção.',
  ].join('\n');
}

export function validateCarWashBooking(input: CarWashBookingInput): string | null {
  if (!input.service || !input.vehicleType || !input.date || !input.timeSlot) {
    return 'Selecione o serviço, o tipo de veículo, o dia e o horário desejado.';
  }
  return null;
}

export function buildCarWashPreviewMessage(input: CarWashBookingInput): string {
  return [
    '*Solicitação de horário (Demonstração)*',
    `Unidade: ${AGENCY_CONFIG.demos.carWash.businessName}`,
    `Serviço: ${input.service}`,
    `Veículo: ${input.vehicleType}`,
    `Dia desejado: ${formatIsoDateBR(input.date)}`,
    `Horário desejado: ${input.timeSlot}`,
    '',
    'A equipe recebe este resumo e confirma a disponibilidade do box pelo WhatsApp.',
  ].join('\n');
}

export function validateWoodworkingQuote(input: WoodworkingQuoteInput): string | null {
  if (!input.furnitureType) {
    return 'Escolha o tipo de móvel desejado.';
  }
  if (input.description.trim().length < 5) {
    return 'Descreva brevemente medidas ou o que você precisa (pode usar um exemplo).';
  }
  return null;
}

export function buildWoodworkingPreviewMessage(input: WoodworkingQuoteInput): string {
  return [
    '*Pedido de orçamento (Demonstração)*',
    `Empresa: ${AGENCY_CONFIG.demos.woodworking.businessName}`,
    `Tipo de móvel: ${input.furnitureType}`,
    `Descrição do projeto: ${input.description.trim()}`,
    '',
    'O profissional já recebe o pedido organizado para responder com prazo de visita e orçamento.',
  ].join('\n');
}
