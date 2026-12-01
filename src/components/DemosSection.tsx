import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  Hammer,
  Hotel,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { AGENCY_CONFIG, type DemoCategory } from '../config/agencyConfig';
import {
  buildCarWashPreviewMessage,
  buildHotelPreviewMessage,
  buildRestaurantPreviewMessage,
  buildWoodworkingPreviewMessage,
  calculateRestaurantTotals,
  validateCarWashBooking,
  validateHotelInquiry,
  validateRestaurantOrder,
  validateWoodworkingQuote,
  type DeliveryMode,
} from '../utils/demos';
import { buildDemoWhatsAppUrl, formatBRL } from '../utils/pricing';
import { ImageWithFallback } from './ImageWithFallback';

interface DemosSectionProps {
  activeTab: DemoCategory;
  onTabChange: (tab: DemoCategory) => void;
  steps: Record<DemoCategory, 'form' | 'preview'>;
  onStepChange: (category: DemoCategory, step: 'form' | 'preview') => void;
  hideHeader?: boolean;
  hideTabSelector?: boolean;
  sectionId?: string;
}

const TAB_ITEMS: { id: DemoCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'restaurante', label: 'Restaurante', icon: <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'hotel', label: 'Hotel', icon: <Hotel className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'lava-jato', label: 'Lava-jato', icon: <Car className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'marcenaria', label: 'Outros comércios', icon: <Hammer className="w-4 h-4 shrink-0" aria-hidden="true" /> },
];

