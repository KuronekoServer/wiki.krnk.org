import assert from 'node:assert/strict';
import test from 'node:test';
import { ensureJaRedirect } from './ja-redirect.mjs';

function setup(host = 'wiki.krnk.org') {
  const zone = { Id: 123, Hostnames: [{ Value: host }], EdgeRules: [] };
  let writes = 0;
  const request = async (url, options) => {
    if (options.method !== 'POST') {
      assert.equal(url, 'https://api.bunny.net/pullzone/123');
      return Response.json(zone);
    }
    assert.equal(url, 'https://api.bunny.net/pullzone/123/edgerules/addOrUpdate');
    const rule = JSON.parse(options.body);
    if (rule.Guid) {
      const index = zone.EdgeRules.findIndex((item) => item.Guid === rule.Guid);
      assert.notEqual(index, -1);
      zone.EdgeRules[index] = rule;
    } else zone.EdgeRules.push({ ...rule, Guid: 'new' });
    writes++;
    return new Response(null, { status: 204 });
  };
  return { zone, sync: () => ensureJaRedirect('123', 'test', request), writes: () => writes };
}

test('limits redirects to the Japanese prefix on the wiki and is idempotent', async () => {
  const { zone, sync, writes } = setup();
  const existing = { Description: 'unrelated', Guid: 'other' };
  zone.EdgeRules.push(existing);
  await sync();
  await sync();
  assert.equal(writes(), 1);
  const rule = zone.EdgeRules[1];
  assert.equal(rule.ActionParameter1, 'https://wiki.krnk.org/%{Path.1-}');
  assert.equal(rule.ActionParameter2, '301');
  assert.deepEqual(rule.Triggers, [{
    Type: 0, PatternMatchingType: 0,
    PatternMatches: ['*://wiki.krnk.org/ja', '*://wiki.krnk.org/ja/*'],
  }]);
  rule.Enabled = false;
  await sync();
  assert.equal(zone.EdgeRules.length, 2);
  assert.equal(zone.EdgeRules[1].Enabled, true);
  assert.deepEqual(zone.EdgeRules[0], existing);
});

test('refuses to change a different zone or a conflicting rule', async () => {
  const other = setup('krnk.org');
  await assert.rejects(other.sync(), /does not serve/);
  assert.equal(other.writes(), 0);
  const { zone, sync, writes } = setup();
  await sync();
  zone.EdgeRules[0].Triggers[0].PatternMatches = ['*://wiki.krnk.org/*'];
  await assert.rejects(sync(), /Unexpected/);
  assert.equal(writes(), 1);
});
