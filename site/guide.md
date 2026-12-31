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
- **DB는 주소만으로 등록합니다.** IDC나 직접 운영하는 서버의 DB도 등록할 수 있습니다. AWS 계정이 없어도 쓸 수 있습니다.
- **실제 DB와 비교합니다.** 등록하지 않은 계정이 남아 있는지 찾고, 점검 SQL을 정한 날짜에 실행합니다.
- **기록을 남깁니다.** 로그인과 권한, 계정, 설정을 바꾼 사람과 접속 IP를 감사 로그에 남깁니다.

## 구성

| 구성 | 역할 | 필수 여부 |
| --- | --- | --- |
| Rampart 서버 | 화면과 API, 예약 작업 | 필수 |
| 메타 DB | 등록 정보와 암호화한 비밀번호를 저장하는 MySQL 8.0 이상 | 필수 |
| HTTPS 프록시 | 로드 밸런서나 nginx. 서버는 HTTP로만 응답합니다 | 권장 |
| [애드온팩](./addons/overview.md) | AWS의 DB 목록과 테이블 구조 수집, 정리와 알림 | 선택 |

애플리케이션은 DB에 직접 접속하고 Rampart를 거치지 않습니다. Rampart가 멈춰도 서비스는 계속됩니다.

## 지원하는 DB

| 엔진 | 계정 작업 · 검증 · 점검 | 스키마 메타 수집 |
| --- | --- | --- |
| MySQL | 지원 | 지원 |
| PostgreSQL | 지원 | 지원 |
| Oracle | 지원 | 지원 |

## 전체 기능

화면에는 권한이 있는 메뉴만 나옵니다. <Badge type="info" text="AWS" /> 표시는 AWS 계정을 등록해야 열립니다. AWS를 쓰지 않으면 [한 번에 끌 수 있습니다](./aws/overview.md#켜고-끄기).

### 모든 사용자

| 기능 | 하는 일 |
| --- | --- |
| [나의 DB 계정 정보](./using/my-accounts.md) | 내 그룹에 허용된 DB의 주소와 계정을 보고, 그룹 가입을 요청합니다 |
| [키스토어](./using/keystore.md) | API 키 같은 비밀값을 그룹이 함께 보관합니다 |
| [스키마 메타 찾기](./using/schema-search.md) | 여러 DB의 테이블과 컬럼, 인덱스를 찾습니다 |
| [데이터 리포트](./databases/reports.md) | 허용된 조회를 실행하고 Excel로 받습니다 |
| [알림](./using/dashboard.md#알림) | 요청 결과와 처리할 일을 받습니다 |
| [나의 Secret Key](./aws/secrets.md#그룹에-공유하기) <Badge type="info" text="AWS" /> | 그룹에 공유된 Secret의 이름과 태그를 봅니다 |
| [AI 도구 연결](./integrations/mcp.md) | AI 도구에서 테이블 구조를 찾습니다 |

### DB와 계정 관리

| 기능 | 하는 일 |
| --- | --- |
| [대시보드](./using/dashboard.md) | DB 현황과 처리할 일을 봅니다 |
| [DB 등록](./databases/register.md) | 소속을 만들고 DB를 등록합니다 |
| [DB 목록과 상세](./databases/manage.md) | DB를 찾고 접속 정보, 마스터 계정, 태그, 이력을 봅니다 |
| [계정 관리](./databases/accounts.md) | 계정 등록, 공통 계정, 비밀번호 일괄 변경 |
| [계정 검증](./databases/verify.md) | 실제 DB의 계정과 비교합니다 |
| [DB 정기 점검](./databases/inspection.md) | 점검 SQL을 예약 실행하고 결과를 남깁니다 |
| [임시 계정 페이지](./databases/temp-pages.md) | 외부 사람에게 기간을 정해 계정을 보여 줍니다 |
| [스키마 메타 관리](./databases/schema-meta.md) | 수집 현황, 인덱스 점검, 구조 변경 이력 |

### AWS 기능

| 기능 | 하는 일 |
| --- | --- |
| [DB 복제](./aws/db-clone.md) | 스냅샷으로 새 DB를 만들고 만료일에 지웁니다 |
| [Reader 추가와 마스터 비밀번호](./aws/reader-and-master.md) | 읽기 인스턴스를 더하고 AWS의 비밀번호를 바꿉니다 |
| [Secret Key](./aws/secrets.md) | Secret을 만들고 그룹에 공유합니다 |
| [보안 그룹](./aws/security-groups.md) | 표준 보안 그룹과 열린 규칙을 확인합니다 |
| [운영 리포트](./aws/backup-report.md) | 백업과 스냅샷 상태를 월 단위로 봅니다 |
| [태그 관리](./aws/tags.md) | DB와 Secret의 태그를 한 번에 바꿉니다 |

### 권한과 운영

| 기능 | 하는 일 |
| --- | --- |
| [그룹과 역할](./access/groups-and-roles.md) | 메뉴 권한과 볼 수 있는 DB 계정을 정합니다 |
| [사용자 등록과 OTP](./access/users.md) | 사용자를 등록하고 OTP를 초기화합니다 |
| [감사 로그](./access/audit-log.md)와 [백업](./access/audit-backup.md) | 누가 무엇을 했는지 찾고 따로 보관합니다 |
| [시스템 상태](./operations/system-status.md) | 서버와 스케줄러, 애드온의 상태를 봅니다 |
| [시스템 설정](./operations/settings.md) | 보안 정책, 연동, 기능, 라이센스를 바꿉니다 |
| [애드온 7종](./addons/overview.md) | 수집과 정리, 알림을 자동으로 합니다 |
| [Slack](./operations/integrations.md#slack), [조회 API](./integrations/openapi.md), [SSO](./integrations/sso.md), [데스크톱 앱](./integrations/desktop-apps.md) | 다른 서비스와 연결합니다 |

## 읽는 순서

- 처음 설치한다면 [설치](./getting-started/install.md), [설치 후 할 일](./getting-started/after-install.md), [첫 계정 공유하기](./getting-started/first-access.md) 순서로 봅니다.
- 계정을 받아 쓰는 개발자라면 [나의 DB 계정 정보](./using/my-accounts.md)만 보면 됩니다.
- 도입을 검토한다면 [보안](./concepts/security.md)과 [자주 묻는 질문](./faq.md)을 먼저 봅니다.
