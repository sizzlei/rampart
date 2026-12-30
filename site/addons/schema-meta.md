---
title: 스키마 메타 수집
description: 테이블과 컬럼, 인덱스의 구조를 수집해 검색하고 인덱스 점검과 변경 이력을 봅니다.
---

# 스키마 메타 수집

대상 DB에 읽기 전용으로 접속해 테이블, 컬럼, 인덱스의 구조와 인덱스 통계를 수집합니다. 테이블의 데이터는 읽지 않습니다. MySQL, PostgreSQL, Oracle을 지원합니다.

## 테이블 찾기

이름이나 코멘트로 찾으면 테이블이 있는 DB와 크기가 나옵니다. 누르면 컬럼과 인덱스까지 보입니다.

<Shot k="schema-table" alt="order_items 테이블의 상세: 추정 행 수 29,486, 컬럼 6개의 유형과 코멘트, 인덱스 4개" />

## 인덱스 점검

다른 인덱스가 대신할 수 있는 것과 정한 기간 동안 쓰이지 않은 것을 보여 줍니다. 인덱스를 지우지는 않습니다. 통계가 부족한 DB는 판정하지 않고 사유를 표시합니다.

<Shot k="index-check" :h="1120" alt="인덱스 점검 화면: 앞 컬럼이 같은 두 인덱스가 중복으로 표시됨" />

## 변경 이력

수집할 때마다 이전 구조와 비교해 달라진 내용을 기록합니다. 기록되는 시각은 실제로 변경된 시각이 아니라 변경을 확인한 시각입니다.

<Shot k="schema-changes" alt="변경 이력 화면: orders 테이블에 컬럼과 인덱스가 생기고 다른 테이블의 인덱스가 삭제된 기록" />

## 메타 계정

구조와 통계만 읽는 계정을 만들어 Rampart의 [공통 계정](../databases/accounts.md#공통-계정)에 등록합니다.

::: code-group

```sql [MySQL]
CREATE USER 'rampart_meta'@'%' IDENTIFIED BY '<비밀번호>' WITH MAX_USER_CONNECTIONS 3;
GRANT REFERENCES ON *.* TO 'rampart_meta'@'%';
GRANT SELECT ON mysql.innodb_table_stats TO 'rampart_meta'@'%';
GRANT SELECT ON mysql.innodb_index_stats TO 'rampart_meta'@'%';
GRANT SELECT ON performance_schema.table_io_waits_summary_by_index_usage TO 'rampart_meta'@'%';
```

```sql [PostgreSQL]
CREATE ROLE rampart_meta LOGIN PASSWORD '<비밀번호>' CONNECTION LIMIT 3;
```

```sql [Oracle]
CREATE USER rampart_meta IDENTIFIED BY "<비밀번호>";
GRANT CREATE SESSION, SELECT_CATALOG_ROLE TO rampart_meta;
```

:::

MySQL의 `REFERENCES`는 데이터를 읽지 못하면서 테이블이 목록에 보이게 합니다.

## 설정

테이블 구조를 6시간마다, 인덱스 통계를 새벽에 읽는 예입니다.

```yaml
Param:
  - ConfigId: meta
    Conf:
      Target_Accounts: ["111122223333", "direct"]   # AWS 계정과 직접 등록한 DB
      Structure_interval: 6h
      Stats_Window: "03:00-06:00"
      Db_Account: rampart_meta                      # 공통 계정에 등록한 이름
```

| 키 | 필수 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `Target_Accounts` | 예 | | 읽을 소속. AWS 계정 번호나 직접 등록 소속의 ID. 직접 등록 소속 전부는 `direct` |
| `Structure_interval` | 예 | | 구조를 읽는 간격. 30분 이상 |
| `Stats_Window` | 예 | | 인덱스 통계를 읽는 시간대. 하루 한 번 읽습니다 |
| `Db_Account` | 예 | | 접속할 공통 계정의 이름. 비밀번호는 Rampart에서 받습니다 |
| `Collect_Level` | | `full` | `databases`는 DB와 스키마 목록만, `structure`는 인덱스까지, `full`은 통계까지 |
| `Engines` | | 셋 모두 | `mysql`, `postgres`, `oracle` 중 읽을 엔진 |
| `Include_Identifiers` | | 전부 | 이 이름의 DB만 읽습니다. 조금씩 넓힐 때 씁니다 |
| `Exclude_Prefix` | | 없음 | 이름이 이 접두사로 시작하면 읽지 않습니다 |
| `Exclude_Schemas` | | 없음 | 읽지 않을 스키마. `"tmp"`, `"analytics.tmp"`, `"postgres.*"`처럼 적습니다 |
| `Concurrency` | | `4` | 동시에 읽는 대상 수. 1~16 |
| `Query_timeout` | | `60s` | 쿼리 하나의 시간 상한 |
| `Target_timeout` | | `10m` | 대상 하나의 시간 상한 |
| `Account_Overrides` | | 없음 | 소속마다 엔진, 수집 단계, 간격, 시간대를 따로 정합니다 |

## 알아 둘 점

- 클러스터의 구조는 Reader 한 대에서 읽고, Reader가 없으면 Writer에서 읽습니다. 인덱스 통계는 인스턴스마다 읽습니다.
- 소속에서 스키마 메타 수집을 켠 DB만 읽습니다.
- 비밀번호가 틀리면 비밀번호가 바뀔 때까지 그 DB에 다시 접속하지 않습니다. 계정이 잠기지 않게 하기 위해서입니다.
- DB 등록 화면에서 정한 [접속 암호화](../databases/register.md#접속-암호화)를 따릅니다. 정하지 않은 MySQL과 PostgreSQL은 DB가 지원하면 암호화합니다.
