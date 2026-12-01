import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CUSTOMER_FORM,
  INITIAL_SELECTION_STATE,
  buildDemoWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  buildInstagramWhatsAppMessage,
  buildInstagramWhatsAppUrl,
  buildProposalWhatsAppMessage,
  buildWhatsAppUrl,
  calculateTotals,
  canOfferPresencaLocalUpgrade,
  clearSelection,
  formatBRL,
  isServiceIncludedInPackage,
  selectPackage,
  toggleStandaloneService,
  upgradeToPresencaLocal,
} from './pricing';

test('formatBRL formats centavos in Brazilian Real standard', () => {
  assert.equal(formatBRL(0), 'R$ 0,00');
  assert.equal(formatBRL(19000), 'R$ 190,00');
  assert.equal(formatBRL(149000), 'R$ 1.490,00');
  assert.equal(formatBRL(318000), 'R$ 3.180,00');
});

test('WhatsApp Profissional + Avaliações no Google = R$ 580,00 pagamento único', () => {
  let state = INITIAL_SELECTION_STATE;
  state = toggleStandaloneService(state, 'whatsapp-profissional').state;
  state = toggleStandaloneService(state, 'avaliacoes-google').state;

  const totals = calculateTotals(state);
  assert.equal(totals.oneTimeCents, 58000);
  assert.equal(totals.monthlyCents, 0);
  assert.equal(totals.showAdBudgetNotice, false);
  assert.equal(formatBRL(totals.oneTimeCents), 'R$ 580,00');
});

test('Presença Local + Vitrine em Dia = R$ 1.490,00 único e R$ 149,00/mês', () => {
  let state = INITIAL_SELECTION_STATE;
  state = selectPackage(state, 'presenca-local').state;
  state = toggleStandaloneService(state, 'vitrine-em-dia').state;

  const totals = calculateTotals(state);
  assert.equal(totals.oneTimeCents, 149000);
  assert.equal(totals.monthlyCents, 14900);
  assert.equal(totals.showAdBudgetNotice, false);
});

test('Captação Local + Conteúdo Local = R$ 3.180,00/mês com aviso de verba', () => {
  let state = INITIAL_SELECTION_STATE;
  state = selectPackage(state, 'captacao-local').state;
  state = toggleStandaloneService(state, 'conteudo-local').state;

  const totals = calculateTotals(state);
  assert.equal(totals.oneTimeCents, 0);
  assert.equal(totals.monthlyCents, 318000);
  assert.equal(totals.showAdBudgetNotice, true);
  assert.equal(formatBRL(totals.monthlyCents), 'R$ 3.180,00');
});

test('Captação Local + Perfil em Dia = R$ 2.490,00/mês (revisão já incluída)', () => {
  let state = INITIAL_SELECTION_STATE;
  state = toggleStandaloneService(state, 'perfil-em-dia').state;
  const pkgResult = selectPackage(state, 'captacao-local');
  state = pkgResult.state;

  assert.ok(pkgResult.notice && pkgResult.notice.includes('Perfil em Dia'));
  assert.equal(isServiceIncludedInPackage(state, 'perfil-em-dia'), true);
  assert.equal(state.selectedServiceIds.includes('perfil-em-dia'), false);

  // Attempting to toggle perfil-em-dia again does not add extra charge
  const toggleAgain = toggleStandaloneService(state, 'perfil-em-dia');
  assert.equal(toggleAgain.state.selectedServiceIds.includes('perfil-em-dia'), false);

  const totals = calculateTotals(toggleAgain.state);
  assert.equal(totals.oneTimeCents, 0);
  assert.equal(totals.monthlyCents, 249000);
  assert.equal(totals.showAdBudgetNotice, true);
});

