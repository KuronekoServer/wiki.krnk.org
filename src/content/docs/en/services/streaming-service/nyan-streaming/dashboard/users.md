---
title: "Users"
description: "Invite, find, change roles for, and remove team members"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

**Users** manages the organization's members, roles, invitation state, and last-active time.

## Reading the page

At the top of **Organization Members**, check the total member count, administrators including owners, and pending invitations. Search **All Members** by name to see email addresses, roles, status and last activity.

![Organization members, role selector and invitation button](/images/nyan-streaming/dashboard/users.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Roles

| Role          | Typical permissions                                                    |
| ------------- | ---------------------------------------------------------------------- |
| **Owner** | Manage billing, organization and keys, transfer ownership and delete the organization |
| **Sub-owner** | Manage billing, organization settings and keys. Cannot transfer ownership or delete the organization |
| **Member** | View keys and analytics. Cannot create or delete keys or change billing |

:::note
A **Member** can also use **Multiview** and [Live Mixer](/en/services/streaming-service/nyan-streaming/live-mixer/) and save audio settings.
:::

## Invite a member

1. Select **Invite Member**.
2. Enter the email address and select Sub-owner or Member.
3. Confirm that the member appears as **Invited**.
4. The status changes to **Active** after the recipient joins.

Pending invitations can be resent or canceled from the action menu.

## Change a role or remove a member

In the **Role** column of **All Members**, switch between **Sub-owner** and **Member**. You cannot change the **Owner** role here. Removed members lose access to organization data.

:::caution
After a responsibility change or departure, also consider regenerating shared stream keys and revoking API keys. Do not remove the final owner.
:::

## Related pages

- [Settings](/en/services/streaming-service/nyan-streaming/dashboard/settings/)
- [Activity](/en/services/streaming-service/nyan-streaming/dashboard/activity/)
- [Stream Keys](/en/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
