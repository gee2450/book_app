import { josa } from "es-hangul";

/**
 * 한국어 문구 (기준 파일).
 * en.ts는 이 파일과 똑같은 모양이어야 한다 (타입으로 검사됨).
 *
 * - 숫자·이름이 들어가는 문구는 함수로 쓴다.
 * - 홈 말풍선(prompt)의 `{name}` / `{name|이/가}`는 fillName()이 이름(+조사)으로 채운다.
 */
export const ko = {
  common: {
    loading: "로딩 중...",
    loadingShort: "불러오는 중…",
    loadingMore: "더 불러오는 중…",
    back: "뒤로가기",
    close: "닫기",
    more: "더보기",
    cancel: "취소",
    next: "다음",
    empty: "비어있어요",
    noMemo: "메모가 없어요",
    memo: "메모",
    defaultFoxName: "여우",
  },

  genre: {
    Literature: "문학",
    HumanitiesSocial: "인문·사회",
    ScienceTechnology: "과학·기술",
    ArtEssay: "예술·에세이",
    PracticalSelfHelp: "실용·자기관리",
    Unknown: "잘 모르겠어요",
  },

  /** 도감에 나오는 직업 여우 이름 */
  job: {
    Literature: "이야기꾼 여우",
    HumanitiesSocial: "사서 여우",
    ScienceTechnology: "별 관측가 여우",
    ArtEssay: "예술가 여우",
    PracticalSelfHelp: "시간 설계자 여우",
    Unknown: "책 여행자 여우",
  },

  /** 직업 여우 이름에서 "여우"를 뺀 것 (도감 카드가 좁을 때) */
  jobShort: {
    Literature: "이야기꾼",
    HumanitiesSocial: "사서",
    ScienceTechnology: "별 관측가",
    ArtEssay: "예술가",
    PracticalSelfHelp: "시간 설계자",
    Unknown: "책 여행자",
  },

  unsupported: {
    title: "화면 크기 안내",
    heading: "앗, 잠깐만요!",
    both: ["화면 크기가 조금 부족해요.", "창을 더 크게 늘려주세요."],
    width: ["화면의 가로가 조금 부족해요.", "창을 조금 더 넓혀주세요."],
    height: ["화면의 세로가 조금 부족해요.", "창을 조금 더 길게 늘려주세요."],
    footer: ["화면 크기를 조정한 뒤", "다시 방문해주세요!"],
  },

  prologue: {
    page1: ["오래된 책장에서", "특별한 책을 발견했어요", "", "책을 읽기 시작하자", "이야기들이 모여..."],
    page2: ["작은 알이 되었어요..!", "", "책을 읽어 알을 성장시킬 수 있어요", "", "이 친구의 이름을 정해줄까요?"],
    page3: ["이름은 10자 이내의", "한글, 영문으로 지어주세요", "", "이름은 나중에 수정할 수 없으니,", "신중하게 지어주세요!"],
    namePlaceholder: "이름 입력하기",
    nameEmpty: "이름을 입력해 주세요.",
    nameInvalidChar: "이름은 한글 또는 영문만 사용할 수 있어요.",
    nameTooLong: (max: number) => `이름은 ${max}자 이하로 입력해 주세요.`,
    nameCannotChange: "이름은 나중에 수정할 수 없어요.",
    ok: "좋아",
    starting: "시작하는 중...",
    start: "여행 시작하기",
    restoreFromBackup: "백업 파일로 이어하기",
  },

  home: {
    feed: "먹이주기",
    menu: {
      record: "기록",
      collection: "도감",
      settings: "설정",
    },
    stats: {
      today: "오늘",
      streak: "연속",
      /** 단위는 1일 때(one)와 나머지(other)를 나눠 둔다 (영어 복수형용) */
      dayUnit: { one: "일", other: "일" },
      untilEnding: "엔딩까지",
      untilGrowth: "다음 성장까지",
      timeUnit: { one: "번", other: "번" },
    },
  },

  /**
   * 홈 말풍선 문구
   * - 말풍선이 좁으므로 모든 문구는 두 줄 안에 들어가게 짧게 쓴다.
   * - 알 단계(1단계)는 여우가 말하지 않고 알의 모습만 묘사한다.
   */
  prompt: {
    noName: "여우에게 이름을 지어주세요",
    default: "여우에게 밥을 주세요",

    /** 방금 먹은 직후 */
    justFed: {
      grew: ["{name|이/가} 한 뼘 자랐어요!", "새로운 모습이 마음에 드나 봐요"],
      alreadyFull: [
        "오늘은 이미 배가 불러요. 그래도 이야기는 고마워요!",
        "배는 부르지만 이야기는 언제나 좋대요",
      ],
      emotion: {
        1: ["{name|이/가} 이 책을 정말 좋아하나 봐요", "맛있게 먹고 하트를 뿜고 있어요"],
        2: ["냠냠! {name|이/가} 기분이 좋아 보여요", "꼬리를 살랑살랑 흔들어요"],
        3: ["천천히 꼭꼭 씹어 먹었어요", "{name|이/가} 조용히 이야기를 되새기고 있어요"],
        4: ["조금 어려운 이야기였나 봐요. 그래도 다 먹었어요", "{name|이/가} 곰곰이 생각에 잠겼어요"],
      },
      bonus: {
        longMemo: "남겨준 메모까지 꼼꼼히 읽었어요",
        favoriteGenre: "역시 {name|은/는} 이런 이야기가 제일 좋대요",
      },
    },

    /** 알 단계 */
    egg: {
      first: ["알이 따뜻해요. 첫 책을 먹여볼까요?", "알 속에서 작은 소리가 들려요"],
      growing: ["알이 꿈틀거려요", "알이 이야기를 듣고 있는 것 같아요"],
      aboutToHatch: ["알에 작은 금이 갔어요!"],
      fedToday: ["알이 기분 좋게 따뜻해졌어요"],
    },

    /** 오늘 이미 먹음 (오늘 기록 수 기준) */
    fedToday: {
      once: ["오늘도 배불리 먹었어요. 고마워요", "{name|이/가} 배를 두드리며 쉬고 있어요"],
      twice: ["오늘은 이야기를 두 개나 들었어요"],
      many: ["오늘은 여러 권의 책을 읽어주셨네요!", "이야기 부자가 된 기분이래요"],
      night: ["{name|이/가} 오늘 들은 이야기를 꿈꾸며 자요"],
    },

    /** 오랜만에 옴 (마지막 먹이로부터 지난 날 수) */
    absence: {
      /** 2일 (어제 건너뜀) */
      skippedYesterday: [
        "어제는 바빴나요? 오늘 한 장만 같이 읽어요",
        "{name|이/가} 문 앞에서 기다렸어요",
      ],
      /** 3~6일 */
      fewDays: ["{name|이/가} 반갑게 달려와요!", "며칠 만이에요. 짧은 글 한 줄도 좋아요"],
      /** 7~13일 */
      aWeek: [
        "일주일 만이에요! {name|이/가} 많이 보고 싶어 했어요",
        "다시 와줘서 고마워요. 한 쪽부터 시작해요",
      ],
      /** 14일 이상 */
      long: [
        "오랜만이에요. {name|은/는} 쭉 기다리고 있었어요",
        "괜찮아요, 오늘부터 다시 시작하면 돼요",
      ],
    },

    /** 성장 직전 */
    almostGrown: {
      nextStage: ["다음 이야기를 먹으면 {name|이/가} 자랄 것 같아요!"],
      /** 5단계, 엔딩까지 2~3번 */
      endingSoon: ["{name|이/가} 먼 길을 떠날 준비를 하고 있어요"],
      /** 5단계, 엔딩까지 1번 */
      endingLast: ["{name|이/가} 마지막 이야기를 기다리고 있어요"],
    },

    /** 연속 기록 기념일 (오늘 먹으면 N일째) */
    streakMilestone: {
      3: "오늘 읽으면 3일째예요!",
      7: "오늘 읽으면 일주일 연속이에요!",
      14: "2주째 함께 읽고 있어요. 오늘도 기다릴게요",
      21: "3주째예요. {name|이/가} 오늘도 기대하고 있어요",
      30: "한 달 동안 매일 왔어요! 오늘도 함께해요",
    } as Record<number, string>,

    /** 평소 - 시간대 문구 */
    timeOfDay: {
      morning: ["좋은 아침이에요! 오늘은 어떤 책을 읽을까요?", "{name|이/가} 기지개를 켜요"],
      day: ["점심 먹고 몇 쪽 읽어볼까요?", "{name|이/가} 배가 꼬르륵거려요"],
      evening: ["오늘 읽은 이야기 들려줄래요?", "하루 마무리로 한 페이지 어때요?"],
      night: ["자기 전에 한 줄만 읽어줄래요?", "{name|이/가} 졸린 눈으로 기다리고 있어요"],
    },

    /** 평소 - 단계 문구 (2·3단계) */
    stage: {
      2: ["{name|이/가} 꼬리를 쫓아 빙글빙글 돌아요", "작은 발로 책장을 톡톡 건드려요"],
      3: ["{name|이/가} 책 냄새를 킁킁 맡아요", "요즘 글자가 많은 책이 궁금하대요"],
    },

    /** 평소 - 4·5단계 직업(favoriteGenre) 문구 */
    job: {
      Literature: ["{name|이/가} 들은 이야기를 흉내 내고 있어요"],
      HumanitiesSocial: ["{name|이/가} 책장을 가지런히 정리하고 있어요"],
      ScienceTechnology: ["{name|이/가} 밤하늘을 올려다보고 있어요"],
      ArtEssay: ["{name|이/가} 꼬리로 그림을 그리고 있어요"],
      PracticalSelfHelp: ["{name|이/가} 오늘 할 일을 정리하고 있어요"],
      Unknown: ["{name|이/가} 새로운 책을 찾아 두리번거려요"],
    },
  },

  feed: {
    title: "먹이주기",
    hint: "어떤 이야기를 먹일까요?",
    selectBook: "책 선택",
    question: "이야기를 먹고 든 생각은?",
    memoTitle: "메모하기",
    saveFailed: "기록을 저장하지 못했어요. 다시 시도해 주세요.",
    popup: {
      selectTitle: "책 선택",
      addTitle: "새 책 추가",
      draftBadge: "임시",
      noBooks: "책이 없습니다.",
      addNew: "＋ 새 책 추가",
      selectAfterEdit: "책 편집 후 선택",
      select: "선택",
      back: "뒤로",
      titleLabel: "책 제목",
      authorLabel: "책 저자(선택)",
      genreLabel: "책 장르",
      memoLabel: "책 소개(선택)",
      duplicate: "같은 책이 이미 책장에 있어요. 그래도 이 책을 추가할까요?",
      adding: "추가 중...",
      editDone: "수정 완료",
      add: "추가",
    },
  },

  /** 책 입력 폼 (먹이주기 팝업·책 정보 수정 공용) */
  bookForm: {
    titlePlaceholder: "책 제목을 입력해 주세요",
    titleEmpty: "책 제목을 입력해 주세요.",
    titleInvalidChar: "제목에는 한글, 영문 또는 숫자가 최소 1자 포함되어야 합니다.",
    authorPlaceholder: "책 저자를 입력해 주세요",
    memoPlaceholder: "책 소개를 입력해 주세요",
    coverAdd: "책 표지 추가하기",
    coverOptional: "(선택)",
    coverChange: "책 변경하기",
    takePhoto: "사진 찍기",
    pickFromGallery: "갤러리에서 선택",
    removePhoto: "사진 제거",
  },

  memoPanel: {
    title: "기록 남기기",
    placeholder: "무슨 이야기든 좋아요.\n오늘의 생각을 남겨보세요.",
  },

  record: {
    title: "기록 보기",
    subtitle: "여우가 읽은\n기억들을 모아두어요",
    tabCurrent: "이번 여우",
    tabAll: "전체 여행",
    byDate: "날짜별로 보기",
    byBook: "책별로 보기",
    byDateTitle: "날짜별 기록",
    byDateEmpty: "날짜별 기록이 없어요",
    byBookTitle: "책별 기록",
    byBookEmpty: "책 기록이 없어요",
    listEmpty: "기록이 없어요",
    bookRecordsEmpty: "이 책 기록이 없어요",
    bookCount: (n: number) => `책 ${n}권`,
    recordLabel: "기록",
    selectEmotion: "감정을 선택해주세요",
    genreChanged: "장르가 변경되었습니다",
  },

  bookInfo: {
    title: "책 정보",
    notFound: "책을 찾을 수 없어요",
    noTitle: "제목 없음",
    noAuthor: "저자 미입력",
    intro: "책 소개",
    noIntro: "소개가 없어요",
    bookTitle: "책 제목",
    genre: "장르",
    author: "저자",
  },

  collection: {
    title: "여우 컬랙션",
    description: ["여우는 가장 많이 먹은", "이야기의 색으로 자라요"],
    unknownName: "??? 여우",
    unknownNameShort: "???",
    undiscovered: "미발견 여우",
    metCount: (n: number) => `함께한 여행 ${n}번`,
    /** 도감 카드가 좁아 metCount가 넘칠 때 */
    metCountShort: (n: number) => `여행 ${n}번`,
    totalMet: (n: number) => `지금까지 함께한 여행 ${n}번`,
    recordCount: (n: number) => `기록 횟수: ${n}회`,
    bookRecordCount: (n: number) => `기록 ${n}회`,
    trip: (n: number) => `여행 ${n}`,
    eatenStories: "이 여우가 먹은 이야기",
    seeAllRecords: (name: string) => `${name}의 기록 모두 보기 →`,
    recordsTitle: (name: string) => `${name}의 기록`,
    bookRecordsEmpty: "이 책 기록이 없어요",
    foxRecordsEmpty: "이 여우가 먹은 기록이 없어요",
    bookRecorded: (n: number) => ({ before: "이 책을 ", count: String(n), after: "번 기록했어요" }),
    totalRecorded: (n: number) => ({ before: "총 ", count: String(n), after: "번 기록했어요" }),
  },

  ending: {
    intro1: "많은 이야기를 함께 했어요.",
    intro2: "이 여우는 이제...\n자신만의 길을 떠납니다",
    defaultName: "이 여우",
    result: (name: string, job: string) =>
      `${josa(name, "은/는")} [ ${job} ]${josa.pick(job, "이/가")} 되었어요`,
    title: {
      Literature: "이야기 작가",
      HumanitiesSocial: "사서",
      ScienceTechnology: "별 관측가",
      ArtEssay: "예술가",
      PracticalSelfHelp: "시간 설계자",
      Unknown: "여행자",
    },
    newJourney: "새로운 여정 시작하기",
    keepWatching: "엔딩 계속 보기",
  },

  settings: {
    title: "설정",
    general: "일반",
    language: "언어",
    readingHabit: "기록",
    dayStartHour: "하루 시작 시간",
    hourOption: (hour: number) => (hour === 0 ? "자정 (0시)" : `새벽 ${hour}시`),
    dayStartHourDescription: (hour: number) =>
      hour === 0
        ? "자정이 지나면 새로운 하루가 시작돼요"
        : `깊은 밤의 독서도 새벽 ${hour}시까지는 그날의 이야기로 남아요`,

    data: {
      title: "데이터",
      ok: "확인",

      export: "백업 내보내기",
      exportButton: "내보내기",
      exporting: "저장 중…",
      exportDescription: "독서 기록, 여우, 설정을 파일 하나로 저장해요",
      exportFailed: "백업 파일을 만들지 못했어요. 다시 시도해주세요",
      lastBackup: (days: number | null) =>
        days === null
          ? "아직 백업하지 않았어요"
          : days === 0
            ? "마지막 백업: 오늘"
            : `마지막 백업: ${days}일 전`,
      backupReminder: "백업한 지 꽤 지났어요. 기기를 바꾸거나 앱이 지워질 때를 대비해 백업해두세요",

      import: "불러오기",
      importButton: "파일 선택",
      importing: "불러오는 중…",
      importDescription: "백업 파일로 데이터를 되살려요",
      importConfirmTitle: "백업을 불러올까요?",
      importBackupDate: "백업 날짜",
      importRecordCount: "독서 기록",
      recordCount: (count: number) => `${count}개`,
      importOverwrite: "현재 데이터를 덮어씁니다.",
      importOverwriteNote: "불러온 직후에는 한 번 되돌릴 수 있어요.",
      importConfirm: "불러오기",
      importErrorTitle: "불러올 수 없어요",
      importError: {
        notJson: "백업 파일이 아니거나 내용이 깨진 파일이에요",
        notYeoubi: "여우비에서 만든 백업 파일이 아니에요",
        newerVersion: "더 새로운 버전의 앱에서 만든 백업이에요. 앱을 새로고침한 뒤 다시 시도해주세요",
        corrupted: "백업 파일의 내용이 깨져 있어요",
      },
      importFailed: "불러오는 중에 문제가 생겼어요. 현재 데이터는 그대로예요",
      importDone: "백업을 불러왔어요",
      undo: "되돌리기",
      undoHint: "불러오기 전 데이터로 한 번 되돌릴 수 있어요",
      undoDone: "불러오기 전으로 되돌렸어요",
      undoExpired: "되돌릴 수 있는 시간이 지났어요",
      undoFailed: "되돌리지 못했어요. 다시 시도해주세요",

      reset: "전체 초기화",
      resetConfirmTitle: "정말 초기화할까요?",
      resetWarning: "독서 기록, 여우, 도감, 설정이 모두 지워지고 되돌릴 수 없어요.",
      resetKeyword: "초기화",
      resetTypeHint: (keyword: string) => `계속하려면 아래에 "${keyword}"라고 입력해주세요`,
      resetBackupFirst: "백업 먼저 하기",
      resetBackupDone: "백업 파일을 저장했어요",
      resetButton: "초기화",
      resetFailed: "초기화하지 못했어요. 다시 시도해주세요",
    },

    about: {
      title: "앱 정보",
      version: "버전",
      feedback: "피드백 보내기",
      feedbackDescription: "불편한 점이나 바라는 점을 알려주세요",
      feedbackMail: "메일 보내기",
      mailSubject: (version: string) => `[여우비] 피드백 (v${version})`,
      /** 메일 본문은 합니다체 (앱 화면 문구는 해요체) */
      mailBody: (info: string) =>
        `여기에 내용을 적어 주십시오.\n\n\n\n---\n아래 정보는 문제 확인에 사용됩니다. 지우셔도 괜찮습니다.\n${info}`,
      infoVersion: "앱 버전",
      infoLanguage: "언어",
      infoBrowser: "브라우저",
      infoScreen: "화면",
      infoInstalled: "홈 화면 앱",
      yes: "예",
      no: "아니요",
    },
  },
};

export type Messages = typeof ko;
