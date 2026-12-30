---
title: AWS 목록 수집
description: AWS 계정의 클러스터와 인스턴스, 보안 그룹, 스냅샷, Secret 목록을 Rampart와 맞춥니다.
---

# AWS 목록 수집

AWS 계정마다 클러스터와 인스턴스를 읽어 Rampart의 목록에 맞춥니다. 대상은 「DB 소속」에서 수집을 켠 AWS 계정입니다.

권한이 없거나 AWS가 응답하지 않아 읽지 못한 종류는 보내지 않습니다. 이때 Rampart의 목록은 지워지지 않습니다.

```yaml
Param:
  - ConfigId: collector
    Conf:
      Collect_interval: 10m
      Collect_security_groups: true
      Collect_snapshot_interval: 1h
```

| 키 | 필수 | 기본값 | 뜻 |
| --- | --- | --- | --- |
| `Collect_interval` | 예 | | 수집 간격 |
| `Exception_Prefix` | | 없음 | 이름이 이 접두사로 시작하면 보내지 않습니다. 예: `["tmp-"]` |
| `Collect_security_groups` | | `false` | 보안 그룹과 인바운드 규칙도 모읍니다 |
| `Collect_snapshot_interval` | | 모으지 않음 | 스냅샷을 모으는 간격 |
| `Collect_secrets` | | `false` | Secrets Manager의 Secret 목록을 모읍니다. 값은 읽지 않습니다 |
| `Secret_Prefix` | | `/dba` | 모을 Secret 이름의 앞부분 |

## AWS 권한

애드온팩이 도는 곳에는 소속마다 적은 Role로 들어갈 `sts:AssumeRole`이 필요합니다. 그 Role에는 다음을 줍니다.

| 언제 | 권한 |
| --- | --- |
| 항상 | `rds:DescribeDBClusters`, `rds:DescribeDBInstances` |
| 보안 그룹 | `ec2:DescribeSecurityGroups` |
| 스냅샷 | `rds:DescribeDBSnapshots`, `rds:DescribeDBClusterSnapshots` |
| Secret | `secretsmanager:ListSecrets` |

소속의 Role ARN이 다른 AWS 계정의 것이면 그 계정은 건너뜁니다.
