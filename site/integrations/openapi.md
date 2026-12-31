---
title: 조회 API
description: 외부 시스템이 DB 목록과 계정, 스키마 메타를 읽는 방법입니다.
---

# 조회 API

배포 도구나 사내 시스템이 Rampart의 정보를 읽을 때 씁니다. 읽기만 할 수 있습니다.

## 토큰 발급

1. 「OpenAPI 토큰 관리」에서 **토큰 발급**을 누릅니다.
2. 어디에 쓰는지 알 수 있는 이름을 적고 만료를 고릅니다. 기간은 나중에 늘릴 수 없습니다.
3. 필요한 권한만 고르고 OTP를 확인합니다.

토큰은 발급할 때 한 번만 보입니다. 바로 비밀 저장소에 넣습니다.

| 권한 | 읽을 수 있는 것 |
| --- | --- |
| `read:targets` | DB 목록, 환경, AWS 계정 |
| `read:hosts` | 클러스터와 인스턴스의 주소 |
| `read:accounts` | DB 계정과 공통 계정. **비밀번호가 포함됩니다** |
| `read:credentials` | 마스터 계정과 점검 계정. **비밀번호가 포함됩니다** |
| `read:password_policy` | 비밀번호 변경 대상과 검증 예외 |
| `read:schema_meta` | 테이블 구조, 인덱스 통계, 구조 변경 이력 |

## 호출

발급한 토큰으로 30분짜리 임시 토큰을 받고, 임시 토큰으로 호출합니다.

```bash
TOKEN=$(curl -s -X POST https://rampart.example.com/api/v2/external/auth/token \
  -H "Authorization: Bearer $RAMPART_API_KEY" | jq -r .data.TempToken)

curl -s -X POST https://rampart.example.com/api/v2/external/resources \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"Env": "all", "Engines": ["mysql"]}'
```

| 응답 | 확인할 것 |
| --- | --- |
| 401 | 임시 토큰이 만료됐거나, 발급한 토큰을 그대로 썼습니다 |
| 403 | 토큰에 그 권한이 없습니다 |

## 관리

- 토큰마다 최근 호출 이력과 실패 횟수를 봅니다.
- 곧 만료되는 토큰과 30일 넘게 쓰지 않은 토큰을 따로 표시합니다.
- 폐기하면 바로 막힙니다. 이미 받은 임시 토큰은 남은 시간(최대 30분) 동안 동작합니다.
