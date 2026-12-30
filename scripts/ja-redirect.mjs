// @ts-check
// Bunny Edge Rules: https://bunny.net/docs/cdn/edge-rules/dynamic-variables
const host = 'wiki.krnk.org';
const paths = [`*://${host}/ja`, `*://${host}/ja/*`];
const rule = {
  Description: 'wiki.krnk.org: redirect Japanese /ja prefix to root',
  Enabled: true,
  ActionType: 1, // Redirect
  ActionParameter1: `https://${host}/%{Path.1-}`,
  ActionParameter2: '301',
  TriggerMatchingType: 0, // Match any
  Triggers: [{ Type: 0, PatternMatchingType: 0, PatternMatches: paths }], // URL
};

/** @param {string} zoneId @param {string} key */
export async function ensureJaRedirect(zoneId, key, request = fetch) {
  if (!/^\d+$/.test(zoneId)) throw new Error('Invalid Pull Zone ID');
  const base = `https://api.bunny.net/pullzone/${zoneId}`;
  const headers = { AccessKey: key, Accept: 'application/json' };
  const response = await request(base, { headers, redirect: 'error' });
  if (!response.ok) throw new Error(`GET Pull Zone -> ${response.status}`);
  const zone = await response.json();
  if (String(zone.Id) !== zoneId || !zone.Hostnames?.some((h) => h.Value === host)) {
    throw new Error(`Pull Zone does not serve ${host}`);
  }
  if (!Array.isArray(zone.EdgeRules)) throw new Error('Missing Edge Rules');
  const matches = zone.EdgeRules.filter((r) => r.Description === rule.Description);
  if (matches.length > 1) throw new Error('Duplicate /ja Edge Rules');
  const current = matches[0];
  if (current) {
    const [trigger] = current.Triggers ?? [];
    if (current.ActionType !== rule.ActionType || current.ExtraActions?.length ||
        current.Triggers?.length !== 1 || trigger.Type !== 0 || trigger.PatternMatchingType !== 0 ||
        trigger.PatternMatches?.length !== paths.length ||
        !paths.every((path) => trigger.PatternMatches.includes(path))) {
      throw new Error('Unexpected /ja Edge Rule configuration. Leaving it unchanged.');
    }
    if (current.Enabled && current.ActionParameter1 === rule.ActionParameter1 &&
        current.ActionParameter2 === rule.ActionParameter2) return;
    if (!current.Guid || current.ReadOnly) throw new Error('Cannot update /ja Edge Rule');
  }
  const result = await request(`${base}/edgerules/addOrUpdate`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    redirect: 'error',
    body: JSON.stringify({
      ...rule,
      Guid: current?.Guid,
      OrderIndex: current?.OrderIndex ?? zone.EdgeRules.length,
    }),
  });
  if (!result.ok) throw new Error(`POST /ja Edge Rule -> ${result.status}`);
  console.log('Configured /ja Edge Rule (301)');
}
