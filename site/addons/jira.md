---
title: Jira 옵션 동기화
description: DB 목록을 Jira 드롭다운 필드의 선택지와 동기화합니다.
---

# Jira 옵션 동기화

DB 목록을 Jira Cloud 드롭다운 필드의 옵션과 동기화합니다. 옵션 값은 `DB 이름 [리소스 ID]`입니다. DB의 이름이 바뀌어도 같은 옵션을 고칩니다.

| DB 목록 | Jira 옵션 | 하는 일 |
| --- | --- | --- |
| 있음 | 없음 | 옵션을 만듭니다 |
| 있음 | 이름이 다름 | 이름을 고칩니다 |
| 있음 | 비활성 | 다시 활성으로 바꿉니다 |
| 없음 | 활성 | 비활성으로 바꿉니다. 지난 이슈의 값은 그대로 보입니다 |

옵션을 지우지는 않습니다. 어느 DB인지 알 수 없는 옵션은 그대로 둡니다.

::: warning 처음에는 Dry_Run: true로 켭니다
다른 애드온과 달리 적지 않으면 바로 Jira를 바꿉니다. 상태 화면의 건수를 확인한 뒤 지웁니다.
:::

## 설정

```yaml
Param:
  - ConfigId: Jira
    Conf:
      BaseUrl: https://example.atlassian.net
      Email: jira-admin@example.com
      ApiToken: ${{ secrets.JIRA_API_TOKEN }}
  - ConfigId: Syncer
    Conf:
      Dry_Run: true
      Fields:
        - Name: DB 대상
          Field_Id: customfield_10050
          Manual_Options: [기타]
```

Jira 계정에는 Administer Jira 전역 권한이 필요합니다. 권한 범위가 넓으므로 전용 계정을 권합니다.

| 섹션 | 키 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `Jira` | `BaseUrl`, `Email`, `ApiToken` | 필수 | Jira Cloud 주소와 옵션을 고칠 계정 |
| `Slack` | `BotToken`, `ChannelId` | 없음 | 실패한 필드가 있을 때 알립니다. 섹션을 빼도 됩니다 |
| `Syncer` | `Sync_Interval` | `10m` | 동기화 주기 |
| `Syncer` | `Dry_Run` | `false` | 바꾸지 않고 로그와 상태 화면에만 보입니다 |
| `Syncer` | `Max_Disable_Ratio` | `30` | 한 번 실행할 때 비활성으로 바꿀 수 있는 비율(%). 넘으면 그 필드는 바꾸지 않고 알립니다 |
| `Syncer` | `Fields` | 필수 | 동기화할 필드 목록 |

## 필드마다 정하는 것

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `Field_Id` | 필수 | `customfield_10050` 같은 필드 ID |
| `Context_Id` | 자동 확인 | 필드에 컨텍스트가 둘 이상이면 적습니다 |
| `Name` | `Field_Id` | 상태 화면과 알림에 보일 이름 |
| `Scope` | `CLUSTER_AND_STANDALONE` | `CLUSTER`, `STANDALONE`, `ALL` 중에서 선택할 수도 있습니다 |
| `Env` | 전체 | 소속 이름이나 소속 ID. 직접 등록한 DB 전부는 `direct` |
| `Engines` | 전체 | `mysql`, `postgres`, `oracle`, `docdb` 등 |
| `Exception_Prefix` | 없음 | 이 접두사로 시작하는 DB는 제외합니다 |
| `Manual_Options` | 없음 | 직접 추가한 옵션 값. 변경하지 않습니다 |
