# TodoList 앱 스타일 가이드

## 개요

- 참고 스타일: 첨부 스크린샷의 GitHub 다크 테마 계열 UI
- 목표 분위기: 조용하고 밀도 높은 개발자 친화형 인터페이스
- 적용 범위: 로그인, 회원가입, 할 일 홈, 목록/빈 상태, 헤더, 입력 폼, 버튼
- 구현 기준: TailwindCSS 기반

## 1. 색상 팔레트

### 스타일 방향

- 전체 배경은 거의 검정에 가까운 남청 계열을 사용한다.
- 강조 색상은 채도가 과하지 않은 블루를 사용한다.
- 경계선은 배경과 가까운 저대비 회색으로 처리한다.
- 성공/오류는 GitHub 다크 계열과 어울리는 채도 낮은 녹색/적색을 사용한다.

### 색상 정의

| 분류 | 이름 | HEX | 용도 |
| --- | --- | --- | --- |
| Primary | `brand-500` | `#2f81f7` | 주요 액션, 포커스 링, 링크 |
| Primary Hover | `brand-400` | `#58a6ff` | 버튼 hover, 강조 텍스트 |
| Secondary | `accent-500` | `#1f6feb` | 보조 강조, 활성 탭 |
| Neutral Background | `neutral-950` | `#0d1117` | 앱 전체 배경 |
| Neutral Surface | `neutral-900` | `#161b22` | 카드, 입력창, 패널 |
| Neutral Surface Alt | `neutral-850` | `#21262d` | hover, 리스트 행 배경 |
| Neutral Border | `neutral-800` | `#30363d` | 카드/입력/구분선 보더 |
| Neutral Text Strong | `neutral-100` | `#e6edf3` | 기본 본문 텍스트 |
| Neutral Text | `neutral-300` | `#c9d1d9` | 일반 텍스트 |
| Neutral Text Muted | `neutral-500` | `#8b949e` | 설명문, 플레이스홀더 |
| Success | `success-500` | `#3fb950` | 완료 상태, 성공 배지 |
| Success Surface | `success-900` | `#0f2419` | 성공 메시지 배경 |
| Error | `error-500` | `#f85149` | 삭제 버튼, 에러 메시지 |
| Error Surface | `error-900` | `#2d1416` | 에러 메시지 배경 |
| Warning | `warning-500` | `#d29922` | 경고성 텍스트, 주의 상태 |

### Tailwind 커스텀 색상 설정

```js
// tailwind.config.js
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#58a6ff',
          500: '#2f81f7',
          600: '#1f6feb',
        },
        accent: {
          500: '#1f6feb',
        },
        neutral: {
          950: '#0d1117',
          900: '#161b22',
          850: '#21262d',
          800: '#30363d',
          700: '#484f58',
          500: '#8b949e',
          300: '#c9d1d9',
          100: '#e6edf3',
        },
        success: {
          900: '#0f2419',
          500: '#3fb950',
        },
        error: {
          900: '#2d1416',
          500: '#f85149',
        },
        warning: {
          500: '#d29922',
        },
      },
    },
  },
}
```

### 기본 배경/텍스트 클래스

```text
앱 배경: bg-neutral-950 text-neutral-100
카드 배경: bg-neutral-900 border border-neutral-800
보조 텍스트: text-neutral-500
링크/강조: text-brand-400 hover:text-brand-500
```

## 2. 타이포그래피

### 폰트 패밀리

- 기본 폰트: `font-sans`
- 권장 스택:

```js
fontFamily: {
  sans: [
    'Pretendard',
    'Inter',
    'ui-sans-serif',
    'system-ui',
    'sans-serif',
  ],
  mono: [
    'JetBrains Mono',
    'ui-monospace',
    'SFMono-Regular',
    'monospace',
  ],
}
```

### 사이즈 스케일

| 용도 | 클래스 | 비고 |
| --- | --- | --- |
| 앱 타이틀 | `text-2xl md:text-3xl font-semibold tracking-tight` | 로그인/회원가입 상단 |
| 섹션 타이틀 | `text-lg md:text-xl font-semibold` | 할 일 목록 제목 |
| 본문 기본 | `text-sm md:text-base font-normal` | 폼, 목록 기본 텍스트 |
| 보조 설명 | `text-sm text-neutral-500` | 안내문, 빈 상태 설명 |
| 캡션 | `text-xs text-neutral-500` | 상태 문구, 보조 정보 |
| 버튼 텍스트 | `text-sm font-medium` | 클릭 요소 |

### 줄간격과 굵기

- 기본 본문: `leading-6`
- 조밀한 리스트 텍스트: `leading-5`
- 제목: `leading-tight`
- 본문 굵기: `font-normal`
- 강조 문구: `font-medium`
- 주요 제목: `font-semibold`

## 3. 공통 컴포넌트 스타일

### 버튼

#### Primary 버튼

- 용도: 로그인, 회원가입, 추가
- 클래스:

```text
inline-flex items-center justify-center rounded-md
bg-brand-500 px-4 py-2 text-sm font-medium text-white
transition-colors hover:bg-brand-400
focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-neutral-950
disabled:cursor-not-allowed disabled:opacity-50
```

#### Secondary 버튼

- 용도: 일반 보조 액션, 필터, 이동 링크형 버튼
- 클래스:

```text
inline-flex items-center justify-center rounded-md
border border-neutral-800 bg-neutral-900 px-4 py-2
text-sm font-medium text-neutral-300
transition-colors hover:bg-neutral-850 hover:text-neutral-100
focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-neutral-950
```

