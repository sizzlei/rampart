---
title: AWS 정리와 알림
description: 유지 관리 알림, 로그 보존 관리, 스냅샷 정리, 기간제 DB 정리의 설정입니다.
---

# AWS 정리와 알림

정한 시각에 AWS를 확인하고, 확인할 내용이 있으면 Slack으로 알리는 애드온 4종입니다.

## 공통 설정

4종 모두 `Slack` 섹션이 필요합니다. 애드온마다의 설정은 그 아래 `Regulator` 섹션에 적습니다.

```yaml
Param:
  - ConfigId: Slack
    Conf:
      BotToken: ${{ secrets.SLACK_BOT_TOKEN }}
      ChannelId: C0123456789
```

| 섹션 | 키 | 필수 | 기본값 | 설명 |
| --- | --- | --- | --- | --- |
| `Slack` | `BotToken` | 예 | | 봇 토큰 |
| `Slack` | `ChannelId` | 예 | | 알릴 채널. 비공개 채널이면 봇을 초대합니다 |
| `Slack` | `Dba_Mention` | | 없음 | 확인이 필요할 때 붙일 멘션 |
| `Regulator` | `Target_Accounts` | 예 | | AWS 계정 번호. 따옴표로 감쌉니다 |
| `Regulator` | `Run_At` | | `10:00` | 하루 한 번 실행하는 시각. 유지 관리 알림은 `Run_Times`를 씁니다 |

- 봇에는 `chat:write`가 필요합니다. 기간제 DB 정리는 요청자에게 DM을 보내므로 `users:read.email`, `users:read`, `im:write`도 필요합니다.
- 켜거나 재시작한 직후에는 실행하지 않고 다음 실행 시각을 기다립니다.

::: warning 처음에는 Dry_Run을 적지 않고 켭니다
Slack에 온 대상 목록을 확인한 뒤 `Dry_Run: false`로 바꿉니다. 유지 관리 알림은 읽기만 하므로 해당하지 않습니다.
:::

## 유지 관리 알림

RDS와 DocumentDB의 유지 관리 예정을 알립니다. 한 주에 한 번 전체 목록을 보내고, 그 밖에는 새로 등록된 예정과 적용일이 가까운 예정을 보냅니다.

```yaml
  - ConfigId: Regulator
    Conf:
      Target_Accounts: ["111122223333"]
      Run_Times: ["10:00", "16:00"]
      Run_Weekday: mon
```

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `Run_Times` | `["10:00", "16:00"]` | 실행 시각. 그날 두 번째부터는 새로 등록된 예정만 알립니다 |
| `Run_Weekday` | `mon` | 전체 목록을 보내는 요일 |
| `Remind_Days` | `[7, 3, 1]` | 적용일까지 이만큼 남으면 다시 알립니다 |
| `Imminent_Days` | `3` | 남은 일수가 이 값 이하이면 임박으로 표시합니다 |
| `Except_Actions` | 없음 | 알리지 않을 작업. 예: `[os-upgrade]` |

## 로그 보존 관리

CloudWatch의 DB 로그 그룹마다 보존 기간을 설정하고, 해당 DB의 태그를 복사합니다. DB가 삭제되고 마지막 로그에서 보존 기간이 지난 로그 그룹은 지웁니다.

```yaml
  - ConfigId: Regulator
    Conf:
      Target_Accounts: ["111122223333"]
      Retention_Days: {"111122223333": 30}
      Sync_Tags: [Team, Project]
```

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `Retention_Days` | 필수 | 계정마다의 보존 기간(일). CloudWatch Logs가 받는 값만 됩니다 |
| `Except_Groups` | 없음 | `로그 그룹 이름: 일수`. 이 보존 기간을 쓰고 지우지 않습니다 |
| `Sync_Tags` | 없음 | DB에서 복사할 태그 |
| `Max_Deletes_Per_Run` | `20` | 한 번 실행할 때 지울 수 있는 최대 수 |
| `Dry_Run` | `true` | 바꾸지 않고 대상만 알립니다 |

## 스냅샷 정리

수동 스냅샷을 이름의 접두사마다 정한 보관 일수에 맞춰 지웁니다. 자동 백업, AWS Backup, 공유받은 스냅샷은 지우지 않습니다. 정책이 없는 이름은 지우지 않고 알립니다.

