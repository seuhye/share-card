import { Question } from "@/types/question";

// NOTE: This is a starter set (~30 questions) to prove out the data model
// and UX. Extend this array (or move it to a JSON file / CMS) to reach the
// ~100 question target mentioned in the spec. Nothing else in the app
// needs to change when you add more — components read from this list only
// through lib/randomQuestion.ts.

export const questions: Question[] = [
  // 🌱 Ice Break
  {
    id: "q001",
    category: "icebreak",
    depth: 1,
    question: {
      ko: "오늘 하루 중 가장 기억에 남는 순간은 언제였나요?",
      ja: "今日一日で一番印象に残った瞬間はいつでしたか？",
    },
  },
  {
    id: "q002",
    category: "icebreak",
    depth: 1,
    question: {
      ko: "요즘 가장 자주 듣는 노래는 무엇인가요?",
      ja: "最近一番よく聴いている曲は何ですか？",
    },
  },
  {
    id: "q003",
    category: "icebreak",
    depth: 1,
    question: {
      ko: "최근에 새로 알게 된 재미있는 사실이 있나요?",
      ja: "最近知った面白い事実はありますか？",
    },
  },
  {
    id: "q004",
    category: "icebreak",
    depth: 1,
    question: {
      ko: "여행 가고 싶은 곳이 있다면 어디인가요?",
      ja: "行ってみたい旅行先はどこですか？",
    },
  },
  {
    id: "q005",
    category: "icebreak",
    depth: 2,
    question: {
      ko: "요즘 가장 좋아하는 음식은 무엇인가요?",
      ja: "最近一番好きな食べ物は何ですか？",
    },
  },
  {
    id: "q006",
    category: "icebreak",
    depth: 1,
    question: {
      ko: "이번 주에 있었던 작은 행운이 있다면 무엇인가요?",
      ja: "今週あった小さなラッキーなことは何ですか？",
    },
  },

  // 🌿 나를 알아가기
  {
    id: "q101",
    category: "self",
    depth: 2,
    question: {
      ko: "최근에 내가 가장 성장했다고 느낀 순간은 언제인가요?",
      ja: "最近、自分が一番成長したと感じた瞬間はいつですか？",
    },
  },
  {
    id: "q102",
    category: "self",
    depth: 2,
    question: {
      ko: "나를 가장 잘 표현하는 단어 세 가지는 무엇인가요?",
      ja: "自分を一番よく表す言葉を三つ挙げるとしたら？",
    },
  },
  {
    id: "q103",
    category: "self",
    depth: 3,
    question: {
      ko: "요즘 나에게 가장 큰 고민은 무엇인가요?",
      ja: "最近、自分にとって一番大きな悩みは何ですか？",
    },
  },
  {
    id: "q104",
    category: "self",
    depth: 2,
    question: {
      ko: "스트레스를 받을 때 나만의 해소법이 있나요?",
      ja: "ストレスを感じたとき、自分なりの解消法はありますか？",
    },
  },
  {
    id: "q105",
    category: "self",
    depth: 3,
    question: {
      ko: "지금의 나를 만든 가장 큰 사건이 있다면 무엇인가요?",
      ja: "今の自分を形作った一番大きな出来事は何ですか？",
    },
  },
  {
    id: "q106",
    category: "self",
    depth: 2,
    question: {
      ko: "다른 사람에게 잘 보이지 않는 나의 모습이 있나요?",
      ja: "他の人にはあまり見せない自分の一面はありますか？",
    },
  },

  // 🤝 관계
  {
    id: "q201",
    category: "relationship",
    depth: 2,
    question: {
      ko: "나에게 좋은 친구란 어떤 사람인가요?",
      ja: "自分にとって良い友達とはどんな人ですか？",
    },
  },
  {
    id: "q202",
    category: "relationship",
    depth: 2,
    question: {
      ko: "최근 누군가에게 고마움을 느낀 순간이 있나요?",
      ja: "最近、誰かに感謝を感じた瞬間はありますか？",
    },
  },
  {
    id: "q203",
    category: "relationship",
    depth: 3,
    question: {
      ko: "관계에서 내가 가장 중요하게 생각하는 것은 무엇인가요?",
      ja: "人間関係で自分が一番大切にしていることは何ですか？",
    },
  },
  {
    id: "q204",
    category: "relationship",
    depth: 3,
    question: {
      ko: "누군가와 갈등이 생겼을 때 나는 어떻게 대처하나요?",
      ja: "誰かと衝突が起きたとき、自分はどう対処しますか？",
    },
  },
  {
    id: "q205",
    category: "relationship",
    depth: 2,
    question: {
      ko: "지금 이 공동체에서 감사한 사람이 있다면 누구인가요?",
      ja: "今、このコミュニティで感謝している人は誰ですか？",
    },
  },

  // 🌳 인생과 가치관
  {
    id: "q301",
    category: "values",
    depth: 3,
    question: {
      ko: "나에게 행복이란 무엇인가요?",
      ja: "自分にとって幸せとは何ですか？",
    },
  },
  {
    id: "q302",
    category: "values",
    depth: 3,
    question: {
      ko: "요즘 어떤 삶을 살고 싶다는 생각을 하나요?",
      ja: "最近、どんな人生を生きたいと考えていますか？",
    },
  },
  {
    id: "q303",
    category: "values",
    depth: 4,
    question: {
      ko: "지금까지 살면서 가장 후회 없는 선택은 무엇이었나요?",
      ja: "今まで生きてきて一番後悔のない選択は何でしたか？",
    },
  },
  {
    id: "q304",
    category: "values",
    depth: 3,
    question: {
      ko: "성공이라는 단어를 나만의 언어로 다시 정의한다면?",
      ja: "「成功」という言葉を自分の言葉で定義し直すなら？",
    },
  },
  {
    id: "q305",
    category: "values",
    depth: 4,
    question: {
      ko: "10년 후의 나에게 지금 해주고 싶은 말이 있나요?",
      ja: "10年後の自分に今伝えたい言葉はありますか？",
    },
  },

  // ✝️ 신앙과 기도
  {
    id: "q401",
    category: "faith",
    depth: 2,
    question: {
      ko: "최근 하나님께 감사했던 일은 무엇인가요?",
      ja: "最近、神様に感謝したことは何ですか？",
    },
    bibleVerse: {
      reference: { ko: "데살로니가전서 5:18", ja: "テサロニケ人への手紙第一 5:18" },
    },
  },
  {
    id: "q402",
    category: "faith",
    depth: 3,
    question: {
      ko: "요즘 나의 기도 제목은 무엇인가요?",
      ja: "最近の自分の祈りの課題は何ですか？",
    },
  },
  {
    id: "q403",
    category: "faith",
    depth: 3,
    question: {
      ko: "신앙 안에서 요즘 가장 씨름하고 있는 부분이 있나요?",
      ja: "信仰の中で最近一番向き合っていることはありますか？",
    },
  },
  {
    id: "q404",
    category: "faith",
    depth: 2,
    question: {
      ko: "나에게 힘이 되었던 성경 말씀이 있다면 무엇인가요?",
      ja: "自分の力になった聖書の言葉があれば教えてください。",
    },
  },
  {
    id: "q405",
    category: "faith",
    depth: 4,
    question: {
      ko: "요즘 하나님이 나에게 하시는 말씀은 무엇이라고 느끼나요?",
      ja: "最近、神様が自分に語りかけていると感じることは何ですか？",
    },
  },
  {
    id: "q406",
    category: "faith",
    depth: 2,
    question: {
      ko: "이번 주 공동체와 함께 나누고 싶은 감사가 있나요?",
      ja: "今週、コミュニティと分かち合いたい感謝はありますか？",
    },
  },
];