#### Danger 버튼

- 용도: 할 일 삭제
- 클래스:

```text
inline-flex items-center justify-center rounded-md
border border-error-500/30 bg-error-900 px-3 py-2
text-sm font-medium text-error-500
transition-colors hover:border-error-500/50 hover:bg-error-900/80
focus:outline-none focus:ring-2 focus:ring-error-500 focus:ring-offset-2 focus:ring-offset-neutral-950
```

### 입력폼

#### 기본 상태

```text
w-full rounded-md border border-neutral-800 bg-neutral-900
px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500
shadow-sm transition-colors
```

#### 포커스 상태

```text
focus:border-brand-500
focus:outline-none
focus:ring-2 focus:ring-brand-500/30
```

#### 에러 상태

```text
border-error-500 bg-error-900/20
focus:border-error-500 focus:ring-error-500/30
```

#### 라벨/힌트/에러 문구

```text
라벨: mb-1 block text-sm font-medium text-neutral-300
힌트: mt-1 text-xs text-neutral-500
에러: mt-1 text-xs text-error-500
```

### 카드 / 리스트 아이템

#### 카드

- 용도: 인증 폼 컨테이너, 빈 상태 패널, 요약 박스
- 클래스:

```text
rounded-xl border border-neutral-800 bg-neutral-900
shadow-[0_0_0_1px_rgba(48,54,61,0.2)]
```

#### 카드 패딩

```text
p-5 md:p-6
```

#### 리스트 섹션 래퍼

```text
overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900
```

#### 리스트 아이템

- 용도: Todo 행
- 클래스:

```text
flex items-start gap-3 border-b border-neutral-800 px-4 py-3
transition-colors hover:bg-neutral-850
last:border-b-0
```

#### 완료 상태 텍스트

```text
text-neutral-500 line-through
```

#### 체크박스 래퍼

```text
mt-0.5 h-4 w-4 rounded border-neutral-700 bg-neutral-950
text-success-500 focus:ring-success-500
```

### 헤더 / 네비게이션

#### 상단 앱 헤더

- 스크린샷의 GitHub 상단바처럼 깊은 배경과 얇은 보더를 사용한다.
- 클래스:

```text
sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/95
backdrop-blur supports-[backdrop-filter]:bg-neutral-950/80
```

#### 헤더 내부 컨테이너

```text
mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8
```

#### 네비게이션/유저 영역

```text
flex items-center gap-3 text-sm text-neutral-300
```

#### 브랜드 타이틀

```text
text-base font-semibold tracking-tight text-neutral-100
```

## 4. 반응형 브레이크포인트 적용 기준

### `sm` (`640px+`)

- 인증 폼 최대 폭을 제한하고 좌우 여백을 안정화한다.
- 할 일 입력창과 추가 버튼을 한 줄 정렬 가능한 구조로 전환한다.
- 리스트 아이템 내부 간격을 조금 넓힌다.

### `md` (`768px+`)

- 인증 화면 카드 패딩을 늘린다.
- 헤더 좌우 패딩을 확대한다.
- 할 일 요약 바와 리스트 영역 간 시각적 구분을 강화한다.
- 빈 상태 패널의 설명 문구를 2단 강조 구조로 표현할 수 있다.

### `lg` (`1024px+`)

- 메인 콘텐츠 최대 폭을 `max-w-5xl` 또는 `max-w-4xl`로 제한한다.
- 인증 화면은 `max-w-md` 카드 중앙 배치로 고정한다.
- 할 일 홈은 입력 영역, 요약, 목록을 넓게 쓰되 한 화면에 밀도 있게 유지한다.

### 레이아웃 원칙

- 모바일: 세로 흐름 우선, 액션 버튼은 전체 너비 또는 입력창 아래 배치
- 태블릿: 입력 영역 한 줄 정렬 시작
- 데스크톱: 콘텐츠 폭 제한 + 카드/리스트의 정돈된 밀도 유지

## 5. 다크모드 지원 여부 및 기준 색상

### 지원 여부

- 지원함
- 기준 방식: `darkMode: 'class'`
- 기본 테마: 다크 모드 우선

### 적용 원칙

- MVP 기본 렌더링은 다크 모드로 시작한다.
- 디자인 기준은 첨부 스크린샷과 유사한 GitHub 다크 계열이다.
- 필요 시 이후 라이트 모드를 추가할 수 있지만, 현재 문서 기준 핵심 완성도는 다크 모드에 맞춘다.

### 다크모드 기준 색상

| 요소 | 클래스 |
| --- | --- |
| 앱 배경 | `bg-neutral-950` |
| 카드/패널 | `bg-neutral-900 border-neutral-800` |
| hover 영역 | `hover:bg-neutral-850` |
| 기본 텍스트 | `text-neutral-100` |
| 보조 텍스트 | `text-neutral-500` |
| 링크/포커스 | `text-brand-400 ring-brand-500` |
| 성공 상태 | `text-success-500` |
| 오류 상태 | `text-error-500` |

### 다크모드 루트 예시

```html
<html class="dark">
  <body class="bg-neutral-950 text-neutral-100">
    ...
  </body>
</html>
```

## 추천 기본 조합

### 인증 화면 루트

```text
min-h-screen bg-neutral-950 text-neutral-100
```

### 인증 카드

```text
mx-auto w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-6
```

### 할 일 홈 루트

```text
min-h-screen bg-neutral-950 text-neutral-100
```

### 메인 콘텐츠 컨테이너

```text
mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8
```
