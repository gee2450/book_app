import type { Messages } from "./ko";

/**
 * English messages. Must have the same shape as ko.ts (checked by the Messages type).
 * In prompt messages, `{name}` is replaced with the fox's name. (No particles in English.)
 */
export const en: Messages = {
  common: {
    loading: "Loading...",
    loadingShort: "Loading…",
    loadingMore: "Loading more…",
    back: "Back",
    close: "Close",
    more: "More",
    cancel: "Cancel",
    next: "Next",
    empty: "Nothing here yet",
    noMemo: "No notes",
    memo: "Notes",
    defaultFoxName: "Fox",
  },

  genre: {
    Literature: "Literature",
    HumanitiesSocial: "Humanities & Society",
    ScienceTechnology: "Science & Tech",
    ArtEssay: "Art & Essays",
    PracticalSelfHelp: "Practical & Self-help",
    Unknown: "Not sure",
  },

  job: {
    Literature: "Storyteller Fox",
    HumanitiesSocial: "Librarian Fox",
    ScienceTechnology: "Stargazer Fox",
    ArtEssay: "Artist Fox",
    PracticalSelfHelp: "Time Architect Fox",
    Unknown: "Book Traveler Fox",
  },

  jobShort: {
    Literature: "Storyteller",
    HumanitiesSocial: "Librarian",
    ScienceTechnology: "Stargazer",
    ArtEssay: "Artist",
    PracticalSelfHelp: "Time Architect",
    Unknown: "Book Traveler",
  },

  unsupported: {
    title: "Screen size",
    heading: "Oops, hold on!",
    both: ["The screen is a little too small.", "Please make the window bigger."],
    width: ["The screen is a little too narrow.", "Please make the window wider."],
    height: ["The screen is a little too short.", "Please make the window taller."],
    footer: ["Adjust the screen size", "and come back again!"],
  },

  prologue: {
    page1: ["On an old bookshelf,", "I found a special book", "", "As I began to read,", "the stories gathered..."],
    page2: ["...and became a little egg!", "", "Read books to help the egg grow", "", "Shall we give this friend a name?"],
    page3: ["Use up to 10 letters,", "in Korean or English", "", "You can't change the name later,", "so choose carefully!"],
    namePlaceholder: "Enter a name",
    nameEmpty: "Please enter a name.",
    nameInvalidChar: "Names can only use Korean or English letters.",
    nameTooLong: (max: number) => `Please use ${max} letters or fewer.`,
    nameCannotChange: "You can't change the name later.",
    ok: "Okay",
    starting: "Starting...",
    start: "Start the journey",
    restoreFromBackup: "Continue from a backup file",
  },

  home: {
    feed: "Feed",
    menu: {
      record: "Records",
      collection: "Collection",
      settings: "Settings",
    },
    stats: {
      today: "Today",
      streak: "Streak",
      dayUnit: { one: "day", other: "days" },
      untilEnding: "Ending in",
      untilGrowth: "Next growth in",
      timeUnit: { one: "", other: "" },
    },
  },

  prompt: {
    noName: "Give your fox a name",
    default: "Please feed your fox",

    justFed: {
      grew: ["{name} grew a little bigger!", "Looks like it loves its new look"],
      alreadyFull: [
        "Already full today. Thanks for the story, though!",
        "Full tummy, but stories are always welcome",
      ],
      emotion: {
        1: ["{name} must really love this book", "Ate it all up and is beaming with hearts"],
        2: ["Yum! {name} looks happy", "Its tail is wagging back and forth"],
        3: ["Chewed it slowly and carefully", "{name} is quietly thinking over the story"],
        4: ["That story was a bit tough. Still ate it all", "{name} is lost in thought"],
      },
      bonus: {
        longMemo: "Even read your notes carefully",
        favoriteGenre: "{name} says stories like this are the best",
      },
    },

    egg: {
      first: ["The egg feels warm. Shall we feed it a first book?", "A tiny sound comes from inside the egg"],
      growing: ["The egg is wiggling", "The egg seems to be listening to the story"],
      aboutToHatch: ["A tiny crack appeared on the egg!"],
      fedToday: ["The egg feels pleasantly warm"],
    },

    fedToday: {
      once: ["Had a full meal today. Thank you", "{name} is resting and patting its tummy"],
      twice: ["Heard two stories today"],
      many: ["You read so many books today!", "Feels rich with stories"],
      night: ["{name} is dreaming of today's stories"],
    },

    absence: {
      skippedYesterday: [
        "Busy yesterday? Let's read just one page today",
        "{name} waited by the door",
      ],
      fewDays: ["{name} runs over to greet you!", "It's been a few days. Even one line is great"],
      aWeek: [
        "It's been a week! {name} missed you a lot",
        "Thanks for coming back. Let's start with a page",
      ],
      long: [
        "Long time no see. {name} has been waiting",
        "It's okay, you can start again today",
      ],
    },

    almostGrown: {
      nextStage: ["One more story and {name} might grow!"],
      endingSoon: ["{name} is getting ready for a long journey"],
      endingLast: ["{name} is waiting for the last story"],
    },

    streakMilestone: {
      3: "Read today for a 3-day streak!",
      7: "Read today for a full week in a row!",
      14: "Two weeks of reading together. I'll be waiting today too",
      21: "Three weeks now. {name} is looking forward to today",
      30: "You came every day for a month! Let's read together today",
    },

    timeOfDay: {
      morning: ["Good morning! What shall we read today?", "{name} is stretching"],
      day: ["How about a few pages after lunch?", "{name}'s tummy is rumbling"],
      evening: ["Will you tell me today's story?", "How about a page to end the day?"],
      night: ["Read just one line before bed?", "{name} is waiting with sleepy eyes"],
    },

    stage: {
      2: ["{name} is chasing its tail in circles", "Tapping the bookshelf with tiny paws"],
      3: ["{name} is sniffing the smell of books", "Curious about books with lots of words lately"],
    },

    job: {
      Literature: ["{name} is acting out a story it heard"],
      HumanitiesSocial: ["{name} is tidying up the bookshelf"],
      ScienceTechnology: ["{name} is gazing up at the night sky"],
      ArtEssay: ["{name} is painting with its tail"],
      PracticalSelfHelp: ["{name} is planning today's to-dos"],
      Unknown: ["{name} is looking around for a new book"],
    },
  },

  feed: {
    title: "Feed",
    hint: "Which story shall we feed?",
    selectBook: "Choose a book",
    question: "What did the story make you think?",
    memoTitle: "Take notes",
    saveFailed: "Couldn't save the record. Please try again.",
    popup: {
      selectTitle: "Choose a book",
      addTitle: "Add a new book",
      draftBadge: "Draft",
      noBooks: "No books yet.",
      addNew: "＋ Add a new book",
      selectAfterEdit: "Edit, then choose",
      select: "Choose",
      back: "Back",
      titleLabel: "Title",
      authorLabel: "Author (optional)",
      genreLabel: "Genre",
      memoLabel: "Description (optional)",
      duplicate: "This book is already on your shelf. Add it anyway?",
      adding: "Adding...",
      editDone: "Done",
      add: "Add",
    },
  },

  bookForm: {
    titlePlaceholder: "Enter the book title",
    titleEmpty: "Please enter the book title.",
    titleInvalidChar: "The title must include at least one letter or number.",
    authorPlaceholder: "Enter the author",
    memoPlaceholder: "Enter a description",
    coverAdd: "Add a book cover",
    coverOptional: "(optional)",
    coverChange: "Change cover",
    takePhoto: "Take a photo",
    pickFromGallery: "Choose from gallery",
    removePhoto: "Remove photo",
  },

  memoPanel: {
    title: "Leave a note",
    placeholder: "Anything is fine.\nWrite down today's thoughts.",
  },

  record: {
    title: "Records",
    subtitle: "Memories your fox\nhas read, kept here",
    tabCurrent: "This fox",
    tabAll: "All journeys",
    byDate: "View by date",
    byBook: "View by book",
    byDateTitle: "By date",
    byDateEmpty: "No records yet",
    byBookTitle: "By book",
    byBookEmpty: "No book records yet",
    listEmpty: "No records yet",
    bookRecordsEmpty: "No records for this book",
    bookCount: (n: number) => (n === 1 ? "1 book" : `${n} books`),
    recordLabel: "Records",
    selectEmotion: "Please choose a feeling",
    genreChanged: "The genre has changed",
  },

  bookInfo: {
    title: "Book info",
    notFound: "Couldn't find the book",
    noTitle: "Untitled",
    noAuthor: "No author",
    intro: "Description",
    noIntro: "No description",
    bookTitle: "Title",
    genre: "Genre",
    author: "Author",
  },

  collection: {
    title: "Fox Collection",
    description: ["Foxes grow into the color", "of the stories they ate most"],
    unknownName: "??? Fox",
    unknownNameShort: "???",
    undiscovered: "Not met yet",
    metCount: (n: number) => (n === 1 ? "1 journey together" : `${n} journeys together`),
    metCountShort: (n: number) => (n === 1 ? "1 journey" : `${n} journeys`),
    totalMet: (n: number) =>
      n === 1 ? "1 journey together so far" : `${n} journeys together so far`,
    recordCount: (n: number) => `Records: ${n}`,
    bookRecordCount: (n: number) => (n === 1 ? "1 record" : `${n} records`),
    trip: (n: number) => `Journey ${n}`,
    eatenStories: "Stories this fox ate",
    seeAllRecords: (name: string) => `See all of ${name}'s records →`,
    recordsTitle: (name: string) => `${name}'s records`,
    bookRecordsEmpty: "No records for this book",
    foxRecordsEmpty: "This fox has no records yet",
    bookRecorded: (n: number) => ({
      before: "Recorded this book ",
      count: String(n),
      after: n === 1 ? " time" : " times",
    }),
    totalRecorded: (n: number) => ({
      before: "Recorded ",
      count: String(n),
      after: n === 1 ? " time in total" : " times in total",
    }),
  },

  ending: {
    intro1: "We shared so many stories.",
    intro2: "Now this fox...\nsets off on its own path",
    defaultName: "This fox",
    result: (name: string, job: string) =>
      `${name} became ${/^[AEIOU]/i.test(job) ? "an" : "a"} [ ${job} ]`,
    title: {
      Literature: "Story Writer",
      HumanitiesSocial: "Librarian",
      ScienceTechnology: "Stargazer",
      ArtEssay: "Artist",
      PracticalSelfHelp: "Time Architect",
      Unknown: "Traveler",
    },
    newJourney: "Start a new journey",
    keepWatching: "Keep watching the ending",
  },

  settings: {
    title: "Settings",
    general: "General",
    language: "Language",
    readingHabit: "Records",
    dayStartHour: "Day starts at",
    hourOption: (hour: number) => (hour === 0 ? "12 AM" : `${hour} AM`),
    dayStartHourDescription: (hour: number) =>
      hour === 0
        ? "A new day begins at midnight"
        : `Late-night reading until ${hour} AM still counts as that day's story`,

    data: {
      title: "Data",
      ok: "OK",

      export: "Export backup",
      exportButton: "Export",
      exporting: "Saving…",
      exportDescription: "Save your reading records, fox, and settings in one file",
      exportFailed: "Couldn't create the backup file. Please try again",
      lastBackup: (days: number | null) =>
        days === null
          ? "You haven't backed up yet"
          : days === 0
            ? "Last backup: today"
            : `Last backup: ${days} ${days === 1 ? "day" : "days"} ago`,
      backupReminder: "It's been a while. Back up in case you switch devices or the app gets deleted",

      import: "Import",
      importButton: "Choose file",
      importing: "Importing…",
      importDescription: "Restore your data from a backup file",
      importConfirmTitle: "Import this backup?",
      importBackupDate: "Backup date",
      importRecordCount: "Reading records",
      recordCount: (count: number) => String(count),
      importOverwrite: "This will overwrite your current data.",
      importOverwriteNote: "You can undo once right after importing.",
      importConfirm: "Import",
      importErrorTitle: "Can't import",
      importError: {
        notJson: "This isn't a backup file, or the file is damaged",
        notYeoubi: "This backup wasn't made by Yeoubi",
        newerVersion: "This backup was made by a newer version of the app. Refresh the app and try again",
        corrupted: "The backup file's contents are damaged",
      },
      importFailed: "Something went wrong while importing. Your current data is unchanged",
      importDone: "Backup imported",
      undo: "Undo",
      undoHint: "You can go back to your data from before the import, once",
      undoDone: "Restored your data from before the import",
      undoExpired: "The time to undo has passed",
      undoFailed: "Couldn't undo. Please try again",

      reset: "Reset all data",
      resetConfirmTitle: "Reset everything?",
      resetWarning: "All reading records, foxes, collection, and settings will be deleted. This can't be undone.",
      resetKeyword: "RESET",
      resetTypeHint: (keyword: string) => `To continue, type "${keyword}" below`,
      resetBackupFirst: "Back up first",
      resetBackupDone: "Backup file saved",
      resetButton: "Reset",
      resetFailed: "Couldn't reset. Please try again",
    },

    about: {
      title: "About",
      version: "Version",
      feedback: "Send feedback",
      feedbackDescription: "Tell us what bothers you or what you'd like to see",
      feedbackMail: "Email us",
      mailSubject: (version: string) => `[Yeoubi] Feedback (v${version})`,
      mailBody: (info: string) =>
        `Write your message here.\n\n\n\n---\nThe info below helps us look into problems. Feel free to delete it.\n${info}`,
      infoVersion: "App version",
      infoLanguage: "Language",
      infoBrowser: "Browser",
      infoScreen: "Screen",
      infoInstalled: "Home screen app",
      yes: "Yes",
      no: "No",
    },
  },
};
