# TodoList 앱 ERD

## 1. Mermaid erDiagram 코드

```mermaid
erDiagram
    USERS ||--o{ TODOS : owns

    USERS {
        uuid id PK
        varchar email UK
        varchar password_hash
        timestamptz created_at
        timestamptz updated_at
    }

    TODOS {
        uuid id PK
        uuid user_id FK
        varchar title
        boolean is_completed
        timestamptz created_at
        timestamptz updated_at
    }
```

## 2. 각 테이블의 역할 설명

### `users`

회원가입과 로그인에 필요한 사용자 계정 정보를 저장하는 테이블이다.

### `todos`

사용자별 할 일 데이터와 완료 상태를 저장하는 핵심 업무 테이블이다.

## 3. 각 컬럼의 타입·제약조건·역할 설명

### `users`

| 컬럼명 | 타입 | 제약조건 | 역할 |
| --- | --- | --- | --- |
| `id` | `uuid` | `PK`, `NOT NULL`, `DEFAULT gen_random_uuid()` | 사용자를 식별하는 기본 키 |
| `email` | `varchar(255)` | `NOT NULL`, `UNIQUE`, 소문자 정규화 또는 `UNIQUE INDEX lower(email)` 권장 | 로그인 아이디로 사용하는 이메일 |
| `password_hash` | `varchar(255)` | `NOT NULL` | 해시 처리된 비밀번호 저장값 |
| `created_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 사용자 생성 시각 |
| `updated_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 사용자 정보 최종 수정 시각. 수정 시 애플리케이션 또는 트리거로 갱신 필요 |

### `todos`

| 컬럼명 | 타입 | 제약조건 | 역할 |
| --- | --- | --- | --- |
| `id` | `uuid` | `PK`, `NOT NULL`, `DEFAULT gen_random_uuid()` | 할 일 항목을 식별하는 기본 키 |
| `user_id` | `uuid` | `FK`, `NOT NULL`, `REFERENCES users(id) ON DELETE CASCADE` | 이 할 일이 어떤 사용자 소유인지 연결하는 키 |
| `title` | `varchar(255)` | `NOT NULL`, `CHECK (char_length(trim(title)) > 0)` | 사용자가 입력한 할 일 내용 |
| `is_completed` | `boolean` | `NOT NULL`, `DEFAULT false` | 완료 여부 표시 |
| `created_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 할 일 생성 시각 |
| `updated_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 할 일 최종 수정 시각. 수정 시 애플리케이션 또는 트리거로 갱신 필요 |

## 4. 테이블 간 관계 설명

### `users` 1 : N `todos`

- 한 명의 사용자는 여러 개의 할 일을 가질 수 있으므로 `users`와 `todos`는 1:N 관계가 필요하다.
- `todos.user_id`는 각 할 일이 반드시 특정 사용자에 속하도록 보장한다.
- 이 관계가 있어야 로그인한 사용자가 자신의 할 일만 조회, 추가, 완료 처리, 삭제할 수 있다.
- PRD의 보안 요구사항인 "사용자는 본인 데이터에만 접근 가능해야 한다"를 데이터 모델 수준에서도 뒷받침할 수 있다.
- `todos.user_id`는 `users.id`를 참조하는 외래키로 두고 `ON DELETE CASCADE`를 적용하면, 향후 사용자 삭제가 생기더라도 고아 데이터가 남지 않는다.

## 설계 메모

- JWT 인증은 일반적으로 서버가 토큰 자체를 DB에 저장하지 않는 stateless 방식으로 운영할 수 있으므로, 현재 PRD 범위에서는 `sessions` 또는 `refresh_tokens` 테이블을 추가하지 않았다.
- 회원가입, 로그인, 할 일 추가/조회/완료/삭제라는 MVP 요구사항만 충족하도록 최소 테이블만 설계했다.
- PRD에는 소프트 삭제 요구사항이 없으므로 `deleted_at`은 포함하지 않았다. 삭제 기능은 기본적으로 하드 삭제를 전제로 한다.
- PRD에는 완료 여부만 필수이므로 `completed_at`은 포함하지 않았다. 완료 시각이 필요해질 때 확장하는 편이 MVP 범위에 더 맞다.