test('Vitrine Digital + Perfil em Dia offers upgrade to Presença Local saving R$ 90', () => {
  let state = INITIAL_SELECTION_STATE;
  state = selectPackage(state, 'vitrine-digital').state;
  state = toggleStandaloneService(state, 'perfil-em-dia').state;

  const totalsBefore = calculateTotals(state);
  assert.equal(totalsBefore.oneTimeCents, 158000);

  const offer = canOfferPresencaLocalUpgrade(state);
  assert.equal(offer.eligible, true);
  assert.equal(offer.currentTotalCents, 158000);
  assert.equal(offer.targetPriceCents, 149000);
  assert.equal(offer.savingsCents, 9000);

  // Upgrade only happens on explicit call
  state = upgradeToPresencaLocal(state);
  assert.equal(state.selectedPackageId, 'presenca-local');
  assert.equal(state.selectedServiceIds.includes('perfil-em-dia'), false);
  assert.equal(calculateTotals(state).oneTimeCents, 149000);
});

test('Selecting another package replaces the previous one and clearSelection resets', () => {
  let state = INITIAL_SELECTION_STATE;
  state = selectPackage(state, 'vitrine-digital').state;
  state = selectPackage(state, 'captacao-local').state;
  assert.equal(state.selectedPackageId, 'captacao-local');

  state = clearSelection();
  assert.equal(state.selectedPackageId, null);
  assert.deepEqual(state.selectedServiceIds, []);
});

test('WhatsApp message builder reproduces exact items, optional fields, and target number 5567993001864', () => {
  let state = INITIAL_SELECTION_STATE;
  state = selectPackage(state, 'presenca-local').state;
  state = toggleStandaloneService(state, 'vitrine-em-dia').state;

  const msg = buildProposalWhatsAppMessage(state, {
    ...INITIAL_CUSTOMER_FORM,
    company: 'Comércio Exemplo',
    industry: 'Restaurante',
    city: 'Campo Grande/MS',
  });

  assert.ok(msg.includes('Empresa: Comércio Exemplo'));
  assert.ok(msg.includes('Ramo: Restaurante'));
  assert.ok(msg.includes('Cidade: Campo Grande/MS'));
  assert.equal(msg.includes('Nome:'), false);
  assert.equal(msg.includes('Observação:'), false);
  assert.ok(msg.includes('• Presença Local — R$ 1.490,00 | pagamento único'));
  assert.ok(msg.includes('• Vitrine em Dia — R$ 149,00/mês'));
  assert.ok(msg.includes('Total em pagamento único: R$ 1.490,00'));
  assert.ok(msg.includes('Mensalidade: R$ 149,00/mês'));

  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/5567993001864?text='));

  const demoUrl = buildDemoWhatsAppUrl('hotel');
  assert.ok(demoUrl.startsWith('https://wa.me/5567993001864?text='));
  assert.ok(decodeURIComponent(demoUrl).includes('hotelaria'));

  const generalUrl = buildGeneralWhatsAppUrl();
  assert.ok(generalUrl.startsWith('https://wa.me/5567993001864?text='));
  assert.ok(
    decodeURIComponent(generalUrl).includes(
      'Olá, Allan! Conheci a Agência Prumo e quero saber qual solução combina com meu negócio.'
    )
  );
});

test('Instagram bio WhatsApp message handles default and segment-specific messages', () => {
  const defaultMsg = buildInstagramWhatsAppMessage();
  assert.equal(
    defaultMsg,
    'Olá! Vim pelo Instagram e queria ver como a Prumo pode ajudar meu negócio.'
  );

  const defaultUrl = buildInstagramWhatsAppUrl(null);
  assert.ok(defaultUrl.startsWith('https://wa.me/5567993001864?text='));

  const restaurantMsg = buildInstagramWhatsAppMessage('restaurante');
  assert.ok(restaurantMsg.includes('Instagram'));
  assert.ok(restaurantMsg.includes('restaurante, lanchonete ou pizzaria'));

  const hotelUrl = buildInstagramWhatsAppUrl('hotel');
  assert.ok(hotelUrl.startsWith('https://wa.me/5567993001864?text='));
  assert.ok(decodeURIComponent(hotelUrl).includes('hotel ou pousada'));
});
