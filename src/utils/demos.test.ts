import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCarWashPreviewMessage,
  buildHotelPreviewMessage,
  buildRestaurantPreviewMessage,
  buildWoodworkingPreviewMessage,
  calculateRestaurantTotals,
  validateHotelInquiry,
  validateRestaurantOrder,
} from './demos';

test('Restaurant demo includes address and delivery fee on entrega, omits both on retirada', () => {
  const baseOrder = {
    quantities: { margherita: 1 },
    notes: 'Sem cebola',
    customerName: 'Maria Silva',
    street: 'Rua 14 de Julho',
    number: '450',
    neighborhood: 'Centro',
    complement: 'Apto 12',
  };

  const deliveryTotals = calculateRestaurantTotals(baseOrder.quantities, 'entrega');
  assert.equal(deliveryTotals.subtotalCents, 5800);
  assert.equal(deliveryTotals.deliveryFeeCents, 800);
  assert.equal(deliveryTotals.totalCents, 6600);

  const deliveryValidation = validateRestaurantOrder({
    ...baseOrder,
    deliveryMode: 'entrega',
  });
  assert.equal(deliveryValidation, null);

  const deliveryMessage = buildRestaurantPreviewMessage({
    ...baseOrder,
    deliveryMode: 'entrega',
  });
  assert.ok(deliveryMessage.includes('Rua 14 de Julho, nº 450'));
  assert.ok(deliveryMessage.includes('Taxa de entrega: R$ 8,00'));
  assert.ok(deliveryMessage.includes('Total do pedido: R$ 66,00'));

  const pickupTotals = calculateRestaurantTotals(baseOrder.quantities, 'retirada');
  assert.equal(pickupTotals.deliveryFeeCents, 0);
  assert.equal(pickupTotals.totalCents, 5800);

  // Even without address fields, pickup validates
  const pickupValidation = validateRestaurantOrder({
    ...baseOrder,
    street: '',
    number: '',
    neighborhood: '',
    deliveryMode: 'retirada',
  });
  assert.equal(pickupValidation, null);

  const pickupMessage = buildRestaurantPreviewMessage({
    ...baseOrder,
    deliveryMode: 'retirada',
  });
  assert.equal(pickupMessage.includes('Rua 14 de Julho'), false);
  assert.ok(pickupMessage.includes('Retirada no balcão'));
  assert.ok(pickupMessage.includes('Total do pedido: R$ 58,00'));
});

test('Hotel demo rejects checkOut <= checkIn and generates inquiry message when valid', () => {
  const invalid = validateHotelInquiry({
    roomId: 'suite-casal',
    checkIn: '2026-12-10',
    checkOut: '2026-12-10',
    guests: 2,
  });
  assert.ok(invalid && invalid.includes('posterior'));

  const valid = validateHotelInquiry({
    roomId: 'suite-casal',
    checkIn: '2026-12-10',
    checkOut: '2026-12-12',
    guests: 2,
  });
  assert.equal(valid, null);

  const msg = buildHotelPreviewMessage({
    roomId: 'suite-casal',
    checkIn: '2026-12-10',
    checkOut: '2026-12-12',
    guests: 2,
  });
  assert.ok(msg.includes('Suíte Casal Jardim'));
  assert.ok(msg.includes('10/12/2026'));
  assert.ok(msg.includes('12/12/2026'));
  assert.ok(msg.includes('recepção'));
});

test('Car wash and woodworking demos generate complete preview messages', () => {
  const carMsg = buildCarWashPreviewMessage({
    service: 'Lavagem completa (externa e interna)',
    vehicleType: 'SUV ou crossover',
    date: '2026-12-05',
    timeSlot: '10:00',
  });
  assert.ok(carMsg.includes('Lavagem completa'));
  assert.ok(carMsg.includes('SUV ou crossover'));
  assert.ok(carMsg.includes('10:00'));

  const woodMsg = buildWoodworkingPreviewMessage({
    furnitureType: 'Cozinha planejada',
    description: 'Armário superior e balcão de 3 metros em L',
  });
  assert.ok(woodMsg.includes('Cozinha planejada'));
  assert.ok(woodMsg.includes('3 metros em L'));
});
