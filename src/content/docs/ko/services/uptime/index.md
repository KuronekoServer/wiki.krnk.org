---
title: KuronekoServer Uptime
description: 웹사이트와 서버를 모니터링하고 장애 알림을 받으세요.
---

KuronekoServer Uptime은 웹사이트와 서버의 가동 상태를 확인하고 장애와 복구를 알려 주는 서비스입니다.

[공식 사이트](https://uptime.krnk.org/ko/) · [대시보드](https://dash.uptime.krnk.org/) · [API 레퍼런스](/ko/services/uptime/api/)

- **모니터링** — HTTP, TCP, DNS, Ping으로 가동 상태를 확인합니다. 예약 작업에는 하트비트를, 서버 모니터링에는 에이전트를 사용할 수 있습니다.
- **알림** — 이메일, Discord, Slack, 웹훅 등으로 장애와 복구를 알립니다.
- **상태 페이지** — 가동 상태, 인시던트, 예정된 유지보수를 사용자에게 공유할 수 있습니다.

## API 키 만들기 <span id="api-key"></span>

1. 대시보드에서 대상 조직을 열고 **조직 → 개발자 → API 키**로 이동합니다.
2. **API 키 생성**을 누르고 이름을 입력합니다. **권한 범위**에서 필요한 권한을 선택한 후 **생성**을 누릅니다.
3. **API 키 복사**를 눌러 키를 저장합니다. 키는 한 번만 표시됩니다.
