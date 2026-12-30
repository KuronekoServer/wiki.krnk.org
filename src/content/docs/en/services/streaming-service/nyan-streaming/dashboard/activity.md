---
title: "Activity"
description: "Audit authentication, stream-key, billing, and team changes"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

**Activity** is the audit view for user actions and system events in the organization.

![Activity summary, log search and export button](/images/nyan-streaming/dashboard/activity.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Summary cards

**Last 24 hours** counts recent activity. The other cards count authentication failures, key creations and deletions, and member invitations and removals across the loaded log entries.

## Common recorded events

- Sign-in successes and failures, sign-out, registration, KRNK ID sign-in and linking, and completion of setup
- Stream-key creation, update, deletion, and regeneration
- Channel switches, restream destination additions and removals, and recording renames, downloads and deletions where available
- API-key creation/revocation and notification tests
- Plan upgrades and downgrades
- Member invitations/removals, role changes, and settings changes

## Investigate the log

Search for text in the event description. Each row shows the event, actor, timestamp, and IP address when captured. The row menu opens details or marks an entry as reviewed.

Select **Export all** to save the loaded log entries as CSV, or select rows to export only those entries. Users with permission can delete selected entries.

:::caution
Deleted audit entries are no longer available for investigations. Export and retain them before deletion in normal operations.
:::

## If you find an unexpected action

1. Record its actor, time, IP address, and target.
2. Match the time against the authentication log in [Analytics](/en/services/streaming-service/nyan-streaming/dashboard/analytics/).
3. Regenerate the [Stream Key](/en/services/streaming-service/nyan-streaming/dashboard/stream-keys/) if its secret may be exposed.
4. Review active members and organization security in [Users](/en/services/streaming-service/nyan-streaming/dashboard/users/) and [Settings](/en/services/streaming-service/nyan-streaming/dashboard/settings/).

## Related pages

- [Analytics](/en/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [Users](/en/services/streaming-service/nyan-streaming/dashboard/users/)
- [Settings](/en/services/streaming-service/nyan-streaming/dashboard/settings/)
