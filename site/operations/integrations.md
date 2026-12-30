---
title: 연동
description: Slack, 조회 API, Rampart 계정 로그인, AI 도구를 연결하는 방법입니다.
---

# 연동

## Slack

알림과 본인 인증, 데이터 리포트의 파일 비밀번호 전달에 씁니다. 연결하지 않아도 나머지 기능은 그대로 쓸 수 있습니다.

1. Slack에서 앱을 만들고 워크스페이스에 설치합니다.
2. Bot User OAuth Token(`xoxb-…`)을 복사합니다.
3. 시스템 설정의 연동에서 Slack 봇에 토큰과 관리자 알림 채널 ID를 넣습니다.
4. 알림을 받을 채널마다 봇을 초대합니다.

앱에 줄 권한 목록은 첫 배포 때 앱 매니페스트로 함께 제공합니다.

## 조회 API

외부 시스템이 DB 목록 같은 정보를 읽을 때 씁니다. 「OpenAPI 토큰 관리」에서 토큰을 발급하고 권한 범위를 고릅니다. 이 토큰으로는 읽기만 할 수 있습니다.

발급한 키를 임시 토큰으로 바꾼 뒤 호출합니다.

```bash
TOKEN=$(curl -s -X POST https://rampart.example.com/api/v2/external/auth/token \
  -H "Authorization: Bearer $RAMPART_API_KEY" | jq -r .data.TempToken)
curl -s https://rampart.example.com/api/v2/external/environments \
  -H "Authorization: Bearer $TOKEN"
```

## Rampart로 로그인하는 서비스

다른 서비스가 Rampart 계정으로 로그인하게 합니다. 시스템 설정의 SSO 연동에서 서비스를 등록하면 연동 가이드에 설정값의 예가 나옵니다. 토큰은 `Authorization` 헤더로만 받습니다.

## AI 도구

아바타 메뉴의 「나의 MCP 연결」에서 연결합니다. AI 도구가 스키마 메타를 찾아볼 수 있고, 볼 수 있는 범위는 연결한 사용자의 권한을 따릅니다.
