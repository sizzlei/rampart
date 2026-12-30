# Rampart

**필요한 DB 계정만, 필요한 사람에게.** 여러 DB 의 접속 정보, 계정, 비밀번호, 권한을 한곳에서 다루고 누가 무엇을 했는지 남기는 설치형 DB 관리 도구입니다.

[소개 페이지](https://sizzlei.github.io/rampart/) · [애드온](https://sizzlei.github.io/rampart/addons.html) · [설치 안내](https://sizzlei.github.io/rampart/install.html) · [문의](https://github.com/sizzlei/rampart/issues)

> 첫 배포를 준비하고 있습니다. 아직 내려받을 수 있는 파일은 없습니다.

![나의 DB 계정 정보 화면: 그룹에 허용된 DB 3개의 주소와 계정이 보이고 비밀번호는 가려져 있음](docs/images/my-accounts.webp)

## 할 수 있는 일

| 쓰는 사람 | 할 수 있는 일 |
|---|---|
| 개발자 | 내 그룹에 허용된 DB 의 접속 주소와 계정 보기 |
| DBA | DB 등록, 계정 관리, 비밀번호 일괄 변경, 실제 DB 와 계정 대조, 정기 점검 |
| 관리자 | 사용자 · 그룹 · 역할 관리, 감사 로그 확인 |

- **그룹 단위 허용**: 계정을 그룹에 허용하면 그룹에 속한 사람만 봅니다.
- **클라우드 밖의 DB**: MySQL · PostgreSQL · Oracle 을 주소만으로 등록합니다. AWS 계정이 없어도 됩니다.
- **계정 검증**: 실제 DB 에만 있거나 Rampart 에만 있는 계정을 찾아냅니다.
- **정기 점검**: 점검 SQL 을 예약 실행하고 결과를 회차로 남깁니다.
- **보호와 기록**: 이메일과 OTP 로 로그인합니다. DB 비밀번호는 암호화해 저장하고, 주요 작업은 감사 로그에 남깁니다.

<details>
<summary>화면 더 보기</summary>

**그룹 DB 접근 제어**

![그룹에 DB 계정을 허용하는 화면](docs/images/group-access.webp)

**계정 검증**

![실제 DB 와 대조해 미등록 계정을 표시한 화면](docs/images/verify.webp)

**DB 정기 점검**

![점검 회차 결과 화면](docs/images/inspection.webp)

**감사 로그**

![최근 7일의 활동 기록 화면](docs/images/audit.webp)

</details>

화면은 모두 예시 데이터로 찍었습니다.

## 설치에 필요한 것

| 항목 | 필요한 것 |
|---|---|
| 서버 | CPU 1개, 메모리 512MB 부터 |
| 메타 DB | MySQL 8.0 이상(MariaDB 는 지원하지 않습니다) |
| 로그인 | 관리자의 OTP 앱 |
| 라이센스 키 | 사용자와 DB 를 등록할 때. 받는 방법은 첫 배포 때 안내합니다 |
| AWS · Slack | 선택 |

서버를 띄우고 로그에 나온 주소를 브라우저로 열면 설치 마법사가 세 단계로 안내합니다. 자세한 순서는 [설치 안내](https://sizzlei.github.io/rampart/install.html)에 있습니다.

## 구성

| 구성 | 하는 일 | 필요한가 | 상태 |
|---|---|---|---|
| Rampart 서버 | 화면, 계정과 권한, 정기 점검, 외부 연동 API | 필수 | 첫 배포 준비 중 |
| [애드온팩](https://sizzlei.github.io/rampart/addons.html) | AWS 의 DB 목록과 테이블 구조 수집, 유지 관리 알림, 스냅샷 · 로그 정리, Jira 옵션 동기화 | 선택 | 첫 배포 준비 중 |
| 데스크톱 앱 | Rampart 계정으로 로그인해 쓰는 DBA 용 앱과 쿼리 도구 | 선택 | 개발 예정 |

서버만 설치해도 직접 등록한 DB 를 관리할 수 있습니다.

## 이 레포에 대해

소개 페이지와 설치 안내만 있는 레포입니다. 제품의 소스 코드는 공개하지 않습니다. 질문과 제안은 [이슈](https://github.com/sizzlei/rampart/issues)에 남겨 주세요. 이슈는 누구나 볼 수 있으니 비밀번호나 실제 접속 주소는 적지 말아 주세요.
