---
title: SSO 연동
description: Grafana 같은 서비스가 Rampart 계정으로 로그인하게 합니다.
---

# SSO 연동

Grafana나 Jenkins처럼 OAuth 2.0을 지원하는 서비스가 Rampart 계정으로 로그인하게 합니다. 로그인하지 않는 바로가기 링크만 메뉴에 걸어 둘 수도 있습니다.

## 서비스 등록

1. 시스템 설정의 「SSO 연동」에서 **서비스 추가**를 누릅니다.
2. 이름과 Redirect 주소를 넣고, 메뉴에 보일 역할을 고릅니다.
3. 나온 Client ID와 시크릿을 서비스 설정에 넣습니다.

시크릿은 관리 권한이 있으면 나중에도 볼 수 있고, 볼 때마다 감사 로그에 남습니다.

## Grafana 예시

```ini
[auth.generic_oauth]
enabled = true
name = Rampart
client_id = <Client ID>
client_secret = <시크릿>
auth_url = https://rampart.example.com/api/auth/oauth/authorize
token_url = https://rampart.example.com/api/auth/oauth/token
api_url = https://rampart.example.com/api/auth/oauth/userinfo
role_attribute_path = role == 'ADMIN' && 'Admin' || 'Viewer'
```

Rampart 관리자는 Grafana의 Admin, 나머지는 Viewer가 됩니다.

## 사용자 정보

| 키 | 값 |
| --- | --- |
| `email`, `login` | 이메일. 로그인 ID로 씁니다 |
| `name` | 이름 |
| `role` | 관리자는 `ADMIN`, 그 밖은 `USERS` |

## 알아 둘 점

- 사용자의 역할에 **SSO 연동 서비스 로그인** 권한이 있어야 합니다.
- 토큰은 `Authorization` 헤더로만 받습니다.
- 서명 키를 바꾸면 이미 발급한 토큰이 모두 만료되어 다시 로그인해야 합니다.
- 최근 30일의 로그인 수와 실패 수를 서비스마다 볼 수 있습니다.
