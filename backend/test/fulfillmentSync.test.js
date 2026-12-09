const test = require('node:test');
const assert = require('node:assert/strict');
const { isAutoShiprocketSyncCandidate } = require('../utils/fulfillmentSync');

test('automatically syncs active COD and verified online orders that have no Shiprocket order', () => {
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'cod',
    status: 'Pending',
    shiprocket_status: 'not_created'
  }), true);
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'online',
    status: 'Payment Verified',
    shiprocket_status: 'not_configured'
  }, true), true);
  assert.equal(isAutoShiprocketSyncCandidate({
    status: 'Pending',
    shiprocket_status: null
  }), true);
});

test('does not auto-create shipments for unverified or completed orders', () => {
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'online',
    status: 'Payment Verification Pending',
    shiprocket_status: 'not_created'
  }), false);
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'online',
    status: 'Payment Verified',
    shiprocket_status: 'not_created'
  }), false);
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'cod',
    status: 'Delivered',
    shiprocket_status: 'not_created'
  }), false);
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'cod',
    status: 'Confirmed',
    shiprocket_status: 'created'
  }), false);
  assert.equal(isAutoShiprocketSyncCandidate({
    payment_method: 'cod',
    status: 'Confirmed',
    shiprocket_status: 'failed'
  }), false);
});
