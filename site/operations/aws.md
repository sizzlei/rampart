---
title: AWS 권한
description: AWS 계정의 DB를 다룰 때 서버와 대상 Role에 필요한 권한입니다.
---

# AWS 권한

AWS를 쓰지 않으면 건너뜁니다. 어떤 기능이 있는지는 [AWS 기능 소개](../aws/overview.md)에 있습니다. Role은 두 종류입니다.

```text
서버의 Role  ──AssumeRole──▶  AWS 계정마다 하나씩 둔 대상 Role
```

예시의 `111122223333`은 서버가 있는 계정, `444455556666`은 DB가 있는 계정입니다. 두 계정이 같아도 Role은 나눕니다.

## 서버의 Role

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {"Sid": "AssumeTargets", "Effect": "Allow", "Action": "sts:AssumeRole",
     "Resource": "arn:aws:iam::444455556666:role/rampart-target"}
  ]
}
```

쓰는 기능에 따라 더합니다.

| 기능 | 권한 |
| --- | --- |
| 마스터 키를 KMS로 보호 | `kms:Encrypt`, `kms:Decrypt`, `kms:ReEncryptFrom`, `kms:ReEncryptTo`, `kms:DescribeKey`, `kms:GetKeyRotationStatus`, `kms:ListKeyRotations` |
| 감사 로그를 S3로 백업 | `s3:PutObject`, `s3:AbortMultipartUpload` |
| 그 백업을 KMS 키로 암호화 | `kms:GenerateDataKey`, `kms:Decrypt` |

## 대상 Role

신뢰 정책은 서버의 Role만 허용합니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {"Effect": "Allow", "Principal": {"AWS": "arn:aws:iam::111122223333:role/rampart-server"}, "Action": "sts:AssumeRole"}
  ]
}
```

사용하는 기능의 권한만 부여합니다. 조회 권한만으로 시작해도 됩니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {"Sid": "Read", "Effect": "Allow", "Resource": "*", "Action": [
      "rds:DescribeDBInstances", "rds:DescribeDBClusters", "rds:DescribeDBSubnetGroups",
      "rds:DescribeDBParameterGroups", "rds:DescribeDBClusterParameterGroups",
      "rds:DescribeDBSnapshots", "rds:DescribeDBClusterSnapshots", "rds:ListTagsForResource",
      "ec2:DescribeVpcs", "ec2:DescribeSecurityGroups",
      "secretsmanager:ListSecrets", "secretsmanager:DescribeSecret", "kms:DescribeKey"]}
  ]
}
```

| 더할 기능 | 권한 |
| --- | --- |
| 태그 관리 | `rds:AddTagsToResource`, `rds:RemoveTagsFromResource`, `secretsmanager:TagResource`, `secretsmanager:UntagResource` |
| Secret 만들기 · 보기 · 고치기 · 지우기 | `secretsmanager:`의 `CreateSecret`, `GetSecretValue`, `UpdateSecret`, `DeleteSecret`, `RestoreSecret`, `TagResource`. 대상은 이름 접두사로 제한합니다 |
| 마스터 비밀번호를 AWS에서 바꾸기 | `rds:ModifyDBInstance`, `rds:ModifyDBCluster` |
| DB 복제와 Reader 추가 | 스냅샷 만들기 · 복사 · 공유 · 복원, 인스턴스 만들기 · 바꾸기 · 지우기, 태그 |

- 암호화한 DB를 복제하면 원본과 새 DB의 KMS 키에도 권한이 필요합니다. AWS가 관리하는 기본 키로 암호화한 스냅샷은 다른 계정과 공유할 수 없습니다.
- 점검 증적을 S3에 저장하면 그 버킷의 `s3:PutObject`를 더합니다.
- 애드온이 쓰는 권한은 [AWS 목록 수집](../addons/collector.md#aws-권한)과 [AWS 정리와 알림](../addons/regulators.md#aws-권한)에 있습니다.