```yaml
  - ConfigId: Regulator
    Conf:
      Target_Accounts: ["111122223333"]
      Retention_Policy:
        share: 7
        archive: 0      # 계속 보관
```

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `Retention_Policy` | 필수 | `접두사: 보관 일수`. 0이면 계속 보관합니다 |
| `Prefix_Divider` | `-` | 이름에서 이 문자가 처음 나오는 위치의 앞부분을 접두사로 봅니다 |
| `Except_Snapshots` | 없음 | 지우지 않을 스냅샷의 이름 |
| `Max_Deletes_Per_Run` | `20` | 한 번 실행할 때 지울 수 있는 최대 수 |
| `Dry_Run` | `true` | 지우지 않고 대상만 알립니다 |

## 기간제 DB 정리

만료 태그가 붙은 DB를 만료 전에 요청자에게 Slack DM으로 알리고, 만료되면 지웁니다. 부하 시험이나 데이터 확인용으로 만든 DB에 씁니다.

::: danger 되돌릴 수 없습니다
마지막 스냅샷을 남기지 않고 자동 백업까지 지웁니다. 삭제 방지가 켜져 있으면 지우지 않고 알립니다.
:::

Rampart에서 기간제로 복제한 DB에는 태그가 자동으로 붙습니다. 직접 붙일 때는 앞의 세 태그가 모두 있어야 대상이 됩니다.

| 태그 | 설명 |
| --- | --- |
| `ReqEmail` | 요청자의 이메일. 안내를 받습니다 |
| `ReqTicket` | 요청 티켓 |
| `ExpireDate` | 만료일. 예: `2027-01-31` |
| `ExpireTime` | 만료 시각. 스케일 아웃으로 더한 Reader만 봅니다 |
| `DependenceKey` | 함께 지울 Secret의 이름 |

클러스터에 붙이면 멤버까지 지우고, Aurora의 멤버 인스턴스에만 붙이면 그 Reader만 지웁니다. Writer는 따로 지우지 않습니다.

```yaml
  - ConfigId: Regulator
    Conf:
      Target_Accounts: ["111122223333"]
      Notify_Before_Days: 3
      Delete_After_Days: 2
  - ConfigId: Links
    Conf:
      Ticket_Url_Prefix: https://example.com/browse/
      Extend_Url: https://example.com/request
```

| 섹션 | 키 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `Regulator` | `Notify_Before_Days` | 필수 | 만료 며칠 전에 안내할지 |
| `Regulator` | `Delete_After_Days` | 필수 | 만료일에서 며칠 뒤부터 지울지 |
| `Regulator` | `Max_Deletes_Per_Run` | `5` | 한 번 실행할 때 지울 수 있는 최대 수 |
| `Regulator` | `Secret_Recovery_Days` | `7` | Secret의 복구 기간. 7~30 |
| `Regulator` | `Dry_Run` | `true` | 지우거나 안내하지 않고 대상만 채널에 알립니다 |
| `Links` | `Ticket_Url_Prefix` | 필수 | 뒤에 티켓 번호를 붙여 링크를 만듭니다 |
| `Links` | `Extend_Url` | 필수 | 연장을 요청하는 페이지 주소 |
| `ScaleOut` | `Target_Accounts` | 섹션이 없으면 안 씀 | 스케일 아웃 Reader만 지울 계정. 운영 계정은 여기에만 적습니다 |
| `ScaleOut` | `Dry_Run` | `true` | 이 계정들의 `Dry_Run`. `Regulator`와 따로입니다 |

## AWS 권한

[수집 애드온](./collector.md#aws-권한)과 같은 Role에 더합니다.

| 애드온 | 항상 | `Dry_Run: false`일 때 더할 것 |
| --- | --- | --- |
| 유지 관리 알림 | `rds:DescribePendingMaintenanceActions` | 없음 |
| 로그 보존 관리 | `rds:DescribeDBClusters`, `rds:DescribeDBInstances`, `logs:DescribeLogGroups`, `logs:DescribeLogStreams`, `logs:ListTagsForResource` | `logs:PutRetentionPolicy`, `logs:TagResource`, `logs:DeleteLogGroup` |
| 스냅샷 정리 | `rds:DescribeDBSnapshots`, `rds:DescribeDBClusterSnapshots` | `rds:DeleteDBSnapshot`, `rds:DeleteDBClusterSnapshot` |
| 기간제 DB 정리 | `rds:DescribeDBClusters`, `rds:DescribeDBInstances`, `secretsmanager:DescribeSecret` | `rds:DeleteDBInstance`, `rds:DeleteDBCluster`, `secretsmanager:DeleteSecret` |
