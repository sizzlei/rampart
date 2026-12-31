---
title: AI 도구(MCP)
description: Claude Code 같은 AI 도구에서 테이블 구조를 찾습니다.
---

# AI 도구(MCP)

Claude Code 같은 AI 도구가 [스키마 메타](../using/schema-search.md)를 직접 찾아보게 합니다. 테이블 구조와 코멘트, 인덱스 통계만 읽습니다. 테이블의 데이터나 DB 비밀번호는 줄 수 없습니다.

## 연결

1. 화면 오른쪽 위의 아바타 메뉴에서 **나의 MCP 연결**을 엽니다.
2. **토큰 발급**을 누르고 이름을 적습니다. 예: `노트북 Claude Code`
3. 한 번만 보이는 토큰을 복사해 AI 도구에 등록합니다.

```bash
claude mcp add --transport http --scope user rampart https://rampart.example.com/mcp \
  --header "Authorization: Bearer <발급한 토큰>"
```

Claude Desktop과 다른 도구에 넣을 설정은 토큰을 발급한 창에 함께 나옵니다.

## 할 수 있는 질문

- 회원 테이블이 어느 DB에 있는지 찾아 줘
- `orders` 테이블의 컬럼과 인덱스를 보여 줘
- 최근에 이 DB에서 바뀐 테이블이 있어?

## 토큰

- 사람마다 5개까지 쓸 수 있습니다.
- 90일 동안 쓰지 않으면 만료됩니다. 계속 쓰면 다시 발급하지 않아도 됩니다.
- 스키마 메타 조회 권한이 없어지거나 계정이 잠기면 바로 막힙니다.
- 폐기할 때는 OTP를 확인합니다.
- 토큰이 든 설정 파일을 Git에 올리지 않습니다.
