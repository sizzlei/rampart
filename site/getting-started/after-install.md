---
title: 설치 후 할 일
description: 로그인한 뒤 사용자를 등록하기 전에 설정할 항목입니다.
---

# 설치 후 할 일

관리자로 처음 로그인했다면 순서대로 진행합니다.

1. **라이센스를 넣습니다.** 설치할 때 넣지 않았다면 시스템 설정의 라이센스에 붙여 넣습니다. 없으면 사용자와 DB를 등록할 수 없습니다. [라이센스](../operations/license.md)
2. **관리자를 한 사람 더 등록합니다.** 관리자가 한 명뿐일 때 OTP를 분실하면 화면에서 로그인할 수 없습니다. [사용자 등록과 OTP](../access/users.md)
3. **접속 주소를 맞춥니다.** 프록시 뒤라면 서비스 주소와 신뢰 프록시를 넣고 서버를 다시 시작합니다. [네트워크와 프록시](../operations/network.md#프록시-뒤에-둘-때)
4. **Slack을 연결합니다(선택).** 알림과 본인 인증, 데이터 리포트의 Excel 내려받기에 씁니다. [연동](../operations/integrations.md#slack)
5. **AWS를 쓸지 정합니다.** 쓰지 않으면 [AWS 기능](../aws/overview.md#켜고-끄기)을 끄고, 쓰면 [AWS 권한](../operations/aws.md)을 준비합니다.
6. **소속을 만들고 DB를 등록합니다.** [DB 등록](../databases/register.md)
7. **역할과 그룹을 만들고 사용자를 넣습니다.** [첫 계정 공유하기](./first-access.md)
8. **백업을 확인합니다.** 메타 DB가 백업되고 있는지, [감사 로그](../access/audit-backup.md)를 따로 보관할지 정합니다. [백업과 업그레이드](../operations/backup-upgrade.md)
