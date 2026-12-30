---
title: "Server Status"
description: "Check streaming-node availability by region"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

In **Server Status**, check individual nodes for **Under maintenance**. A region is online if any node is online. If none are online and at least one is under maintenance, the region shows **Under maintenance**.

![Server status by region and the refresh button](/images/nyan-streaming/dashboard/servers.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Reading the page

Check the online count, total nodes, region count and last update at the top. Private nodes count toward the total but are not listed individually.

Use **Refresh** to retrieve the current state. A dedicated message appears when the status API is unavailable or no servers are registered.

## Choosing a node

Find the server URL and stream key under **Stream Setup** on the key details page. Open **Other regions and protocols** to choose a different endpoint. [Choosing a service and node](/en/services/streaming-service/nyan-streaming/nodes/).

## Before publishing or during an incident

1. Confirm that the intended region is online.
2. If it is offline, reload and check [KuronekoServer Status](https://status.krnk.org/).
3. When another region is available, enter that region's publish URL in OBS or the publisher.
4. After publishing starts, confirm ingest traffic in [Analytics](/en/services/streaming-service/nyan-streaming/dashboard/analytics/).

:::note
Viewing or selecting a node in the dashboard does not pin your connection. The URL entered in the publishing application determines the actual destination.
:::

## Related pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [Streaming Methods](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Analytics](/en/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/)
