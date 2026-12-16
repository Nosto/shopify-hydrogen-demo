import assert from 'node:assert/strict';
import {test} from 'node:test';
import {checkTokenToCustomer} from '../app/utils/checkTokenToNostoCustomer.ts';

test('sends only the cart token to Nosto', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response());
  for (const suffix of [
    '',
    '?key=example',
    '%3Fkey%3Dexample',
    '%3fkey%3dexample',
  ]) {
    await checkTokenToCustomer(
      `gid://shopify/Cart/abc123${suffix}`,
      'gid://shopify/Shop/42',
      'visitor',
    );
    assert.deepEqual(
      fetch.mock.calls.map((call) => call.arguments),
      [['https://connect.nosto.com/token/shopify-42/visitor/abc123']],
    );
    fetch.mock.resetCalls();
  }
});