export const DemosSection: React.FC<DemosSectionProps> = ({
  activeTab,
  onTabChange,
  steps,
  onStepChange,
  hideHeader = false,
  hideTabSelector = false,
  sectionId = 'demonstracoes',
}) => {
  const setCategoryStep = (category: DemoCategory, step: 'form' | 'preview') => {
    onStepChange(category, step);
  };

  // A. Restaurant state
  const [quantities, setQuantities] = useState<Record<string, number>>({
    margherita: 1,
    calabresa: 0,
    refrigerante: 1,
  });
  const [restNotes, setRestNotes] = useState('Sem cebola na pizza, se possível.');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('entrega');
  const [restName, setRestName] = useState('Cliente Exemplo');
  const [restStreet, setRestStreet] = useState('Rua 14 de Julho');
  const [restNumber, setRestNumber] = useState('450');
  const [restNeighborhood, setRestNeighborhood] = useState('Centro');
  const [restComplement, setRestComplement] = useState('Portão bege');
  const [restError, setRestError] = useState<string | null>(null);
  const [restPreview, setRestPreview] = useState<string>('');

  // B. Hotel state
  const [hotelRoomId, setHotelRoomId] = useState<string>(AGENCY_CONFIG.demos.hotel.rooms[0].id);
  const [hotelCheckIn, setHotelCheckIn] = useState('2026-12-12');
  const [hotelCheckOut, setHotelCheckOut] = useState('2026-12-14');
  const [hotelGuests, setHotelGuests] = useState(2);
  const [hotelError, setHotelError] = useState<string | null>(null);
  const [hotelPreview, setHotelPreview] = useState<string>('');

  // C. Car wash state
  const [carService, setCarService] = useState<string>(AGENCY_CONFIG.demos.carWash.services[0]);
  const [carVehicle, setCarVehicle] = useState<string>(AGENCY_CONFIG.demos.carWash.vehicleTypes[0]);
  const [carDate, setCarDate] = useState('2026-12-05');
  const [carTime, setCarTime] = useState<string>(AGENCY_CONFIG.demos.carWash.timeSlots[1]);
  const [carError, setCarError] = useState<string | null>(null);
  const [carPreview, setCarPreview] = useState<string>('');

  // D. Woodworking state
  const [woodType, setWoodType] = useState<string>(AGENCY_CONFIG.demos.woodworking.furnitureTypes[0]);
  const [woodDesc, setWoodDesc] = useState(
    'Armário superior e balcão em L com cerca de 3,20 m de largura em MDF amadeirado.'
  );
  const [woodError, setWoodError] = useState<string | null>(null);
  const [woodPreview, setWoodPreview] = useState<string>('');

  const restTotals = calculateRestaurantTotals(quantities, deliveryMode);

  const updateQty = (itemId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(0, Math.min(20, (prev[itemId] ?? 0) + delta)),
    }));
    setRestError(null);
  };

  const handleRestaurantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      quantities,
      notes: restNotes,
      deliveryMode,
      customerName: restName,
      street: restStreet,
      number: restNumber,
      neighborhood: restNeighborhood,
      complement: restComplement,
    };
    const error = validateRestaurantOrder(input);
    if (error) {
      setRestError(error);
      return;
    }
    setRestError(null);
    setRestPreview(buildRestaurantPreviewMessage(input));
    setCategoryStep('restaurante', 'preview');
  };

  const handleHotelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      roomId: hotelRoomId,
      checkIn: hotelCheckIn,
      checkOut: hotelCheckOut,
      guests: hotelGuests,
    };
    const error = validateHotelInquiry(input);
    if (error) {
      setHotelError(error);
      return;
    }
    setHotelError(null);
    setHotelPreview(buildHotelPreviewMessage(input));
    setCategoryStep('hotel', 'preview');
  };

  const handleCarWashSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      service: carService,
      vehicleType: carVehicle,
      date: carDate,
      timeSlot: carTime,
    };
    const error = validateCarWashBooking(input);
    if (error) {
      setCarError(error);
      return;
    }
    setCarError(null);
    setCarPreview(buildCarWashPreviewMessage(input));
    setCategoryStep('lava-jato', 'preview');
  };

  const handleWoodworkingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      furnitureType: woodType,
      description: woodDesc,
    };
    const error = validateWoodworkingQuote(input);
    if (error) {
      setWoodError(error);
      return;
    }
    setWoodError(null);
    setWoodPreview(buildWoodworkingPreviewMessage(input));
    setCategoryStep('marcenaria', 'preview');
  };

  const renderPreviewStep = (
    category: DemoCategory,
    businessName: string,
    previewMessage: string,
    noteLabel: string
  ) => (
    <div className="space-y-6" data-testid={`demo-preview-${category}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ivory-border">
        <div>
          <p className="text-xs font-medium text-copper">
            Etapa 2 de 2 · Mensagem recebida pelo estabelecimento
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-petrol-deep mt-0.5">
            {businessName}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setCategoryStep(category, 'form')}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory hover:bg-ivory-warm text-sm font-medium text-petrol-deep transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Editar simulação</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-petrol/20 bg-petrol-deep text-ivory p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-ivory/15 text-xs text-ivory/80">
            <span className="font-semibold text-ivory">
              Prévia da mensagem no WhatsApp da empresa
            </span>
            <span>Demonstração fictícia</span>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm sm:text-[15px] leading-relaxed text-ivory/95">
            {previewMessage}
          </pre>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-ivory-border bg-ivory-warm p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-copper shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-semibold text-petrol-deep text-base">
                O pedido chega pronto para responder
              </h4>
              <p className="text-sm text-slate-body mt-1 leading-relaxed">{noteLabel}</p>
            </div>
          </div>

          <p className="text-xs text-slate-muted leading-relaxed">
            Este envio foi apenas uma prévia dentro do site. Nenhum dado foi enviado ou cobrado.
          </p>

          <a
            href={buildDemoWhatsAppUrl(category)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-5 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-sm sm:text-base transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Quero isso no meu negócio</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id={sectionId}
      className={
        hideHeader
          ? 'scroll-mt-16 sm:scroll-mt-20 pt-6 pb-12 sm:pb-16 border-b border-ivory-border bg-ivory'
          : 'scroll-mt-16 sm:scroll-mt-20 py-14 sm:py-20 border-b border-ivory-border bg-ivory'
      }
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-sm font-medium text-copper mb-2">
              Demonstração interativa
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-petrol-deep tracking-tight text-balance">
              Veja o que chega ao seu WhatsApp.
            </h2>
            <p className="text-base text-slate-body mt-3 leading-relaxed">
              Escolha seu ramo e faça o teste como se fosse seu cliente. No final, veja a mensagem que sua equipe receberia.
            </p>
          </div>
        )}

        {/* Category selector tabs */}
        {!hideTabSelector && (
          <div
            role="tablist"
            aria-label="Ramos de demonstração"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-xl bg-ivory-warm mb-6"
          >
            {TAB_ITEMS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-3 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-petrol-deep text-ivory'
                      : 'text-petrol-deep hover:bg-ivory'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active demo container */}
        <div className="rounded-xl border border-ivory-border bg-white p-5 sm:p-8">
          {/* A. RESTAURANTE */}
          {activeTab === 'restaurante' &&
            (steps.restaurante === 'preview' ? (
              renderPreviewStep(
                'restaurante',
                AGENCY_CONFIG.demos.restaurant.businessName,
                restPreview,
                'O cliente escolhe os itens, informa entrega ou retirada e o restaurante combina o pagamento pelo WhatsApp.'
              )
            ) : (
              <form onSubmit={handleRestaurantSubmit} className="space-y-6" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory-border">
                  <div>
                    <p className="text-xs font-medium text-copper">
                      Demonstração · Etapa 1 de 2 · Tela do cliente
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-petrol-deep mt-0.5">
                      {AGENCY_CONFIG.demos.restaurant.businessName}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-muted">
                    Dados fictícios para teste
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Menu column */}
                  <div className="lg:col-span-7 space-y-4">
                    <h4 className="text-sm font-semibold text-petrol-deep">
                      1. Monte o pedido de exemplo
                    </h4>
                    <div className="divide-y divide-ivory-border border-y border-ivory-border">
                      {AGENCY_CONFIG.demos.restaurant.menu.map((item) => {
                        const qty = quantities[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3.5"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              {item.imageUrl ? (
                                <ImageWithFallback
                                  src={item.imageUrl}
                                  alt={item.imageAlt}
                                  className="w-20 h-16 rounded-md object-cover shrink-0 border border-ivory-border"
                                />
                              ) : (
                                <div className="w-20 h-16 rounded-md bg-ivory-warm border border-ivory-border flex items-center justify-center shrink-0 text-petrol-deep">
                                  <ShoppingBag className="w-5 h-5 text-copper" aria-hidden="true" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="font-semibold text-petrol-deep text-sm sm:text-base">
                                  {item.name}
                                </p>
                                <p className="text-xs text-slate-body mt-0.5 line-clamp-2">
                                  {item.description}
                                </p>
                                <p className="text-sm font-semibold text-copper mt-1 tabular-nums">
                                  {formatBRL(item.priceCents)}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Diminuir quantidade de ${item.name}`}
                                className="w-11 h-11 rounded-lg border border-ivory-border bg-white hover:bg-ivory-warm flex items-center justify-center text-petrol-deep cursor-pointer"
                              >
                                <Minus className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <span
                                className="w-8 text-center font-semibold text-petrol-deep tabular-nums"
                                aria-label={`Quantidade de ${item.name}`}
                              >
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Aumentar quantidade de ${item.name}`}
                                className="w-11 h-11 rounded-lg border border-petrol-deep bg-petrol-deep hover:bg-petrol text-ivory flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-rest-notes"
                        className="block text-sm font-medium text-petrol-deep mb-1.5"
                      >
                        Observações do pedido (opcional)
                      </label>
                      <input
                        id="demo-rest-notes"
                        type="text"
                        value={restNotes}
                        onChange={(e) => setRestNotes(e.target.value)}
                        placeholder="Ex.: sem cebola, cortar em 8 fatias"
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                      />
                    </div>
                  </div>

                  {/* Delivery / pickup and summary */}
                  <div className="lg:col-span-5 space-y-4">
                    <h4 className="text-sm font-semibold text-petrol-deep">
                      2. Entrega ou retirada
                    </h4>

                    <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-ivory-warm border border-ivory-border">
                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryMode('entrega');
                          setRestError(null);
                        }}
                        aria-pressed={deliveryMode === 'entrega'}
                        className={`px-3 py-2.5 min-h-[44px] rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                          deliveryMode === 'entrega'
                            ? 'bg-petrol-deep text-ivory'
                            : 'text-petrol-deep hover:bg-ivory'
                        }`}
                      >
                        Entrega
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryMode('retirada');
                          setRestError(null);
                        }}
                        aria-pressed={deliveryMode === 'retirada'}
                        className={`px-3 py-2.5 min-h-[44px] rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                          deliveryMode === 'retirada'
                            ? 'bg-petrol-deep text-ivory'
                            : 'text-petrol-deep hover:bg-ivory'
                        }`}
                      >
                        Retirada
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-rest-name"
                        className="block text-xs font-medium text-slate-body mb-1"
                      >
                        Seu nome (pode usar exemplo)
                      </label>
                      <input
                        id="demo-rest-name"
                        type="text"
                        value={restName}
                        onChange={(e) => {
                          setRestName(e.target.value);
                          setRestError(null);
                        }}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                      />
                    </div>

                    {deliveryMode === 'entrega' ? (
                      <div className="space-y-3" data-testid="restaurant-delivery-fields">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="sm:col-span-2">
                            <label
                              htmlFor="demo-rest-street"
                              className="block text-xs font-medium text-slate-body mb-1"
                            >
                              Rua
                            </label>
                            <input
                              id="demo-rest-street"
                              type="text"
                              value={restStreet}
                              onChange={(e) => {
                                setRestStreet(e.target.value);
                                setRestError(null);
                              }}
                              className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="demo-rest-number"
                              className="block text-xs font-medium text-slate-body mb-1"
                            >
                              Número
                            </label>
                            <input
                              id="demo-rest-number"
                              type="text"
                              value={restNumber}
                              onChange={(e) => {
                                setRestNumber(e.target.value);
                                setRestError(null);
                              }}
                              className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label
                              htmlFor="demo-rest-neighborhood"
                              className="block text-xs font-medium text-slate-body mb-1"
                            >
                              Bairro
                            </label>
                            <input
                              id="demo-rest-neighborhood"
                              type="text"
                              value={restNeighborhood}
                              onChange={(e) => {
                                setRestNeighborhood(e.target.value);
                                setRestError(null);
                              }}
                              className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="demo-rest-complement"
                              className="block text-xs font-medium text-slate-body mb-1"
                            >
                              Complemento (opcional)
                            </label>
                            <input
                              id="demo-rest-complement"
                              type="text"
                              value={restComplement}
                              onChange={(e) => setRestComplement(e.target.value)}
                              className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-ivory-warm text-sm text-slate-body">
                        <MapPin className="w-4 h-4 text-copper shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          Na retirada no balcão, não pedimos endereço nem cobramos taxa de entrega.
                        </span>
                      </div>
                    )}

                    {/* Order totals box */}
                    <div className="p-4 rounded-lg bg-ivory-warm space-y-2 text-sm">
                      <div className="flex items-center justify-between text-slate-body">
                        <span>Subtotal dos itens</span>
                        <span className="font-medium tabular-nums">
                          {formatBRL(restTotals.subtotalCents)}
                        </span>
                      </div>
                      {deliveryMode === 'entrega' && (
                        <div className="flex items-center justify-between text-slate-body">
                          <span>Taxa de entrega</span>
                          <span className="font-medium tabular-nums">
                            {formatBRL(restTotals.deliveryFeeCents)}
                          </span>
                        </div>
                      )}
                      <div className="pt-2 border-t border-ivory-border flex items-center justify-between text-petrol-deep font-bold text-base">
                        <span>Total estimado</span>
                        <span className="tabular-nums" data-testid="restaurant-demo-total">
                          {formatBRL(restTotals.totalCents)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-muted">
                        O pagamento é combinado diretamente pelo WhatsApp.
                      </p>
                    </div>

                    {restError && (
                      <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                        {restError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full px-5 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors cursor-pointer"
                    >
                      Ver mensagem que o restaurante recebe
                    </button>
                  </div>
                </div>
              </form>
            ))}

          {/* B. HOTEL */}
          {activeTab === 'hotel' &&
            (steps.hotel === 'preview' ? (
              renderPreviewStep(
                'hotel',
                AGENCY_CONFIG.demos.hotel.businessName,
                hotelPreview,
                'A consulta chega organizada com quarto, período e hóspedes para a recepção confirmar disponibilidade e diárias.'
              )
            ) : (
              <form onSubmit={handleHotelSubmit} className="space-y-6" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory-border">
                  <div>
                    <p className="text-xs font-medium text-copper">
                      Demonstração · Etapa 1 de 2 · Consulta do hóspede
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-petrol-deep mt-0.5">
                      {AGENCY_CONFIG.demos.hotel.businessName}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-muted">
                    Consulta de vaga com confirmação pela recepção
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <ImageWithFallback
                      src={AGENCY_CONFIG.demos.hotel.imageUrl}
                      alt={AGENCY_CONFIG.demos.hotel.imageAlt}
                      className="w-full aspect-[4/3] rounded-xl object-cover border border-ivory-border"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <span className="block text-sm font-semibold text-petrol-deep mb-2">
                        Escolha a opção de quarto
                      </span>
                      <div className="grid grid-cols-1 gap-2.5">
                        {AGENCY_CONFIG.demos.hotel.rooms.map((room) => {
                          const selected = hotelRoomId === room.id;
                          return (
                            <label
                              key={room.id}
                              className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                                selected
                                  ? 'border-petrol-deep bg-ivory-warm'
                                  : 'border-ivory-border bg-ivory/40 hover:bg-ivory-warm/60'
                              }`}
                            >
                              <input
                                type="radio"
                                name="hotel-room"
                                value={room.id}
                                checked={selected}
                                onChange={() => setHotelRoomId(room.id)}
                                className="mt-1 accent-copper"
                              />
                              <div>
                                <p className="font-semibold text-petrol-deep text-sm sm:text-base">
                                  {room.name} · Até {room.capacity} pessoas
                                </p>
                                <p className="text-xs sm:text-sm text-slate-body mt-0.5">
                                  {room.summary}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="demo-hotel-checkin"
                          className="block text-xs font-medium text-slate-body mb-1"
                        >
                          Entrada
                        </label>
                        <input
                          id="demo-hotel-checkin"
                          type="date"
                          value={hotelCheckIn}
                          onChange={(e) => {
                            setHotelCheckIn(e.target.value);
                            setHotelError(null);
                          }}
                          className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="demo-hotel-checkout"
                          className="block text-xs font-medium text-slate-body mb-1"
                        >
                          Saída
                        </label>
                        <input
                          id="demo-hotel-checkout"
                          type="date"
                          value={hotelCheckOut}
                          onChange={(e) => {
                            setHotelCheckOut(e.target.value);
                            setHotelError(null);
                          }}
                          className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="demo-hotel-guests"
                          className="block text-xs font-medium text-slate-body mb-1"
                        >
                          Hóspedes
                        </label>
                        <select
                          id="demo-hotel-guests"
                          value={hotelGuests}
                          onChange={(e) => setHotelGuests(Number(e.target.value))}
                          className="w-full px-3 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                        >
                          {[1, 2, 3, 4].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'hóspede' : 'hóspedes'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {hotelError && (
                      <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                        {hotelError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors cursor-pointer"
                    >
                      Consultar disponibilidade
                    </button>
                  </div>
                </div>
              </form>
            ))}

          {/* C. LAVA-JATO */}
          {activeTab === 'lava-jato' &&
            (steps['lava-jato'] === 'preview' ? (
              renderPreviewStep(
                'lava-jato',
                AGENCY_CONFIG.demos.carWash.businessName,
                carPreview,
                'A equipe recebe o serviço, o porte do carro e o horário pretendido para confirmar o atendimento sem troca demorada de áudios.'
              )
            ) : (
              <form onSubmit={handleCarWashSubmit} className="space-y-6" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory-border">
                  <div>
                    <p className="text-xs font-medium text-copper">
                      Demonstração · Etapa 1 de 2 · Agendamento do motorista
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-petrol-deep mt-0.5">
                      {AGENCY_CONFIG.demos.carWash.businessName}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-muted">
                    Confirmação de horário pela equipe
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <ImageWithFallback
                      src={AGENCY_CONFIG.demos.carWash.imageUrl}
                      alt={AGENCY_CONFIG.demos.carWash.imageAlt}
                      className="w-full aspect-[4/3] rounded-xl object-cover border border-ivory-border"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label
                        htmlFor="demo-car-service"
                        className="block text-sm font-semibold text-petrol-deep mb-1.5"
                      >
                        Serviço desejado
                      </label>
                      <select
                        id="demo-car-service"
                        value={carService}
                        onChange={(e) => setCarService(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                      >
                        {AGENCY_CONFIG.demos.carWash.services.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-petrol-deep mb-1.5">
                        Tipo de veículo
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {AGENCY_CONFIG.demos.carWash.vehicleTypes.map((vt) => (
                          <button
                            key={vt}
                            type="button"
                            onClick={() => setCarVehicle(vt)}
                            aria-pressed={carVehicle === vt}
                            className={`px-3 py-2.5 min-h-[44px] rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                              carVehicle === vt
                                ? 'border-petrol-deep bg-petrol-deep text-ivory'
                                : 'border-ivory-border bg-ivory/40 text-petrol-deep hover:bg-ivory-warm'
                            }`}
                          >
                            {vt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-car-date"
                          className="flex items-center gap-1.5 text-sm font-semibold text-petrol-deep mb-1.5"
                        >
                          <Calendar className="w-4 h-4 text-copper" aria-hidden="true" />
                          <span>Dia desejado</span>
                        </label>
                        <input
                          id="demo-car-date"
                          type="date"
                          value={carDate}
                          onChange={(e) => {
                            setCarDate(e.target.value);
                            setCarError(null);
                          }}
                          className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                        />
                      </div>

                      <div>
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-petrol-deep mb-1.5">
                          <Clock className="w-4 h-4 text-copper" aria-hidden="true" />
                          <span>Horário</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {AGENCY_CONFIG.demos.carWash.timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setCarTime(slot)}
                              aria-pressed={carTime === slot}
                              className={`px-3 py-2 min-h-[44px] rounded-lg border text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                                carTime === slot
                                  ? 'border-petrol-deep bg-petrol-deep text-ivory'
                                  : 'border-ivory-border bg-ivory/40 text-petrol-deep hover:bg-ivory-warm'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {carError && (
                      <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                        {carError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors cursor-pointer"
                    >
                      Consultar horário
                    </button>
                  </div>
                </div>
              </form>
            ))}

          {/* D. MARCENARIA / OUTROS COMÉRCIOS */}
          {activeTab === 'marcenaria' &&
            (steps.marcenaria === 'preview' ? (
              renderPreviewStep(
                'marcenaria',
                AGENCY_CONFIG.demos.woodworking.businessName,
                woodPreview,
                'O mesmo formato funciona para oficinas, clínicas, lojas de materiais, serralherias e qualquer serviço sob orçamento.'
              )
            ) : (
              <form onSubmit={handleWoodworkingSubmit} className="space-y-6" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory-border">
                  <div>
                    <p className="text-xs font-medium text-copper">
                      Demonstração · Etapa 1 de 2 · Pedido de orçamento
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-petrol-deep mt-0.5">
                      {AGENCY_CONFIG.demos.woodworking.businessName}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-muted">
                    Exemplo adaptável para oficinas e prestadores de serviço
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <ImageWithFallback
                      src={AGENCY_CONFIG.demos.woodworking.imageUrl}
                      alt={AGENCY_CONFIG.demos.woodworking.imageAlt}
                      className="w-full aspect-[4/3] rounded-xl object-cover border border-ivory-border"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label
                        htmlFor="demo-wood-type"
                        className="block text-sm font-semibold text-petrol-deep mb-1.5"
                      >
                        Tipo de móvel
                      </label>
                      <select
                        id="demo-wood-type"
                        value={woodType}
                        onChange={(e) => setWoodType(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                      >
                        {AGENCY_CONFIG.demos.woodworking.furnitureTypes.map((ft) => (
                          <option key={ft} value={ft}>
                            {ft}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-wood-desc"
                        className="block text-sm font-semibold text-petrol-deep mb-1.5"
                      >
                        O que você precisa (medidas aproximadas ou ideia)
                      </label>
                      <textarea
                        id="demo-wood-desc"
                        rows={4}
                        value={woodDesc}
                        onChange={(e) => {
                          setWoodDesc(e.target.value);
                          setWoodError(null);
                        }}
                        placeholder="Ex.: Guarda-roupa com 3 portas de correr, cerca de 2,40 m de largura."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory/50 text-sm text-ink"
                      />
                    </div>

                    {woodError && (
                      <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                        {woodError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-lg bg-copper hover:bg-copper-dark text-ivory font-semibold text-base transition-colors cursor-pointer"
                    >
                      Visualizar pedido de orçamento
                    </button>
                  </div>
                </div>
              </form>
            ))}
        </div>
      </div>
    </section>
  );
};
