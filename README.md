# 오늘의 나눔 (Nagi Card) — MVP

디지털 나눔 카드 웹앱. Next.js App Router + TypeScript + Tailwind, 로그인/결제 없음.
Room 데이터는 Neon Postgres에 저장되어 기기 간 공유 링크로 참여할 수 있습니다.

## 실행 방법

```bash
npm install
cp .env.example .env.local   # DATABASE_URL 설정 (아래 참고)
npm run dev
```

`http://localhost:3000` 에서 확인.

## Vercel + Neon Postgres 설정

Vercel KV는 종료되었으므로, Vercel Marketplace의 **Neon Postgres**를 사용합니다.

1. [Vercel Dashboard](https://vercel.com/dashboard) → 프로젝트 → **Storage** → **Create Database**
2. **Neon** 선택 후 프로젝트에 연결
3. 자동으로 `DATABASE_URL` 환경 변수가 추가됩니다
4. 재배포 후 다른 기기에서도 `/room/[roomId]` 링크로 모임에 참여할 수 있습니다

로컬 개발 시 Neon 대시보드에서 connection string을 복사해 `.env.local`에 넣으세요.

```bash
DATABASE_URL=postgresql://...
```

`DATABASE_URL`이 없으면 서버는 **인메모리 저장소**로 동작합니다(로컬 단일 프로세스용).
프로덕션(Vercel)에서는 반드시 Neon을 연결하세요.

스키마는 첫 API 요청 시 자동 생성됩니다. 수동으로 실행하려면 `db/schema.sql`을 Neon SQL Editor에서 실행하세요.

## 정보 구조: User → Room → Question

Team 개념은 앱에서 완전히 제거되었습니다. 이제 구조는 단 두 단계입니다.

```
Room
 └── usedQuestionIds
```

같은 Room에 들어온 모든 참가자는 하나의 `usedQuestionIds` 목록을 공유합니다.
누가 뽑았든 그 Room에서 이미 나온 질문은 다시 나오지 않고, 다른 Room에서는
같은 질문이 자유롭게 다시 나올 수 있습니다.

## 핵심 아키텍처

- **중복 방지 로직**: `lib/randomQuestion.ts`의 `drawQuestion()`이 유일한 진실 소스입니다.
  `room.usedQuestionIds`만 참조하므로, 이 배열을 로컬 상태 대신 서버 응답(여러 기기
  실시간 동기화)으로 바꿔도 UI 컴포넌트는 수정할 필요가 없습니다.
- **저장소 분리**: `lib/storage.ts`가 Room API(`fetch`)를 캡슐화합니다. 서버는
  `lib/server/roomStore.ts`에서 Neon Postgres에 저장하며, `DATABASE_URL`이 없을 때만
  로컬 개발용 인메모리 fallback을 사용합니다.
- **다시 뽑기 vs 다음 카드**: `app/room/[roomId]/page.tsx`의 `handleRedraw`(기록 안 함)와
  `handleNext`(기록 후 새로 뽑음)로 명확히 분리되어 있습니다.
- **URL 구조**: `/room/[roomId]` 하나뿐입니다. `/room/[roomId]/team/[teamId]` 같은
  하위 경로는 처음부터 만들지 않았으므로 제거할 것도 없습니다.
- **질문 데이터**: `lib/questions.ts`에 ~30개 샘플이 있습니다. 스펙의 100개 목표에 맞춰
  이 배열만 확장하면 되고, 다른 코드는 건드릴 필요가 없습니다.

## 사용자 흐름

메인 화면 → 「新しい集まりを作る」(이름만 입력) 또는 「集まりに参加する」(참가 코드)
→ Room 화면 → 「カードを引く」→ 질문을 보고 대화. 팀 선택/생성 단계는 없습니다.

## 다국어

`Question.question`, `LocalizedText` 등이 `{ ko, ja }` 구조로 되어 있습니다.
현재 기본 언어는 `ja`로 설정되어 있고 (`app/page.tsx`, `app/room/[roomId]/page.tsx`의
`locale` 상수), 한국어로 바꾸려면 이 상수만 `"ko"`로 바꾸면 됩니다. 사용자가 직접
언어를 선택하게 하려면 이 상수를 `useState`로 바꾸고 UI 토글을 추가하세요.

## 아직 구현하지 않은 것 (스펙 §12, 향후 확장)

- 여러 기기 간 **실시간** 동기화 (현재는 페이지 로드·저장 시점에 동기화)
- Room/Leader 관리 화면, QR 코드
- 질문 CMS(추가/수정/비활성화)
- 향후 다른 형태의 그룹 기능이 필요해지더라도, Room과 Question의 관계가 명확히
  분리되어 있으므로(Team을 지금 다시 두지 않고도) 새로운 모듈로 확장 가능합니다.
