---
title: "Settings"
description: "Configure organization details, billing, notifications, security, and API keys"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

**Settings** manages organization-wide identity, payments, notifications, access controls, and Public API keys. Available controls depend on your current role.

![Security tab in workspace settings showing API access and publisher IP rules](/images/nyan-streaming/dashboard/settings.png)

:::note
The screenshot shows the Japanese interface. The API quota shown is a fixed label. Status and viewer requests share a default limit of **100 per hour** per organization. Check `X-RateLimit-Limit` in the response for your actual limit.
:::

## General

Check organization status, name, URL and avatar. Set **Language of restriction notices and warning videos** to Japanese or English for restriction notices and warning videos. Switch the interface language separately at the top.

This page also contains the team ID, ownership transfer, leave-team, and delete-team controls. Do not publish the team ID unless a trusted integration specifically requires it.

## Billing

The Owner and Sub-owner can add, reorder and remove cards. Choose a plan and quantities in **Plan & add-ons**. If using a coupon, enter the code and select **Apply code** to check the discounted amount. It replaces any existing discount.

If prompted, register a card before confirming. Standard to Pro takes effect immediately with a prorated charge. Downgrades take effect at the end of the term. [Pricing and extra bitrate](/en/services/streaming-service/nyan-streaming/plans-and-limits/)

:::caution
The Billing tab may contain payment information. Inspect it before screen sharing or taking screenshots.
:::

## Notifications

### Delivery channels

Choose in-app, email, and webhook delivery. After saving a webhook URL, you can send a standard-format or Discord-embed test.

### Events

- Stream started
- Stream ended
- Auth failures
- Viewer milestones
- Weekly reports
- Bitrate limit exceeded
- 24-hour streaming limit exceeded
- Storage quota reached

Storage alerts appear only on services with storage. Check unread items under **Notifications** using the bell.

A webhook test sends a real notification. Coordinate with the channel owner before running it in production.

## Security

- Review the organization’s two-factor authentication setting and the dashboard **IP allow list**.
- Set the session timeout to 1, 8 or 24 hours, or 7 days.
- Use **Publisher IP rules** to allow or deny publishing by `IP / CIDR`.
- Check the [API response headers](/en/services/streaming-service/nyan-streaming/api/) for the public API limit and remaining quota.

IP rules are evaluated from top to bottom, and the first match applies. The default action is allow.

:::note
**Publisher IP rules** apply only to publishing. They do not restrict public viewing.
:::

## Account settings

Open the user menu to review your account status and profile. In **Security**, manage two-step verification with an authenticator app, backup codes, passkeys and linked accounts.

## API Keys

Create a Public API key with a name and optional expiry. The list shows creation date, last use, and expiry; revoke keys that are no longer needed.

:::caution
The full key is displayed only once, immediately after creation. Store it in a secure secret manager and never paste it into chat or a public repository. Revoke and replace a leaked key immediately.
:::

The page also documents authentication headers and endpoints. See [Public API](/en/services/streaming-service/nyan-streaming/api/) for the full guide.

## Ownership transfer, leaving, and deletion

After a transfer, the former Owner becomes a Sub-owner. The last Owner must transfer ownership before leaving. You cannot delete the last organization you own. Save recordings and logs before deleting an organization.

:::caution
Deleting your account is permanent. Organizations where you are the sole owner, including their keys and recordings, are also deleted. Review the list and transfer ownership of any you need to keep.
:::

## Related pages

- [Users](/en/services/streaming-service/nyan-streaming/dashboard/users/)
- [Activity](/en/services/streaming-service/nyan-streaming/dashboard/activity/)
- [Public API](/en/services/streaming-service/nyan-streaming/api/)
