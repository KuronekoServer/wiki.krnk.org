// @ts-check
// https://bunny.net/docs/cdn/edge-rules/dynamic-variables
const host = 'wiki.krnk.org';
const prefix = `*://${host}/ja`;
const root = `https://${host}/`;
const tail = root + '%{Path.1-}';
const url = (/** @type {string[]} */ patterns) =>
  ({ Type: 0, PatternMatchingType: 0, PatternMatches: patterns });
const query = (/** @type {boolean} */ present) =>
  ({ Type: 6, PatternMatchingType: present ? 0 : 2, PatternMatches: ['*=*', 'pattern:^.+$'] });

// Bunny uses the first matching redirect. Path.1- drops empty trailing segments
// without a query and has no second segment at all for /ja?key=value.
const rules = [
  {
    Description: 'wiki.krnk.org: keep query on /ja',
    ActionParameter1: root + '?{{query_string}}',
    Triggers: [url([prefix]), query(true)],
  },
  {
    Description: 'wiki.krnk.org: keep trailing slash on /ja directories',
    ActionParameter1: tail + '/',
    Triggers: [url([prefix + '/*/']), query(false)],
  },
  {
    Description: 'wiki.krnk.org: redirect Japanese /ja prefix to root',
    ActionParameter1: tail,
    Triggers: [url([prefix, prefix + '/*'])],
  },
].map((rule) => ({
  ...rule,
  Enabled: true,
  ActionType: 1, // Redirect
  ActionParameter2: '301',
  TriggerMatchingType: 1, // Match all triggers
}));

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
  let highest = Math.max(0, ...zone.EdgeRules.map((r) => r.OrderIndex || 0));
  let previous = 0;
  const changes = [];
  for (const rule of rules) {
    const matches = zone.EdgeRules.filter((r) => r.Description === rule.Description);
    if (matches.length > 1) throw new Error('Duplicate /ja Edge Rules');
    const current = matches[0];
    if (current) {
      // Limit changes to our own rules and the original host/path scope.
      const scope = current.Triggers?.find((t) => t.Type === 0);
      const paths = rule.Triggers[0].PatternMatches;
      if (current.ActionType !== rule.ActionType || current.ExtraActions?.length ||
          scope?.PatternMatchingType !== 0 || scope.PatternMatches?.length !== paths.length ||
          !paths.every((path) => scope.PatternMatches.includes(path))) {
        throw new Error('Unexpected /ja Edge Rule configuration. Leaving it unchanged.');
      }
      if (!current.Guid || current.ReadOnly) throw new Error('Cannot update /ja Edge Rule');
    }
    // Preserve existing positions where possible, without renumbering other rules.
    previous = current?.OrderIndex > previous ? current.OrderIndex : ++highest;
    if (current?.Enabled && current.OrderIndex === previous &&
        current.Triggers.length === rule.Triggers.length &&
        rule.Triggers.every((trigger) => current.Triggers.some((t) =>
          t.Type === trigger.Type && t.PatternMatchingType === trigger.PatternMatchingType &&
          t.PatternMatches?.length === trigger.PatternMatches.length &&
          trigger.PatternMatches.every((path) => t.PatternMatches.includes(path)))) &&
        current.TriggerMatchingType === rule.TriggerMatchingType &&
        current.ActionParameter1 === rule.ActionParameter1 &&
        current.ActionParameter2 === rule.ActionParameter2) continue;
    changes.push({ ...rule, Guid: current?.Guid, OrderIndex: previous });
  }
  for (const change of changes) {
    const result = await request(`${base}/edgerules/addOrUpdate`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      redirect: 'error',
      body: JSON.stringify(change),
    });
    if (!result.ok) throw new Error(`POST /ja Edge Rule -> ${result.status}`);
    console.log('Configured /ja Edge Rule (301)', change.Description);
  }
}
