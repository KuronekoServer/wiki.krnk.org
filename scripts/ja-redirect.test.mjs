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
    } else zone.EdgeRules.push({ ...rule, Guid: String(writes) });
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
  assert.equal(writes(), 3);
  const [, rootQuery, directory, rule] = zone.EdgeRules;
  assert.equal(rootQuery.ActionParameter1, 'https://wiki.krnk.org/?{{query_string}}');
  assert.equal(directory.ActionParameter1, 'https://wiki.krnk.org/%{Path.1-}/');
  assert.ok(directory.OrderIndex < rule.OrderIndex && rootQuery.OrderIndex < rule.OrderIndex);
  assert.equal(directory.Triggers[1].PatternMatchingType, 2);
  assert.equal(rootQuery.Triggers[1].PatternMatchingType, 0);
  assert.ok(rootQuery.Triggers[1].PatternMatches.includes('*=*'));
  assert.deepEqual(rootQuery.Triggers[1].PatternMatches, directory.Triggers[1].PatternMatches);
  assert.equal(rule.ActionParameter1, 'https://wiki.krnk.org/%{Path.1-}');
  assert.equal(rule.ActionParameter2, '301');
  assert.deepEqual(rule.Triggers, [{
    Type: 0, PatternMatchingType: 0,
    PatternMatches: ['*://wiki.krnk.org/ja', '*://wiki.krnk.org/ja/*'],
  }]);
  rule.Enabled = false;
  await sync();
  assert.equal(zone.EdgeRules.length, 4);
  assert.equal(zone.EdgeRules[3].Enabled, true);
  assert.deepEqual(zone.EdgeRules[0], existing);
});

test('moves the original catch-all after the two exceptions without duplicating it', async () => {
  const { zone, sync, writes } = setup();
  zone.EdgeRules.push({
    Description: 'wiki.krnk.org: redirect Japanese /ja prefix to root',
    Guid: 'original', OrderIndex: 1, Enabled: true, ActionType: 1,
    ActionParameter1: 'https://wiki.krnk.org/%{Path.1-}', ActionParameter2: '301',
    TriggerMatchingType: 0,
    Triggers: [{ Type: 0, PatternMatchingType: 0,
      PatternMatches: ['*://wiki.krnk.org/ja', '*://wiki.krnk.org/ja/*'] }],
  });
  await sync();
  await sync();
  assert.equal(writes(), 3);
  assert.deepEqual(zone.EdgeRules.map((r) => r.OrderIndex), [4, 2, 3]);
});

test('refuses to change a different zone or a conflicting rule', async () => {
  const other = setup('krnk.org');
  await assert.rejects(other.sync(), /does not serve/);
  assert.equal(other.writes(), 0);
  const { zone, sync, writes } = setup();
  await sync();
  zone.EdgeRules[0].Triggers[0].PatternMatches = ['*://wiki.krnk.org/*'];
  await assert.rejects(sync(), /Unexpected/);
  assert.equal(writes(), 3);
});
