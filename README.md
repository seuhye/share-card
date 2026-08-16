# 오늘의 나눔 (Nagi Card) — MVP

디지털 나눔 카드 웹앱. Next.js App Router + TypeScript + Tailwind, DB/로그인/결제 없음.

## 실행 방법

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 확인.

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
- **저장소 분리**: `lib/storage.ts`가 `localStorage` 접근을 캡슐화합니다. 실시간 동기화를
  추가할 때 이 파일의 함수 시그니처(`saveRoom`, `loadRoom`)만 유지한 채 내부를
  `fetch()` 기반으로 교체하면 됩니다. Team이 없어지면서 기기별 "현재 선택된 팀"을
  저장하던 세션 로직도 함께 제거했습니다 — 이제 기억해야 할 상태가 Room 하나뿐입니다.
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

- 여러 기기 간 실시간 동기화 (서버 DB 필요) — `lib/storage.ts`만 교체하면 되도록 설계됨
- Room/Leader 관리 화면, QR 코드
- 질문 CMS(추가/수정/비활성화)
- 향후 다른 형태의 그룹 기능이 필요해지더라도, Room과 Question의 관계가 명확히
  분리되어 있으므로(Team을 지금 다시 두지 않고도) 새로운 모듈로 확장 가능합니다.
