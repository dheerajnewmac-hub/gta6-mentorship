import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateCheckoutForm,
  generateOrderReference,
  buildUpiUri,
  buildWhatsAppUrl,
  buildTelegramUrl,
} from './checkout';

test('rejects empty full name and short phone numbers for India/Pakistan', () => {
  const result = validateCheckoutForm({
    fullName: '',
    countryCode: '+91',
    whatsappNumber: '98765',
    planId: 'pro',
    paymentMethod: 'upi',
  });

  assert.equal(result.success, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.whatsappNumber);
});

test('accepts valid Indian, Pakistani, and USDT TRC-20 checkout submissions', () => {
  const india = validateCheckoutForm({
    fullName: 'Aarav Sharma',
    countryCode: '+91',
    whatsappNumber: '98765 43210',
    planId: 'pro',
    paymentMethod: 'upi',
  });
  assert.equal(india.success, true);
  assert.equal(india.data?.whatsappNumber, '9876543210');

  const pakistan = validateCheckoutForm({
    fullName: 'Hamza Khan',
    countryCode: '+92',
    whatsappNumber: '3001234567',
    planId: 'starter',
    paymentMethod: 'whatsapp',
  });
  assert.equal(pakistan.success, true);
  assert.equal(pakistan.data?.countryCode, '+92');

  const usdt = validateCheckoutForm({
    fullName: 'Vikram Singh',
    countryCode: '+1',
    whatsappNumber: '4155550199',
    planId: 'pro',
    paymentMethod: 'usdt',
  });
  assert.equal(usdt.success, true);
  assert.equal(usdt.data?.paymentMethod, 'usdt');
});

test('generates deterministic order references, UPI URIs, WhatsApp, and Telegram links including USDT', () => {
  const ref = generateOrderReference('pro', '9876543210');
  assert.equal(ref, 'RWHB-PRO-3210');

  const upi = buildUpiUri({
    amountInr: 499,
    orderRef: ref,
    planName: 'Pro All-Software Program',
  });
  assert.ok(upi.startsWith('upi://pay?'));
  assert.ok(upi.includes('am=499'));
  assert.ok(upi.includes('RWHB-PRO-3210'));

  const wa = buildWhatsAppUrl({
    fullName: 'Hamza Khan',
    countryCode: '+92',
    whatsappNumber: '3001234567',
    planId: 'starter',
    currency: 'PKR',
    paymentMethod: 'whatsapp',
    orderRef: 'RWHB-STR-4567',
  });
  assert.ok(wa.startsWith('https://wa.me/'));
  assert.ok(wa.includes(encodeURIComponent('Rs. 330')));

  const tgUsdt = buildTelegramUrl({
    fullName: 'Aarav Sharma',
    countryCode: '+91',
    whatsappNumber: '9876543210',
    planId: 'pro',
    currency: 'INR',
    paymentMethod: 'usdt',
    orderRef: ref,
  });
  assert.ok(tgUsdt.startsWith('https://t.me/'));
  assert.ok(tgUsdt.includes(encodeURIComponent('RWHB-PRO-3210')));
  assert.ok(tgUsdt.includes(encodeURIComponent('RewardHub Pro Mentorship')));
  assert.ok(tgUsdt.includes(encodeURIComponent('USDT (Tron TRC-20 Crypto)')));
});
