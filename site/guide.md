---
title: Rampart 설명서
description: Rampart가 하는 일과 구성, 설명서의 순서입니다.
---

# Rampart 설명서

Rampart는 여러 DB의 접속 주소와 계정, 비밀번호, 권한을 한곳에서 다루는 설치형 웹 도구입니다. 관리자가 DB와 계정을 등록하고 그룹에 허용하면, 개발자는 자기 그룹에 허용된 것만 봅니다.

::: info 첫 배포를 준비하고 있습니다
아직 내려받을 수 있는 파일은 없습니다. 이 설명서는 첫 배포 버전을 기준으로 미리 적은 것입니다.
:::

- **계정은 그룹에 허용합니다.** 사용자를 그룹에 넣거나 빼면 볼 수 있는 계정도 함께 바뀝니다.
- **DB는 주소만으로 등록합니다.** IDC나 직접 운영하는 서버의 DB도 됩니다. AWS 계정이 없어도 쓸 수 있습니다.
- **실제 DB와 대조합니다.** 등록하지 않은 계정이 남아 있는지 찾고, 점검 SQL을 정한 날짜에 실행합니다.
- **기록을 남깁니다.** 로그인과 권한, 계정, 설정을 바꾼 사람과 접속 IP를 감사 로그에 적습니다.

## 구성

| 구성 | 하는 일 | 필요한가 |
| --- | --- | --- |
| Rampart 서버 | 화면과 API, 예약 작업 | 필수 |
| 메타 DB | 등록 정보와 암호화한 비밀번호를 저장하는 MySQL 8.0 이상 | 필수 |
| HTTPS 프록시 | 로드 밸런서나 nginx. 서버는 HTTP로만 응답합니다 | 권장 |
| [애드온팩](./addons/overview.md) | AWS의 DB 목록과 테이블 구조 수집, 정리와 알림 | 선택 |

애플리케이션은 DB에 직접 접속하고 Rampart를 거치지 않습니다. Rampart가 멈춰도 서비스는 계속됩니다.

## 지원하는 DB

| 엔진 | 계정 작업 · 검증 · 점검 | 스키마 메타 수집 |
| --- | --- | --- |
| MySQL | 됩니다 | 됩니다 |
| PostgreSQL | 됩니다 | 됩니다 |
| Oracle | 됩니다 | 됩니다 |

## 여기서 시작

- 처음 설치한다면 [설치](./getting-started/install.md), [설치 직후 할 일](./getting-started/after-install.md), [첫 계정 보여 주기](./getting-started/first-access.md) 순서로 봅니다.
- DB를 관리한다면 [DB 등록](./databases/register.md), [계정 관리](./databases/accounts.md), [계정 검증](./databases/verify.md), [DB 정기 점검](./databases/inspection.md)을 봅니다.
- 사용자와 권한을 맡았다면 [그룹과 역할](./access/groups-and-roles.md), [사용자 등록과 OTP](./access/users.md)를 봅니다.
- 도입을 검토한다면 [보안](./concepts/security.md)과 [자주 묻는 것](./faq.md)을 먼저 봅니다.
