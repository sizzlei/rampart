---
title: 네트워크와 프록시
description: 열어야 할 포트와 HTTPS 프록시 뒤에 둘 때의 설정입니다.
---

# 네트워크와 프록시

## Rampart로 들어오는 접속

| 출발지 | 포트 | 용도 |
| --- | --- | --- |
| 사용자의 브라우저, 외부 연동, 애드온팩 | 프록시의 443 | 화면과 API |
| 프록시 | 3000 | `-port`로 바꿀 수 있습니다 |

## Rampart에서 나가는 접속

| 목적지 | 포트 | 언제 |
| --- | --- | --- |
| 메타 DB | 3306 | 항상 |
| 관리할 DB | 등록한 포트 | 계정 작업, 검증, 점검 |
| `*.amazonaws.com` | 443 | AWS를 연동했을 때 |
| `slack.com` | 443 | Slack을 연동했을 때 |

화면의 글꼴과 스크립트를 모두 서버가 직접 내려주므로 브라우저가 외부 CDN에 접속하지 않아도 됩니다. 라이센스도 서버 안에서 확인합니다.

## 프록시 뒤에 둘 때

시스템 설정의 보안 정책에서 세 가지를 맞추고 서버를 다시 시작합니다.

| 설정 | 넣는 값 |
| --- | --- |
| 서비스 주소 | 사용자가 보는 `https://…` 주소. 다르면 로그인과 저장이 403으로 거절됩니다 |
| 신뢰 프록시 | 프록시의 IP나 CIDR. 비우면 감사 로그와 요청 제한이 모두 프록시의 IP로 처리됩니다 |
| 접속 IP 헤더 | 비우면 `X-Forwarded-For` |

```nginx
server {
    listen 443 ssl;
    server_name rampart.example.com;
    # ssl_certificate …;  ssl_certificate_key …;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
    }
}
```
