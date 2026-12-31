// A1 English Communication Portal - Main Application Logic (Updated with 5 Vocab Tasks & 3 Role-Play Scenarios)

// ================= 1. SYLLABUS & CURRICULUM DATA (27 UNITS) =================
const UNITS_DATA = (window.A1_UNITS_META && window.A1_UNITS_META.length > 0) ? window.A1_UNITS_META : [
  { id: 4, title: "Personality & Character", vnTitle: "Tính Cách", desc: "Adjectives, active recall, 2 vocab tasks & 3 family role-plays", icon: "fa-face-smile-beam", grad: "from-violet-600 via-indigo-600 to-emerald-500", accent: "#FBBF24" }
];

// Unit 4 Interactive Content (A1 Vocabulary, 2 Tasks & 3 Family Role-Plays)
const UNIT_4_CONTENT = {
  id: 4,
  grammarSubtitle: "Cấu trúc: What is he/she like? ➔ He/She is [very/really/a bit] + [tính từ tính cách].",
  grammarFormulaQ: "Câu hỏi: What is + [người số ít] + like? / What are + [người số nhiều] + like?",
  grammarFormulaA: "Trả lời: He is very hardworking, BUT a bit serious. (Dùng but để nối tính từ tương phản).",
  phoneticTip: "Chú ý trọng âm chính in hoa (ví dụ: 'PA-tient, 'CON-fi-dent) và bật rõ âm cuối /t/ ở từ smart, quiet, patient.",
  vocab: [
    { word: "kind", ipa: "/kaɪnd/", vn: "tốt bụng, hay giúp đỡ", stress: "KIND", cue: "Bật âm /aɪ/ dài, kết thúc bằng /nd/" },
    { word: "friendly", ipa: "/ˈfrend.li/", vn: "thân thiện, cởi mở", stress: "'FRIEND-ly", cue: "Trọng âm 1, kết thúc đuôi /li/" },
    { word: "shy", ipa: "/ʃaɪ/", vn: "nhút nhát, e thẹn", stress: "SHY", cue: "Âm /ʃ/ chu môi tròn, không đọc là /s/" },
    { word: "funny", ipa: "/ˈfʌn.i/", vn: "hài hước, vui tính", stress: "'FUN-ny", cue: "Trọng âm 1, âm ngắn /ʌ/" },
    { word: "quiet", ipa: "/ˈkwaɪ.ət/", vn: "trầm lặng, ít nói", stress: "'QUI-et", cue: "Hai âm tiết, bật âm đuôi /t/" },
    { word: "hardworking", ipa: "/ˌhɑːrdˈwɜːr.kɪŋ/", vn: "chăm chỉ, cần cù", stress: "hard-'WOR-king", cue: "Trọng âm chính ở từ 'working'" },
    { word: "confident", ipa: "/ˈkɑːn.fɪ.dənt/", vn: "tự tin khi giao tiếp", stress: "'CON-fi-dent", cue: "Trọng âm 1, âm đuôi /nt/" },
    { word: "patient", ipa: "/ˈpeɪ.ʃənt/", vn: "kiên nhẫn, điềm tĩnh", stress: "'PA-tient", cue: "Âm /ʃ/ ở giữa, kết thúc bằng /nt/" },
    { word: "calm", ipa: "/kɑːm/", vn: "bình tĩnh, không nóng vội", stress: "CALM", cue: "Chữ 'l' câm, phát âm là /kɑːm/" },
    { word: "smart", ipa: "/smɑːrt/", vn: "thông minh, sáng dạ", stress: "SMART", cue: "Bật rõ âm đuôi /t/" }
  ],

  // 1. MATCHING TASK (5 items = 5 pts)
  matching: [
    { id: 1, word: "hardworking", prompt: "Works long hours and always finishes assignments on time", vn: "Làm việc nhiều giờ và luôn hoàn thành bài tập đúng hạn" },
    { id: 2, word: "funny", prompt: "Tells great jokes and makes everyone laugh at parties", vn: "Hay kể chuyện cười và làm mọi người bật cười ở bữa tiệc" },
    { id: 3, word: "patient", prompt: "Never gets angry when waiting or explaining things again", vn: "Không bao giờ cáu giận khi phải chờ đợi hoặc giải thích lại" },
    { id: 4, word: "shy", prompt: "Feels nervous and speaks very quietly around new people", vn: "Cảm thấy hồi hộp và nói rất nhỏ trước người lạ" },
    { id: 5, word: "friendly", prompt: "Always smiles and says hello warmly to neighbors and classmates", vn: "Luôn mỉm cười và chào hỏi nồng nhiệt với bạn bè, hàng xóm" }
  ],

  // 2. MULTIPLE CHOICE TASK (4 items = 4 pts)
  multipleChoice: [
    {
      id: 1,
      q: "My uncle is a doctor in a busy hospital. He works on weekends and studies every night. He is very _______.",
      options: ["lazy", "hardworking", "shy"],
      ans: "hardworking",
      explain: "Làm việc cả cuối tuần và học ban đêm ➔ Chăm chỉ (hardworking)."
    },
    {
      id: 2,
      q: "Lan is new at our English class. She sits in the corner and doesn't talk much to anyone. She is quite _______.",
      options: ["confident", "funny", "shy"],
      ans: "shy",
      explain: "Ngồi một góc và không nói chuyện nhiều với ai ➔ Nhút nhát, e thẹn (shy)."
    },
    {
      id: 3,
      q: "Our English teacher explains difficult grammar three times without getting upset. She is extremely _______.",
      options: ["patient", "serious", "noisy"],
      ans: "patient",
      explain: "Giải thích ngữ pháp nhiều lần mà không hề bực bội ➔ Kiên nhẫn (patient)."
    },
    {
      id: 4,
      q: "Mark loves speaking in front of the whole class and introducing himself to foreign visitors. He is very _______.",
      options: ["quiet", "confident", "lazy"],
      ans: "confident",
      explain: "Thích nói trước cả lớp và tự giới thiệu với khách nước ngoài ➔ Tự tin (confident)."
    }
  ],

  // 3. NOTE COMPLETION TASK (3 items = 3 pts)
  noteCompletion: {
    cardTitle: "📋 Thẻ Thông Tin Bạn Cùng Phòng (Roommate Profile Card)",
    sub: "Đọc thông tin về bạn Minh và điền các tính từ thích hợp vào chỗ trống:",
    items: [
      { id: 1, field: "Full Name", text: "Nguyen Van Minh (20 years old, Architecture student)" },
      { id: 2, field: "Study Habits", text: "Minh studies 10 hours a day in the library. He is extremely", ans: "hardworking", hint: "chăm chỉ" },
      { id: 3, field: "Living Habits", text: "He speaks with a soft voice and loves reading books at night. He is very", ans: "quiet", hint: "ít nói, trầm lặng" },
      { id: 4, field: "Social Behavior", text: "He always shares his food and helps clean the shared kitchen. He is very", ans: "kind", hint: "tốt bụng" }
    ]
  },

  // 4. TRUE / FALSE / NOT GIVEN (4 items = 4 pts)
  tfng: {
    passage: "My brother Nam and my cousin Huy are university students in Hanoi. Nam is very smart and confident; he is the leader of our English club and speaks to foreign tourists easily. However, Huy is quite different. Huy is shy and calm. When they go to a party, Nam dances and tells funny jokes, while Huy sits quietly on the sofa and listens to music. Nam loves making new friends, but Huy only has two close friends.",
    questions: [
      {
        id: 1,
        statement: "Nam feels confident when speaking with foreign tourists.",
        ans: "True",
        explain: "Bài đọc nêu rõ: 'Nam is very smart and confident... speaks to foreign tourists easily' ➔ True."
      },
      {
        id: 2,
        statement: "Huy enjoys dancing and telling jokes at parties.",
        ans: "False",
        explain: "Bài đọc nêu: 'Nam dances and tells funny jokes, while Huy sits quietly' ➔ False (Nam mới là người kể chuyện cười)."
      },
      {
        id: 3,
        statement: "Huy wants to become an IT engineer after graduation.",
        ans: "Not Given",
        explain: "Bài đọc không hề đề cập đến ước mơ nghề nghiệp tương lai của Huy ➔ Not Given."
      },
      {
        id: 4,
        statement: "Huy is calm and prefers a quiet atmosphere.",
        ans: "True",
        explain: "Bài đọc nêu rõ: 'Huy is shy and calm... sits quietly on the sofa' ➔ True."
      }
    ]
  },

  // 5. SUMMARY COMPLETION (4 items = 4 pts)
  summary: {
    wordBox: ["friendly", "hardworking", "patient", "smart"],
    sentences: [
      { id: 1, pre: "At our office, Ms. Hoa is our team leader. Everyone likes her because she is very", ans: "friendly", post: "and always smiles warmly at new colleagues." },
      { id: 2, pre: "She is also extremely", ans: "hardworking", post: "because she stays late to help finish project reports." },
      { id: 3, pre: "When junior staff make mistakes, she explains carefully without getting angry; she is so", ans: "patient", post: "." },
      { id: 4, pre: "Thanks to her", ans: "smart", post: "ideas, our company won the best creative award this year." }
    ]
  },

  // STATION 3: FUNCTIONAL PATTERNS (3 pts)
  functional: [
    {
      id: 1,
      prompt: "Hỏi và miêu tả về bố của bạn (chăm chỉ nhưng hơi nghiêm túc):",
      qModel: "What is your father like?",
      aModel: "He is hardworking, but a bit serious.",
      targetWords: ["father", "hardworking", "serious"]
    },
    {
      id: 2,
      prompt: "Hỏi và miêu tả về mẹ của bạn (rất tốt bụng và cực kỳ kiên nhẫn):",
      qModel: "What is your mother like?",
      aModel: "She is very kind and extremely patient.",
      targetWords: ["mother", "kind", "patient"]
    },
    {
      id: 3,
      prompt: "Hỏi và miêu tả về bạn học/đồng nghiệp (thực sự thân thiện và khá vui tính):",
      qModel: "What are your classmates like?",
      aModel: "They are really friendly and pretty funny.",
      targetWords: ["classmates", "friendly", "funny"]
    }
  ],

  // STATION 4: PART A - 3 REFLEX QUESTIONS
  reflex: [
    { id: 1, q: "What is your best friend like?", frame: "My best friend is really [adj] and [adj], but sometimes a bit [adj]." },
    { id: 2, q: "Are you a shy person or a confident person?", frame: "I think I am [adj] because I [reason]." },
    { id: 3, q: "Who is the most hardworking person in your family?", frame: "In my family, my [member] is the most hardworking because [reason]." }
  ],

  // STATION 4: PART B - 3 REALISTIC ROLE-PLAY SCENARIOS WITH 2-WAY INTERACTIVE DIALOGUE
  // Strictly aligned with Unit 4 (Personality) + prior Unit 3 (Family) vocabulary and structures
  roleplays: [
    {
      id: 1,
      tag: "Tình huống 1",
      icon: "fa-house-user",
      partnerName: "Minh (Bạn cùng lớp)",
      partnerRole: "Classmate",
      partnerGender: "male",
      partnerAvatar: "👨‍🎓",
      title: "Hỏi thăm về tính cách Bố và Mẹ (Talking about Parents)",
      context: "Bạn và Minh trò chuyện về gia đình. Minh hỏi thăm số thành viên trong gia đình và tính cách của Bố, Mẹ bạn bằng đúng từ vựng Unit 3 (Family) và Unit 4 (Personality).",
      turns: [
        {
          step: 1,
          role: "partner",
          speaker: "Minh (Classmate)",
          avatar: "👨‍🎓",
          audioUrl: "audio/u4/s1_t1.wav",
          gender: "male",
          text: "Hi! How many people are in your family?",
          vn: "Chào bạn! Gia đình bạn có bao nhiêu người?"
        },
        {
          step: 2,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Trả lời số người trong gia đình (4 người: bố, mẹ, chị/em gái và bạn), rồi hỏi Minh xem Minh có anh em trai hay chị em gái nào không.",
          model: "I have four people in my family: my father, my mother, my sister, and me. Do you have any brothers or sisters?",
          keywords: ["have", "family", "father", "mother", "sister", "brothers"],
          tip: "Mẫu câu Unit 3: I have... people in my family. + Do you have any brothers or sisters?"
        },
        {
          step: 3,
          role: "partner",
          speaker: "Minh (Classmate)",
          avatar: "👨‍🎓",
          audioUrl: "audio/u4/s1_t3.wav",
          gender: "male",
          text: "Yes, I do. I have one brother. What is your father like?",
          vn: "Có, mình có một anh/em trai. Bố bạn là người như thế nào?"
        },
        {
          step: 4,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Miêu tả bố bạn chăm chỉ nhưng hơi nghiêm túc, sau đó hỏi lại tính cách mẹ của Minh.",
          model: "My father is hardworking, but a bit serious. What is your mother like?",
          keywords: ["father", "hardworking", "serious", "what", "mother", "like"],
          tip: "Mẫu câu Unit 4: My father is [adj], but a bit [adj]. + What is your mother like?"
        },
        {
          step: 5,
          role: "partner",
          speaker: "Minh (Classmate)",
          avatar: "👨‍🎓",
          audioUrl: "audio/u4/s1_t5.wav",
          gender: "male",
          text: "My mother is very kind and patient. Is your mother kind, too?",
          vn: "Mẹ mình rất tốt bụng và kiên nhẫn. Mẹ bạn cũng tốt bụng chứ?"
        },
        {
          step: 6,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Khẳng định mẹ bạn rất tốt bụng và thân thiện.",
          model: "Yes, she is. My mother is very kind and friendly.",
          keywords: ["yes", "mother", "kind", "friendly"],
          tip: "Trả lời ngắn: Yes, she is. + My mother is very kind and friendly."
        }
      ]
    },
    {
      id: 2,
      tag: "Tình huống 2",
      icon: "fa-people-roof",
      partnerName: "Lan (Bạn thân)",
      partnerRole: "Best Friend",
      partnerGender: "female",
      partnerAvatar: "👩‍🎓",
      title: "Tính cách Anh/Chị/Em và Ông Bà (Siblings & Grandparents)",
      context: "Lan hỏi thăm về anh/chị/em và ông bà của bạn. Hai bạn chỉ sử dụng từ vựng Gia đình (Unit 3) và Tính cách (Unit 4) đã học.",
      turns: [
        {
          step: 1,
          role: "partner",
          speaker: "Lan (Best Friend)",
          avatar: "👩‍🎓",
          audioUrl: "audio/u4/s2_t1.wav",
          gender: "female",
          text: "Hello! Do you have any sisters or brothers?",
          vn: "Xin chào! Bạn có chị em gái hay anh em trai nào không?"
        },
        {
          step: 2,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Trả lời bạn có một anh/em trai và miêu tả bạn ấy rất thông minh, hài hước.",
          model: "Yes, I do. I have one brother. He is very smart and funny.",
          keywords: ["yes", "have", "brother", "smart", "funny"],
          tip: "Kết hợp Unit 3 (Yes, I do. I have...) và Unit 4 (He is very smart and funny.)"
        },
        {
          step: 3,
          role: "partner",
          speaker: "Lan (Best Friend)",
          avatar: "👩‍🎓",
          audioUrl: "audio/u4/s2_t3.wav",
          gender: "female",
          text: "That is nice! Is your brother shy or confident?",
          vn: "Thật tuyệt! Anh/em trai bạn nhút nhát hay tự tin?"
        },
        {
          step: 4,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Trả lời bạn ấy rất tự tin nhưng hơi lười một chút; sau đó hỏi xem ông bà của Lan tính cách thế nào.",
          model: "He is very confident, but a bit lazy. What are your grandparents like?",
          keywords: ["confident", "lazy", "what", "grandparents", "like"],
          tip: "Dùng 'confident', 'lazy' và hỏi tính cách ông bà: What are your grandparents like?"
        },
        {
          step: 5,
          role: "partner",
          speaker: "Lan (Best Friend)",
          avatar: "👩‍🎓",
          audioUrl: "audio/u4/s2_t5.wav",
          gender: "female",
          text: "My grandparents are very calm and quiet. How about you? Are you quiet or funny?",
          vn: "Ông bà mình rất điềm tĩnh và ít nói. Còn bạn thì sao? Bạn ít nói hay hài hước?"
        },
        {
          step: 6,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Nói về tính cách của bản thân bạn (thân thiện, kiên nhẫn và không lười biếng).",
          model: "I am friendly and patient. And I am not lazy!",
          keywords: ["friendly", "patient", "lazy"],
          tip: "Dùng mẫu câu Unit 4: I am + [tính từ tính cách]."
        }
      ]
    },
    {
      id: 3,
      tag: "Tình huống 3",
      icon: "fa-users",
      partnerName: "Nam (Bạn học)",
      partnerRole: "Classmate",
      partnerGender: "male",
      partnerAvatar: "🧑",
      title: "Nói về Cô, Chú và Anh/Chị/Em họ (Aunt, Uncle & Cousins)",
      context: "Nam hỏi thăm về đại gia đình của bạn (cô, chú, anh chị em họ). Bạn dùng các cấu trúc Unit 3 & Unit 4 để miêu tả tính cách của họ.",
      turns: [
        {
          step: 1,
          role: "partner",
          speaker: "Nam (Classmate)",
          avatar: "🧑",
          audioUrl: "audio/u4/s3_t1.wav",
          gender: "male",
          text: "Hi! Do you have any cousins?",
          vn: "Chào bạn! Bạn có anh chị em họ nào không?"
        },
        {
          step: 2,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Trả lời bạn có hai người anh/chị/em họ, và miêu tả một người rất thân thiện và chăm chỉ.",
          model: "Yes, I do. I have two cousins. My cousin is very friendly and hardworking.",
          keywords: ["yes", "have", "cousins", "cousin", "friendly", "hardworking"],
          tip: "Dùng mẫu câu Unit 3 & 4: I have two cousins. My cousin is..."
        },
        {
          step: 3,
          role: "partner",
          speaker: "Nam (Classmate)",
          avatar: "🧑",
          audioUrl: "audio/u4/s3_t3.wav",
          gender: "male",
          text: "Great! What is your uncle like? Is he serious?",
          vn: "Tuyệt! Chú/bác của bạn là người thế nào? Chú ấy có nghiêm túc không?"
        },
        {
          step: 4,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Trả lời không, chú ấy rất hài hước và tốt bụng; sau đó hỏi xem cô/dì của Nam là người thế nào.",
          model: "No, he isn't. My uncle is very funny and kind. What is your aunt like?",
          keywords: ["uncle", "funny", "kind", "what", "aunt", "like"],
          tip: "Trả lời: No, he isn't. My uncle is... + What is your aunt like?"
        },
        {
          step: 5,
          role: "partner",
          speaker: "Nam (Classmate)",
          avatar: "🧑",
          audioUrl: "audio/u4/s3_t5.wav",
          gender: "male",
          text: "My aunt is smart and calm. She has one daughter. Her daughter is a bit shy.",
          vn: "Cô của mình thông minh và điềm tĩnh. Cô có một con gái. Con gái cô hơi nhút nhát một chút."
        },
        {
          step: 6,
          role: "user",
          speaker: "Bạn (You)",
          avatar: "🎙️",
          promptVN: "Hỏi lại xem con gái của cô ấy có ít nói và tốt bụng không.",
          model: "Oh, I see! Is her daughter quiet and kind?",
          keywords: ["daughter", "quiet", "kind"],
          tip: "Đặt câu hỏi Yes/No với tính từ Unit 4: Is her daughter quiet and kind?"
        }
      ]
    }
  ]
};

// Register Unit 4 into A1_UNITS_DB and provide dynamic getter for all 27 Units
if (window.A1_UNITS_DB) {
  window.A1_UNITS_DB[4] = UNIT_4_CONTENT;
}

// Custom Teacher Overrides (saved via Course Editor in Teacher Dashboard)
let customUnitsDB = JSON.parse(localStorage.getItem('a1_custom_units_v1')) || {};
let customMetaDB = JSON.parse(localStorage.getItem('a1_custom_meta_v1')) || {};

function getDefaultUnitContent(unitId) {
  if (window.A1_UNITS_DB && window.A1_UNITS_DB[unitId]) {
    return window.A1_UNITS_DB[unitId];
  }
  return UNIT_4_CONTENT;
}

function getActiveUnitContent(unitIdOverride = null) {
  const uid = unitIdOverride || currentUnitId || 4;
  if (customUnitsDB[uid]) {
    return customUnitsDB[uid];
  }
  return getDefaultUnitContent(uid);
}

function getEffectiveUnitMeta(unitId) {
  const base = UNITS_DATA.find(u => u.id === unitId) || { id: unitId, title: `Unit ${unitId}`, vnTitle: '', desc: '' };
  if (customMetaDB[unitId]) {
    return { ...base, ...customMetaDB[unitId] };
  }
  return base;
}

// ================= 2. STATE MANAGEMENT =================
let currentUser = JSON.parse(localStorage.getItem('a1_current_user')) || null;
let currentView = 'home';
let currentStation = 1;
let currentUnitId = 4;
let currentVocabTask = 1;
let currentRoleplayScenario = 1;

// Audio Recording States
let recordedAudios = {
  reflex: {},
  scenarios: {}
};
let persistentAudioStream = null;
let activeMediaRecorder = null;
let audioChunks = [];
let currentRecordingType = null;
let reflexTimers = {};
let reflexSeconds = {};
let scenarioTimers = {};
let scenarioSeconds = {};

// Interactive Conversational Simulator State
let simulationStates = {
  1: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false },
  2: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false },
  3: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false }
};
let isSimRecording = false;
let simRecordingSeconds = 0;
let simTimerInterval = null;
let simLiveRecognition = null;
let currentSimTranscript = "";

// Optional: Paste your Google Apps Script Web App URL here before publishing online
// so all students & devices automatically sync to your Google Sheet!
const DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyq9mV7dqV0T5QqWp_XaE2fg8_fAqQRcGzqd2bpmPpycwhBMjrkcDm6aI0Tv18THeXO/exec";

function getCloudUrl() {
  return (localStorage.getItem('a1_apps_script_url') || DEFAULT_APPS_SCRIPT_URL || '').trim();
}

// Classes DB (Teacher can add/remove classes)
let classesDB = JSON.parse(localStorage.getItem('a1_classes')) || [
  "A1-K14 (Tối 2-4-6)",
  "A1-K15 (Cuối tuần)",
  "A1 - 1 kèm 1"
];
let selectedTeacherClass = 'all';

// Submissions DB
let submissionsDB = JSON.parse(localStorage.getItem('a1_submissions')) || [
  {
    id: "sub_101",
    timestamp: "2026-11-09 10:15",
    studentName: "Nguyễn Minh Anh",
    className: "A1-K14 (Tối 2-4-6)",
    unit: "Unit 4",
    st2Score: 8,
    maxSt2Score: 9,
    st3Score: 3,
    totalQuizScore: 11,
    maxQuizScore: 12,
    skillBreakdown: { vocabPct: 100, patternsPct: 100, reflexPct: 100, roleplayPct: 67, overall: 92 },
    quizDetails: {
      matching: [
        { id: 1, prompt: "Works long hours and always finishes assignments on time", selected: "hardworking", correctAns: "hardworking", isCorrect: true },
        { id: 2, prompt: "Tells great jokes and makes everyone laugh at parties", selected: "funny", correctAns: "funny", isCorrect: true },
        { id: 3, prompt: "Never gets angry when waiting or explaining things again", selected: "calm", correctAns: "patient", isCorrect: false },
        { id: 4, prompt: "Feels nervous and speaks very quietly around new people", selected: "shy", correctAns: "shy", isCorrect: true },
        { id: 5, prompt: "Always smiles and says hello warmly to neighbors and classmates", selected: "friendly", correctAns: "friendly", isCorrect: true }
      ],
      multipleChoice: [
        { id: 1, q: "My uncle is a doctor... He is very _______.", selected: "hardworking", correctAns: "hardworking", isCorrect: true },
        { id: 2, q: "Lan sits in the corner... She is quite _______.", selected: "shy", correctAns: "shy", isCorrect: true },
        { id: 3, q: "Our English teacher explains grammar three times... She is extremely _______.", selected: "patient", correctAns: "patient", isCorrect: true },
        { id: 4, q: "Mark loves speaking in front of the whole class... He is very _______.", selected: "confident", correctAns: "confident", isCorrect: true }
      ],
      functional: [
        { id: 1, prompt: "Hỏi và miêu tả về bố của bạn (chăm chỉ nhưng hơi nghiêm túc)", qInput: "What is your father like?", aInput: "He is hardworking, but a bit serious.", qModel: "What is your father like?", aModel: "He is hardworking, but a bit serious.", isCorrect: true },
        { id: 2, prompt: "Hỏi và miêu tả về mẹ của bạn (rất tốt bụng và cực kỳ kiên nhẫn)", qInput: "What is your mother like?", aInput: "She is very kind and patient.", qModel: "What is your mother like?", aModel: "She is very kind and extremely patient.", isCorrect: true },
        { id: 3, prompt: "Hỏi và miêu tả về bạn học/đồng nghiệp", qInput: "What are your classmates like?", aInput: "They are friendly and funny.", qModel: "What are your classmates like?", aModel: "They are really friendly and pretty funny.", isCorrect: true }
      ],
      summary: { correctCount: 11, wrongCount: 1, totalItems: 12, accuracyPct: 92, weakWords: ["patient"] }
    },
    audioCount: 4,
    hasAudios: true,
    teacherGrade: 3,
    teacherFeedback: "Bài làm từ vựng xuất sắc. Phát âm các tình huống giả định rất tự nhiên và trôi chảy!"
  },
  {
    id: "sub_102",
    timestamp: "2026-11-09 11:30",
    studentName: "Trần Tuấn Kiệt",
    className: "A1-K14 (Tối 2-4-6)",
    unit: "Unit 4",
    st2Score: 6,
    maxSt2Score: 9,
    st3Score: 2,
    totalQuizScore: 8,
    maxQuizScore: 12,
    skillBreakdown: { vocabPct: 100, patternsPct: 67, reflexPct: 67, roleplayPct: 33, overall: 67 },
    quizDetails: {
      matching: [
        { id: 1, prompt: "Works long hours and always finishes assignments on time", selected: "hardworking", correctAns: "hardworking", isCorrect: true },
        { id: 2, prompt: "Tells great jokes and makes everyone laugh at parties", selected: "funny", correctAns: "funny", isCorrect: true },
        { id: 3, prompt: "Never gets angry when waiting or explaining things again", selected: "quiet", correctAns: "patient", isCorrect: false },
        { id: 4, prompt: "Feels nervous and speaks very quietly around new people", selected: "calm", correctAns: "shy", isCorrect: false },
        { id: 5, prompt: "Always smiles and says hello warmly to neighbors and classmates", selected: "friendly", correctAns: "friendly", isCorrect: true }
      ],
      multipleChoice: [
        { id: 1, q: "My uncle is a doctor... He is very _______.", selected: "hardworking", correctAns: "hardworking", isCorrect: true },
        { id: 2, q: "Lan sits in the corner... She is quite _______.", selected: "shy", correctAns: "shy", isCorrect: true },
        { id: 3, q: "Our English teacher explains grammar three times... She is extremely _______.", selected: "serious", correctAns: "patient", isCorrect: false },
        { id: 4, q: "Mark loves speaking in front of the whole class... He is very _______.", selected: "confident", correctAns: "confident", isCorrect: true }
      ],
      functional: [
        { id: 1, prompt: "Hỏi và miêu tả về bố của bạn (chăm chỉ nhưng hơi nghiêm túc)", qInput: "What is your father like?", aInput: "My father is hardworking and serious.", qModel: "What is your father like?", aModel: "He is hardworking, but a bit serious.", isCorrect: true },
        { id: 2, prompt: "Hỏi và miêu tả về mẹ của bạn (rất tốt bụng và cực kỳ kiên nhẫn)", qInput: "What is your mother like?", aInput: "She is kind and patient.", qModel: "What is your mother like?", aModel: "She is very kind and extremely patient.", isCorrect: true },
        { id: 3, prompt: "Hỏi và miêu tả về bạn học/đồng nghiệp", qInput: "What are classmates?", aInput: "They are good.", qModel: "What are your classmates like?", aModel: "They are really friendly and pretty funny.", isCorrect: false }
      ],
      summary: { correctCount: 8, wrongCount: 4, totalItems: 12, accuracyPct: 67, weakWords: ["patient", "shy", "classmates/friendly"] }
    },
    audioCount: 3,
    hasAudios: true,
    teacherGrade: 2,
    teacherFeedback: "Nhớ chú ý âm cuối /t/ ở từ patient và quiet trong bài Role-play nhé."
  }
];

let currentGradingSub = null;
let currentGradingRating = 3;

// ================= 3. INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  // Check protocol: If file://, show notice to user
  if (window.location.protocol === 'file:') {
    const alertEl = document.getElementById('file-protocol-alert');
    if (alertEl) alertEl.classList.remove('hidden');
  }

  populateClassDropdowns();
  renderUnitsGrid();
  renderUnit4Stations();
  updateUserBadge();
  renderClassManager();
  renderSubmissionsTable();
  updateDashboardKPIs();
  checkMicPermission();

  // Auto-sync latest classes, edited lessons, and teacher feedback from Google Sheet if configured
  if (getCloudUrl()) {
    syncFromGoogleCloud(true);
    if (studentSession && studentSession.username && studentSession.password) {
      fetchStudentFeedback(true);
    }
  }

  // Check In-App Browser (Zalo, Facebook Messenger, TikTok...) which blocks Microphone on mobile
  showInAppBrowserWarningIfNeeded();

  // Support direct teacher link ?teacher=1 or require student login
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('teacher') === '1') {
    toggleViewMode();
  } else if (!currentUser) {
    openLoginModal(null);
  }
});

// Microphone Permission Management
function updateMicStatusUI(state) {
  const btn = document.getElementById('mic-perm-status');
  const icon = document.getElementById('mic-perm-icon');
  const text = document.getElementById('mic-perm-text');
  if (!btn || !text || !icon) return;

  if (state === 'granted') {
    btn.className = "flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 transition cursor-pointer";
    icon.className = "fa-solid fa-circle-check text-emerald-600";
    text.innerText = "Micro: Đã sẵn sàng";
    btn.title = "Microphone đã được cấp quyền. Nhấn để kiểm tra lại nếu cần.";
    btn.onclick = () => requestMicrophoneOnce();
  } else if (state === 'prompt') {
    btn.className = "flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-300 hover:bg-amber-100 transition cursor-pointer animate-pulse";
    icon.className = "fa-solid fa-microphone text-amber-600";
    text.innerText = "Kích hoạt Micro (1 lần)";
    btn.title = "Nhấp để cho phép micro 1 lần duy nhất cho toàn bộ các bài học";
    btn.onclick = () => requestMicrophoneOnce();
  } else if (state === 'denied') {
    btn.className = "flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-300 transition cursor-pointer";
    icon.className = "fa-solid fa-microphone-slash text-rose-600";
    text.innerText = "Micro: Bị chặn (Bấm sửa)";
    btn.title = "Trình duyệt đang chặn Micro. Nhấp để xem hướng dẫn mở lại trên máy tính / iPhone / Android!";
    btn.onclick = () => {
      const msg = isInAppBrowser()
        ? "Bạn đang mở trong Zalo/Facebook nên Micro bị chặn.\n\nCách mở:\n1. Bấm dấu (⋯) ở góc trên phải.\n2. Chọn 'Mở bằng Safari' (iPhone) hoặc 'Mở bằng trình duyệt / Chrome' (Android)."
        : "Micro đang bị chặn trên trình duyệt của bạn.\n\nCách mở lại:\n• Máy tính: Bấm biểu tượng cài đặt / ổ khoá cạnh thanh địa chỉ → Micrô → Cho phép → Tải lại trang.\n• iPhone (Safari): Cài đặt → Safari → Micrô → Cho phép (hoặc bấm biểu tượng 'aA' / ổ khoá cạnh thanh địa chỉ → Cài đặt trang web → Micrô → Cho phép).\n• Android (Chrome): Bấm biểu tượng ổ khoá cạnh thanh địa chỉ → Quyền → Micrô → Cho phép.";
      alert(msg);
    };
  }
}

async function checkMicPermission() {
  if (navigator.permissions && navigator.permissions.query) {
    try {
      const perm = await navigator.permissions.query({ name: 'microphone' });
      updateMicStatusUI(perm.state);
      perm.onchange = () => updateMicStatusUI(perm.state);
      return perm.state;
    } catch (e) {
      updateMicStatusUI('prompt');
    }
  } else {
    updateMicStatusUI('prompt');
  }
}

async function requestMicrophoneOnce() {
  try {
    const stream = await getAudioStream();
    if (stream) {
      updateMicStatusUI('granted');
      // Giải phóng ngay luồng kiểm tra để không khoá phần cứng micro trên iOS/Android khi dùng AI nhận diện giọng nói
      const isRecordingNow =
        (activeMediaRecorder && activeMediaRecorder.state === 'recording') ||
        (st1FallbackRecorder && st1FallbackRecorder.state === 'recording');
      if (!isRecordingNow) {
        releasePersistentAudioStream();
      }
    }
  } catch (err) {
    console.warn("User dismissed mic prompt", err);
  }
}

// ================= 4. NAVIGATION & USER FLOW =================
function updateUserBadge() {
  const badge = document.getElementById('student-badge');
  const nameDisp = document.getElementById('student-name-display');
  if (currentUser) {
    const clsLabel = currentUser.className ? ` • ${currentUser.className}` : '';
    nameDisp.innerText = `${currentUser.name}${clsLabel}`;
    badge.classList.remove('hidden');
    badge.classList.add('flex');
  } else {
    badge.classList.add('hidden');
    badge.classList.remove('flex');
  }
  updateGamificationUI();

  renderStudentTeacherFeedback();
}

function navigate(viewName) {
  currentView = viewName;
  document.getElementById('view-home').classList.add('hidden');
  document.getElementById('view-unit').classList.add('hidden');
  document.getElementById('view-teacher').classList.add('hidden');
  const profileView = document.getElementById('view-profile');
  if (profileView) profileView.classList.add('hidden');
  const testsView = document.getElementById('view-tests');
  if (testsView) testsView.classList.add('hidden');
  const testRunnerView = document.getElementById('view-test-runner');
  if (testRunnerView) testRunnerView.classList.add('hidden');

  if (viewName === 'home') {
    document.getElementById('view-home').classList.remove('hidden');
    renderUnitsGrid();
    renderStudentTeacherFeedback();
  } else if (viewName === 'unit') {
    document.getElementById('view-unit').classList.remove('hidden');
    renderUnitHeroBanner(currentUnitId);
    updateSkillProgressRings();
    renderStudentTeacherFeedback();
  } else if (viewName === 'profile') {
    if (!currentUser) {
      openLoginModal(null);
      return;
    }
    if (profileView) profileView.classList.remove('hidden');
    renderStudentProfileView();
    if (studentSession && studentSession.username && studentSession.password) {
      fetchStudentFeedback(true);
      fetchStudentTests(true);
    }
  } else if (viewName === 'tests') {
    if (!currentUser) {
      openLoginModal(null);
      return;
    }
    if (testsView) testsView.classList.remove('hidden');
    renderCyclesRoadmap();
    if (studentSession && studentSession.username && studentSession.password) {
      fetchStudentTests(true);
    }
  } else if (viewName === 'test-runner') {
    if (testRunnerView) testRunnerView.classList.remove('hidden');
  } else if (viewName === 'teacher') {
    document.getElementById('view-teacher').classList.remove('hidden');
    populateClassDropdowns();
    renderClassManager();
    renderSubmissionsTable();
    updateDashboardKPIs();
    initCourseEditor();
    if (getCloudUrl()) {
      syncFromGoogleCloud(true);
    }
  }
}

let teacherSession = null;
try {
  teacherSession = JSON.parse(sessionStorage.getItem('a1_teacher_session') || 'null');
} catch (e) {
  teacherSession = null;
}

function openTeacherLoginModal() {
  const modal = document.getElementById('teacher-login-modal');
  const errBox = document.getElementById('teacher-login-error');
  const uInp = document.getElementById('input-teacher-username');
  const pInp = document.getElementById('input-teacher-password');
  if (errBox) {
    errBox.innerText = '';
    errBox.classList.add('hidden');
  }
  if (pInp) pInp.value = '';
  if (modal) modal.classList.remove('hidden');
  setTimeout(() => { if (uInp) uInp.focus(); }, 50);
}

function closeTeacherLoginModal() {
  const modal = document.getElementById('teacher-login-modal');
  if (modal) modal.classList.add('hidden');
  if (!currentUser && currentView !== 'teacher') {
    openLoginModal(null);
  }
}

async function submitTeacherLogin() {
  const uInp = document.getElementById('input-teacher-username');
  const pInp = document.getElementById('input-teacher-password');
  const errBox = document.getElementById('teacher-login-error');
  const btn = document.getElementById('btn-teacher-login-submit');
  const username = (uInp ? uInp.value : '').trim();
  const password = (pInp ? pInp.value : '').trim();

  if (!username || !password) {
    if (errBox) {
      errBox.innerText = 'Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.';
      errBox.classList.remove('hidden');
    }
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Đang xác thực...';
  }
  if (errBox) errBox.classList.add('hidden');

  try {
    const res = await syncFromGoogleCloud(true, { username, password });
    if (!res || !res.ok) {
      if (errBox) {
        errBox.innerText = (res && res.error) ? res.error : 'Không thể xác thực tài khoản giáo viên.';
        errBox.classList.remove('hidden');
      }
      return;
    }

    teacherSession = { username, password, name: res.teacherName || username };
    try {
      sessionStorage.setItem('a1_teacher_session', JSON.stringify(teacherSession));
    } catch (e) {}

    closeTeacherLoginModal();
    closeLoginModal();
    navigate('teacher');
    const btnText = document.getElementById('view-mode-text');
    if (btnText) btnText.innerText = 'Giao diện Học viên';
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = 'Đăng nhập';
    }
  }
}

function logoutTeacher() {
  teacherSession = null;
  try { sessionStorage.removeItem('a1_teacher_session'); } catch (e) {}
  submissionsDB = [];
  const btnText = document.getElementById('view-mode-text');
  if (btnText) btnText.innerText = 'Giao diện Giáo viên';
  navigate('home');
  if (!currentUser) openLoginModal(null);
}

function toggleViewMode() {
  const btnText = document.getElementById('view-mode-text');
  if (currentView === 'teacher') {
    navigate('home');
    if (btnText) btnText.innerText = "Giao diện Giáo viên";
    if (!currentUser) openLoginModal(null);
  } else if (teacherSession && teacherSession.username && teacherSession.password) {
    closeLoginModal();
    navigate('teacher');
    if (btnText) btnText.innerText = "Giao diện Học viên";
  } else {
    openTeacherLoginModal();
  }
}

function openTeacherFromLogin() {
  closeLoginModal();
  toggleViewMode();
}

let pendingUnitAfterLogin = null;

function quickStartUnit(unitId) {
  if (!currentUser) {
    openLoginModal(unitId);
  } else {
    loadAndRenderUnit(unitId);
    navigate('unit');
    switchStation(1);
  }
}

let studentSession = null;
try {
  studentSession = JSON.parse(localStorage.getItem('a1_student_session') || 'null');
} catch (e) {
  studentSession = null;
}
let studentSubmissionsDB = [];
try {
  studentSubmissionsDB = JSON.parse(localStorage.getItem('a1_student_feedback_cache') || '[]');
} catch (e) {
  studentSubmissionsDB = [];
}

function switchStudentAuthTab(tab) {
  const loginTab = document.getElementById('student-auth-tab-login');
  const regTab = document.getElementById('student-auth-tab-register');
  const loginPanel = document.getElementById('student-auth-panel-login');
  const regPanel = document.getElementById('student-auth-panel-register');
  const errBox = document.getElementById('student-auth-error');
  if (errBox) { errBox.innerText = ''; errBox.classList.add('hidden'); }

  if (tab === 'register') {
    if (loginTab) loginTab.className = "py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 transition";
    if (regTab) regTab.className = "py-2 rounded-xl text-xs font-extrabold bg-white text-indigo-700 shadow-sm transition";
    if (loginPanel) loginPanel.classList.add('hidden');
    if (regPanel) regPanel.classList.remove('hidden');
    populateClassDropdowns();
  } else {
    if (loginTab) loginTab.className = "py-2 rounded-xl text-xs font-extrabold bg-white text-emerald-700 shadow-sm transition";
    if (regTab) regTab.className = "py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 transition";
    if (loginPanel) loginPanel.classList.remove('hidden');
    if (regPanel) regPanel.classList.add('hidden');
  }
}

function showStudentAuthError(msg) {
  const errBox = document.getElementById('student-auth-error');
  if (errBox) {
    errBox.innerText = msg;
    errBox.classList.remove('hidden');
  } else {
    alert(msg);
  }
}

function finalizeStudentAuth(student, password, submissions) {
  currentUser = {
    username: student.username,
    name: student.fullName,
    className: student.className
  };
  studentSession = { username: student.username, password };
  studentSubmissionsDB = Array.isArray(submissions) ? submissions : [];
  try {
    localStorage.setItem('a1_current_user', JSON.stringify(currentUser));
    localStorage.setItem('a1_student_session', JSON.stringify(studentSession));
    localStorage.setItem('a1_student_feedback_cache', JSON.stringify(studentSubmissionsDB));
  } catch (e) {}

  loadUnitProgress();
  updateUserBadge();
  renderUnitsGrid();
  updateSkillProgressRings();
  renderStudentTeacherFeedback();
  renderStudentProfileView();
  closeLoginModal();

  if (pendingUnitAfterLogin) {
    const targetId = pendingUnitAfterLogin;
    pendingUnitAfterLogin = null;
    loadAndRenderUnit(targetId);
    navigate('unit');
    switchStation(1);
  } else {
    navigate('home');
  }
}

async function submitStudentLogin() {
  const uInp = document.getElementById('login-student-username');
  const pInp = document.getElementById('login-student-password');
  const btn = document.getElementById('btn-student-login-submit');
  const username = (uInp ? uInp.value : '').trim().toLowerCase().replace(/\s+/g, '');
  const password = (pInp ? pInp.value : '').trim();

  if (!username || !password) {
    showStudentAuthError('Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.');
    return;
  }

  const url = getCloudUrl();
  if (!url) {
    showStudentAuthError('Hệ thống chưa kết nối Google Sheet.');
    return;
  }

  if (btn) { btn.disabled = true; btn.innerText = 'Đang đăng nhập...'; }
  try {
    const res = await syncToGoogleCloud({ action: 'studentLogin', username, password }, url);
    if (!res.ok || !res.data || res.data.status !== 'success') {
      const msg = (res.data && res.data.message) ? res.data.message : (res.error || 'Sai tên đăng nhập hoặc mật khẩu.');
      showStudentAuthError(msg);
      return;
    }
    finalizeStudentAuth(res.data.student, password, res.data.submissions);
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = 'Đăng nhập &amp; Vào học ngay <i class="fa-solid fa-arrow-right ml-1"></i>'; }
  }
}

async function submitStudentRegister() {
  const nameInp = document.getElementById('input-student-name');
  const classSel = document.getElementById('input-student-class');
  const uInp = document.getElementById('reg-student-username');
  const pInp = document.getElementById('reg-student-password');
  const btn = document.getElementById('btn-student-reg-submit');

  const fullName = (nameInp ? nameInp.value : '').trim();
  const className = classSel ? classSel.value : (classesDB[0] || "Chưa phân lớp");
  const username = (uInp ? uInp.value : '').trim().toLowerCase().replace(/\s+/g, '');
  const password = (pInp ? pInp.value : '').trim();

  if (!fullName) { showStudentAuthError('Vui lòng nhập Họ và tên học viên.'); return; }
  if (username.length < 3) { showStudentAuthError('Tên đăng nhập phải từ 3 ký tự trở lên (viết liền không dấu).'); return; }
  if (password.length < 4) { showStudentAuthError('Mật khẩu phải từ 4 ký tự trở lên.'); return; }

  const url = getCloudUrl();
  if (!url) {
    showStudentAuthError('Hệ thống chưa kết nối Google Sheet.');
    return;
  }

  if (btn) { btn.disabled = true; btn.innerText = 'Đang tạo tài khoản...'; }
  try {
    const res = await syncToGoogleCloud({
      action: 'studentRegister',
      fullName,
      className,
      username,
      password
    }, url);
    if (!res.ok || !res.data || res.data.status !== 'success') {
      const msg = (res.data && res.data.message) ? res.data.message : (res.error || 'Không thể tạo tài khoản.');
      showStudentAuthError(msg);
      return;
    }
    finalizeStudentAuth(res.data.student, password, res.data.submissions);
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = 'Tạo tài khoản &amp; Vào học <i class="fa-solid fa-user-plus ml-1"></i>'; }
  }
}

async function fetchStudentFeedback(silent = false) {
  const url = getCloudUrl();
  if (!url || !studentSession || !studentSession.username || !studentSession.password) {
    if (!silent) alert('Vui lòng đăng nhập bằng tài khoản học viên để đồng bộ đánh giá!');
    return;
  }
  try {
    const res = await syncToGoogleCloud({
      action: 'studentFeedback',
      username: studentSession.username,
      password: studentSession.password
    }, url);
    if (res.ok && res.data && res.data.status === 'success') {
      studentSubmissionsDB = Array.isArray(res.data.submissions) ? res.data.submissions : [];
      try {
        localStorage.setItem('a1_student_feedback_cache', JSON.stringify(studentSubmissionsDB));
      } catch (e) {}
      if (res.data.student && currentUser) {
        currentUser.name = res.data.student.fullName || currentUser.name;
        currentUser.className = res.data.student.className || currentUser.className;
        try { localStorage.setItem('a1_current_user', JSON.stringify(currentUser)); } catch (e) {}
        updateUserBadge();
      }
      renderStudentTeacherFeedback();
      renderStudentProfileView();
      if (!silent) {
        const gradedCount = studentSubmissionsDB.filter(s => s.teacherGrade !== null && s.teacherGrade !== undefined).length;
        alert(`✅ Đã cập nhật đánh giá mới nhất!\n• Tổng bài đã nộp: ${studentSubmissionsDB.length}\n• Đã được giáo viên chấm: ${gradedCount}`);
      }
    } else if (!silent) {
      alert('Không thể tải đánh giá: ' + ((res.data && res.data.message) || res.error || 'Lỗi không xác định'));
    }
  } catch (err) {
    if (!silent) alert('Lỗi kết nối khi tải đánh giá.');
  }
}

function renderStudentProfileView() {
  if (!currentUser) return;
  const nameEl = document.getElementById('profile-full-name');
  const userEl = document.getElementById('profile-username-badge');
  const classEl = document.getElementById('profile-class-name');
  const totalEl = document.getElementById('profile-stat-total');
  const gradedEl = document.getElementById('profile-stat-graded');
  const starsEl = document.getElementById('profile-stat-stars');
  const xpEl = document.getElementById('profile-stat-xp');
  const listEl = document.getElementById('profile-feedback-list');

  if (nameEl) nameEl.innerText = currentUser.name || 'Học viên';
  if (userEl) userEl.innerText = currentUser.username ? `@${currentUser.username}` : 'Tài khoản cũ';
  if (classEl) classEl.innerText = `Lớp học: ${currentUser.className || 'Chưa phân lớp'}`;

  const gradedSubs = studentSubmissionsDB.filter(s => s.teacherGrade !== null && s.teacherGrade !== undefined);
  const avgStars = gradedSubs.length > 0
    ? (gradedSubs.reduce((sum, s) => sum + (Number(s.teacherGrade) || 0), 0) / gradedSubs.length).toFixed(1)
    : '—';

  if (totalEl) totalEl.innerText = studentSubmissionsDB.length;
  if (gradedEl) gradedEl.innerText = gradedSubs.length;
  if (starsEl) starsEl.innerText = gradedSubs.length > 0 ? `${avgStars} ⭐` : '—';
  if (xpEl) xpEl.innerText = `${getGamificationState().xp} XP`;

  if (!listEl) return;
  if (studentSubmissionsDB.length === 0) {
    listEl.innerHTML = `
      <div class="text-center py-8 text-slate-400 text-sm">
        <i class="fa-regular fa-folder-open text-3xl mb-2 block"></i>
        Bạn chưa có bài nộp nào trên tài khoản này. Hãy hoàn thành một Unit để nhận nhận xét từ giáo viên nhé!
      </div>
    `;
    return;
  }

  listEl.innerHTML = studentSubmissionsDB.map(sub => {
    const isGraded = sub.teacherGrade !== null && sub.teacherGrade !== undefined;
    const starsHtml = isGraded ? '⭐'.repeat(Number(sub.teacherGrade)) : '';
    const feedbackText = sub.teacherFeedback || (isGraded ? 'Làm bài tốt! Tiếp tục phát huy nhé.' : '');
    return `
      <div class="p-4 rounded-2xl border ${isGraded ? 'border-amber-200 bg-amber-50/40' : 'border-slate-200 bg-slate-50/50'} space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700 text-xs font-extrabold">${sub.unit}</span>
            <span class="text-xs font-bold text-slate-700">Điểm Quiz: ${sub.totalQuizScore}/${sub.maxQuizScore}</span>
            <span class="text-xs text-slate-500">• ${sub.audioCount || 0} file thu âm</span>
          </div>
          <span class="text-[11px] text-slate-400 font-mono">${sub.timestamp || ''}</span>
        </div>
        ${isGraded ? `
          <div class="pt-2 border-t border-amber-200/70 space-y-1">
            <div class="flex items-center gap-2 text-xs font-extrabold text-amber-800">
              <i class="fa-solid fa-chalkboard-user text-amber-600"></i> Đánh giá giáo viên: <span>${starsHtml}</span>
            </div>
            <p class="text-xs sm:text-sm font-semibold text-slate-800 italic">"${feedbackText}"</p>
          </div>
        ` : `
          <div class="pt-1 text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <i class="fa-regular fa-clock"></i> Đang chờ giáo viên chấm &amp; nhận xét...
          </div>
        `}
      </div>
    `;
  }).join('');
}

function openLoginModal(unitId = null) {
  pendingUnitAfterLogin = unitId;
  populateClassDropdowns();
  switchStudentAuthTab('login');
  document.getElementById('login-modal').classList.remove('hidden');
  if (getCloudUrl()) {
    syncFromGoogleCloud(true);
  }
  setTimeout(() => {
    const inp = document.getElementById('login-student-username');
    if (inp) inp.focus();
  }, 50);
}

function closeLoginModal() {
  document.getElementById('login-modal').classList.add('hidden');
}

function saveStudentAndProceed() {
  submitStudentLogin();
}

function logoutStudent() {
  if (confirm("Bạn có muốn đăng xuất tài khoản học viên này?")) {
    currentUser = null;
    studentSession = null;
    studentSubmissionsDB = [];
    localStorage.removeItem('a1_current_user');
    localStorage.removeItem('a1_student_session');
    localStorage.removeItem('a1_student_feedback_cache');
    const uInp = document.getElementById('login-student-username');
    const pInp = document.getElementById('login-student-password');
    if (uInp) uInp.value = '';
    if (pInp) pInp.value = '';
    updateUserBadge();
    navigate('home');
    openLoginModal(null);
  }
}

// ================= 5. UNIT VECTOR THEMES & RENDER UNITS GRID (24 UNITS) =================
const UNIT_THEMES = {
  1: { grad: "from-sky-500 to-blue-600", border: "border-blue-700", icon: "fa-id-card", accent: "#38BDF8" },
  2: { grad: "from-teal-500 to-emerald-600", border: "border-emerald-700", icon: "fa-comments", accent: "#34D399" },
  3: { grad: "from-rose-500 to-pink-600", border: "border-pink-700", icon: "fa-people-roof", accent: "#FB7185" },
  4: { grad: "from-violet-600 via-indigo-600 to-emerald-500", border: "border-indigo-800", icon: "fa-face-smile-beam", accent: "#FBBF24" },
  5: { grad: "from-fuchsia-500 to-purple-600", border: "border-purple-700", icon: "fa-shirt", accent: "#E879F9" },
  6: { grad: "from-amber-500 to-orange-600", border: "border-orange-700", icon: "fa-music", accent: "#FCD34D" },
  7: { grad: "from-red-500 to-rose-600", border: "border-rose-700", icon: "fa-film", accent: "#FCA5A5" },
  8: { grad: "from-emerald-500 to-green-600", border: "border-green-700", icon: "fa-futbol", accent: "#6EE7B7" },
  9: { grad: "from-cyan-500 to-sky-600", border: "border-sky-700", icon: "fa-clock", accent: "#67E8F9" },
  10: { grad: "from-orange-400 to-amber-600", border: "border-amber-700", icon: "fa-sun", accent: "#FDE68A" },
  11: { grad: "from-indigo-500 to-violet-600", border: "border-violet-700", icon: "fa-moon", accent: "#A5B4FC" },
  12: { grad: "from-teal-500 to-cyan-600", border: "border-cyan-700", icon: "fa-house", accent: "#5EEAD4" },
  13: { grad: "from-blue-500 to-indigo-600", border: "border-indigo-700", icon: "fa-city", accent: "#93C5FD" },
  14: { grad: "from-yellow-500 to-amber-600", border: "border-amber-700", icon: "fa-bag-shopping", accent: "#FDE047" },
  15: { grad: "from-lime-500 to-emerald-600", border: "border-emerald-700", icon: "fa-box-open", accent: "#BEF264" },
  16: { grad: "from-pink-500 to-rose-600", border: "border-rose-700", icon: "fa-wand-magic-sparkles", accent: "#F9A8D4" },
  17: { grad: "from-rose-400 to-red-500", border: "border-red-700", icon: "fa-apple-whole", accent: "#FDA4AF" },
  18: { grad: "from-amber-500 to-red-500", border: "border-red-700", icon: "fa-utensils", accent: "#FDBA74" },
  19: { grad: "from-emerald-500 to-teal-600", border: "border-teal-700", icon: "fa-bowl-food", accent: "#6EE7B7" },
  20: { grad: "from-orange-500 to-pink-500", border: "border-pink-700", icon: "fa-ice-cream", accent: "#FDBA74" },
  21: { grad: "from-purple-500 to-indigo-600", border: "border-indigo-700", icon: "fa-calendar-check", accent: "#C4B5FD" },
  22: { grad: "from-sky-500 to-indigo-500", border: "border-indigo-700", icon: "fa-cloud-sun", accent: "#7DD3FC" },
  23: { grad: "from-teal-500 to-blue-600", border: "border-blue-700", icon: "fa-sparkles", accent: "#5EEAD4" },
  24: { grad: "from-violet-600 to-fuchsia-600", border: "border-fuchsia-700", icon: "fa-rocket", accent: "#DDD6FE" }
};

function getUnitVectorIllustration(unitId) {
  if (unitId === 4) {
    // Rich Personality & Character Vector Illustration
    return `
      <svg width="175" height="86" viewBox="0 0 175 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="46" r="24" fill="white" fill-opacity="0.18"/>
        <circle cx="44" cy="40" r="14" fill="#FDE68A"/>
        <path d="M38 38C38 38 40 35 44 35C48 35 50 38 50 38" stroke="#92400E" stroke-width="2" stroke-linecap="round"/>
        <circle cx="39" cy="40" r="1.8" fill="#78350F"/>
        <circle cx="49" cy="40" r="1.8" fill="#78350F"/>
        <path d="M39 45C41 48 47 48 49 45" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>
        <rect x="74" y="18" width="90" height="26" rx="13" fill="white" fill-opacity="0.95"/>
        <text x="85" y="35" fill="#4338CA" font-size="11" font-weight="800" font-family="sans-serif">Kind &amp; Smart</text>
        <rect x="82" y="50" width="76" height="24" rx="12" fill="#34D399"/>
        <text x="95" y="66" fill="#064E3B" font-size="10.5" font-weight="800" font-family="sans-serif">Confident!</text>
        <path d="M20 20L22 25L27 27L22 29L20 34L18 29L13 27L18 25L20 20Z" fill="#FBBF24"/>
      </svg>
    `;
  }
  const theme = UNIT_THEMES[unitId] || UNIT_THEMES[1];
  return `
    <svg width="110" height="58" viewBox="0 0 110 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="82" cy="29" r="22" fill="white" fill-opacity="0.16"/>
      <circle cx="82" cy="29" r="14" fill="white" fill-opacity="0.24"/>
      <circle cx="24" cy="18" r="7" fill="${theme.accent}" fill-opacity="0.85"/>
      <rect x="16" y="34" width="38" height="10" rx="5" fill="white" fill-opacity="0.28"/>
    </svg>
  `;
}

function getUnitTheme(unitId) {
  const meta = UNITS_DATA.find(u => u.id === unitId);
  if (meta && meta.grad) {
    return { grad: meta.grad, icon: meta.icon || "fa-book-open", accent: meta.accent || "#38BDF8" };
  }
  return UNIT_THEMES[unitId] || UNIT_THEMES[1];
}

function getSavedUnitOverallPct(unitId) {
  try {
    const raw = localStorage.getItem(getProgressStorageKey(unitId));
    if (!raw) return 0;
    const saved = JSON.parse(raw);
    let vocabFilled = 0;
    if (saved.quizAnswers) {
      if (saved.quizAnswers.matching) vocabFilled += Object.values(saved.quizAnswers.matching).filter(Boolean).length;
      if (saved.quizAnswers.multipleChoice) vocabFilled += Object.values(saved.quizAnswers.multipleChoice).filter(Boolean).length;
    }
    const vocabPct = Math.min(100, Math.round((vocabFilled / 9) * 100));

    let patFilled = 0;
    if (saved.quizAnswers && saved.quizAnswers.functional) {
      Object.values(saved.quizAnswers.functional).forEach(v => {
        if (v && v.q && v.q.trim()) patFilled++;
        if (v && v.a && v.a.trim()) patFilled++;
      });
    }
    const patPct = Math.min(100, Math.round((patFilled / 6) * 100));

    const reflexCount = (saved.recordedAudios && saved.recordedAudios.reflex) ? Object.keys(saved.recordedAudios.reflex).length : 0;
    const reflexPct = Math.min(100, Math.round((reflexCount / 3) * 100));

    let rpDone = 0;
    if (saved.simulationStates) {
      [1, 2, 3].forEach(id => {
        if (saved.simulationStates[id] && saved.simulationStates[id].userAudios) {
          rpDone += Object.keys(saved.simulationStates[id].userAudios).length;
        }
      });
    }
    const rpPct = Math.min(100, Math.round((rpDone / 9) * 100));
    return Math.round((vocabPct + patPct + reflexPct + rpPct) / 4);
  } catch (e) {
    return 0;
  }
}

function renderUnitHeroBanner(unitId) {
  const meta = UNITS_DATA.find(u => u.id === unitId) || { id: unitId, title: `Unit ${unitId}`, vnTitle: '' };
  const theme = getUnitTheme(unitId);

  const banner = document.getElementById('unit-hero-banner');
  if (banner) {
    banner.className = `rounded-3xl p-5 sm:p-6 text-white shadow-xl border-b-4 border-slate-900/30 bg-gradient-to-r ${theme.grad} relative overflow-hidden`;
  }
  const badge = document.getElementById('unit-badge');
  if (badge) badge.innerText = `UNIT ${meta.id}`;

  const titleEl = document.getElementById('unit-title');
  if (titleEl) titleEl.innerText = meta.vnTitle ? `${meta.title} (${meta.vnTitle})` : meta.title;

  const svgBox = document.getElementById('unit-banner-svg');
  if (svgBox) {
    svgBox.innerHTML = getUnitVectorIllustration(unitId);
  }
}

function renderUnitsGrid() {
  const container = document.getElementById('units-grid');
  container.innerHTML = '';

  UNITS_DATA.forEach(u => {
    const theme = getUnitTheme(u.id);
    const savedPct = getSavedUnitOverallPct(u.id);
    const isCompleted = savedPct >= 80;
    const card = document.createElement('div');
    card.className = `rounded-3xl border-2 transition relative overflow-hidden flex flex-col justify-between bg-white ${
      isCompleted
        ? 'border-emerald-500 shadow-md ring-2 ring-emerald-500/15'
        : 'border-slate-200 hover:border-emerald-400 hover:shadow-md'
    }`;

    card.innerHTML = `
      <div>
        <!-- Vector Theme Header Banner -->
        <div class="bg-gradient-to-r ${theme.grad} p-3.5 text-white relative overflow-hidden">
          <div class="flex items-center justify-between relative z-10">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-white/25 backdrop-blur-sm">
              Unit ${u.id}
            </span>
            ${isCompleted
              ? '<span class="text-[10px] font-extrabold text-slate-900 bg-amber-400 px-2.5 py-0.5 rounded-full shadow-sm"><i class="fa-solid fa-check"></i> Đã vững</span>'
              : `<span class="text-[10px] font-bold bg-black/20 px-2 py-0.5 rounded-full">4 Trạm</span>`
            }
          </div>
          <div class="mt-2 flex items-center justify-between relative z-10">
            <div class="w-9 h-9 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-base shadow-sm">
              <i class="fa-solid ${theme.icon}"></i>
            </div>
            <div class="opacity-90 pointer-events-none">${getUnitVectorIllustration(u.id)}</div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-4">
          <h4 class="font-extrabold text-slate-900 text-sm mb-0.5">${u.title}</h4>
          ${u.vnTitle ? `<div class="text-[11px] font-bold text-emerald-700 mb-1">${u.vnTitle}</div>` : ''}
          <p class="text-xs text-slate-500 line-clamp-2">${u.desc}</p>
          <div class="mt-3 space-y-1">
            <div class="flex justify-between text-[10px] font-extrabold ${savedPct > 0 ? 'text-emerald-700' : 'text-slate-400'}">
              <span>Tiến độ</span>
              <span>${savedPct}%</span>
            </div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" style="width: ${savedPct}%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="px-4 pb-4 pt-1 flex items-center justify-between">
        <span class="text-[11px] font-bold text-slate-400">
          <i class="fa-solid fa-microphone-lines text-emerald-500"></i> Role-Play
        </span>
        <button onclick="quickStartUnit(${u.id})" class="btn-3d px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700 shadow-sm">
          Vào học <i class="fa-solid fa-chevron-right text-[10px]"></i>
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

// ================= 6. RENDER ALL STATIONS FOR ANY UNIT (1 - 27) =================
function loadAndRenderUnit(unitId) {
  currentUnitId = unitId;
  // Reset transient audio & simulation states for the newly opened unit
  recordedAudios = { reflex: {}, scenarios: {} };
  simulationStates = {
    1: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false },
    2: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false },
    3: { currentTurnIndex: 1, userAudios: {}, userTranscripts: {}, completed: false }
  };
  currentVocabTask = 1;
  currentRoleplayScenario = 1;

  renderUnitHeroBanner(unitId);
  renderUnit4Stations();
}

function renderUnit4Stations() {
  const unitData = getActiveUnitContent();

  // Update dynamic Station 1 & Station 3 texts for this Unit
  const tipEl = document.getElementById('st1-phonetic-tip');
  if (tipEl && unitData.phoneticTip) tipEl.innerText = unitData.phoneticTip;

  const subEl = document.getElementById('st3-grammar-subtitle');
  if (subEl && unitData.grammarSubtitle) subEl.innerText = unitData.grammarSubtitle;

  const fqEl = document.getElementById('st3-formula-q');
  if (fqEl && unitData.grammarFormulaQ) fqEl.innerHTML = `• <strong>${unitData.grammarFormulaQ}</strong>`;

  const faEl = document.getElementById('st3-formula-a');
  if (faEl && unitData.grammarFormulaA) faEl.innerHTML = `• <strong>${unitData.grammarFormulaA}</strong>`;

  const submitLbl = document.getElementById('btn-submit-unit-label');
  if (submitLbl) submitLbl.innerText = `Hoàn thành & Nộp bài Unit ${currentUnitId}`;

  // Update Role-Play 3 Scenario Tab Labels dynamically
  (unitData.roleplays || []).forEach((rp, idx) => {
    const tab = document.getElementById(`scen-tab-${idx + 1}`);
    if (tab) {
      const shortTitle = rp.title.split('(')[0].trim();
      tab.innerHTML = `<i class="fa-solid ${rp.icon || 'fa-comments'} mr-1"></i> TH ${idx + 1}: ${rp.partnerName.split('(')[0].trim()} (${shortTitle})`;
    }
  });

  renderStation1Vocab();
  renderStation2Exercises();
  switchVocabTask(1);
  renderStation3Functional();
  renderStation4Speaking();
  switchRoleplayScenario(1);
  loadUnitProgress();
  updateSkillProgressRings();
}

function switchStation(stNum) {
  currentStation = stNum;
  document.getElementById('station-progress-text').innerText = `Trạm ${stNum} / 4`;

  for (let i = 1; i <= 4; i++) {
    const tab = document.getElementById(`tab-st-${i}`);
    const content = document.getElementById(`station-${i}`);
    if (i === stNum) {
      tab.className = "btn-3d station-tab p-3 rounded-2xl border-2 border-emerald-500 border-b-4 bg-emerald-50 text-emerald-800 font-extrabold text-xs sm:text-sm text-left flex items-center gap-2.5 transition shadow-sm";
      content.classList.remove('hidden', 'station-animate');
      void content.offsetWidth; // trigger reflow for smooth animation
      content.classList.add('station-animate');
    } else {
      tab.className = "btn-3d station-tab p-3 rounded-2xl border-2 border-slate-200 border-b-4 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs sm:text-sm text-left flex items-center gap-2.5 transition";
      content.classList.add('hidden');
    }
  }
}

// --- TRẠM 1: BẬT ÂM TO (PHONETIC DRILL) ---
function renderStation1Vocab() {
  const container = document.getElementById('vocab-cards-container');
  container.innerHTML = '';

  getActiveUnitContent().vocab.forEach((v, index) => {
    const card = document.createElement('div');
    card.className = "p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-sm transition space-y-2";
    card.innerHTML = `
      <div class="flex items-start justify-between">
        <div>
          <span class="text-xs font-bold text-blue-600 tracking-wider">${v.stress}</span>
          <h4 class="text-lg font-extrabold text-slate-900 leading-tight">${v.word}</h4>
          <div class="text-xs font-mono text-slate-500">${v.ipa}</div>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="speakWord('${v.word}')" title="Nghe phát âm chuẩn" class="w-8 h-8 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 flex items-center justify-center transition">
            <i class="fa-solid fa-volume-high text-xs"></i>
          </button>
          <button onclick="testOralPronunciation(${index})" id="mic-btn-${index}" title="Bấm để đọc to kiểm tra âm" class="w-8 h-8 rounded-lg bg-slate-200 hover:bg-emerald-100 hover:text-emerald-700 text-slate-700 flex items-center justify-center transition">
            <i class="fa-solid fa-microphone text-xs"></i>
          </button>
        </div>
      </div>

      <div class="text-xs text-slate-700 pt-1 border-t border-slate-200/60 flex items-center justify-between gap-2">
        <span>Nghĩa: <strong>${v.vn}</strong></span>
        <span id="oral-status-${index}" class="text-[11px] font-semibold text-slate-400 text-right">Chưa kiểm tra</span>
      </div>
      <audio id="st1-audio-play-${index}" controls class="hidden w-full h-8 mt-1"></audio>
      <div class="text-[10px] text-slate-400 italic">${v.cue}</div>
    `;
    container.appendChild(card);
  });
}

// --- TRẠM 2: 2 DẠNG BÀI TẬP TỪ VỰNG CHỌN LỌC (MATCHING & MULTIPLE CHOICE) ---
function switchVocabTask(taskNum) {
  currentVocabTask = taskNum;
  for (let i = 1; i <= 2; i++) {
    const btn = document.getElementById(`vtab-${i}`);
    const pane = document.getElementById(`vtask-${i}`);
    if (!btn || !pane) continue;
    if (i === taskNum) {
      btn.className = "vtab-btn px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-indigo-700 shadow-sm";
      pane.classList.remove('hidden');
    } else {
      btn.className = "vtab-btn px-3 py-1.5 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900";
      pane.classList.add('hidden');
    }
  }
}

// --- TRẠM 2: LUÂN CHUYỂN 2 TRONG 5 DẠNG BÀI TẬP TỪ VỰNG ---
const VOCAB_TASK_META = {
  matching: { label: "Matching", title: "Matching — Nối từ vựng với định nghĩa tương ứng:", btn: "Kiểm tra Matching", fn: "checkTaskMatching()", bg: "bg-blue-50 border-blue-200 text-blue-900", btnCls: "bg-blue-600 hover:bg-blue-700" },
  mc:       { label: "Multiple Choice", title: "Multiple Choice — Chọn từ vựng chính xác trong ngữ cảnh A1:", btn: "Kiểm tra Trắc nghiệm", fn: "checkTaskMultipleChoice()", bg: "bg-purple-50 border-purple-200 text-purple-900", btnCls: "bg-purple-600 hover:bg-purple-700" },
  note:     { label: "Note Completion", title: "Note Completion — Điền từ vựng bài học vào phiếu ghi chú:", btn: "Kiểm tra Note", fn: "checkTaskNoteCompletion()", bg: "bg-amber-50 border-amber-200 text-amber-900", btnCls: "bg-amber-600 hover:bg-amber-700" },
  tfng:     { label: "True / False / NG", title: "True / False / Not Given — Đọc đoạn văn ngắn A1 và chọn nhận định đúng:", btn: "Kiểm tra T/F/NG", fn: "checkTaskTFNG()", bg: "bg-emerald-50 border-emerald-200 text-emerald-900", btnCls: "bg-emerald-600 hover:bg-emerald-700" },
  summary:  { label: "Summary", title: "Summary Completion — Chọn từ trong khung điền vào đoạn tóm tắt:", btn: "Kiểm tra Summary", fn: "checkTaskSummary()", bg: "bg-rose-50 border-rose-200 text-rose-900", btnCls: "bg-rose-600 hover:bg-rose-700" }
};

function getActiveUnitTaskTypes() {
  const unit = getActiveUnitContent();
  if (unit.vocabTaskTypes && unit.vocabTaskTypes.length === 2) return unit.vocabTaskTypes;
  if (window.getUnitVocabTaskTypes) return window.getUnitVocabTaskTypes(currentUnitId);
  return ['matching', 'mc'];
}

function getTaskMaxPoints(taskType, unit) {
  if (taskType === 'matching') return (unit.matching || []).length;
  if (taskType === 'mc') return (unit.multipleChoice || []).length;
  if (taskType === 'note') return ((unit.noteCompletion && unit.noteCompletion.items) || []).filter(i => i.ans).length;
  if (taskType === 'tfng') return ((unit.tfng && unit.tfng.questions) || []).length;
  if (taskType === 'summary') return ((unit.summary && unit.summary.sentences) || []).length;
  return 0;
}

function checkSingleVocabTask(taskType) {
  if (taskType === 'matching') return checkTaskMatching();
  if (taskType === 'mc') return checkTaskMultipleChoice();
  if (taskType === 'note') return checkTaskNoteCompletion();
  if (taskType === 'tfng') return checkTaskTFNG();
  if (taskType === 'summary') return checkTaskSummary();
  return 0;
}

function renderVocabTaskIntoPane(taskType, paneEl, slotNum) {
  const unit = getActiveUnitContent();
  const meta = VOCAB_TASK_META[taskType] || VOCAB_TASK_META.matching;
  let bodyHtml = '';

  if (taskType === 'matching') {
    bodyHtml = `<div id="matching-container" class="space-y-2.5">
      ${unit.matching.map(m => `
        <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-0.5">
            <div class="text-xs font-extrabold text-slate-800">${m.id}. ${m.prompt}</div>
            <div class="text-[11px] text-slate-400 italic">${m.vn}</div>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <select id="match-sel-${m.id}" class="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option value="">-- Chọn từ vựng --</option>
              ${unit.vocab.map(v => `<option value="${v.word}">${v.word}</option>`).join('')}
            </select>
            <span id="match-res-${m.id}" class="text-xs font-bold"></span>
          </div>
        </div>
      `).join('')}
    </div>`;
  } else if (taskType === 'mc') {
    bodyHtml = `<div id="mc-container" class="space-y-3">
      ${unit.multipleChoice.map(mc => `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
          <div class="text-xs sm:text-sm font-bold text-slate-800">${mc.id}. ${mc.q}</div>
          <div class="grid grid-cols-3 gap-2">
            ${mc.options.map(opt => `
              <label class="p-2 border border-slate-200 rounded-lg bg-white flex items-center gap-2 text-xs font-semibold cursor-pointer hover:bg-purple-50 transition">
                <input type="radio" name="mc_${mc.id}" value="${opt}" class="text-purple-600 focus:ring-purple-500">
                <span>${opt}</span>
              </label>
            `).join('')}
          </div>
          <div id="mc-res-${mc.id}" class="text-xs font-bold pt-1"></div>
        </div>
      `).join('')}
    </div>`;
  } else if (taskType === 'note' && unit.noteCompletion) {
    const nc = unit.noteCompletion;
    bodyHtml = `<div id="note-container" class="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
      <div class="border-b border-slate-200 pb-2">
        <h4 class="text-sm font-bold text-slate-900">${nc.cardTitle}</h4>
        <p class="text-xs text-slate-500">${nc.sub}</p>
      </div>
      <div class="space-y-3">
        ${nc.items.map(item => `
          <div class="p-2.5 bg-white rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-500 sm:w-32 flex-shrink-0">${item.field}:</span>
            <div class="text-xs text-slate-800 flex-1">
              ${item.text}
              ${item.ans ? `
                <input type="text" id="note-input-${item.id}" placeholder="nhập từ..." class="inline-block w-32 px-2 py-0.5 border border-slate-300 rounded text-xs font-bold text-amber-700 outline-none focus:ring-2 focus:ring-amber-500 mx-1 bg-amber-50/50">
                <span class="text-[10px] text-slate-400">(${item.hint})</span>
                <span id="note-res-${item.id}" class="ml-2 font-bold"></span>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  } else if (taskType === 'tfng' && unit.tfng) {
    bodyHtml = `<div class="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
      <div class="text-xs sm:text-sm text-slate-800 leading-relaxed font-serif bg-white p-4 rounded-xl border border-slate-200 shadow-sm">${unit.tfng.passage}</div>
      <div id="tfng-questions" class="space-y-3">
        ${unit.tfng.questions.map(q => `
          <div class="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
            <div class="text-xs font-bold text-slate-800">${q.id}. ${q.statement}</div>
            <div class="flex flex-wrap items-center gap-4">
              ${["True", "False", "Not Given"].map(opt => `
                <label class="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                  <input type="radio" name="tfng_${q.id}" value="${opt}" class="text-emerald-600 focus:ring-emerald-500">
                  <span>${opt}</span>
                </label>
              `).join('')}
              <span id="tfng-res-${q.id}" class="text-xs font-bold ml-auto"></span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  } else if (taskType === 'summary' && unit.summary) {
    const sum = unit.summary;
    bodyHtml = `<div id="summary-container" class="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
      <div class="bg-rose-50 border border-rose-200 rounded-xl p-3 flex flex-wrap gap-2 items-center">
        <span class="text-xs font-bold text-rose-900 mr-2"><i class="fa-solid fa-box-archive"></i> Khung từ vựng:</span>
        ${sum.wordBox.map(w => `<span class="px-2.5 py-1 bg-white rounded-lg text-xs font-bold text-rose-700 shadow-sm">${w}</span>`).join('')}
      </div>
      <div class="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
        ${sum.sentences.map(s => `
          <div>
            ${s.id}. ${s.pre}
            <input type="text" id="sum-input-${s.id}" placeholder="nhập từ..." class="inline-block w-32 px-2.5 py-1 border border-slate-300 rounded text-xs font-bold text-rose-700 outline-none focus:ring-2 focus:ring-rose-500 mx-1 bg-rose-50/40">
            ${s.post}
            <span id="sum-res-${s.id}" class="ml-2 font-bold text-xs"></span>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  paneEl.innerHTML = `
    <div class="p-3 border rounded-xl text-xs flex flex-wrap items-center justify-between gap-2 ${meta.bg}">
      <span><strong>Dạng ${slotNum}: ${meta.title}</strong></span>
      <button onclick="${meta.fn}" class="px-3 py-1 text-white rounded-lg text-xs font-bold shadow-sm transition ${meta.btnCls}">${meta.btn}</button>
    </div>
    ${bodyHtml}
  `;
}

function renderStation2Exercises() {
  const types = getActiveUnitTaskTypes();
  types.forEach((t, idx) => {
    const slotNum = idx + 1;
    const tabBtn = document.getElementById(`vtab-${slotNum}`);
    const paneEl = document.getElementById(`vtask-${slotNum}`);
    const meta = VOCAB_TASK_META[t] || VOCAB_TASK_META.matching;
    if (tabBtn) tabBtn.innerText = `${slotNum}. ${meta.label}`;
    if (paneEl) renderVocabTaskIntoPane(t, paneEl, slotNum);
  });
}

// Auto-check Individual Vocab Tasks
function checkTaskMatching() {
  let score = 0;
  getActiveUnitContent().matching.forEach(m => {
    const sel = document.getElementById(`match-sel-${m.id}`);
    const res = document.getElementById(`match-res-${m.id}`);
    if (sel.value.toLowerCase() === m.word.toLowerCase()) {
      score++;
      res.innerHTML = '<span class="text-emerald-600"><i class="fa-solid fa-check"></i> Đúng</span>';
      sel.className = "px-2.5 py-1.5 border border-emerald-500 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50";
    } else {
      res.innerHTML = `<span class="text-red-500"><i class="fa-solid fa-xmark"></i> Đáp án: ${m.word}</span>`;
      sel.className = "px-2.5 py-1.5 border border-red-400 rounded-lg text-xs font-bold text-red-700 bg-red-50";
    }
  });
  return score;
}

function checkTaskMultipleChoice() {
  let score = 0;
  getActiveUnitContent().multipleChoice.forEach(mc => {
    const radios = document.getElementsByName(`mc_${mc.id}`);
    let chosen = "";
    radios.forEach(r => { if (r.checked) chosen = r.value; });
    const res = document.getElementById(`mc-res-${mc.id}`);
    if (chosen === mc.ans) {
      score++;
      res.innerHTML = `<span class="text-emerald-600"><i class="fa-solid fa-check"></i> Chính xác! ${mc.explain}</span>`;
    } else {
      res.innerHTML = `<span class="text-red-500"><i class="fa-solid fa-xmark"></i> Chưa đúng! Đáp án là "${mc.ans}". (${mc.explain})</span>`;
    }
  });
  return score;
}

function checkTaskNoteCompletion() {
  let score = 0;
  getActiveUnitContent().noteCompletion.items.forEach(item => {
    if (item.ans) {
      const input = document.getElementById(`note-input-${item.id}`);
      const res = document.getElementById(`note-res-${item.id}`);
      if (input.value.trim().toLowerCase() === item.ans.toLowerCase()) {
        score++;
        res.innerHTML = '<span class="text-emerald-600"><i class="fa-solid fa-check"></i> Đúng</span>';
        input.className = "inline-block w-28 px-2 py-0.5 border border-emerald-500 rounded text-xs font-bold text-emerald-700 bg-emerald-50";
      } else {
        res.innerHTML = `<span class="text-red-500"><i class="fa-solid fa-xmark"></i> Đáp án: ${item.ans}</span>`;
        input.className = "inline-block w-28 px-2 py-0.5 border border-red-400 rounded text-xs font-bold text-red-700 bg-red-50";
      }
    }
  });
  return score;
}

function checkTaskTFNG() {
  let score = 0;
  getActiveUnitContent().tfng.questions.forEach(q => {
    const radios = document.getElementsByName(`tfng_${q.id}`);
    let chosen = "";
    radios.forEach(r => { if (r.checked) chosen = r.value; });
    const res = document.getElementById(`tfng-res-${q.id}`);
    if (chosen === q.ans) {
      score++;
      res.innerHTML = `<span class="text-emerald-600"><i class="fa-solid fa-check"></i> Đúng (${q.explain})</span>`;
    } else {
      res.innerHTML = `<span class="text-red-500"><i class="fa-solid fa-xmark"></i> Đáp án: ${q.ans} (${q.explain})</span>`;
    }
  });
  return score;
}

function checkTaskSummary() {
  let score = 0;
  getActiveUnitContent().summary.sentences.forEach(s => {
    const input = document.getElementById(`sum-input-${s.id}`);
    const res = document.getElementById(`sum-res-${s.id}`);
    if (input.value.trim().toLowerCase() === s.ans.toLowerCase()) {
      score++;
      res.innerHTML = '<span class="text-emerald-600"><i class="fa-solid fa-check"></i> Đúng</span>';
      input.className = "inline-block w-32 px-2.5 py-1 border border-emerald-500 rounded text-xs font-bold text-emerald-700 bg-emerald-50";
    } else {
      res.innerHTML = `<span class="text-red-500"><i class="fa-solid fa-xmark"></i> Đáp án: ${s.ans}</span>`;
      input.className = "inline-block w-32 px-2.5 py-1 border border-red-400 rounded text-xs font-bold text-red-700 bg-red-50";
    }
  });
  return score;
}

function checkAllStation2() {
  const unit = getActiveUnitContent();
  const types = getActiveUnitTaskTypes();
  let total = 0;
  let maxTotal = 0;
  const lines = [];

  types.forEach((t, idx) => {
    const s = checkSingleVocabTask(t);
    const m = getTaskMaxPoints(t, unit);
    total += s;
    maxTotal += m;
    lines.push(`• ${idx + 1}. ${(VOCAB_TASK_META[t] || {}).label || t}: ${s} / ${m}`);
  });

  addXP(20);
  saveUnitProgress();
  updateSkillProgressRings();

  alert(`🎯 TỔNG KẾT BÀI TẬP TỪ VỰNG TRẠM 2 (Unit ${currentUnitId}):\n` +
        lines.join('\n') + `\n` +
        `➔ Tổng điểm đạt được: ${total} / ${maxTotal} điểm!`);
}

// --- TRẠM 3: FUNCTIONAL PATTERNS ---
function renderStation3Functional() {
  const container = document.getElementById('st3-questions');
  container.innerHTML = '';
  getActiveUnitContent().functional.forEach(f => {
    const fDiv = document.createElement('div');
    fDiv.className = "p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5";
    fDiv.innerHTML = `
      <div class="text-xs font-bold text-slate-700 flex items-center gap-2">
        <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold">${f.id}</span>
        <span>${f.prompt}</span>
      </div>
      <div class="space-y-1.5 pl-7">
        <div>
          <label class="block text-[11px] font-semibold text-slate-500">Câu hỏi của bạn (Q):</label>
          <input type="text" id="st3-q-${f.id}" placeholder="Viết câu hỏi..." class="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-500">Câu trả lời miêu tả (A):</label>
          <input type="text" id="st3-a-${f.id}" placeholder="Viết câu trả lời..." class="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
        </div>
        <div id="st3-feedback-${f.id}" class="hidden text-xs p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 mt-2">
          <div><strong>Mẫu chuẩn:</strong> Q: ${f.qModel}</div>
          <div>A: ${f.aModel}</div>
        </div>
      </div>
    `;
    container.appendChild(fDiv);
  });
}

function checkStation3() {
  let score = 0;
  getActiveUnitContent().functional.forEach(f => {
    const qInput = document.getElementById(`st3-q-${f.id}`).value.trim().toLowerCase();
    const aInput = document.getElementById(`st3-a-${f.id}`).value.trim().toLowerCase();
    const fb = document.getElementById(`st3-feedback-${f.id}`);

    let matched = 0;
    f.targetWords.forEach(w => {
      if (qInput.includes(w) || aInput.includes(w)) matched++;
    });

    const isPass = matched >= 2;
    if (isPass) score++;

    fb.className = isPass
      ? "text-xs p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 mt-2 space-y-1"
      : "text-xs p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 mt-2 space-y-1";
    fb.innerHTML = `
      <div class="font-extrabold ${isPass ? 'text-emerald-700' : 'text-amber-700'}">
        ${isPass ? '<i class="fa-solid fa-circle-check"></i> Đạt yêu cầu! Đối chiếu với đáp án chuẩn:' : '<i class="fa-solid fa-circle-info"></i> Tham khảo đáp án chuẩn bên dưới:'}
      </div>
      <div><strong>Q:</strong> ${f.qModel}</div>
      <div><strong>A:</strong> ${f.aModel}</div>
    `;
    fb.classList.remove('hidden');
  });

  addXP(20);
  saveUnitProgress();
  updateSkillProgressRings();
  alert(`🎯 Đã kiểm tra Trạm 3 (${score} / ${getActiveUnitContent().functional.length} câu đạt)!\nĐáp án chuẩn đã hiển thị ngay dưới từng câu. Khi xem xong, hãy bấm "Chuyển sang Trạm 4" để tiếp tục nhé!`);
}

// --- TRẠM 4: ROLE-PLAY & SPEAKING ROOM ---
function renderStation4Speaking() {
  // Part A: Reflex cards
  const reflexContainer = document.getElementById('reflex-cards-container');
  reflexContainer.innerHTML = '';
  getActiveUnitContent().reflex.forEach(r => {
    const rDiv = document.createElement('div');
    rDiv.className = "p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3 flex flex-col justify-between";
    rDiv.innerHTML = `
      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="font-bold text-rose-600">Câu hỏi ${r.id}</span>
          <span class="font-mono text-[11px] text-slate-500 font-bold" id="reflex-timer-${r.id}">00:00</span>
        </div>
        <h5 class="text-sm font-extrabold text-slate-900 leading-snug">"${r.q}"</h5>
        <p class="text-[11px] text-slate-500 italic mt-1.5">Gợi ý: ${r.frame}</p>
      </div>

      <div class="space-y-2 pt-2 border-t border-slate-200">
        <!-- Real-Time Audio Visualizer Canvas -->
        <canvas id="reflex-visualizer-${r.id}" width="240" height="36" class="hidden w-full h-9 rounded-xl bg-slate-900 border border-slate-700"></canvas>
        <button onclick="toggleReflexRecording(${r.id})" id="btn-reflex-${r.id}" class="btn-3d speak-glow-btn w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white border-b-4 border-rose-800 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition">
          <i class="fa-solid fa-microphone"></i> Bấm để thu âm
        </button>
        <div id="reflex-audio-box-${r.id}" class="hidden">
          <audio id="reflex-audio-play-${r.id}" controls class="w-full h-7"></audio>
        </div>
      </div>
    `;
    reflexContainer.appendChild(rDiv);
  });

  // Part B: Render initial Scenario 1
  renderScenarioDetails(1);
}

function switchRoleplayScenario(scenIndex) {
  currentRoleplayScenario = scenIndex;
  for (let i = 1; i <= 3; i++) {
    const btn = document.getElementById(`scen-tab-${i}`);
    if (i === scenIndex) {
      btn.className = "scen-btn px-3 py-1.5 rounded-xl border-2 border-indigo-600 bg-indigo-50 text-indigo-700 text-xs font-bold transition shadow-sm";
    } else {
      btn.className = "scen-btn px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 transition";
    }
  }
  renderScenarioDetails(scenIndex);
}

function renderScenarioDetails(scenIndex) {
  const scen = getActiveUnitContent().roleplays[scenIndex - 1];
  const container = document.getElementById('scenario-display-box');
  if (!container) return;

  const simState = simulationStates[scen.id] || {
    currentTurnIndex: 0,
    userAudios: {},
    userTranscripts: {},
    completed: false
  };

  const turns = scen.turns || [];
  const currentIdx = simState.currentTurnIndex;
  const isCompleted = simState.completed;

  // Render dialogue stream up to currentIdx
  let chatBubblesHtml = '';
  for (let i = 0; i <= Math.min(currentIdx, turns.length - 1); i++) {
    const t = turns[i];
    const isPartner = t.role === 'partner';
    const isUser = t.role === 'user';
    const hasAudio = simState.userAudios[t.step];
    const isCurrentActiveTurn = (i === currentIdx) && !isCompleted;

    if (isPartner) {
      chatBubblesHtml += `
        <!-- Partner Turn ${t.step} -->
        <div class="flex items-start gap-3 max-w-xl animate-in fade-in duration-200">
          <div class="w-9 h-9 rounded-full bg-indigo-700/80 border border-indigo-400/30 flex items-center justify-center text-lg shadow shrink-0">
            ${t.avatar || '👨‍💻'}
          </div>
          <div class="space-y-1.5 flex-1">
            <div class="flex items-center gap-2 text-[11px] text-slate-300">
              <span class="font-bold text-cyan-300">${t.speaker}</span>
              <span class="text-[10px] text-slate-400">Lượt ${t.step}</span>
            </div>
            <div class="bg-indigo-950/70 border border-indigo-500/30 rounded-2xl rounded-tl-sm p-3.5 text-xs sm:text-sm text-white shadow-md relative group">
              <p class="leading-relaxed font-medium">"${t.text}"</p>
              <div class="mt-2.5 pt-2 border-t border-indigo-500/20 flex items-center justify-between gap-2">
                <button onclick="playSimSystemAudio('${t.text.replace(/'/g, "\\'")}', null, '${t.audioUrl || ''}', '${t.gender || scen.partnerGender || 'female'}')" class="px-2.5 py-1 rounded-lg bg-indigo-600/50 hover:bg-indigo-600 text-cyan-200 text-[11px] font-bold flex items-center gap-1.5 transition">
                  <i class="fa-solid fa-volume-high"></i> Nghe đọc (Anh-Anh)
                </button>
                <button onclick="toggleSimTranslation('vn-${scen.id}-${t.step}')" class="text-[11px] text-indigo-300 hover:text-white transition">
                  <i class="fa-solid fa-language mr-1"></i> Dịch tiếng Việt
                </button>
              </div>
              <div id="vn-${scen.id}-${t.step}" class="hidden mt-2 p-2 bg-black/40 rounded-lg text-[11px] text-amber-200 italic border border-white/5">
                ${t.vn}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (isUser) {
      if (hasAudio) {
        // Learner already finished this turn
        chatBubblesHtml += `
          <!-- Student Turn ${t.step} (Completed) -->
          <div class="flex items-start gap-3 max-w-xl ml-auto justify-end animate-in fade-in duration-200">
            <div class="space-y-1.5 flex-1 text-right">
              <div class="flex items-center justify-end gap-2 text-[11px] text-slate-300">
                <span class="text-[10px] text-emerald-400 font-bold"><i class="fa-solid fa-check"></i> Đã thu âm</span>
                <span class="font-bold text-emerald-300">${currentUser ? currentUser.name : 'Bạn (You)'}</span>
              </div>
              <div class="bg-emerald-950/70 border border-emerald-500/40 rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm text-white shadow-md inline-block text-left">
                <p class="leading-relaxed font-semibold text-emerald-100">
                  "${simState.userTranscripts[t.step] || t.model}"
                </p>
                <div class="mt-2.5 pt-2 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
                  <audio src="${hasAudio}" controls class="h-7 w-48 rounded"></audio>
                  <button onclick="reRecordTurn(${scen.id}, ${t.step})" class="px-2 py-1 rounded bg-emerald-800/60 hover:bg-emerald-700 text-emerald-200 text-[10px] font-bold transition flex items-center gap-1">
                    <i class="fa-solid fa-rotate-right"></i> Nói lại
                  </button>
                </div>
              </div>
            </div>
            <div class="w-9 h-9 rounded-full bg-emerald-600 border border-emerald-400/40 flex items-center justify-center text-white text-sm shadow shrink-0">
              <i class="fa-solid fa-user"></i>
            </div>
          </div>
        `;
      } else if (isCurrentActiveTurn) {
        // Learner needs to speak RIGHT NOW
        chatBubblesHtml += `
          <!-- Student Active Speaking Box -->
          <div class="max-w-xl ml-auto w-full animate-in zoom-in-95 duration-200">
            <div class="bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 border-2 border-amber-400/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xl relative overflow-hidden">
              <div class="flex items-center justify-between border-b border-white/10 pb-2">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-400 text-slate-900 tracking-wider">
                  <i class="fa-solid fa-microphone-lines animate-pulse"></i> Đến lượt bạn nói (Lượt ${t.step}/${turns.length})
                </span>
                <span class="text-[11px] text-cyan-300 font-semibold">${currentUser ? currentUser.name : 'Học viên'}</span>
              </div>

              <!-- Cue Prompt -->
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                  <i class="fa-regular fa-comment-dots"></i> Yêu cầu tình huống:
                </div>
                <div class="text-xs text-white bg-white/10 p-2.5 rounded-xl border border-white/10 leading-relaxed font-medium">
                  ${t.promptVN}
                </div>
              </div>

              <!-- Model Sentence Suggestion -->
              <div class="space-y-1">
                <div class="text-[10px] font-bold text-cyan-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Mẫu câu gợi ý (A1 Target Sentence):</span>
                  <button onclick="playSimSystemAudio('${t.model.replace(/'/g, "\\'")}')" class="text-[10px] text-amber-300 hover:text-white underline">
                    <i class="fa-solid fa-volume-high mr-1"></i> Nghe đọc mẫu
                  </button>
                </div>
                <div class="p-2.5 bg-black/40 rounded-xl border border-cyan-500/30 text-xs sm:text-sm font-bold text-cyan-100 font-mono">
                  "${t.model}"
                </div>
              </div>

              <!-- Helpful Tip -->
              <div class="text-[11px] text-slate-300 italic flex items-center gap-1.5">
                <i class="fa-solid fa-lightbulb text-amber-400"></i> ${t.tip}
              </div>

              <!-- Live Audio Visualizer & Transcript Box -->
              <canvas id="sim-visualizer-${scen.id}-${t.step}" width="420" height="44" class="hidden w-full h-11 rounded-xl bg-slate-950/80 border border-cyan-500/30"></canvas>
              <div id="sim-live-transcript-${scen.id}-${t.step}" class="hidden p-2.5 bg-black/60 rounded-xl text-xs text-emerald-300 border border-emerald-500/40 font-mono text-center animate-pulse">
                Đang lắng nghe giọng bạn...
              </div>

              <!-- Prominent Record Button (Soft Glow when active turn) -->
              <div class="pt-2">
                <button id="btn-sim-record-${scen.id}-${t.step}" onclick="startSimTurnRecording(${scen.id}, ${t.step})" class="btn-3d speak-glow-btn w-full py-3 bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 hover:from-rose-500 hover:to-pink-500 border-b-4 border-rose-900 text-white rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer">
                  <i class="fa-solid fa-microphone text-base"></i> Bấm để thu âm câu trả lời này
                </button>
              </div>
            </div>
          </div>
        `;
      }
    }
  }

  // Completion Block if all turns are done
  let completionBoxHtml = '';
  if (isCompleted) {
    completionBoxHtml = `
      <div class="p-5 rounded-2xl bg-gradient-to-r from-emerald-900/90 to-teal-900/90 border-2 border-emerald-400 text-white space-y-4 shadow-xl animate-in zoom-in duration-300 text-center">
        <div class="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-lg shadow-emerald-500/40">
          <i class="fa-solid fa-award"></i>
        </div>
        <div class="space-y-1">
          <h4 class="text-base sm:text-lg font-black text-white">XUẤT SẮC! BẠN ĐÃ HOÀN THÀNH ĐOẠN HỘI THOẠI NÀY!</h4>
          <p class="text-xs text-emerald-100">
            Bạn và <strong class="text-amber-300">${scen.partnerName}</strong> đã hoàn thành trọn vẹn 100% cuộc đối thoại thực tế hàng ngày.
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button onclick="playFullConversation(${scen.id})" class="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/30 transition transform active:scale-95">
            <i class="fa-solid fa-headphones"></i> Phát lại toàn bộ cuộc hội thoại (2 chiều)
          </button>
          <button onclick="resetSimulation(${scen.id})" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition">
            <i class="fa-solid fa-rotate-right"></i> Luyện tập lại từ đầu
          </button>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl p-5 sm:p-7 space-y-6 shadow-2xl border border-indigo-500/20">
      
      <!-- Top Character & Context Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div class="space-y-1.5">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-400 text-slate-900 tracking-wider">
              ${scen.tag}
            </span>
            <span class="text-xs text-indigo-300 font-bold">Hội thoại thực tế 2 chiều</span>
          </div>
          <h4 class="text-base sm:text-xl font-extrabold text-white flex items-center gap-2">
            <i class="fa-solid ${scen.icon} text-cyan-400"></i> ${scen.title}
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed max-w-2xl">${scen.context}</p>
        </div>

        <!-- Character Profile Pill -->
        <div class="flex items-center gap-3 bg-white/10 p-3 rounded-2xl border border-white/10 self-start md:self-center shrink-0">
          <div class="text-2xl">${scen.partnerAvatar || '👨‍💻'}</div>
          <div>
            <div class="text-xs font-extrabold text-cyan-300">${scen.partnerName}</div>
            <div class="text-[10px] text-emerald-400 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Đang trực tuyến hội thoại
            </div>
          </div>
          <button onclick="resetSimulation(${scen.id})" title="Bắt đầu lại" class="ml-2 w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition">
            <i class="fa-solid fa-rotate-right text-xs"></i>
          </button>
        </div>
      </div>

      <!-- Dialogue History Stream -->
      <div id="sim-dialogue-stream" class="space-y-4 py-2 min-h-[300px]">
        ${chatBubblesHtml}
      </div>

      <!-- Completion Box (if finished) -->
      ${completionBoxHtml}

    </div>
  `;
}

// Helper: Toggle Vietnamese translation
function toggleSimTranslation(elemId) {
  const el = document.getElementById(elemId);
  if (el) el.classList.toggle('hidden');
}

// Audio Engine for Partner TTS (Real Gemini AI British English WAV with en-GB Male/Female fallback)
let activePartnerAudio = null;

function playSimSystemAudio(text, onEndCallback, audioUrl = '', gender = 'female') {
  if (activePartnerAudio) {
    try { activePartnerAudio.pause(); activePartnerAudio.currentTime = 0; } catch (e) {}
    activePartnerAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  // 1. Try playing pre-generated Google AI Studio (Gemini 3.8 TTS) WAV file first
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    activePartnerAudio = audio;
    let fallbackTriggered = false;
    const triggerFallback = () => {
      if (fallbackTriggered) return;
      fallbackTriggered = true;
      speakBritishFallback(text, onEndCallback, gender);
    };
    audio.onended = () => {
      activePartnerAudio = null;
      if (onEndCallback) onEndCallback();
    };
    audio.onerror = triggerFallback;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(triggerFallback);
    }
    return;
  }

  // 2. Fallback to British English Web Speech API (Male/Female separated, slow pace for A1)
  speakBritishFallback(text, onEndCallback, gender);
}

function speakBritishFallback(text, onEndCallback, gender = 'female') {
  if (!('speechSynthesis' in window)) {
    if (onEndCallback) onEndCallback();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = 0.80; // slow, clear British English pace for Vietnamese A1 learners
  utterance.pitch = gender === 'male' ? 0.92 : 1.06;

  const voices = window.speechSynthesis.getVoices() || [];
  const gbVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en-gb'));
  const maleHints = ['george', 'daniel', 'ryan', 'thomas', 'arthur', 'male', 'guy', 'james'];
  const femaleHints = ['hazel', 'susan', 'sonia', 'libby', 'serena', 'martha', 'female', 'kate'];
  const hints = gender === 'male' ? maleHints : femaleHints;

  const picked = gbVoices.find(v => hints.some(h => v.name.toLowerCase().includes(h))) || gbVoices[0];
  if (picked) utterance.voice = picked;

  if (onEndCallback) {
    utterance.onend = onEndCallback;
    utterance.onerror = onEndCallback;
  }
  window.speechSynthesis.speak(utterance);
}

// Start Turn Recording for Learner
async function startSimTurnRecording(scenId, step) {
  if (isSimRecording) return;
  const stream = await getAudioStream();
  if (!stream) return;

  const btn = document.getElementById(`btn-sim-record-${scenId}-${step}`);
  const liveTranscriptBox = document.getElementById(`sim-live-transcript-${scenId}-${step}`);

  audioChunks = [];
  try {
    activeMediaRecorder = createCompatibleMediaRecorder(stream);
  } catch (e) {
    alert("Lỗi MediaRecorder: " + e.message);
    return;
  }

  isSimRecording = true;
  currentSimTranscript = "";
  startVoiceVisualizer(stream, `sim-visualizer-${scenId}-${step}`);
  if (liveTranscriptBox) {
    liveTranscriptBox.innerText = "🎙️ Đang lắng nghe... Hãy nói to và rõ ràng nhé!";
    liveTranscriptBox.classList.remove('hidden');
  }

  // Setup Web Speech Recognition for Live Text Transcription
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    try {
      simLiveRecognition = new SpeechRec();
      simLiveRecognition.lang = 'en-US';
      simLiveRecognition.continuous = true;
      simLiveRecognition.interimResults = true;
      simLiveRecognition.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          interim += e.results[i][0].transcript;
        }
        currentSimTranscript = interim;
        if (liveTranscriptBox) {
          liveTranscriptBox.innerText = `🎙️ "${interim}"`;
        }
      };
      simLiveRecognition.start();
    } catch (err) {
      console.warn("SpeechRec start error:", err);
    }
  }

  activeMediaRecorder.ondataavailable = e => {
    if (e.data.size > 0) audioChunks.push(e.data);
  };

  activeMediaRecorder.onstop = () => {
    const audioBlob = buildRecordedAudioBlob(audioChunks, activeMediaRecorder);
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = () => {
      const base64Audio = reader.result;

      // Save into simulation state
      simulationStates[scenId].userAudios[step] = base64Audio;
      simulationStates[scenId].userTranscripts[step] = currentSimTranscript.trim() || "(Đã ghi âm giọng nói thành công)";

      // Store in submissions package
      if (!recordedAudios.scenarios[scenId]) recordedAudios.scenarios[scenId] = {};
      recordedAudios.scenarios[scenId][step] = base64Audio;

      advanceSimulationTurn(scenId);
    };
  };

  activeMediaRecorder.start();

  btn.className = "w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 recording-pulse shadow-lg cursor-pointer";
  btn.innerHTML = `<i class="fa-solid fa-stop text-base"></i> <span>Dừng & Gửi câu nói (00:00)</span>`;
  btn.onclick = () => stopSimTurnRecording(scenId, step);

  simRecordingSeconds = 0;
  clearInterval(simTimerInterval);
  simTimerInterval = setInterval(() => {
    simRecordingSeconds++;
    const s = String(simRecordingSeconds).padStart(2, '0');
    btn.innerHTML = `<i class="fa-solid fa-stop text-base"></i> <span>Dừng & Gửi câu nói (00:${s})</span>`;
  }, 1000);
}

function stopSimTurnRecording(scenId, step) {
  if (!isSimRecording) return;
  isSimRecording = false;
  clearInterval(simTimerInterval);
  stopVoiceVisualizer(`sim-visualizer-${scenId}-${step}`);

  if (simLiveRecognition) {
    try { simLiveRecognition.stop(); } catch (e) {}
    simLiveRecognition = null;
  }

  if (activeMediaRecorder && activeMediaRecorder.state === 'recording') {
    activeMediaRecorder.stop();
  }
}

function advanceSimulationTurn(scenId) {
  const scen = getActiveUnitContent().roleplays.find(s => s.id === scenId);
  const state = simulationStates[scenId];

  // Advance past the completed user turn
  state.currentTurnIndex++;
  if (state.currentTurnIndex >= scen.turns.length) {
    state.completed = true;
    addXP(30);
    launchConfetti();
    saveUnitProgress();
    updateSkillProgressRings();
    renderScenarioDetails(scenId);
    return;
  }

  // If next turn is Partner (System), auto-speak it and also reveal the following user turn
  const partnerTurn = scen.turns[state.currentTurnIndex];
  if (partnerTurn && partnerTurn.role === 'partner') {
    setTimeout(() => {
      playSimSystemAudio(partnerTurn.text, null, partnerTurn.audioUrl || '', partnerTurn.gender || scen.partnerGender || 'female');
    }, 500);
    state.currentTurnIndex++;
    if (state.currentTurnIndex >= scen.turns.length) {
      state.completed = true;
      addXP(30);
      launchConfetti();
    }
  }

  addXP(15);
  saveUnitProgress();
  updateSkillProgressRings();
  renderScenarioDetails(scenId);
}

function reRecordTurn(scenId, step) {
  const scen = getActiveUnitContent().roleplays.find(s => s.id === scenId);
  const state = simulationStates[scenId];
  const turnIdx = scen.turns.findIndex(t => t.step === step);
  if (turnIdx !== -1) {
    state.currentTurnIndex = turnIdx;
    state.completed = false;
    delete state.userAudios[step];
    delete state.userTranscripts[step];
    renderScenarioDetails(scenId);
  }
}

function resetSimulation(scenId) {
  simulationStates[scenId] = {
    currentTurnIndex: 1,
    userAudios: {},
    userTranscripts: {},
    completed: false
  };
  renderScenarioDetails(scenId);

  // Auto-speak Turn 1 of Partner
  const scen = getActiveUnitContent().roleplays.find(s => s.id === scenId);
  if (scen && scen.turns[0] && scen.turns[0].role === 'partner') {
    setTimeout(() => {
      playSimSystemAudio(scen.turns[0].text, null, scen.turns[0].audioUrl || '', scen.turns[0].gender || scen.partnerGender || 'female');
    }, 400);
  }
}

// Play entire 2-way conversation seamlessly (Podcast Mode)
function playFullConversation(scenId) {
  const scen = getActiveUnitContent().roleplays.find(s => s.id === scenId);
  const state = simulationStates[scenId];
  if (!state.completed) return;

  let turnIdx = 0;
  function playNext() {
    if (turnIdx >= scen.turns.length) {
      alert("🎉 Đã hoàn thành phát lại toàn bộ đoạn hội thoại 2 chiều!");
      return;
    }
    const t = scen.turns[turnIdx];
    turnIdx++;

    if (t.role === 'partner') {
      playSimSystemAudio(t.text, () => {
        setTimeout(playNext, 700);
      }, t.audioUrl || '', t.gender || scen.partnerGender || 'female');
    } else {
      const audioUrl = state.userAudios[t.step];
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.onended = () => {
          setTimeout(playNext, 700);
        };
        audio.onerror = () => {
          setTimeout(playNext, 700);
        };
        audio.play().catch(() => playNext());
      } else {
        setTimeout(playNext, 500);
      }
    }
  }

  playNext();
}

// ================= 7. PERSISTENT AUDIO RECORDING ENGINE =================
function isInAppBrowser() {
  const ua = navigator.userAgent || '';
  return /Zalo|FBAN|FBAV|Messenger|Instagram|Line\/|TikTok/i.test(ua);
}

function showInAppBrowserWarningIfNeeded() {
  if (!isInAppBrowser() || document.getElementById('inapp-browser-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'inapp-browser-banner';
  banner.className = 'bg-amber-50 border-b border-amber-300 text-amber-900 px-4 py-2.5 text-xs flex items-center justify-between gap-3 fixed top-0 left-0 right-0 z-[60] shadow-md';
  banner.innerHTML = `
    <div class="leading-snug">
      <strong>⚠️ Đang mở trong Zalo/Facebook:</strong> Micro có thể bị chặn. Hãy bấm dấu <strong>(⋯)</strong> ở góc trên phải → chọn <strong>Mở bằng Safari</strong> (iPhone) hoặc <strong>Mở bằng trình duyệt</strong> (Android) để thu âm &amp; nộp bài mượt nhất!
    </div>
    <button onclick="this.parentElement.remove()" class="px-2 py-1 rounded-lg bg-amber-200/70 hover:bg-amber-300 font-bold shrink-0">Đóng</button>
  `;
  document.body.prepend(banner);
}

function getSupportedAudioMimeType() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/aac'
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(type)) return type;
    } catch (e) {}
  }
  return '';
}

function createCompatibleMediaRecorder(stream) {
  const mimeType = getSupportedAudioMimeType();
  const options = { audioBitsPerSecond: 32000 };
  if (mimeType) options.mimeType = mimeType;
  try {
    return new MediaRecorder(stream, options);
  } catch (e) {
    return new MediaRecorder(stream);
  }
}

function buildRecordedAudioBlob(chunks, recorder) {
  const mimeType = (recorder && recorder.mimeType) || getSupportedAudioMimeType() || 'audio/webm';
  return new Blob(chunks, { type: mimeType });
}

async function getAudioStream() {
  if (persistentAudioStream && persistentAudioStream.getAudioTracks().some(t => t.readyState === 'live' && t.enabled)) {
    return persistentAudioStream;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    const extra = isInAppBrowser()
      ? "\n\nBạn đang mở trong Zalo/Facebook. Hãy bấm (⋯) ở góc trên phải và chọn 'Mở bằng Safari / Chrome'!"
      : "";
    alert("Trình duyệt không hỗ trợ ghi âm HTML5 MediaDevices." + extra);
    return null;
  }
  try {
    persistentAudioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    persistentAudioStream.getAudioTracks().forEach(track => {
      track.onended = () => { persistentAudioStream = null; };
    });
    updateMicStatusUI('granted');
    return persistentAudioStream;
  } catch (err) {
    const errName = (err && err.name) || '';
    const errMsg = (err && err.message) || errName || 'Unknown error';
    const isPermDenied = errName === 'NotAllowedError' || errName === 'PermissionDeniedError';
    const isNotFound = errName === 'NotFoundError' || errName === 'DevicesNotFoundError';
    const isBusy = errName === 'NotReadableError' || errName === 'TrackStartError';

    if (isPermDenied) {
      updateMicStatusUI('denied');
    }

    let detail = "";
    if (isInAppBrowser()) {
      detail = "\n\n💡 Bạn đang mở trong Zalo/Facebook nên Micro bị chặn. Hãy bấm dấu (⋯) ở góc trên phải → chọn 'Mở bằng Safari' (iPhone) hoặc 'Mở bằng trình duyệt' (Android)!";
    } else if (isNotFound) {
      detail = "\n\n💡 Không tìm thấy Micro trên thiết bị. Hãy kiểm tra lại tai nghe/micro đã kết nối chưa.";
    } else if (isBusy) {
      detail = "\n\n💡 Micro đang được ứng dụng khác sử dụng (Zoom, Google Meet, Zalo, cuộc gọi...). Hãy đóng ứng dụng đó rồi thử lại.";
    } else {
      detail = "\n\n💡 Hãy kiểm tra Cài đặt trình duyệt / Cài đặt điện thoại để cho phép quyền Micro cho trang web.";
    }
    alert("Không thể truy cập Microphone (" + errMsg + ")." + detail);
    return null;
  }
}

function releasePersistentAudioStream() {
  let released = false;
  if (persistentAudioStream) {
    try {
      const tracks = persistentAudioStream.getTracks();
      released = tracks.some(t => t.readyState === 'live');
      tracks.forEach(t => t.stop());
    } catch (e) {}
    persistentAudioStream = null;
  }
  return released;
}

// Single Persistent Speech Recognizer Instance for Station 1
let sharedRecognition = null;
let activeSt1Recognition = null;
let activeSt1BtnIndex = null;
let st1FallbackRecorder = null;
let st1FallbackChunks = [];
let st1FallbackIndex = null;
let st1FallbackAutoStopTimer = null;
let st1RequestSeq = 0;
let st1AudioObjectUrls = {};

function getSpeechRecognizer() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;
  if (!sharedRecognition) {
    sharedRecognition = new SpeechRecognition();
    sharedRecognition.lang = 'en-US';
    sharedRecognition.interimResults = false;
    sharedRecognition.maxAlternatives = 1;
  }
  return sharedRecognition;
}

// Part A: Reflex Recording
async function toggleReflexRecording(reflexId) {
  const btn = document.getElementById(`btn-reflex-${reflexId}`);
  const timerDisp = document.getElementById(`reflex-timer-${reflexId}`);
  const playBox = document.getElementById(`reflex-audio-box-${reflexId}`);
  const playElem = document.getElementById(`reflex-audio-play-${reflexId}`);

  if (activeMediaRecorder && activeMediaRecorder.state === 'recording' && currentRecordingType === `reflex_${reflexId}`) {
    activeMediaRecorder.stop();
    clearInterval(reflexTimers[reflexId]);
    stopVoiceVisualizer(`reflex-visualizer-${reflexId}`);
    currentRecordingType = null;
    btn.classList.remove('bg-amber-600', 'recording-pulse');
    btn.classList.add('bg-emerald-600');
    btn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Thu âm lại';
    return;
  }

  if (activeMediaRecorder && activeMediaRecorder.state === 'recording') {
    activeMediaRecorder.stop();
    Object.keys(reflexTimers).forEach(k => clearInterval(reflexTimers[k]));
    Object.keys(scenarioTimers).forEach(k => clearInterval(scenarioTimers[k]));
    currentRecordingType = null;
  }

  const stream = await getAudioStream();
  if (!stream) return;

  audioChunks = [];
  try {
    activeMediaRecorder = createCompatibleMediaRecorder(stream);
  } catch (e) {
    alert("MediaRecorder error: " + e.message);
    return;
  }

  currentRecordingType = `reflex_${reflexId}`;
  activeMediaRecorder.ondataavailable = e => {
    if (e.data.size > 0) audioChunks.push(e.data);
  };

  activeMediaRecorder.onstop = () => {
    const audioBlob = buildRecordedAudioBlob(audioChunks, activeMediaRecorder);
    const audioUrl = URL.createObjectURL(audioBlob);
    playElem.src = audioUrl;
    playBox.classList.remove('hidden');

    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = () => {
      recordedAudios.reflex[reflexId] = reader.result;
      addXP(15);
      saveUnitProgress();
      updateSkillProgressRings();
    };
  };

  activeMediaRecorder.start();
  startVoiceVisualizer(stream, `reflex-visualizer-${reflexId}`);
  btn.classList.remove('bg-rose-600', 'bg-emerald-600', 'speak-glow-btn');
  btn.classList.add('bg-amber-600', 'recording-pulse');
  btn.innerHTML = '<i class="fa-solid fa-stop"></i> Dừng thu âm (Đang nói...)';

  reflexSeconds[reflexId] = 0;
  timerDisp.innerText = "00:00";
  reflexTimers[reflexId] = setInterval(() => {
    reflexSeconds[reflexId]++;
    const mins = String(Math.floor(reflexSeconds[reflexId] / 60)).padStart(2, '0');
    const secs = String(reflexSeconds[reflexId] % 60).padStart(2, '0');
    timerDisp.innerText = `${mins}:${secs}`;
  }, 1000);
}

// Part B: Role-Play Scenario Recording
async function toggleScenarioRecording(scenId) {
  const btn = document.getElementById(`btn-scen-${scenId}`);
  const timerDisp = document.getElementById(`scen-timer-${scenId}`);
  const playBox = document.getElementById(`scen-audio-box-${scenId}`);
  const playElem = document.getElementById(`scen-audio-play-${scenId}`);

  if (activeMediaRecorder && activeMediaRecorder.state === 'recording' && currentRecordingType === `scen_${scenId}`) {
    activeMediaRecorder.stop();
    clearInterval(scenarioTimers[scenId]);
    currentRecordingType = null;
    btn.classList.remove('bg-amber-500', 'recording-pulse');
    btn.classList.add('bg-emerald-600');
    btn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Thu âm lại tình huống';
    timerDisp.innerText = `Đã thu âm (${scenarioSeconds[scenId]}s) - Có thể bấm thu lại`;
    return;
  }

  if (activeMediaRecorder && activeMediaRecorder.state === 'recording') {
    activeMediaRecorder.stop();
    Object.keys(reflexTimers).forEach(k => clearInterval(reflexTimers[k]));
    Object.keys(scenarioTimers).forEach(k => clearInterval(scenarioTimers[k]));
    currentRecordingType = null;
  }

  const stream = await getAudioStream();
  if (!stream) return;

  audioChunks = [];
  try {
    activeMediaRecorder = createCompatibleMediaRecorder(stream);
  } catch (e) {
    alert("MediaRecorder error: " + e.message);
    return;
  }

  currentRecordingType = `scen_${scenId}`;
  activeMediaRecorder.ondataavailable = e => {
    if (e.data.size > 0) audioChunks.push(e.data);
  };

  activeMediaRecorder.onstop = () => {
    const audioBlob = buildRecordedAudioBlob(audioChunks, activeMediaRecorder);
    const audioUrl = URL.createObjectURL(audioBlob);
    playElem.src = audioUrl;
    playBox.classList.remove('hidden');

    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = () => {
      recordedAudios.scenarios[scenId] = reader.result;
    };
  };

  activeMediaRecorder.start();
  btn.classList.remove('bg-rose-600', 'bg-emerald-600');
  btn.classList.add('bg-amber-500', 'recording-pulse');
  btn.innerHTML = '<i class="fa-solid fa-stop text-white"></i> Dừng thu âm (Bấm khi nói xong)';

  scenarioSeconds[scenId] = 0;
  timerDisp.innerText = "Đang thu âm: 00:00 (Bấm nút vàng để dừng)";
  scenarioTimers[scenId] = setInterval(() => {
    scenarioSeconds[scenId]++;
    const mins = String(Math.floor(scenarioSeconds[scenId] / 60)).padStart(2, '0');
    const secs = String(scenarioSeconds[scenId] % 60).padStart(2, '0');
    timerDisp.innerText = `Đang thu âm: ${mins}:${secs} (Bấm nút dừng khi xong)`;
  }, 1000);
}

// Pronunciation Check at Station 1
function speakWord(word) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }
}

function isIOSDevice() {
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function normalizePronunciationText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[-–—]/g, ' ')
    .replace(/[.,!?;:'"“”‘’()[\]{}/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isPronunciationMatch(transcript, targetWord) {
  const normTranscript = normalizePronunciationText(transcript);
  const normTarget = normalizePronunciationText(targetWord);
  if (!normTranscript || !normTarget) return false;
  if (normTranscript === normTarget) return true;
  const escaped = normTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wordBoundaryRegex = new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`);
  if (wordBoundaryRegex.test(normTranscript)) return true;
  return normTranscript.replace(/\s+/g, '') === normTarget.replace(/\s+/g, '');
}

function resetSt1MicButton(index) {
  const btn = document.getElementById(`mic-btn-${index}`);
  if (btn) {
    btn.classList.remove('bg-rose-500', 'bg-amber-500', 'text-white', 'recording-pulse');
    if (!btn.classList.contains('bg-emerald-100') && !btn.classList.contains('bg-amber-100')) {
      btn.classList.add('bg-slate-200', 'text-slate-700');
    }
  }
}

function cancelStation1TTS() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {}
}

function stopActiveSt1RecognitionSilently() {
  if (activeSt1Recognition) {
    const prevRec = activeSt1Recognition;
    const prevIdx = activeSt1BtnIndex;
    activeSt1Recognition = null;
    activeSt1BtnIndex = null;
    prevRec._intentionallyAborted = true;
    try { prevRec.abort(); } catch (e) {}
    if (prevIdx !== null) resetSt1MicButton(prevIdx);
  }
}

function stopOtherActiveRecordersForSt1() {
  if (activeMediaRecorder && activeMediaRecorder.state === 'recording') {
    try { activeMediaRecorder.stop(); } catch (e) {}
    if (typeof reflexTimers !== 'undefined') Object.keys(reflexTimers).forEach(k => clearInterval(reflexTimers[k]));
    if (typeof scenarioTimers !== 'undefined') Object.keys(scenarioTimers).forEach(k => clearInterval(scenarioTimers[k]));
    currentRecordingType = null;
  }
}

async function toggleStation1FallbackRecord(index, opts = {}) {
  const status = document.getElementById(`oral-status-${index}`);
  const btn = document.getElementById(`mic-btn-${index}`);
  const audioEl = document.getElementById(`st1-audio-play-${index}`);
  const noticePrefix = opts && opts.notice ? `${opts.notice} — ` : '';

  // Cancel any AI SpeechRecognition or TTS before fallback recording
  cancelStation1TTS();
  stopActiveSt1RecognitionSilently();
  stopOtherActiveRecordersForSt1();

  // If currently recording this same word, stop it
  if (st1FallbackRecorder && st1FallbackRecorder.state === 'recording' && st1FallbackIndex === index) {
    clearTimeout(st1FallbackAutoStopTimer);
    try { st1FallbackRecorder.stop(); } catch (e) {}
    return;
  }

  // If recording another word, stop previous first
  if (st1FallbackRecorder && st1FallbackRecorder.state === 'recording') {
    clearTimeout(st1FallbackAutoStopTimer);
    try { st1FallbackRecorder.stop(); } catch (e) {}
  }

  const stream = await getAudioStream();
  if (!stream) {
    if (status) {
      status.innerText = isInAppBrowser()
        ? "Hãy mở bằng Safari / Chrome"
        : "Chưa cấp quyền Micro";
      status.className = "text-[11px] font-bold text-rose-600 text-right";
    }
    return;
  }

  const localIndex = index;
  const localChunks = [];
  let localRecorder = null;
  st1FallbackChunks = localChunks;
  st1FallbackIndex = localIndex;

  try {
    localRecorder = createCompatibleMediaRecorder(stream);
    st1FallbackRecorder = localRecorder;
  } catch (e) {
    st1FallbackIndex = null;
    if (status) {
      status.innerText = "Thiết bị không hỗ trợ thu âm";
      status.className = "text-[11px] font-bold text-rose-600 text-right";
    }
    return;
  }

  localRecorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) localChunks.push(ev.data);
  };

  localRecorder.onerror = () => {
    clearTimeout(st1FallbackAutoStopTimer);
    if (st1FallbackRecorder === localRecorder) {
      st1FallbackRecorder = null;
      st1FallbackIndex = null;
    }
    resetSt1MicButton(localIndex);
    if (status) {
      status.innerText = "Lỗi thu âm trên thiết bị, thử lại nhé";
      status.className = "text-[11px] font-bold text-rose-600 text-right";
    }
  };

  localRecorder.onstop = () => {
    if (st1FallbackRecorder === localRecorder) {
      clearTimeout(st1FallbackAutoStopTimer);
      st1FallbackRecorder = null;
      st1FallbackIndex = null;
    }
    const localBtn = document.getElementById(`mic-btn-${localIndex}`);
    const localStatus = document.getElementById(`oral-status-${localIndex}`);
    const localAudioEl = document.getElementById(`st1-audio-play-${localIndex}`);

    if (localChunks.length === 0) {
      resetSt1MicButton(localIndex);
      if (localStatus) {
        localStatus.innerText = "Chưa ghi được âm thanh, thử lại nhé";
        localStatus.className = "text-[11px] font-bold text-slate-500 text-right";
      }
      return;
    }

    const blob = buildRecordedAudioBlob(localChunks, localRecorder);
    if (st1AudioObjectUrls[localIndex]) {
      try { URL.revokeObjectURL(st1AudioObjectUrls[localIndex]); } catch (e) {}
    }
    const url = URL.createObjectURL(blob);
    st1AudioObjectUrls[localIndex] = url;
    if (localAudioEl) {
      localAudioEl.src = url;
      localAudioEl.classList.remove('hidden');
    }
    if (localBtn) {
      localBtn.className = "w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center transition";
    }
    if (localStatus) {
      localStatus.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i> Đã thu âm — bấm nghe lại`;
      localStatus.className = "text-[11px] font-bold text-emerald-600 text-right";
    }
    // Nhả phần cứng micro ngay khi dừng thu âm từ vựng (nếu không có ghi âm khác đang chạy)
    if (!st1FallbackRecorder && !(activeMediaRecorder && activeMediaRecorder.state === 'recording')) {
      releasePersistentAudioStream();
    }
  };

  if (btn) {
    btn.className = "w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center transition recording-pulse";
  }
  if (status) {
    status.innerText = `${noticePrefix}Đang thu âm... (bấm lại để dừng)`;
    status.className = "text-[11px] font-bold text-rose-500 text-right";
  }

  try {
    localRecorder.start();
  } catch (e) {
    st1FallbackRecorder = null;
    st1FallbackIndex = null;
    resetSt1MicButton(localIndex);
    if (status) {
      status.innerText = "Không thể bắt đầu thu âm trên thiết bị";
      status.className = "text-[11px] font-bold text-rose-600 text-right";
    }
    return;
  }

  // Tự động dừng sau 5 giây để tránh quên tắt trên điện thoại
  st1FallbackAutoStopTimer = setTimeout(() => {
    if (st1FallbackRecorder === localRecorder && localRecorder.state === 'recording') {
      try { localRecorder.stop(); } catch (e) {}
    }
  }, 5000);
}

function testOralPronunciation(index) {
  const vocabItem = (getActiveUnitContent().vocab || [])[index];
  const targetWord = vocabItem ? String(vocabItem.word || '') : '';
  const btn = document.getElementById(`mic-btn-${index}`);
  const status = document.getElementById(`oral-status-${index}`);

  // Always cancel TTS playback first so mic doesn't record speaker echo
  cancelStation1TTS();

  // Toggle OFF if user taps the currently listening word again
  if (activeSt1Recognition && activeSt1BtnIndex === index) {
    st1RequestSeq++;
    stopActiveSt1RecognitionSilently();
    if (status) {
      status.innerText = "Đã dừng — bấm để thử lại";
      status.className = "text-[11px] font-bold text-slate-500 text-right";
    }
    return;
  }

  // Always check SpeechRecognition support fresh
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    // Fallback sang thu âm & nghe lại bằng MediaRecorder (hỗ trợ iPhone Safari cũ, Firefox...)
    toggleStation1FallbackRecord(index);
    return;
  }

  // Stop any previous AI recognition, fallback recorder, or station 3 recorder cleanly
  if (st1FallbackRecorder && st1FallbackRecorder.state === 'recording') {
    const wasSameFallback = st1FallbackIndex === index;
    clearTimeout(st1FallbackAutoStopTimer);
    try { st1FallbackRecorder.stop(); } catch (e) {}
    if (wasSameFallback) return;
  }
  stopActiveSt1RecognitionSilently();
  stopOtherActiveRecordersForSt1();

  // Giải phóng luồng getUserMedia nền nếu còn mở để tránh xung đột phần cứng micro trên Android/iOS
  const releasedLiveStream = releasePersistentAudioStream();
  const reqSeq = ++st1RequestSeq;

  const startRecognitionNow = () => {
    if (reqSeq !== st1RequestSeq) return;

    let gotOutcome = false;
    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition._intentionallyAborted = false;
    activeSt1Recognition = recognition;
    activeSt1BtnIndex = index;

    if (btn) {
      btn.className = "w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center transition recording-pulse";
    }
    if (status) {
      status.innerText = "Đang lắng nghe...";
      status.className = "text-[11px] font-bold text-rose-500 text-right";
    }

    recognition.onresult = (event) => {
      if (recognition._intentionallyAborted) return;
      gotOutcome = true;
      const alternatives = [];
      if (event && event.results && event.results[0]) {
        for (let i = 0; i < event.results[0].length; i++) {
          alternatives.push(event.results[0][i].transcript || '');
        }
      }
      const primaryTranscript = (alternatives[0] || '').trim();
      const matchedAlt = alternatives.find(alt => isPronunciationMatch(alt, targetWord));

      if (matchedAlt) {
        if (status) {
          status.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i> Chuẩn: "${matchedAlt.trim()}"`;
          status.className = "text-[11px] font-bold text-emerald-600 text-right";
        }
        if (btn) {
          btn.className = "w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center transition";
        }
      } else {
        if (status) {
          status.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-amber-500"></i> Nghe là: "${primaryTranscript}"`;
          status.className = "text-[11px] font-bold text-amber-600 text-right";
        }
        if (btn) {
          btn.className = "w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center transition";
        }
      }
    };

    recognition.onerror = (event) => {
      if (recognition._intentionallyAborted) return;
      gotOutcome = true;
      const errCode = event && event.error ? event.error : 'unknown';

      if (activeSt1Recognition === recognition) {
        activeSt1Recognition = null;
        activeSt1BtnIndex = null;
      }

      if (errCode === 'aborted') {
        resetSt1MicButton(index);
        if (status) {
          status.innerText = "Đã dừng — bấm để thử lại";
          status.className = "text-[11px] font-bold text-slate-500 text-right";
        }
        return;
      }

      // Tự động chuyển sang thu âm & nghe lại nếu thiết bị/trình duyệt không hỗ trợ SpeechRecognition API
      if (errCode === 'service-not-allowed' || errCode === 'network' || errCode === 'audio-capture') {
        const noticeMap = {
          'service-not-allowed': isIOSDevice() ? "iOS chặn AI giọng nói, chuyển sang thu âm" : "Trình duyệt chặn AI, chuyển sang thu âm",
          'network': "Mạng yếu, chuyển sang thu âm nghe lại",
          'audio-capture': "Chuyển sang chế độ thu âm thường"
        };
        resetSt1MicButton(index);
        toggleStation1FallbackRecord(index, { notice: noticeMap[errCode] || "Chuyển sang thu âm" });
        return;
      }

      let msg = `Lỗi mic (${errCode})`;
      if (errCode === 'not-allowed') {
        updateMicStatusUI('denied');
        msg = isInAppBrowser()
          ? "Bị chặn trong Zalo/FB — mở Safari/Chrome"
          : "Chưa cấp quyền Micro";
      } else if (errCode === 'no-speech') {
        msg = "Chưa nghe thấy giọng, thử nói to hơn nhé";
      }
      resetSt1MicButton(index);
      if (status) {
        status.innerText = msg;
        status.className = errCode === 'no-speech'
          ? "text-[11px] font-bold text-slate-500 text-right"
          : "text-[11px] font-bold text-rose-500 text-right";
      }
    };

    recognition.onend = () => {
      if (activeSt1Recognition === recognition) {
        activeSt1Recognition = null;
        activeSt1BtnIndex = null;
      }
      if (!gotOutcome && !recognition._intentionallyAborted) {
        resetSt1MicButton(index);
        if (status) {
          status.innerText = "Chưa nghe thấy giọng, bấm thử lại";
          status.className = "text-[11px] font-bold text-slate-500 text-right";
        }
      }
    };

    try {
      recognition.start();
    } catch (e) {
      // Nếu thiết bị báo lỗi khi gọi SpeechRecognition, tự chuyển sang chế độ thu âm thường
      if (activeSt1Recognition === recognition) {
        activeSt1Recognition = null;
        activeSt1BtnIndex = null;
      }
      resetSt1MicButton(index);
      toggleStation1FallbackRecord(index, { notice: "Chuyển sang thu âm" });
    }
  };

  if (releasedLiveStream) {
    // Đợi phần cứng micro trên iOS/Android giải phóng hoàn toàn rồi mới bật SpeechRecognition
    setTimeout(startRecognitionNow, 220);
  } else {
    startRecognitionNow();
  }
}

// ================= 8. SUBMIT ENTIRE UNIT =================
async function submitEntireUnit() {
  if (!currentUser) {
    openLoginModal(currentUnitId || 4);
    return;
  }

  const submitLbl = document.getElementById('btn-submit-unit-label');
  const submitBtn = submitLbl ? submitLbl.closest('button') : null;
  const origLabel = submitLbl ? submitLbl.innerText : '';
  if (submitBtn) submitBtn.disabled = true;
  if (submitLbl) submitLbl.innerText = 'Đang gửi bài lên hệ thống...';

  try {
    // Calculate scores dynamically for this Unit's 2 rotating Station 2 tasks + Station 3
    const unit = getActiveUnitContent();
    const types = getActiveUnitTaskTypes();
    let st2Score = 0;
    let maxSt2Score = 0;
    types.forEach(t => {
      st2Score += checkSingleVocabTask(t);
      maxSt2Score += getTaskMaxPoints(t, unit);
    });

    let st3Score = 0;
    getActiveUnitContent().functional.forEach(f => {
      const qInput = (document.getElementById(`st3-q-${f.id}`)?.value || '').toLowerCase();
      const aInput = (document.getElementById(`st3-a-${f.id}`)?.value || '').toLowerCase();
      let matched = 0;
      f.targetWords.forEach(w => { if (qInput.includes(w) || aInput.includes(w)) matched++; });
      if (matched >= 2) st3Score++;
    });

    let totalAudioCount = Object.keys(recordedAudios.reflex).length;
    if (recordedAudios.scenarios) {
      Object.keys(recordedAudios.scenarios).forEach(k => {
        const val = recordedAudios.scenarios[k];
        if (typeof val === 'string') totalAudioCount++;
        else if (typeof val === 'object' && val !== null) {
          totalAudioCount += Object.keys(val).length;
        }
      });
    }

    const skillBreakdown = calculateUnit4SkillPercentages();
    const quizDetails = collectQuizDetails();

    const newSubmission = {
      id: "sub_" + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      studentName: currentUser.name,
      studentUsername: currentUser.username || "",
      className: currentUser.className || (classesDB[0] || "Chưa phân lớp"),
      unit: `Unit ${currentUnitId}`,
      st2Score: st2Score,
      maxSt2Score: maxSt2Score,
      st3Score: st3Score,
      totalQuizScore: st2Score + st3Score,
      maxQuizScore: maxSt2Score + 3,
      skillBreakdown: skillBreakdown,
      quizDetails: quizDetails,
      audioCount: totalAudioCount,
      hasAudios: totalAudioCount > 0,
      audioData: recordedAudios,
      teacherGrade: null,
      teacherFeedback: null
    };

    submissionsDB.unshift(newSubmission);
    // Lưu bản nhẹ vào localStorage (không lưu Base64 audio nặng để tránh lỗi QuotaExceededError trên điện thoại)
    try {
      const lightweightSubs = submissionsDB.slice(0, 50).map(s => {
        const { audioData, ...rest } = s;
        return rest;
      });
      localStorage.setItem('a1_submissions', JSON.stringify(lightweightSubs));
    } catch (storageErr) {
      console.warn("localStorage save warning:", storageErr);
    }

    addXP(50);
    saveUnitProgress();
    launchConfetti();

    let cloudStatusMsg = "⚠️ Chưa cấu hình kết nối máy chủ giáo viên.";
    const cloudUrl = getCloudUrl();
    if (cloudUrl) {
      let syncRes = await syncToGoogleCloud({ action: "submitUnit", ...newSubmission }, cloudUrl);
      if (!syncRes.ok && totalAudioCount > 0) {
        // Nếu gửi kèm file thu âm bị lỗi/quá tải, thử gửi lại điểm và bài làm (không kèm audio) để giáo viên vẫn nhận được bài
        const { audioData, ...payloadWithoutAudio } = newSubmission;
        const retryRes = await syncToGoogleCloud({ action: "submitUnit", ...payloadWithoutAudio }, cloudUrl);
        if (retryRes.ok) {
          cloudStatusMsg = "⚠️ Đã gửi điểm và bài làm tới giáo viên (file ghi âm quá nặng nên chưa tải lên được).";
        } else {
          cloudStatusMsg = `❌ Lỗi gửi bài lên hệ thống giáo viên: ${retryRes.error}`;
        }
      } else if (syncRes.ok) {
        cloudStatusMsg = syncRes.unverified
          ? "☁️ Đã gửi yêu cầu nộp bài tới hệ thống giáo viên."
          : "✅ Đã đồng bộ thành công lên hệ thống giáo viên!";
      } else {
        cloudStatusMsg = `❌ Lỗi gửi bài lên hệ thống giáo viên: ${syncRes.error}`;
      }
    }

    alert(`🎉 CHÚC MỪNG!\nBài làm của bạn (${currentUser.name} - ${newSubmission.className}) đã hoàn thành.\n- Điểm từ vựng (Trạm 2): ${st2Score} / ${maxSt2Score}\n- Điểm mẫu câu (Trạm 3): ${st3Score} / 3\n- Tổng tiến độ 4 kỹ năng: ${skillBreakdown.overall}%\n- Số file bài nói đã ghi âm: ${totalAudioCount} file.\n\n${cloudStatusMsg}`);
    navigate('home');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (submitLbl && origLabel) submitLbl.innerText = origLabel;
  }
}

async function syncToGoogleCloud(payload, url) {
  if (!url) return { ok: false, error: "Chưa cấu hình URL Google Apps Script." };
  try {
    const resp = await fetch(url, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      return { ok: false, error: `HTTP ${resp.status}` };
    }
    const text = await resp.text();
    try {
      const data = JSON.parse(text);
      if (data && data.status === 'error') {
        return { ok: false, error: data.message || "Apps Script trả về lỗi." };
      }
      return { ok: true, data };
    } catch (parseErr) {
      // Apps Script có thể trả về HTML trang lỗi đăng nhập nếu chưa bật quyền "Anyone"
      if (text && text.includes('accounts.google.com')) {
        return { ok: false, error: "Web App chưa mở quyền truy cập 'Anyone' (Bất kỳ ai)." };
      }
      return { ok: true, data: text };
    }
  } catch (err) {
    console.warn("Cloud sync error (trying no-cors fallback):", err);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { ok: false, error: "Thiết bị đang ngoại tuyến (Offline)." };
    }
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return { ok: true, unverified: true };
    } catch (fallbackErr) {
      return { ok: false, error: fallbackErr.message || "Không thể kết nối máy chủ." };
    }
  }
}

async function syncConfigToCloud() {
  const url = getCloudUrl();
  if (!url) return { ok: false, error: "Chưa có URL Google Apps Script." };
  return await syncToGoogleCloud({
    action: "saveConfig",
    teacherUser: teacherSession ? teacherSession.username : "",
    teacherPass: teacherSession ? teacherSession.password : "",
    classesDB,
    customUnitsDB,
    customMetaDB
  }, url);
}

async function syncFromGoogleCloud(silent = false, teacherCreds = null) {
  const url = getCloudUrl();
  if (!url) {
    if (!silent) alert("Vui lòng bấm 'Kết nối Google Drive' và dán URL Google Apps Script Web App vào trước nhé!");
    return { ok: false, error: "Chưa cấu hình URL Google Apps Script." };
  }
  const activeCreds = teacherCreds || teacherSession;
  try {
    let resp;
    if (activeCreds && activeCreds.username && activeCreds.password) {
      resp = await fetch(url, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'teacherSync',
          username: activeCreds.username,
          password: activeCreds.password
        })
      });
    } else {
      const sep = url.includes('?') ? '&' : '?';
      resp = await fetch(`${url}${sep}action=syncPublic`);
    }
    const data = await resp.json();
    if (data.status === 'unauthorized') {
      if (!teacherCreds && teacherSession) {
        teacherSession = null;
        try { sessionStorage.removeItem('a1_teacher_session'); } catch (e) {}
      }
      if (!silent) alert("🔒 " + (data.message || "Sai tài khoản hoặc mật khẩu giáo viên."));
      return { ok: false, error: data.message || "Sai tài khoản hoặc mật khẩu giáo viên." };
    }
    if (data.status !== 'success') {
      if (!silent) alert("Lỗi đồng bộ từ Google Sheet: " + (data.message || "Không xác định"));
      return { ok: false, error: data.message || "Lỗi đồng bộ không xác định." };
    }

    if (Array.isArray(data.submissions)) {
      submissionsDB = data.submissions;
      try {
        localStorage.setItem('a1_submissions', JSON.stringify(submissionsDB));
      } catch (e) {}
    }

    if (data.config) {
      if (Array.isArray(data.config.classesDB) && data.config.classesDB.length > 0) {
        classesDB = data.config.classesDB;
        localStorage.setItem('a1_classes', JSON.stringify(classesDB));
      }
      if (data.config.customUnitsDB) {
        customUnitsDB = data.config.customUnitsDB;
        localStorage.setItem('a1_custom_units_v1', JSON.stringify(customUnitsDB));
      }
      if (data.config.customMetaDB) {
        customMetaDB = data.config.customMetaDB;
        localStorage.setItem('a1_custom_meta_v1', JSON.stringify(customMetaDB));
        Object.keys(customMetaDB).forEach(uid => {
          const idx = UNITS_DATA.findIndex(u => u.id == uid);
          if (idx !== -1) UNITS_DATA[idx] = { ...UNITS_DATA[idx], ...customMetaDB[uid] };
        });
      }
    }

    populateClassDropdowns();
    renderClassManager();
    renderSubmissionsTable();
    updateDashboardKPIs();
    renderUnitsGrid();
    renderStudentTeacherFeedback();

    if (!silent) {
      alert(`✅ Đồng bộ thành công từ Google Sheet!\n• Số bài nộp đã tải: ${submissionsDB.length}\n• Số lớp học: ${classesDB.length}`);
    }
    return { ok: true, teacherName: data.teacherName || "" };
  } catch (err) {
    console.warn("syncFromGoogleCloud error:", err);
    if (!silent) alert("Không thể kết nối Google Sheet. Hãy kiểm tra lại URL Web App và quyền truy cập 'Anyone'.");
    return { ok: false, error: err.message || "Không thể kết nối Google Sheet." };
  }
}

// ================= 9. TEACHER DASHBOARD & CLASS MANAGEMENT =================
function populateClassDropdowns() {
  // 1. Student Login Class Dropdown
  const loginSel = document.getElementById('input-student-class');
  if (loginSel) {
    const prev = loginSel.value;
    loginSel.innerHTML = classesDB.map(c => `<option value="${c}">${c}</option>`).join('');
    if (prev && classesDB.includes(prev)) loginSel.value = prev;
  }

  // 2. Teacher Table Class Filter Dropdown
  const filterSel = document.getElementById('filter-select-class');
  if (filterSel) {
    filterSel.innerHTML = `<option value="all">Tất cả các lớp</option>` +
      classesDB.map(c => `<option value="${c}">${c}</option>`).join('');
    filterSel.value = selectedTeacherClass;
  }

  // 3. Teacher Table Unit Filter Dropdown (All 27 Units)
  const unitSel = document.getElementById('filter-select-unit');
  if (unitSel && unitSel.options.length <= 2) {
    const prevUnit = unitSel.value || 'all';
    unitSel.innerHTML = `<option value="all">Tất cả 27 Units</option>` +
      UNITS_DATA.map(u => `<option value="Unit ${u.id}">Unit ${u.id}: ${u.title}</option>`).join('');
    unitSel.value = prevUnit;
  }
}

function renderClassManager() {
  const pillsBox = document.getElementById('class-pills-container');
  if (!pillsBox) return;

  const allCount = submissionsDB.length;
  let html = `
    <button onclick="selectTeacherClass('all')" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
      selectedTeacherClass === 'all'
        ? 'bg-emerald-600 text-white shadow-sm'
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
    }">
      <i class="fa-solid fa-layer-group"></i> Tất cả các lớp
      <span class="px-1.5 py-0.5 rounded-md text-[10px] ${selectedTeacherClass === 'all' ? 'bg-white/20 text-white' : 'bg-white text-slate-500'}">${allCount}</span>
    </button>
  `;

  classesDB.forEach(cls => {
    const count = submissionsDB.filter(s => (s.className || '') === cls).length;
    const isActive = selectedTeacherClass === cls;
    const escapedCls = cls.replace(/'/g, "\\'");
    html += `
      <div class="inline-flex items-center rounded-xl overflow-hidden border transition ${
        isActive ? 'bg-indigo-600 border-indigo-700 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
      }">
        <button onclick="selectTeacherClass('${escapedCls}')" class="px-3 py-1.5 text-xs font-bold flex items-center gap-1.5">
          <i class="fa-solid fa-users-rectangle text-[11px]"></i> ${cls}
          <span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}">${count}</span>
        </button>
        ${classesDB.length > 1 ? `
          <button onclick="deleteClass('${escapedCls}')" title="Xóa lớp này" class="px-2 py-1.5 text-[10px] ${isActive ? 'hover:bg-indigo-700 text-indigo-200' : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'} transition">
            <i class="fa-solid fa-xmark"></i>
          </button>
        ` : ''}
      </div>
    `;
  });

  pillsBox.innerHTML = html;
}

async function addNewClass() {
  const input = document.getElementById('input-new-class-name');
  if (!input) return;
  const name = input.value.trim();
  if (!name) {
    alert("Vui lòng nhập tên lớp học mới!");
    return;
  }
  if (classesDB.includes(name)) {
    alert("Lớp học này đã tồn tại trong danh sách!");
    return;
  }
  classesDB.push(name);
  localStorage.setItem('a1_classes', JSON.stringify(classesDB));
  input.value = '';
  populateClassDropdowns();
  renderClassManager();

  const res = await syncConfigToCloud();
  if (!res.ok) {
    alert(`⚠️ Đã thêm lớp "${name}" trên máy này nhưng CHƯA lưu được lên Google Sheet:\n${res.error}\n\nHọc viên sẽ chưa thấy lớp này cho đến khi đồng bộ thành công.`);
    return;
  }
  const customUrl = (localStorage.getItem('a1_apps_script_url') || '').trim();
  if (customUrl && customUrl !== DEFAULT_APPS_SCRIPT_URL) {
    alert(`✅ Đã lưu lớp "${name}" lên Google Sheet cá nhân của bạn.\n\n⚠️ LƯU Ý: Bạn đang dùng URL riêng lưu trong trình duyệt này (khác với DEFAULT_APPS_SCRIPT_URL trong file app.js). Học viên trên thiết bị khác sẽ KHÔNG thấy lớp này trừ khi bạn cập nhật DEFAULT_APPS_SCRIPT_URL trong app.js và đẩy lên GitHub.`);
  }
}

async function deleteClass(clsName) {
  if (classesDB.length <= 1) {
    alert("Cần giữ lại ít nhất 1 lớp học.");
    return;
  }
  if (!confirm(`Bạn có chắc muốn xóa lớp "${clsName}" khỏi danh sách? (Các bài nộp cũ vẫn được giữ lại)`)) return;
  classesDB = classesDB.filter(c => c !== clsName);
  localStorage.setItem('a1_classes', JSON.stringify(classesDB));
  if (selectedTeacherClass === clsName) selectedTeacherClass = 'all';
  populateClassDropdowns();
  renderClassManager();
  renderSubmissionsTable();
  updateDashboardKPIs();

  const res = await syncConfigToCloud();
  if (!res.ok) {
    alert(`⚠️ Đã xóa lớp "${clsName}" trên máy này nhưng lỗi đồng bộ Google Sheet: ${res.error}`);
  }
}

function selectTeacherClass(clsName) {
  selectedTeacherClass = clsName;
  const filterSel = document.getElementById('filter-select-class');
  if (filterSel) filterSel.value = clsName;
  renderClassManager();
  renderSubmissionsTable();
  updateDashboardKPIs();
}

function renderClassAnalytics(filteredList) {
  const box = document.getElementById('class-analytics-box');
  if (!box) return;

  const titleLabel = selectedTeacherClass === 'all' ? 'Tất cả các lớp' : `Lớp: ${selectedTeacherClass}`;

  if (!filteredList || filteredList.length === 0) {
    box.innerHTML = `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
        <strong>${titleLabel}</strong> hiện chưa có bài nộp nào. Khi học viên chọn lớp này và nộp bài, biểu đồ tiến trình cả lớp sẽ hiển thị tại đây.
      </div>
    `;
    return;
  }

  const uniqueStudents = new Set(filteredList.map(s => s.studentName.trim().toLowerCase())).size;
  const avgQuiz = (filteredList.reduce((acc, s) => acc + (s.totalQuizScore || 0), 0) / filteredList.length).toFixed(1);
  const avgMax = Math.round(filteredList.reduce((acc, s) => acc + (s.maxQuizScore || 12), 0) / filteredList.length);

  // Average 4 skills across class
  const skillEntries = filteredList.filter(s => s.skillBreakdown);
  const avgSkills = { vocabPct: 0, patternsPct: 0, reflexPct: 0, roleplayPct: 0 };
  if (skillEntries.length > 0) {
    ['vocabPct', 'patternsPct', 'reflexPct', 'roleplayPct'].forEach(k => {
      avgSkills[k] = Math.round(skillEntries.reduce((acc, s) => acc + (s.skillBreakdown[k] || 0), 0) / skillEntries.length);
    });
  }

  // Aggregate Top Weak Words across the class
  const weakFreq = {};
  filteredList.forEach(s => {
    const ww = s.quizDetails && s.quizDetails.summary && s.quizDetails.summary.weakWords;
    if (Array.isArray(ww)) {
      ww.forEach(w => {
        weakFreq[w] = (weakFreq[w] || 0) + 1;
      });
    }
  });
  const topWeak = Object.entries(weakFreq).sort((a, b) => b[1] - a[1]).slice(0, 6);

  box.innerHTML = `
    <div class="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-indigo-50 border border-emerald-200 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold">${titleLabel}</span>
          <span class="text-xs font-bold text-slate-700"><i class="fa-solid fa-user-graduate text-emerald-600 mr-1"></i> ${uniqueStudents} học viên đã nộp (${filteredList.length} lượt)</span>
        </div>
        <div class="text-xs font-extrabold text-indigo-800 bg-white px-3 py-1 rounded-xl border border-indigo-200">
          Điểm TB lớp: <span class="text-emerald-600">${avgQuiz} / ${avgMax}</span>
        </div>
      </div>

      <!-- 4-Skill Class Average Bars -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${[
          { label: "Từ vựng (TB lớp)", pct: avgSkills.vocabPct, color: "bg-emerald-500", text: "text-emerald-700" },
          { label: "Mẫu câu (TB lớp)", pct: avgSkills.patternsPct, color: "bg-blue-500", text: "text-blue-700" },
          { label: "Phản xạ (TB lớp)", pct: avgSkills.reflexPct, color: "bg-amber-500", text: "text-amber-700" },
          { label: "Role-Play (TB lớp)", pct: avgSkills.roleplayPct, color: "bg-violet-500", text: "text-violet-700" }
        ].map(sk => `
          <div class="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5">
            <div class="flex justify-between text-[11px] font-bold">
              <span class="text-slate-600">${sk.label}</span>
              <span class="${sk.text} font-extrabold">${sk.pct}%</span>
            </div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full ${sk.color} transition-all duration-500" style="width: ${sk.pct}%"></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Top Weak Words across the Class -->
      <div class="text-xs flex flex-wrap items-center gap-2 bg-white/80 p-3 rounded-xl border border-rose-200">
        <span class="font-extrabold text-rose-700"><i class="fa-solid fa-fire text-rose-500 mr-1"></i> Top từ vựng / mục cả lớp hay làm sai nhất:</span>
        ${topWeak.length > 0
          ? topWeak.map(([word, cnt]) => `<span class="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[11px]">${word} (${cnt} lượt sai)</span>`).join('')
          : `<span class="text-emerald-700 font-semibold">Cả lớp chưa có lỗi sai nổi bật!</span>`
        }
      </div>
    </div>
  `;
}

function renderSubmissionsTable() {
  const tbody = document.getElementById('submissions-tbody');
  const search = document.getElementById('filter-search-name').value.toLowerCase();
  const unitFilter = document.getElementById('filter-select-unit').value;

  tbody.innerHTML = '';

  const filtered = submissionsDB.filter(s => {
    const matchName = s.studentName.toLowerCase().includes(search);
    const matchUnit = unitFilter === 'all' || s.unit === unitFilter;
    const matchClass = selectedTeacherClass === 'all' || (s.className || '') === selectedTeacherClass;
    return matchName && matchUnit && matchClass;
  });

  renderClassAnalytics(filtered);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-6 text-slate-400">Chưa có bài nộp nào phù hợp trong lớp này.</td></tr>`;
    return;
  }

  filtered.forEach(sub => {
    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50/80 transition";

    const gradeBadge = sub.teacherGrade 
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">${'⭐'.repeat(sub.teacherGrade)}</span>`
      : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">Chờ chấm</span>`;

    tr.innerHTML = `
      <td class="py-3 px-4 font-mono text-[11px] text-slate-500">${sub.timestamp}</td>
      <td class="py-3 px-4">
        <div class="font-bold text-slate-900">${sub.studentName}</div>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${sub.className || 'Chưa phân lớp'}</span>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-100 text-blue-800">${sub.unit}</span>
      </td>
      <td class="py-3 px-4 text-center font-bold text-slate-800">
        <div>${sub.totalQuizScore} / ${sub.maxQuizScore}</div>
        ${sub.quizDetails && sub.quizDetails.summary ? `
          <div class="text-[10px] font-semibold mt-0.5">
            <span class="text-emerald-600">✓ ${sub.quizDetails.summary.correctCount} đúng</span> •
            <span class="text-rose-500">✗ ${sub.quizDetails.summary.wrongCount} sai</span>
          </div>
        ` : ''}
      </td>
      <td class="py-3 px-4 text-center">
        <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
          <i class="fa-solid fa-microphone-lines"></i> ${sub.audioCount} bài nói
        </span>
      </td>
      <td class="py-3 px-4 text-center">
        ${gradeBadge}
      </td>
      <td class="py-3 px-4 text-right">
        <button onclick="openFeedbackModal('${sub.id}')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-sm">
          Xem tiến trình &amp; Chấm
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function filterSubmissionsTable() {
  renderSubmissionsTable();
}

function updateDashboardKPIs() {
  document.getElementById('kpi-total-subs').innerText = submissionsDB.length;
  if (submissionsDB.length > 0) {
    const avg = (submissionsDB.reduce((acc, s) => acc + s.totalQuizScore, 0) / submissionsDB.length).toFixed(1);
    document.getElementById('kpi-avg-score').innerText = `${avg} / 12`;
  }
  const pending = submissionsDB.filter(s => !s.teacherGrade).length;
  document.getElementById('kpi-pending-audio').innerText = pending;
}

// Teacher Feedback Modal & Detailed Student Progress View
function openFeedbackModal(subId) {
  currentGradingSub = submissionsDB.find(s => s.id === subId);
  if (!currentGradingSub) return;

  document.getElementById('fb-student-title').innerText = `Hồ sơ & Chấm bài: ${currentGradingSub.studentName} (${currentGradingSub.className || 'Chưa phân lớp'})`;
  document.getElementById('fb-unit-title').innerText = `${currentGradingSub.unit} • Nộp lúc: ${currentGradingSub.timestamp} • Điểm Quiz: ${currentGradingSub.totalQuizScore}/${currentGradingSub.maxQuizScore}`;
  document.getElementById('fb-comment-text').value = currentGradingSub.teacherFeedback || '';

  currentGradingRating = currentGradingSub.teacherGrade || 3;
  updateRatingStarButtons();

  // 1. Render Progress & Ability Summary
  const summaryBox = document.getElementById('fb-ability-summary');
  if (summaryBox) {
    const sb = currentGradingSub.skillBreakdown || { vocabPct: 0, patternsPct: 0, reflexPct: 0, roleplayPct: 0, overall: 0 };
    const qSum = (currentGradingSub.quizDetails && currentGradingSub.quizDetails.summary) || {
      correctCount: currentGradingSub.totalQuizScore,
      wrongCount: Math.max(0, currentGradingSub.maxQuizScore - currentGradingSub.totalQuizScore),
      totalItems: currentGradingSub.maxQuizScore,
      accuracyPct: Math.round((currentGradingSub.totalQuizScore / Math.max(1, currentGradingSub.maxQuizScore)) * 100),
      weakWords: []
    };

    let abilityBadge = { text: "Cần ôn tập thêm", cls: "bg-rose-100 text-rose-700 border-rose-200" };
    if (qSum.accuracyPct >= 85) abilityBadge = { text: "Nắm bài rất vững", cls: "bg-emerald-100 text-emerald-800 border-emerald-200" };
    else if (qSum.accuracyPct >= 65) abilityBadge = { text: "Khá tốt (Cần củng cố vài từ)", cls: "bg-amber-100 text-amber-800 border-amber-200" };

    summaryBox.innerHTML = `
      <div class="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-blue-50 to-emerald-50 border border-indigo-200 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="text-xs font-extrabold text-slate-800"><i class="fa-solid fa-chart-simple text-indigo-600 mr-1"></i> Khả năng làm bài:</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${abilityBadge.cls}">${abilityBadge.text} (${qSum.accuracyPct}%)</span>
          </div>
          <div class="text-xs font-bold text-slate-700">
            <span class="text-emerald-700">✓ ${qSum.correctCount} câu đúng</span>
            <span class="mx-1 text-slate-300">|</span>
            <span class="text-rose-600">✗ ${qSum.wrongCount} câu sai</span>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div class="bg-white p-2.5 rounded-xl border border-slate-200">
            <div class="text-[10px] font-bold text-slate-400">Từ vựng</div>
            <div class="text-sm font-extrabold text-emerald-600">${sb.vocabPct}%</div>
          </div>
          <div class="bg-white p-2.5 rounded-xl border border-slate-200">
            <div class="text-[10px] font-bold text-slate-400">Mẫu câu</div>
            <div class="text-sm font-extrabold text-blue-600">${sb.patternsPct}%</div>
          </div>
          <div class="bg-white p-2.5 rounded-xl border border-slate-200">
            <div class="text-[10px] font-bold text-slate-400">Phản xạ</div>
            <div class="text-sm font-extrabold text-amber-600">${sb.reflexPct}%</div>
          </div>
          <div class="bg-white p-2.5 rounded-xl border border-slate-200">
            <div class="text-[10px] font-bold text-slate-400">Role-Play</div>
            <div class="text-sm font-extrabold text-violet-600">${sb.roleplayPct}%</div>
          </div>
        </div>

        ${qSum.weakWords && qSum.weakWords.length > 0 ? `
          <div class="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 flex flex-wrap items-center gap-1.5">
            <span class="font-extrabold"><i class="fa-solid fa-triangle-exclamation"></i> Từ vựng / mục làm sai cần ôn lại:</span>
            ${qSum.weakWords.map(w => `<span class="px-2 py-0.5 bg-white rounded-md border border-rose-200 font-bold text-rose-700">${w}</span>`).join('')}
          </div>
        ` : `<div class="text-[11px] text-emerald-700 font-bold"><i class="fa-solid fa-circle-check"></i> Học viên làm đúng tất cả các mục trắc nghiệm!</div>`}
      </div>
    `;
  }

  // 2. Render Detailed Quiz Items (Default: All)
  renderFeedbackQuizDetails('all');

  const audioList = document.getElementById('fb-audio-list');
  audioList.innerHTML = '';

  const audios = currentGradingSub.audioData;
  const driveLinks = currentGradingSub.driveAudioLinks;
  const hasLocalAudios = audios && (Object.keys(audios.reflex || {}).length > 0 || Object.keys(audios.scenarios || {}).length > 0);
  const hasDriveAudios = driveLinks && (Object.keys(driveLinks.reflex || {}).length > 0 || Object.keys(driveLinks.scenarios || {}).length > 0);

  if (!hasLocalAudios && !hasDriveAudios) {
    audioList.innerHTML = `<div class="text-xs text-slate-400 italic py-2">Học viên chưa ghi âm file nói ở lượt nộp này.</div>`;
  } else if (hasLocalAudios) {
    // Reflex Audios
    if (audios.reflex) {
      Object.keys(audios.reflex).forEach(rId => {
        const item = document.createElement('div');
        item.className = "p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between gap-3";
        item.innerHTML = `
          <div class="text-xs font-bold text-slate-700">Phản xạ Q${rId}:</div>
          <audio controls src="${audios.reflex[rId]}" class="h-7 w-56"></audio>
        `;
        audioList.appendChild(item);
      });
    }

    // Scenario Audios
    if (audios.scenarios) {
      Object.keys(audios.scenarios).forEach(scenId => {
        const scenData = getActiveUnitContent().roleplays.find(s => s.id == scenId);
        const scenName = scenData ? scenData.title : `Tình huống ${scenId}`;
        const val = audios.scenarios[scenId];

        if (typeof val === 'string') {
          const item = document.createElement('div');
          item.className = "p-2.5 bg-white rounded-lg border border-indigo-200 flex items-center justify-between gap-3";
          item.innerHTML = `
            <div class="text-xs font-bold text-indigo-800">${scenName}:</div>
            <audio controls src="${val}" class="h-7 w-56"></audio>
          `;
          audioList.appendChild(item);
        } else if (typeof val === 'object' && val !== null) {
          Object.keys(val).forEach(step => {
            const item = document.createElement('div');
            item.className = "p-2.5 bg-white rounded-lg border border-indigo-200 flex items-center justify-between gap-3";
            item.innerHTML = `
              <div class="text-xs font-bold text-indigo-800">${scenName} (Lượt ${step}):</div>
              <audio controls src="${val[step]}" class="h-7 w-56"></audio>
            `;
            audioList.appendChild(item);
          });
        }
      });
    }
  } else if (hasDriveAudios) {
    if (driveLinks.reflex) {
      Object.keys(driveLinks.reflex).forEach(rId => {
        const item = document.createElement('div');
        item.className = "p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between gap-3";
        item.innerHTML = `
          <div class="text-xs font-bold text-slate-700">Phản xạ Q${rId} (Google Drive):</div>
          <a href="${driveLinks.reflex[rId]}" target="_blank" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"><i class="fa-solid fa-play mr-1"></i> Mở nghe Audio</a>
        `;
        audioList.appendChild(item);
      });
    }
    if (driveLinks.scenarios) {
      Object.keys(driveLinks.scenarios).forEach(scenId => {
        const val = driveLinks.scenarios[scenId];
        if (typeof val === 'string') {
          const item = document.createElement('div');
          item.className = "p-2.5 bg-white rounded-lg border border-indigo-200 flex items-center justify-between gap-3";
          item.innerHTML = `
            <div class="text-xs font-bold text-indigo-800">Role-Play TH ${scenId} (Google Drive):</div>
            <a href="${val}" target="_blank" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold"><i class="fa-solid fa-play mr-1"></i> Mở nghe Audio</a>
          `;
          audioList.appendChild(item);
        } else if (typeof val === 'object' && val !== null) {
          Object.keys(val).forEach(step => {
            const item = document.createElement('div');
            item.className = "p-2.5 bg-white rounded-lg border border-indigo-200 flex items-center justify-between gap-3";
            item.innerHTML = `
              <div class="text-xs font-bold text-indigo-800">Role-Play TH ${scenId} - Lượt ${step} (Google Drive):</div>
              <a href="${val[step]}" target="_blank" class="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold"><i class="fa-solid fa-play mr-1"></i> Mở nghe Audio</a>
            `;
            audioList.appendChild(item);
          });
        }
      });
    }
  }

  document.getElementById('feedback-modal').classList.remove('hidden');
}

function closeFeedbackModal() {
  document.getElementById('feedback-modal').classList.add('hidden');
}

function setFeedbackRating(stars) {
  currentGradingRating = stars;
  updateRatingStarButtons();
}

function updateRatingStarButtons() {
  const btns = document.querySelectorAll('.star-btn');
  btns.forEach((b, idx) => {
    if (idx + 1 === currentGradingRating) {
      b.className = "star-btn px-3 py-1.5 rounded-lg border-2 border-amber-500 bg-amber-50 text-amber-900 text-xs font-bold shadow-sm";
    } else {
      b.className = "star-btn px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50";
    }
  });
}

async function saveTeacherFeedback() {
  if (!currentGradingSub) return;
  const comment = document.getElementById('fb-comment-text').value.trim();
  currentGradingSub.teacherGrade = currentGradingRating;
  currentGradingSub.teacherFeedback = comment;

  try {
    localStorage.setItem('a1_submissions', JSON.stringify(submissionsDB));
  } catch (e) {}

  const cloudUrl = getCloudUrl();
  if (cloudUrl) {
    const res = await syncToGoogleCloud({
      action: "saveFeedback",
      teacherUser: teacherSession ? teacherSession.username : "",
      teacherPass: teacherSession ? teacherSession.password : "",
      id: currentGradingSub.id,
      teacherGrade: currentGradingRating,
      teacherFeedback: comment
    }, cloudUrl);

    if (!res.ok || (res.data && (res.data.status === 'unauthorized' || res.data.status === 'not_found' || res.data.status === 'error'))) {
      const errMsg = (res.data && res.data.message) ? res.data.message : (res.error || (res.data && res.data.status === 'not_found' ? 'Không tìm thấy mã bài nộp trên Google Sheet.' : 'Lỗi không xác định'));
      alert(`⚠️ Chưa lưu được đánh giá lên Google Sheet:\n${errMsg}`);
      return;
    }
  }
  renderSubmissionsTable();
  updateDashboardKPIs();
  renderStudentTeacherFeedback();
  closeFeedbackModal();
  alert("✅ Đã lưu đánh giá và nhận xét lên Google Sheet! Học viên sẽ thấy ngay trong mục Hồ sơ & Feedback.");
}

// Cloud Settings & CSV Export
function openCloudSettingsModal() {
  const currentUrl = localStorage.getItem('a1_apps_script_url') || '';
  document.getElementById('input-apps-script-url').value = currentUrl;
  document.getElementById('cloud-modal').classList.remove('hidden');
}

function closeCloudSettingsModal() {
  document.getElementById('cloud-modal').classList.add('hidden');
}

function saveCloudSettings() {
  const url = document.getElementById('input-apps-script-url').value.trim();
  localStorage.setItem('a1_apps_script_url', url);
  closeCloudSettingsModal();
  if (url) {
    syncFromGoogleCloud(false);
  } else {
    alert("Đã xóa cấu hình URL Google Apps Script.");
  }
}

function exportSubmissionsCSV() {
  if (submissionsDB.length === 0) {
    alert("Chưa có dữ liệu bài nộp để xuất.");
    return;
  }

  let csv = "ID,Thoi Gian,Hoc Vien,Lop Hoc,Bai Hoc,Diem Quiz,Tong Diem,So File Thu Am,Sao Danh Gia,Nhan Xet\n";
  submissionsDB.forEach(s => {
    const row = [
      `"${s.id}"`,
      `"${s.timestamp}"`,
      `"${s.studentName}"`,
      `"${s.className || 'Chua phan lop'}"`,
      `"${s.unit}"`,
      s.totalQuizScore,
      s.maxQuizScore,
      s.audioCount,
      s.teacherGrade || 0,
      `"${(s.teacherFeedback || '').replace(/"/g, '""')}"`
    ];
    csv += row.join(",") + "\n";
  });

  const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `A1_Ket_Qua_Hoc_Vien_${new Date().toISOString().substring(0, 10)}.csv`;
  a.click();
}

// ================= 10. REAL-TIME VOICE AUDIO VISUALIZER =================
const activeVisualizers = {};

function startVoiceVisualizer(stream, canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !stream) return;
  canvas.classList.remove('hidden');

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    source.connect(analyser);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const ctx = canvas.getContext('2d');
    const barCount = 24;

    function draw() {
      if (!activeVisualizers[canvasId]) return;
      activeVisualizers[canvasId].rafId = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width - (barCount - 1) * 4) / barCount;

      for (let i = 0; i < barCount; i++) {
        const val = dataArray[i % bufferLength] || 0;
        const barHeight = Math.max(4, (val / 255) * (canvas.height - 8));
        const x = i * (barWidth + 4);
        const y = (canvas.height - barHeight) / 2;

        const grad = ctx.createLinearGradient(0, y, 0, y + barHeight);
        grad.addColorStop(0, '#34d399');
        grad.addColorStop(0.5, '#22d3ee');
        grad.addColorStop(1, '#f43f5e');

        ctx.fillStyle = grad;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeight, 3);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();
      }
    }

    activeVisualizers[canvasId] = { audioCtx, source, rafId: null };
    draw();
  } catch (err) {
    console.warn("AudioVisualizer fallback:", err);
  }
}

function stopVoiceVisualizer(canvasId) {
  const vis = activeVisualizers[canvasId];
  if (vis) {
    if (vis.rafId) cancelAnimationFrame(vis.rafId);
    try { vis.source.disconnect(); } catch (e) {}
    try { vis.audioCtx.close(); } catch (e) {}
    delete activeVisualizers[canvasId];
  }
  const canvas = document.getElementById(canvasId);
  if (canvas) canvas.classList.add('hidden');
}

// ================= 11. 4-SKILL CIRCULAR PROGRESS RINGS & PERSISTENCE =================
function calculateUnit4SkillPercentages() {
  // 1. Vocab (Station 2: dynamically counts the Unit's 2 rotating tasks)
  const unit = getActiveUnitContent();
  const types = getActiveUnitTaskTypes();
  let vocabFilled = 0;
  let vocabTotal = 0;

  if (types.includes('matching')) {
    vocabTotal += (unit.matching || []).length;
    (unit.matching || []).forEach(m => {
      const el = document.getElementById(`match-sel-${m.id}`);
      if (el && el.value) vocabFilled++;
    });
  }
  if (types.includes('mc')) {
    vocabTotal += (unit.multipleChoice || []).length;
    (unit.multipleChoice || []).forEach(mc => {
      const radios = document.getElementsByName(`mc_${mc.id}`);
      radios.forEach(r => { if (r.checked) vocabFilled++; });
    });
  }
  if (types.includes('note') && unit.noteCompletion) {
    (unit.noteCompletion.items || []).forEach(item => {
      if (item.ans) {
        vocabTotal++;
        const el = document.getElementById(`note-input-${item.id}`);
        if (el && el.value.trim()) vocabFilled++;
      }
    });
  }
  if (types.includes('tfng') && unit.tfng) {
    vocabTotal += (unit.tfng.questions || []).length;
    (unit.tfng.questions || []).forEach(q => {
      const radios = document.getElementsByName(`tfng_${q.id}`);
      radios.forEach(r => { if (r.checked) vocabFilled++; });
    });
  }
  if (types.includes('summary') && unit.summary) {
    vocabTotal += (unit.summary.sentences || []).length;
    (unit.summary.sentences || []).forEach(s => {
      const el = document.getElementById(`sum-input-${s.id}`);
      if (el && el.value.trim()) vocabFilled++;
    });
  }

  const vocabPct = vocabTotal > 0 ? Math.min(100, Math.round((vocabFilled / vocabTotal) * 100)) : 0;

  // 2. Functional Patterns (Station 3: 3 items = 6 inputs)
  let patFilled = 0;
  getActiveUnitContent().functional.forEach(f => {
    const qEl = document.getElementById(`st3-q-${f.id}`);
    const aEl = document.getElementById(`st3-a-${f.id}`);
    if (qEl && qEl.value.trim()) patFilled++;
    if (aEl && aEl.value.trim()) patFilled++;
  });
  const patternsPct = Math.min(100, Math.round((patFilled / 6) * 100));

  // 3. Reflex Speaking (Station 4A: 3 audio recordings)
  const reflexCount = Object.keys(recordedAudios.reflex || {}).length;
  const reflexPct = Math.min(100, Math.round((reflexCount / 3) * 100));

  // 4. Role-Play Dialogue (Station 4B: 3 scenarios x 3 user turns = 9 turns)
  let rpDone = 0;
  [1, 2, 3].forEach(id => {
    const st = simulationStates[id];
    if (st && st.userAudios) {
      rpDone += Object.keys(st.userAudios).length;
    }
  });
  const roleplayPct = Math.min(100, Math.round((rpDone / 9) * 100));

  const overall = Math.round((vocabPct + patternsPct + reflexPct + roleplayPct) / 4);
  return { vocabPct, patternsPct, reflexPct, roleplayPct, overall };
}

function updateSkillProgressRings() {
  const grid = document.getElementById('skill-rings-grid');
  if (!grid) return;

  const stats = calculateUnit4SkillPercentages();
  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  const skills = [
    { label: "Từ vựng", sub: "Trạm 1 & 2", pct: stats.vocabPct, color: "#10B981", bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-700" },
    { label: "Mẫu câu", sub: "Trạm 3", pct: stats.patternsPct, color: "#3B82F6", bg: "bg-blue-50 border-blue-200", text: "text-blue-700" },
    { label: "Phản xạ", sub: "Trạm 4A", pct: stats.reflexPct, color: "#F59E0B", bg: "bg-amber-50 border-amber-200", text: "text-amber-700" },
    { label: "Role-Play", sub: "Trạm 4B", pct: stats.roleplayPct, color: "#8B5CF6", bg: "bg-violet-50 border-violet-200", text: "text-violet-700" }
  ];

  grid.innerHTML = skills.map(sk => {
    const offset = circumference - (sk.pct / 100) * circumference;
    return `
      <div class="p-3 rounded-2xl border ${sk.bg} flex items-center gap-3 transition">
        <div class="relative w-14 h-14 shrink-0 flex items-center justify-center">
          <svg class="w-14 h-14" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="${radius}" stroke="#e2e8f0" stroke-width="5" fill="transparent"/>
            <circle cx="28" cy="28" r="${radius}" stroke="${sk.color}" stroke-width="5" fill="transparent"
              stroke-linecap="round"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${offset}"
              class="progress-ring-circle"/>
          </svg>
          <span class="absolute text-xs font-extrabold ${sk.text}">${sk.pct}%</span>
        </div>
        <div>
          <div class="text-xs font-extrabold text-slate-900">${sk.label}</div>
          <div class="text-[10px] font-semibold text-slate-500">${sk.sub}</div>
        </div>
      </div>
    `;
  }).join('');

  const overallBadge = document.getElementById('overall-score-preview');
  if (overallBadge) {
    overallBadge.innerText = `${stats.overall}% Hoàn thành`;
  }
}

function getProgressStorageKey(unitIdOverride = null) {
  const uid = unitIdOverride || currentUnitId || 4;
  const name = currentUser ? currentUser.name.trim().toLowerCase() : 'guest';
  const cls = (currentUser && currentUser.className) ? currentUser.className.trim().toLowerCase() : 'default';
  return `a1_u${uid}_progress_${cls}_${name}`;
}

function collectQuizDetails() {
  const unit = getActiveUnitContent();
  const types = getActiveUnitTaskTypes();
  const matching = [];
  const multipleChoice = [];
  const note = [];
  const tfng = [];
  const summary = [];
  const functional = [];
  const weakWords = new Set();
  let correctCount = 0;
  let wrongCount = 0;

  if (types.includes('matching')) {
    (unit.matching || []).forEach(m => {
      const sel = document.getElementById(`match-sel-${m.id}`);
      const selected = sel ? sel.value : '';
      const isCorrect = selected.toLowerCase() === m.word.toLowerCase();
      if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(m.word); }
      matching.push({ id: m.id, prompt: m.prompt, selected: selected || '(Chưa chọn)', correctAns: m.word, isCorrect });
    });
  }

  if (types.includes('mc')) {
    (unit.multipleChoice || []).forEach(mc => {
      const radios = document.getElementsByName(`mc_${mc.id}`);
      let selected = '';
      radios.forEach(r => { if (r.checked) selected = r.value; });
      const isCorrect = selected === mc.ans;
      if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(mc.ans); }
      multipleChoice.push({ id: mc.id, q: mc.q, selected: selected || '(Chưa chọn)', correctAns: mc.ans, isCorrect, explain: mc.explain });
    });
  }

  if (types.includes('note') && unit.noteCompletion) {
    (unit.noteCompletion.items || []).forEach(item => {
      if (!item.ans) return;
      const el = document.getElementById(`note-input-${item.id}`);
      const val = el ? el.value.trim() : '';
      const isCorrect = val.toLowerCase() === item.ans.toLowerCase();
      if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(item.ans); }
      note.push({ id: item.id, prompt: `${item.field}: ${item.text}`, selected: val || '(Chưa nhập)', correctAns: item.ans, isCorrect });
    });
  }

  if (types.includes('tfng') && unit.tfng) {
    (unit.tfng.questions || []).forEach(q => {
      const radios = document.getElementsByName(`tfng_${q.id}`);
      let selected = '';
      radios.forEach(r => { if (r.checked) selected = r.value; });
      const isCorrect = selected === q.ans;
      if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(`T/F/NG #${q.id}`); }
      tfng.push({ id: q.id, prompt: q.statement, selected: selected || '(Chưa chọn)', correctAns: q.ans, isCorrect });
    });
  }

  if (types.includes('summary') && unit.summary) {
    (unit.summary.sentences || []).forEach(s => {
      const el = document.getElementById(`sum-input-${s.id}`);
      const val = el ? el.value.trim() : '';
      const isCorrect = val.toLowerCase() === s.ans.toLowerCase();
      if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(s.ans); }
      summary.push({ id: s.id, prompt: `${s.pre} ___ ${s.post}`, selected: val || '(Chưa nhập)', correctAns: s.ans, isCorrect });
    });
  }

  (unit.functional || []).forEach(f => {
    const qInput = (document.getElementById(`st3-q-${f.id}`)?.value || '').trim();
    const aInput = (document.getElementById(`st3-a-${f.id}`)?.value || '').trim();
    let matched = 0;
    f.targetWords.forEach(w => {
      if (qInput.toLowerCase().includes(w) || aInput.toLowerCase().includes(w)) matched++;
    });
    const isCorrect = matched >= 2;
    if (isCorrect) correctCount++; else { wrongCount++; weakWords.add(f.targetWords.join('/')); }
    functional.push({
      id: f.id,
      prompt: f.prompt,
      qInput: qInput || '(Chưa nhập)',
      aInput: aInput || '(Chưa nhập)',
      qModel: f.qModel,
      aModel: f.aModel,
      isCorrect
    });
  });

  const totalItems = correctCount + wrongCount;
  const accuracyPct = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
  return {
    matching,
    multipleChoice,
    note,
    tfng,
    summaryItems: summary,
    functional,
    summary: { correctCount, wrongCount, totalItems, accuracyPct, weakWords: Array.from(weakWords) }
  };
}

function renderFeedbackQuizDetails(filterMode = 'all') {
  const container = document.getElementById('fb-quiz-details');
  if (!container || !currentGradingSub) return;

  // Update active filter pill styles
  ['all', 'wrong', 'correct'].forEach(mode => {
    const btn = document.getElementById(`fb-filter-${mode}`);
    if (!btn) return;
    if (mode === filterMode) {
      btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 text-white shadow-sm";
    } else if (mode === 'wrong') {
      btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white border border-rose-200 text-rose-600 hover:bg-rose-50";
    } else if (mode === 'correct') {
      btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50";
    } else {
      btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-100";
    }
  });

  const qd = currentGradingSub.quizDetails;
  if (!qd) {
    container.innerHTML = `<div class="text-xs text-slate-400 italic py-2">Lượt nộp cũ này chưa lưu chi tiết từng câu hỏi.</div>`;
    return;
  }

  const allRows = [];
  (qd.matching || []).forEach(m => {
    allRows.push({
      section: "Trạm 2 • Matching",
      question: `${m.id}. ${m.prompt}`,
      studentAns: m.selected,
      correctAns: m.correctAns,
      isCorrect: m.isCorrect
    });
  });
  (qd.multipleChoice || []).forEach(mc => {
    allRows.push({
      section: "Trạm 2 • Multiple Choice",
      question: `${mc.id}. ${mc.q}`,
      studentAns: mc.selected,
      correctAns: mc.correctAns,
      isCorrect: mc.isCorrect
    });
  });
  (qd.note || []).forEach(n => {
    allRows.push({
      section: "Trạm 2 • Note Completion",
      question: `${n.id}. ${n.prompt}`,
      studentAns: n.selected,
      correctAns: n.correctAns,
      isCorrect: n.isCorrect
    });
  });
  (qd.tfng || []).forEach(t => {
    allRows.push({
      section: "Trạm 2 • True / False / NG",
      question: `${t.id}. ${t.prompt}`,
      studentAns: t.selected,
      correctAns: t.correctAns,
      isCorrect: t.isCorrect
    });
  });
  (qd.summaryItems || []).forEach(s => {
    allRows.push({
      section: "Trạm 2 • Summary Completion",
      question: `${s.id}. ${s.prompt}`,
      studentAns: s.selected,
      correctAns: s.correctAns,
      isCorrect: s.isCorrect
    });
  });
  (qd.functional || []).forEach(f => {
    allRows.push({
      section: "Trạm 3 • Mẫu câu",
      question: `${f.id}. ${f.prompt}`,
      studentAns: `Q: ${f.qInput} | A: ${f.aInput}`,
      correctAns: `Q: ${f.qModel} | A: ${f.aModel}`,
      isCorrect: f.isCorrect
    });
  });

  const filtered = allRows.filter(r => {
    if (filterMode === 'wrong') return !r.isCorrect;
    if (filterMode === 'correct') return r.isCorrect;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-400 italic py-3 text-center">Không có câu nào trong mục lọc này.</div>`;
    return;
  }

  container.innerHTML = filtered.map(r => `
    <div class="p-3 rounded-xl border ${r.isCorrect ? 'bg-white border-emerald-200' : 'bg-rose-50/70 border-rose-200'} space-y-1">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${r.section}</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${r.isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
          ${r.isCorrect ? '✓ Đúng' : '✗ Sai'}
        </span>
      </div>
      <div class="text-xs font-bold text-slate-800">${r.question}</div>
      <div class="text-[11px] flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
        <span class="${r.isCorrect ? 'text-emerald-700' : 'text-rose-700'}"><strong>Học viên chọn:</strong> ${r.studentAns}</span>
        ${!r.isCorrect ? `<span class="text-emerald-700"><strong>Đáp án đúng:</strong> ${r.correctAns}</span>` : ''}
      </div>
    </div>
  `).join('');
}

function saveUnitProgress() {
  try {
    const unit = getActiveUnitContent();
    const quizAnswers = {
      matching: {},
      multipleChoice: {},
      note: {},
      tfng: {},
      summary: {},
      functional: {}
    };
    (unit.matching || []).forEach(m => {
      const el = document.getElementById(`match-sel-${m.id}`);
      if (el) quizAnswers.matching[m.id] = el.value;
    });
    (unit.multipleChoice || []).forEach(mc => {
      const radios = document.getElementsByName(`mc_${mc.id}`);
      radios.forEach(r => { if (r.checked) quizAnswers.multipleChoice[mc.id] = r.value; });
    });
    if (unit.noteCompletion) {
      (unit.noteCompletion.items || []).forEach(item => {
        const el = document.getElementById(`note-input-${item.id}`);
        if (el) quizAnswers.note[item.id] = el.value;
      });
    }
    if (unit.tfng) {
      (unit.tfng.questions || []).forEach(q => {
        const radios = document.getElementsByName(`tfng_${q.id}`);
        radios.forEach(r => { if (r.checked) quizAnswers.tfng[q.id] = r.value; });
      });
    }
    if (unit.summary) {
      (unit.summary.sentences || []).forEach(s => {
        const el = document.getElementById(`sum-input-${s.id}`);
        if (el) quizAnswers.summary[s.id] = el.value;
      });
    }
    (unit.functional || []).forEach(f => {
      const qEl = document.getElementById(`st3-q-${f.id}`);
      const aEl = document.getElementById(`st3-a-${f.id}`);
      quizAnswers.functional[f.id] = { q: qEl ? qEl.value : '', a: aEl ? aEl.value : '' };
    });

    const payload = {
      simulationStates,
      recordedAudios,
      quizAnswers,
      quizDetails: collectQuizDetails(),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(getProgressStorageKey(), JSON.stringify(payload));
  } catch (e) {
    console.warn("Could not save full progress to localStorage:", e);
  }
}

function loadUnitProgress() {
  try {
    const raw = localStorage.getItem(getProgressStorageKey());
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.simulationStates) {
      simulationStates = saved.simulationStates;
      renderScenarioDetails(currentRoleplayScenario || 1);
    }
    if (saved.recordedAudios) {
      recordedAudios = saved.recordedAudios;
    }
    if (saved.quizAnswers) {
      if (saved.quizAnswers.matching) {
        Object.keys(saved.quizAnswers.matching).forEach(id => {
          const el = document.getElementById(`match-sel-${id}`);
          if (el) el.value = saved.quizAnswers.matching[id];
        });
      }
      if (saved.quizAnswers.multipleChoice) {
        Object.keys(saved.quizAnswers.multipleChoice).forEach(id => {
          const val = saved.quizAnswers.multipleChoice[id];
          const radios = document.getElementsByName(`mc_${id}`);
          radios.forEach(r => { if (r.value === val) r.checked = true; });
        });
      }
      if (saved.quizAnswers.note) {
        Object.keys(saved.quizAnswers.note).forEach(id => {
          const el = document.getElementById(`note-input-${id}`);
          if (el) el.value = saved.quizAnswers.note[id];
        });
      }
      if (saved.quizAnswers.tfng) {
        Object.keys(saved.quizAnswers.tfng).forEach(id => {
          const val = saved.quizAnswers.tfng[id];
          const radios = document.getElementsByName(`tfng_${id}`);
          radios.forEach(r => { if (r.value === val) r.checked = true; });
        });
      }
      if (saved.quizAnswers.summary) {
        Object.keys(saved.quizAnswers.summary).forEach(id => {
          const el = document.getElementById(`sum-input-${id}`);
          if (el) el.value = saved.quizAnswers.summary[id];
        });
      }
      if (saved.quizAnswers.functional) {
        Object.keys(saved.quizAnswers.functional).forEach(id => {
          const qEl = document.getElementById(`st3-q-${id}`);
          const aEl = document.getElementById(`st3-a-${id}`);
          if (qEl) qEl.value = saved.quizAnswers.functional[id].q || '';
          if (aEl) aEl.value = saved.quizAnswers.functional[id].a || '';
        });
      }
    }
  } catch (e) {
    console.warn("Could not load saved progress:", e);
  }
}

// Auto-update rings & auto-save quiz progress when typing/selecting in Station 2 & 3
document.addEventListener('change', (e) => {
  if (currentView === 'unit' && e.target.closest('#station-2, #station-3')) {
    updateSkillProgressRings();
    saveUnitProgress();
  }
});
document.addEventListener('input', (e) => {
  if (currentView === 'unit' && e.target.closest('#station-2, #station-3')) {
    updateSkillProgressRings();
    saveUnitProgress();
  }
});

// ================= 12. GAMIFICATION XP, STREAK & CONFETTI =================
function getGamificationState() {
  return JSON.parse(localStorage.getItem('a1_gamification')) || { xp: 0, streak: 1 };
}

function addXP(amount) {
  const state = getGamificationState();
  state.xp += amount;
  localStorage.setItem('a1_gamification', JSON.stringify(state));
  updateGamificationUI();

}

function updateGamificationUI() {
  const state = getGamificationState();
  const xpEl = document.getElementById('nav-xp');
  const streakEl = document.getElementById('nav-streak');
  if (xpEl) xpEl.innerText = state.xp;
  if (streakEl) streakEl.innerText = state.streak;
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.remove('hidden');

  const ctx = canvas.getContext('2d');
  const colors = ['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#F43F5E'];
  const pieces = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.5,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    vy: 3 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 3,
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 8,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function step() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frames < 130) {
      requestAnimationFrame(step);
    } else {
      canvas.classList.add('hidden');
    }
  }
  requestAnimationFrame(step);
}

// ================= 13. DIRECT STUDENT TEACHER-FEEDBACK VIEW =================
function renderStudentTeacherFeedback() {
  const homeBox = document.getElementById('home-teacher-feedback-box');
  const unitBox = document.getElementById('unit-teacher-feedback-box');

  if (!currentUser) {
    if (homeBox) homeBox.classList.add('hidden');
    if (unitBox) unitBox.classList.add('hidden');
    return;
  }

  const sourceList = (studentSubmissionsDB && studentSubmissionsDB.length > 0)
    ? studentSubmissionsDB
    : submissionsDB.filter(s => s.studentName.trim().toLowerCase() === currentUser.name.trim().toLowerCase());

  const gradedSubs = sourceList.filter(s => s.teacherGrade !== null && s.teacherGrade !== undefined);

  if (gradedSubs.length === 0) {
    if (homeBox) homeBox.classList.add('hidden');
    if (unitBox) unitBox.classList.add('hidden');
    return;
  }

  const latestGraded = gradedSubs[0];
  const unitGraded = gradedSubs.find(s => s.unit === `Unit ${currentUnitId}`) || latestGraded;

  const buildCard = (sub) => {
    const starsHtml = '⭐'.repeat(Number(sub.teacherGrade) || 0);
    return `
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 border-2 border-amber-300 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400 text-slate-900">
              <i class="fa-solid fa-chalkboard-user mr-1"></i> Phản hồi từ Giáo viên
            </span>
            <span class="text-xs font-extrabold text-emerald-700">${sub.unit} • Điểm Quiz: ${sub.totalQuizScore}/${sub.maxQuizScore}</span>
            <span class="text-xs font-bold">${starsHtml}</span>
          </div>
          <p class="text-xs sm:text-sm font-semibold text-slate-800 italic">
            "${sub.teacherFeedback || 'Làm bài rất tốt! Tiếp tục phát huy nhé.'}"
          </p>
        </div>
        <div class="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
          <button onclick="navigate('profile')" class="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-900 text-[11px] font-extrabold transition">
            Xem tất cả Feedback (${gradedSubs.length}) →
          </button>
          <div class="text-[10px] text-slate-500 font-mono">
            ${sub.timestamp || ''}
          </div>
        </div>
      </div>
    `;
  };

  if (homeBox) {
    homeBox.innerHTML = buildCard(latestGraded);
    homeBox.classList.remove('hidden');
  }
  if (unitBox) {
    unitBox.innerHTML = buildCard(unitGraded);
    unitBox.classList.remove('hidden');
  }
}

updateGamificationUI();

// ================= 14. COURSE EDITOR =================
function switchTeacherTab(tabName) {
  const dashBtn = document.getElementById('teacher-tab-dashboard');
  const edBtn = document.getElementById('teacher-tab-editor');
  const testsBtn = document.getElementById('teacher-tab-tests');
  const dashPanel = document.getElementById('teacher-panel-dashboard');
  const edPanel = document.getElementById('teacher-panel-editor');
  const testsPanel = document.getElementById('teacher-panel-tests');

  const inactiveCls = "px-4 py-2 rounded-xl text-xs font-extrabold text-slate-600 hover:bg-slate-100 flex items-center gap-2 transition";
  if (dashBtn) dashBtn.className = inactiveCls;
  if (edBtn) edBtn.className = inactiveCls;
  if (testsBtn) testsBtn.className = inactiveCls;
  if (dashPanel) dashPanel.classList.add('hidden');
  if (edPanel) edPanel.classList.add('hidden');
  if (testsPanel) testsPanel.classList.add('hidden');

  if (tabName === 'editor') {
    if (edBtn) edBtn.className = "px-4 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-sm flex items-center gap-2 transition";
    if (edPanel) edPanel.classList.remove('hidden');
    initCourseEditor();
  } else if (tabName === 'tests') {
    if (testsBtn) testsBtn.className = "px-4 py-2 rounded-xl text-xs font-extrabold bg-red-600 text-white shadow-sm flex items-center gap-2 transition";
    if (testsPanel) testsPanel.classList.remove('hidden');
    loadTeacherTests(true);
  } else {
    if (dashBtn) dashBtn.className = "px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow-sm flex items-center gap-2 transition";
    if (dashPanel) dashPanel.classList.remove('hidden');
  }
}

let editorUnitId = 1;
let editorSection = 'general';
let editorDraft = null;
let editorMetaDraft = null;
let editorRoleplayIdx = 0;

function initCourseEditor() {
  const sel = document.getElementById('editor-unit-select');
  if (!sel) return;
  if (sel.options.length === 0) {
    sel.innerHTML = UNITS_DATA.map(u => {
      const m = getEffectiveUnitMeta(u.id);
      return `<option value="${u.id}">Unit ${u.id}: ${m.title} (${m.vnTitle || ''})</option>`;
    }).join('');
    sel.value = editorUnitId;
  }
  if (!editorDraft || editorDraft.id !== editorUnitId) {
    loadUnitIntoEditor(parseInt(sel.value) || 1);
  }
}

function loadUnitIntoEditor(unitId) {
  editorUnitId = unitId;
  editorDraft = JSON.parse(JSON.stringify(getActiveUnitContent(unitId)));
  editorDraft.id = unitId;
  if (!editorDraft.vocabTaskTypes) {
    editorDraft.vocabTaskTypes = window.getUnitVocabTaskTypes ? window.getUnitVocabTaskTypes(unitId) : ['matching', 'mc'];
  }
  editorMetaDraft = JSON.parse(JSON.stringify(getEffectiveUnitMeta(unitId)));

  const statusBox = document.getElementById('editor-unit-status');
  if (statusBox) {
    const isCustom = Boolean(customUnitsDB[unitId] || customMetaDB[unitId]);
    statusBox.innerHTML = isCustom
      ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-700 border border-indigo-200"><i class="fa-solid fa-pen"></i> Đã tùy chỉnh</span>`
      : `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500">Bản mặc định</span>`;
  }
  renderEditorForm();
}

function switchEditorSection(sec) {
  editorSection = sec;
  ['general', 'vocab', 'exercises', 'speaking', 'roleplay'].forEach(k => {
    const btn = document.getElementById(`ed-tab-${k}`);
    if (!btn) return;
    if (k === sec) {
      btn.className = "ed-sec-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-sm";
    } else {
      btn.className = "ed-sec-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200";
    }
  });
  renderEditorForm();
}

function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderEditorForm() {
  const box = document.getElementById('editor-form-container');
  if (!box || !editorDraft) return;

  if (editorSection === 'general') {
    box.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Tên bài học (Tiếng Anh)</label>
          <input type="text" value="${escHtml(editorMetaDraft.title)}" oninput="editorMetaDraft.title=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Tên bài học (Tiếng Việt)</label>
          <input type="text" value="${escHtml(editorMetaDraft.vnTitle)}" oninput="editorMetaDraft.vnTitle=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold">
        </div>
        <div class="md:col-span-2">
          <label class="block font-bold text-slate-700 mb-1">Mô tả ngắn trên thẻ bài</label>
          <input type="text" value="${escHtml(editorMetaDraft.desc)}" oninput="editorMetaDraft.desc=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
        </div>
        <div class="md:col-span-2">
          <label class="block font-bold text-slate-700 mb-1">Mẹo phát âm (Trạm 1)</label>
          <input type="text" value="${escHtml(editorDraft.phoneticTip || '')}" oninput="editorDraft.phoneticTip=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
        </div>
        <div class="md:col-span-2">
          <label class="block font-bold text-slate-700 mb-1">Mô tả cấu trúc (Trạm 3)</label>
          <input type="text" value="${escHtml(editorDraft.grammarSubtitle || '')}" oninput="editorDraft.grammarSubtitle=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Công thức Câu hỏi (Trạm 3)</label>
          <input type="text" value="${escHtml(editorDraft.grammarFormulaQ || '')}" oninput="editorDraft.grammarFormulaQ=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Công thức Trả lời (Trạm 3)</label>
          <input type="text" value="${escHtml(editorDraft.grammarFormulaA || '')}" oninput="editorDraft.grammarFormulaA=this.value" class="w-full px-3 py-2 border border-slate-300 rounded-xl">
        </div>
      </div>
    `;
  } else if (editorSection === 'vocab') {
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="text-xs font-bold text-slate-600">Tổng số: ${editorDraft.vocab.length} từ vựng</div>
        <button onclick="editorDraft.vocab.push({word:'new word',ipa:'/.../',vn:'nghĩa tiếng Việt',stress:'NEW',cue:'Phát âm rõ'}); renderEditorForm();" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold">
          <i class="fa-solid fa-plus mr-1"></i> Thêm từ vựng
        </button>
      </div>
      <div class="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        ${editorDraft.vocab.map((v, idx) => `
          <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs">
            <input type="text" value="${escHtml(v.word)}" oninput="editorDraft.vocab[${idx}].word=this.value" placeholder="Từ vựng" class="sm:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg font-bold bg-white">
            <input type="text" value="${escHtml(v.ipa)}" oninput="editorDraft.vocab[${idx}].ipa=this.value" placeholder="IPA" class="sm:col-span-2 px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono bg-white">
            <input type="text" value="${escHtml(v.vn)}" oninput="editorDraft.vocab[${idx}].vn=this.value" placeholder="Nghĩa" class="sm:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
            <input type="text" value="${escHtml(v.cue)}" oninput="editorDraft.vocab[${idx}].cue=this.value" placeholder="Gợi ý phát âm" class="sm:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
            <button onclick="editorDraft.vocab.splice(${idx},1); renderEditorForm();" class="sm:col-span-1 px-2 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg font-bold" title="Xóa từ">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        `).join('')}
      </div>
    `;
  } else if (editorSection === 'exercises') {
    const allTypes = [
      { id: 'matching', name: 'Matching (Nối từ)' },
      { id: 'mc', name: 'Multiple Choice (Trắc nghiệm)' },
      { id: 'note', name: 'Note Completion (Điền ghi chú)' },
      { id: 'tfng', name: 'True / False / Not Given' },
      { id: 'summary', name: 'Summary Completion (Điền đoạn tóm tắt)' }
    ];
    const t1 = editorDraft.vocabTaskTypes[0] || 'matching';
    const t2 = editorDraft.vocabTaskTypes[1] || 'mc';

    box.innerHTML = `
      <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label class="block font-extrabold text-indigo-900 mb-1">Dạng bài tập 1 (Trạm 2)</label>
          <select onchange="editorDraft.vocabTaskTypes[0]=this.value; renderEditorForm();" class="w-full px-3 py-2 border border-indigo-300 rounded-xl font-bold bg-white">
            ${allTypes.map(t => `<option value="${t.id}" ${t.id === t1 ? 'selected' : ''}>${t.name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-extrabold text-indigo-900 mb-1">Dạng bài tập 2 (Trạm 2)</label>
          <select onchange="editorDraft.vocabTaskTypes[1]=this.value; renderEditorForm();" class="w-full px-3 py-2 border border-indigo-300 rounded-xl font-bold bg-white">
            ${allTypes.map(t => `<option value="${t.id}" ${t.id === t2 ? 'selected' : ''}>${t.name}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="space-y-4">
        ${renderEditorExerciseBlock(t1, 1)}
        ${renderEditorExerciseBlock(t2, 2)}
      </div>
    `;
  } else if (editorSection === 'speaking') {
    box.innerHTML = `
      <div class="space-y-4 text-xs">
        <div class="font-extrabold text-slate-800 text-sm">Trạm 3: 3 Mẫu câu giao tiếp (Functional Patterns)</div>
        ${(editorDraft.functional || []).map((f, idx) => `
          <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
            <div class="font-bold text-emerald-700">Mẫu ${idx + 1}</div>
            <input type="text" value="${escHtml(f.prompt)}" oninput="editorDraft.functional[${idx}].prompt=this.value" placeholder="Yêu cầu tiếng Việt" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input type="text" value="${escHtml(f.qModel)}" oninput="editorDraft.functional[${idx}].qModel=this.value" placeholder="Câu hỏi mẫu" class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
              <input type="text" value="${escHtml(f.aModel)}" oninput="editorDraft.functional[${idx}].aModel=this.value" placeholder="Câu trả lời mẫu" class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
            </div>
          </div>
        `).join('')}

        <div class="font-extrabold text-slate-800 text-sm pt-2">Trạm 4A: 3 Câu hỏi phản xạ nhanh (Reflex)</div>
        ${(editorDraft.reflex || []).map((r, idx) => `
          <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input type="text" value="${escHtml(r.q)}" oninput="editorDraft.reflex[${idx}].q=this.value" placeholder="Câu hỏi phản xạ" class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold">
            <input type="text" value="${escHtml(r.frame)}" oninput="editorDraft.reflex[${idx}].frame=this.value" placeholder="Khung gợi ý trả lời" class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
          </div>
        `).join('')}
      </div>
    `;
  } else if (editorSection === 'roleplay') {
    const rps = editorDraft.roleplays || [];
    const rp = rps[editorRoleplayIdx] || rps[0];
    if (!rp) { box.innerHTML = '<div class="text-xs text-slate-400">Chưa có kịch bản Role-Play.</div>'; return; }

    box.innerHTML = `
      <div class="flex flex-wrap gap-2">
        ${rps.map((item, idx) => `
          <button onclick="editorRoleplayIdx=${idx}; renderEditorForm();" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${idx === editorRoleplayIdx ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
            Tình huống ${idx + 1}: ${escHtml(item.partnerName)}
          </button>
        `).join('')}
      </div>
      <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Tên nhân vật</label>
            <input type="text" value="${escHtml(rp.partnerName)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].partnerName=this.value" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-bold">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Giọng đọc (Nam / Nữ)</label>
            <select onchange="editorDraft.roleplays[${editorRoleplayIdx}].gender=this.value; editorDraft.roleplays[${editorRoleplayIdx}].turns.forEach(t=>{if(t.role==='partner')t.gender=this.value;});" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-bold">
              <option value="male" ${rp.partnerGender === 'male' ? 'selected' : ''}>Nam (Male - en-GB)</option>
              <option value="female" ${rp.partnerGender === 'female' ? 'selected' : ''}>Nữ (Female - en-GB)</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Tiêu đề tình huống</label>
            <input type="text" value="${escHtml(rp.title)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].title=this.value" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-bold">
          </div>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Bối cảnh (Context)</label>
          <input type="text" value="${escHtml(rp.context)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].context=this.value" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
        </div>
        <div class="space-y-2 pt-2">
          ${(rp.turns || []).map((t, tIdx) => t.role === 'partner' ? `
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1.5">
              <div class="font-extrabold text-indigo-800">Lượt ${t.step} • Nhân vật nói:</div>
              <input type="text" value="${escHtml(t.text)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].turns[${tIdx}].text=this.value" placeholder="Câu tiếng Anh" class="w-full px-2.5 py-1.5 border border-indigo-200 rounded-lg bg-white font-semibold">
              <input type="text" value="${escHtml(t.vn)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].turns[${tIdx}].vn=this.value" placeholder="Dịch tiếng Việt" class="w-full px-2.5 py-1.5 border border-indigo-200 rounded-lg bg-white">
            </div>
          ` : `
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
              <div class="font-extrabold text-emerald-800">Lượt ${t.step} • Học viên trả lời:</div>
              <input type="text" value="${escHtml(t.promptVN)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].turns[${tIdx}].promptVN=this.value" placeholder="Yêu cầu tiếng Việt" class="w-full px-2.5 py-1.5 border border-emerald-200 rounded-lg bg-white">
              <input type="text" value="${escHtml(t.model)}" oninput="editorDraft.roleplays[${editorRoleplayIdx}].turns[${tIdx}].model=this.value" placeholder="Câu mẫu gợi ý" class="w-full px-2.5 py-1.5 border border-emerald-200 rounded-lg bg-white font-semibold">
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

function renderEditorExerciseBlock(taskType, slotNum) {
  if (taskType === 'matching') {
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
      <div class="font-extrabold text-blue-700">Dạng ${slotNum}: Matching</div>
      ${(editorDraft.matching || []).map((m, i) => `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input type="text" value="${escHtml(m.word)}" oninput="editorDraft.matching[${i}].word=this.value" placeholder="Từ đáp án" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-bold">
          <input type="text" value="${escHtml(m.prompt)}" oninput="editorDraft.matching[${i}].prompt=this.value" placeholder="Mô tả tiếng Anh" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <input type="text" value="${escHtml(m.vn)}" oninput="editorDraft.matching[${i}].vn=this.value" placeholder="Gợi ý tiếng Việt" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
        </div>
      `).join('')}
    </div>`;
  }
  if (taskType === 'mc') {
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
      <div class="font-extrabold text-purple-700">Dạng ${slotNum}: Multiple Choice</div>
      ${(editorDraft.multipleChoice || []).map((mc, i) => `
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
          <input type="text" value="${escHtml(mc.q)}" oninput="editorDraft.multipleChoice[${i}].q=this.value" placeholder="Câu hỏi (dùng _______ cho chỗ trống)" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-semibold">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input type="text" value="${escHtml((mc.options || []).join(', '))}" oninput="editorDraft.multipleChoice[${i}].options=this.value.split(',').map(x=>x.trim()).filter(Boolean)" placeholder="3 lựa chọn cách nhau dấu phẩy" class="px-2.5 py-1.5 border border-slate-300 rounded-lg">
            <input type="text" value="${escHtml(mc.ans)}" oninput="editorDraft.multipleChoice[${i}].ans=this.value" placeholder="Đáp án đúng" class="px-2.5 py-1.5 border border-emerald-300 rounded-lg font-bold text-emerald-700">
          </div>
        </div>
      `).join('')}
    </div>`;
  }
  if (taskType === 'note' && editorDraft.noteCompletion) {
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
      <div class="font-extrabold text-amber-700">Dạng ${slotNum}: Note Completion</div>
      ${(editorDraft.noteCompletion.items || []).map((it, i) => `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input type="text" value="${escHtml(it.text)}" oninput="editorDraft.noteCompletion.items[${i}].text=this.value" placeholder="Nội dung ghi chú" class="sm:col-span-2 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <input type="text" value="${escHtml(it.ans || '')}" oninput="editorDraft.noteCompletion.items[${i}].ans=this.value" placeholder="Đáp án điền vào" class="px-2.5 py-1.5 border border-amber-300 rounded-lg bg-white font-bold">
        </div>
      `).join('')}
    </div>`;
  }
  if (taskType === 'tfng' && editorDraft.tfng) {
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
      <div class="font-extrabold text-emerald-700">Dạng ${slotNum}: True / False / Not Given</div>
      <textarea rows="2" oninput="editorDraft.tfng.passage=this.value" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">${escHtml(editorDraft.tfng.passage)}</textarea>
      ${(editorDraft.tfng.questions || []).map((q, i) => `
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <input type="text" value="${escHtml(q.statement)}" oninput="editorDraft.tfng.questions[${i}].statement=this.value" class="sm:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <select onchange="editorDraft.tfng.questions[${i}].ans=this.value" class="px-2.5 py-1.5 border border-emerald-300 rounded-lg bg-white font-bold">
            ${["True", "False", "Not Given"].map(opt => `<option value="${opt}" ${opt === q.ans ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>
      `).join('')}
    </div>`;
  }
  if (taskType === 'summary' && editorDraft.summary) {
    return `<div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
      <div class="font-extrabold text-rose-700">Dạng ${slotNum}: Summary Completion</div>
      <div>
        <label class="block font-bold text-slate-600 mb-1">Khung từ vựng (cách nhau dấu phẩy)</label>
        <input type="text" value="${escHtml((editorDraft.summary.wordBox || []).join(', '))}" oninput="editorDraft.summary.wordBox=this.value.split(',').map(x=>x.trim()).filter(Boolean)" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-bold">
      </div>
      ${(editorDraft.summary.sentences || []).map((s, i) => `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input type="text" value="${escHtml(s.pre)}" oninput="editorDraft.summary.sentences[${i}].pre=this.value" placeholder="Vế trước chỗ trống" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <input type="text" value="${escHtml(s.ans)}" oninput="editorDraft.summary.sentences[${i}].ans=this.value" placeholder="Đáp án" class="px-2.5 py-1.5 border border-rose-300 rounded-lg bg-white font-bold text-rose-700">
          <input type="text" value="${escHtml(s.post)}" oninput="editorDraft.summary.sentences[${i}].post=this.value" placeholder="Vế sau chỗ trống" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
        </div>
      `).join('')}
    </div>`;
  }
  return '';
}

function saveEditorUnit() {
  if (!editorDraft) return;
  customUnitsDB[editorUnitId] = JSON.parse(JSON.stringify(editorDraft));
  customMetaDB[editorUnitId] = JSON.parse(JSON.stringify(editorMetaDraft));
  localStorage.setItem('a1_custom_units_v1', JSON.stringify(customUnitsDB));
  localStorage.setItem('a1_custom_meta_v1', JSON.stringify(customMetaDB));
  syncConfigToCloud();

  const metaIdx = UNITS_DATA.findIndex(u => u.id === editorUnitId);
  if (metaIdx !== -1) {
    UNITS_DATA[metaIdx] = { ...UNITS_DATA[metaIdx], ...customMetaDB[editorUnitId] };
  }
  loadUnitIntoEditor(editorUnitId);
  renderUnitsGrid();
  alert(`✅ Đã lưu toàn bộ nội dung mới cho Unit ${editorUnitId}! Học viên vào học sẽ thấy ngay nội dung bạn vừa biên tập.`);
}

function resetEditorUnitToDefault() {
  if (!confirm(`Bạn có chắc muốn khôi phục Unit ${editorUnitId} về nội dung mặc định ban đầu?`)) return;
  delete customUnitsDB[editorUnitId];
  delete customMetaDB[editorUnitId];
  localStorage.setItem('a1_custom_units_v1', JSON.stringify(customUnitsDB));
  localStorage.setItem('a1_custom_meta_v1', JSON.stringify(customMetaDB));
  syncConfigToCloud();
  loadUnitIntoEditor(editorUnitId);
  renderUnitsGrid();
  alert(`Đã khôi phục Unit ${editorUnitId} về mặc định.`);
}

function exportCourseEditorJSON() {
  const payload = { customUnitsDB, customMetaDB, exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `A1_Course_Custom_Backup_${new Date().toISOString().substring(0, 10)}.json`;
  a.click();
}

function importCourseEditorJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.customUnitsDB) customUnitsDB = data.customUnitsDB;
      if (data.customMetaDB) customMetaDB = data.customMetaDB;
      localStorage.setItem('a1_custom_units_v1', JSON.stringify(customUnitsDB));
      localStorage.setItem('a1_custom_meta_v1', JSON.stringify(customMetaDB));
      loadUnitIntoEditor(editorUnitId);
      renderUnitsGrid();
      alert("✅ Đã nhập dữ liệu khóa học thành công!");
    } catch (err) {
      alert("File JSON không hợp lệ: " + err.message);
    }
  };
  reader.readAsText(file);
}


// ================= 15. PROGRESS TEST, REVIEW & ANTI-CHEAT MODULE =================
let activeCycleTest = null;
let testTimerInterval = null;
let testTimeRemainingSec = 1800;
let testStartTimestamp = 0;
let testTabViolations = 0;
let testListeningPlays = 0;
let testSpeakingAudios = {};
let testSpeakingRecorder = null;
let testSpeakingChunks = [];
let testSpeakingActiveQId = null;
let testIsActive = false;
let studentTestsDB = [];
let teacherTestsDB = [];
let currentGradingTest = null;

function getReviewDoneMap() {
  const userKey = (currentUser && currentUser.username) ? currentUser.username : 'guest';
  try {
    return JSON.parse(localStorage.getItem(`a1_review_done_${userKey}`) || '{}');
  } catch (e) {
    return {};
  }
}

function markCycleReviewDone(cycleId) {
  const userKey = (currentUser && currentUser.username) ? currentUser.username : 'guest';
  const map = getReviewDoneMap();
  map[cycleId] = true;
  try {
    localStorage.setItem(`a1_review_done_${userKey}`, JSON.stringify(map));
  } catch (e) {}
  renderCyclesRoadmap();
  alert(`✅ Bạn đã hoàn thành phần Review Cycle ${cycleId}! Nút "Bắt đầu Test 30 phút" đã được mở khóa.`);
}

function renderCyclesRoadmap() {
  const grid = document.getElementById('cycles-roadmap-grid');
  if (!grid || !window.A1_CYCLES_DATA) return;
  const doneMap = getReviewDoneMap();

  grid.innerHTML = window.A1_CYCLES_DATA.map(c => {
    const isReviewed = Boolean(doneMap[c.id]);
    const submitted = studentTestsDB.find(t => (t.cycleTitle || '').toLowerCase().includes(`cycle ${c.id}`));
    let statusBadge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-500">Sắp mở</span>`;
    if (!c.comingSoon) {
      if (submitted && submitted.status === 'Approved') {
        statusBadge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700">Đã duyệt: ${submitted.totalScore}/100</span>`;
      } else if (submitted) {
        statusBadge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">Đã nộp • Chờ duyệt</span>`;
      } else if (isReviewed) {
        statusBadge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-700">Đã mở khóa Test</span>`;
      } else {
        statusBadge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-700">Cần Review trước</span>`;
      }
    }

    return `
      <div class="bg-white rounded-2xl border ${c.comingSoon ? 'border-slate-200 opacity-75' : 'border-emerald-200 shadow-sm hover:shadow-md'} p-5 flex flex-col justify-between gap-4 transition">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-gradient-to-r from-green-800 to-red-800 text-white text-[11px] font-extrabold">${c.unitsLabel}</span>
            ${statusBadge}
          </div>
          <h3 class="text-base font-extrabold text-slate-900">${c.title}</h3>
          <p class="text-xs text-slate-500 leading-relaxed">${c.description}</p>
          <div class="text-[11px] text-slate-400 font-mono"><i class="fa-regular fa-clock mr-1"></i> ${c.durationMinutes} phút • File: ${c.reviewFile}</div>
        </div>
        ${c.comingSoon ? `
          <button disabled class="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold cursor-not-allowed">Đang cập nhật</button>
        ` : `
          <div class="flex gap-2">
            <button onclick="openCycleReview(${c.id})" class="flex-1 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold transition">
              <i class="fa-solid fa-book-open mr-1"></i> Review
            </button>
            <button onclick="startCycleTest(${c.id})" ${isReviewed ? '' : 'title="Hãy hoàn thành Review trước!"'} class="flex-1 py-2.5 rounded-xl text-xs font-extrabold transition ${isReviewed ? 'bg-red-600 hover:bg-red-700 text-white shadow' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}">
              <i class="fa-solid ${isReviewed ? 'fa-play' : 'fa-lock'} mr-1"></i> Test 30p
            </button>
          </div>
        `}
      </div>
    `;
  }).join('');
}

let activeReviewCycle = null;
let reviewState = { st1Visited: false, st2Score: 0, st2Max: 8, st3Score: 0, st3Max: 6, recordedIds: {} };
let reviewAudioEl = null;
let reviewRecorder = null;
let reviewChunks = [];
let reviewActiveRecId = null;

function getReviewProgressPct() {
  const st1 = reviewState.st1Visited ? 15 : 0;
  const st2 = reviewState.st2Max > 0 ? Math.round((reviewState.st2Score / reviewState.st2Max) * 30) : 0;
  const st3 = reviewState.st3Max > 0 ? Math.round((reviewState.st3Score / reviewState.st3Max) * 35) : 0;
  const recCount = Object.keys(reviewState.recordedIds || {}).length;
  const totalQ = (activeReviewCycle && activeReviewCycle.reviewLesson) ? activeReviewCycle.reviewLesson.speakingReflex.length : 6;
  const st4 = Math.min(20, Math.round((Math.min(recCount, Math.max(1, Math.ceil(totalQ / 3))) / Math.max(1, Math.ceil(totalQ / 3))) * 20));
  return Math.min(100, st1 + st2 + st3 + st4);
}

function updateReviewProgressUI() {
  const pct = getReviewProgressPct();
  const bar = document.getElementById('rev-progress-bar');
  const txt = document.getElementById('rev-progress-text');
  const btn = document.getElementById('btn-unlock-cycle-test');
  const threshold = (activeReviewCycle && activeReviewCycle.reviewLesson && activeReviewCycle.reviewLesson.unlockThreshold) || 70;
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.innerText = `${pct}% / yêu cầu ≥ ${threshold}%`;
  if (btn) {
    if (pct >= threshold) {
      btn.disabled = false;
      btn.className = "btn-3d px-6 py-3 bg-emerald-600 hover:bg-emerald-700 border-b-4 border-emerald-800 text-white rounded-2xl text-sm font-extrabold shadow-lg transition cursor-pointer";
      btn.innerHTML = `<i class="fa-solid fa-unlock mr-1"></i> Hoàn thành Review (${pct}%) — Mở khóa Test 30 phút`;
    } else {
      btn.disabled = true;
      btn.className = "px-6 py-3 bg-slate-200 text-slate-500 rounded-2xl text-sm font-extrabold cursor-not-allowed";
      btn.innerHTML = `<i class="fa-solid fa-lock mr-1"></i> Đạt ≥ ${threshold}% để mở Test (Hiện tại: ${pct}%)`;
    }
  }
}

function stopReviewAudio() {
  if (reviewAudioEl) {
    try { reviewAudioEl.pause(); reviewAudioEl.currentTime = 0; } catch (e) {}
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  const pBtn = document.getElementById('btn-rev-pause');
  if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-pause mr-1"></i> Tạm dừng`;
}

function switchReviewStation(num) {
  // Tự động dừng audio Trạm 3 khi học viên chuyển sang trạm khác (nhất là Trạm 4)
  if (num !== 3) {
    stopReviewAudio();
  }
  for (let i = 1; i <= 4; i++) {
    const pane = document.getElementById(`rev-st-${i}`);
    const tab = document.getElementById(`rev-tab-${i}`);
    if (pane) pane.classList.toggle('hidden', i !== num);
    if (tab) {
      tab.className = (i === num)
        ? "px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow-sm transition"
        : "px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition";
    }
  }
  if (num === 1) {
    reviewState.st1Visited = true;
    updateReviewProgressUI();
  }
}

function speakReviewWord(word) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'en-US';
  u.rate = 0.8;
  window.speechSynthesis.speak(u);
}

function playReviewListening(rate = 1.0) {
  if (!activeReviewCycle || !activeReviewCycle.reviewLesson) return;
  const lp = activeReviewCycle.reviewLesson.listeningPatterns;
  const pBtn = document.getElementById('btn-rev-pause');
  if (lp.audioFile) {
    if (!reviewAudioEl || reviewAudioEl.dataset.src !== lp.audioFile) {
      stopReviewAudio();
      reviewAudioEl = new Audio(lp.audioFile);
      reviewAudioEl.dataset.src = lp.audioFile;
      reviewAudioEl.onended = () => {
        if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-pause mr-1"></i> Tạm dừng`;
      };
    } else {
      try { reviewAudioEl.currentTime = 0; } catch (e) {}
    }
    reviewAudioEl.playbackRate = rate;
    if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-pause mr-1"></i> Tạm dừng`;
    reviewAudioEl.play().catch(() => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(lp.scriptLines.map(l => l.text).join(' '));
        u.lang = 'en-US'; u.rate = rate === 0.8 ? 0.68 : 0.82; window.speechSynthesis.speak(u);
      }
    });
  }
}

function togglePauseReviewListening() {
  const pBtn = document.getElementById('btn-rev-pause');
  if (reviewAudioEl && !reviewAudioEl.ended) {
    if (reviewAudioEl.paused) {
      reviewAudioEl.play().catch(() => {});
      if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-pause mr-1"></i> Tạm dừng`;
    } else {
      reviewAudioEl.pause();
      if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-play mr-1"></i> Tiếp tục`;
    }
    return;
  }
  if ('speechSynthesis' in window) {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-pause mr-1"></i> Tạm dừng`;
    } else if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      if (pBtn) pBtn.innerHTML = `<i class="fa-solid fa-play mr-1"></i> Tiếp tục`;
    }
  }
}

function toggleReviewScript() {
  const box = document.getElementById('rev-script-box');
  if (box) box.classList.toggle('hidden');
}

function checkReviewStation2() {
  if (!activeReviewCycle || !activeReviewCycle.reviewLesson) return;
  const vp = activeReviewCycle.reviewLesson.vocabPractice;
  let score = 0;
  vp.oddOneOut.forEach(q => {
    const sel = document.querySelector(`input[name="rev-ooo-${q.id}"]:checked`);
    const fb = document.getElementById(`rev-fb-${q.id}`);
    const ok = sel && sel.value === q.ans;
    if (ok) score++;
    if (fb) {
      fb.innerHTML = ok ? `<span class="text-emerald-700 font-bold">✓ Đúng!</span> ${q.explain}` : `<span class="text-rose-600 font-bold">✗ Đáp án: ${q.ans}.</span> ${q.explain}`;
      fb.classList.remove('hidden');
    }
  });
  vp.gapFill.forEach(g => {
    const val = (document.getElementById(`rev-gap-${g.id}`)?.value || '').trim().toLowerCase();
    const fb = document.getElementById(`rev-fb-${g.id}`);
    const ok = val === g.ans.toLowerCase();
    if (ok) score++;
    if (fb) {
      fb.innerHTML = ok ? `<span class="text-emerald-700 font-bold">✓ Đúng!</span> ${g.explain}` : `<span class="text-rose-600 font-bold">✗ Đáp án: ${g.ans}.</span> ${g.explain}`;
      fb.classList.remove('hidden');
    }
  });
  reviewState.st2Score = score;
  reviewState.st2Max = vp.oddOneOut.length + vp.gapFill.length;
  const scEl = document.getElementById('rev-st2-score');
  if (scEl) scEl.innerText = `Điểm Trạm 2: ${score}/${reviewState.st2Max}`;
  updateReviewProgressUI();
}

function checkReviewStation3() {
  if (!activeReviewCycle || !activeReviewCycle.reviewLesson) return;
  const lp = activeReviewCycle.reviewLesson.listeningPatterns;
  let score = 0;
  lp.listeningQuestions.forEach(q => {
    const sel = document.querySelector(`input[name="rev-s3-${q.id}"]:checked`);
    const fb = document.getElementById(`rev-fb-${q.id}`);
    const ok = sel && sel.value === q.ans;
    if (ok) score++;
    if (fb) {
      fb.innerHTML = ok ? `<span class="text-emerald-700 font-bold">✓ Chính xác!</span>` : `<span class="text-rose-600 font-bold">✗ Đáp án đúng: ${q.ans}</span>`;
      fb.classList.remove('hidden');
    }
  });
  const dicts = lp.miniDictation || [];
  dicts.forEach(d => {
    const inp = (document.getElementById(`rev-dict-${d.id}`)?.value || '').trim().toLowerCase();
    const fb = document.getElementById(`rev-fb-${d.id}`);
    const ok = inp === d.ans.toLowerCase();
    if (ok) score++;
    if (fb) {
      fb.innerHTML = ok ? `<span class="text-emerald-700 font-bold">✓ Nghe &amp; viết chính xác: "${d.ans}"</span>` : `<span class="text-rose-600 font-bold">✗ Từ đúng trong audio: "${d.ans}"</span>`;
      fb.classList.remove('hidden');
    }
  });
  reviewState.st3Score = score;
  reviewState.st3Max = lp.listeningQuestions.length + dicts.length;
  const scEl = document.getElementById('rev-st3-score');
  if (scEl) scEl.innerText = `Điểm Trạm 3: ${score}/${reviewState.st3Max}`;
  // Mở khóa nút Xem Script sau khi đã bấm Chấm Trạm 3
  const scriptBtn = document.getElementById('btn-rev-toggle-script');
  if (scriptBtn) scriptBtn.classList.remove('hidden');
  updateReviewProgressUI();
}

async function toggleReviewReflexRec(qId) {
  const btn = document.getElementById(`rev-rec-btn-${qId}`);
  const st = document.getElementById(`rev-rec-st-${qId}`);
  const playEl = document.getElementById(`rev-rec-play-${qId}`);

  if (reviewRecorder && reviewRecorder.state === 'recording' && reviewActiveRecId === qId) {
    reviewRecorder.stop(); return;
  }
  if (reviewRecorder && reviewRecorder.state === 'recording') {
    try { reviewRecorder.stop(); } catch (e) {}
  }
  const stream = await getAudioStream();
  if (!stream) return;

  reviewChunks = [];
  reviewActiveRecId = qId;
  try { reviewRecorder = createCompatibleMediaRecorder(stream); } catch (e) { alert('Lỗi ghi âm: ' + e.message); return; }
  reviewRecorder.ondataavailable = ev => { if (ev.data && ev.data.size > 0) reviewChunks.push(ev.data); };
  reviewRecorder.onstop = () => {
    const blob = buildRecordedAudioBlob(reviewChunks, reviewRecorder);
    if (playEl) { playEl.src = URL.createObjectURL(blob); playEl.classList.remove('hidden'); }
    reviewState.recordedIds[qId] = true;
    if (btn) { btn.className = "px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"; btn.innerHTML = `<i class="fa-solid fa-rotate-right mr-1"></i> Thu lại`; }
    if (st) { st.innerText = "Đã thu âm ✓"; st.className = "text-[11px] font-bold text-emerald-600"; }
    reviewActiveRecId = null;
    updateReviewProgressUI();
  };
  if (btn) { btn.className = "px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-bold recording-pulse"; btn.innerHTML = `<i class="fa-solid fa-stop mr-1"></i> Dừng`; }
  if (st) { st.innerText = "Đang thu âm..."; st.className = "text-[11px] font-bold text-rose-500"; }
  reviewRecorder.start();
}

function openCycleReview(cycleId) {
  const cycle = (window.A1_CYCLES_DATA || []).find(c => c.id === cycleId);
  const panel = document.getElementById('cycle-review-panel');
  if (!cycle || !panel) return;

  if (cycle.reviewLesson) {
    activeReviewCycle = cycle;
    const rl = cycle.reviewLesson;
    reviewState = {
      st1Visited: true,
      st2Score: 0,
      st2Max: rl.vocabPractice.oddOneOut.length + rl.vocabPractice.gapFill.length,
      st3Score: 0,
      st3Max: rl.listeningPatterns.listeningQuestions.length + (rl.listeningPatterns.miniDictation ? rl.listeningPatterns.miniDictation.length : rl.listeningPatterns.patternPrompts.length),
      recordedIds: {}
    };

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-600">Bài học Review 4 Trạm • ${cycle.unitsLabel}</span>
          <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">${cycle.title} — Ôn tập trước khi thi</h3>
        </div>
        <button onclick="stopReviewAudio(); document.getElementById('cycle-review-panel').classList.add('hidden')" class="text-slate-400 hover:text-slate-700 text-xl"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <!-- Progress bar -->
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs font-extrabold">
          <span class="text-slate-700">Tiến độ hoàn thành Review</span>
          <span id="rev-progress-text" class="text-emerald-700">15% / yêu cầu ≥ ${rl.unlockThreshold || 70}%</span>
        </div>
        <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div id="rev-progress-bar" class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300" style="width:15%"></div>
        </div>
      </div>

      <!-- 4 Station Tabs -->
      <div class="flex flex-wrap gap-2">
        <button id="rev-tab-1" onclick="switchReviewStation(1)" class="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow-sm transition">1. Từ khó nhớ &amp; IPA</button>
        <button id="rev-tab-2" onclick="switchReviewStation(2)" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition">2. Bài tập Từ vựng</button>
        <button id="rev-tab-3" onclick="switchReviewStation(3)" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition">3. Nghe &amp; Mẫu câu</button>
        <button id="rev-tab-4" onclick="switchReviewStation(4)" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition">4. Phản xạ nói</button>
      </div>

      <!-- TRẠM 1: TRICKY VOCAB & IPA -->
      <div id="rev-st-1" class="space-y-4">
        <p class="text-xs text-slate-500">Tập trung ôn các từ <strong>khó nhớ hoặc có phát âm đặc biệt</strong> hay nhầm nhất trong ${cycle.unitsLabel}:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${rl.trickyVocab.map(v => `
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-extrabold">${v.unit}</span>
                  <div class="text-base font-extrabold text-slate-900 mt-0.5">${v.word}</div>
                  <div class="text-xs font-mono text-slate-500">${v.ipa}</div>
                </div>
                <button onclick="speakReviewWord('${v.word.replace(/'/g, "\\'")}')" class="w-8 h-8 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 flex items-center justify-center shrink-0" title="Nghe mẫu"><i class="fa-solid fa-volume-high text-xs"></i></button>
              </div>
              <div class="text-xs font-bold text-slate-700">Nghĩa: ${v.vn}</div>
              <div class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">💡 ${v.tip}</div>
            </div>
          `).join('')}
        </div>
        <div class="flex justify-end"><button onclick="switchReviewStation(2)" class="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Sang Trạm 2 →</button></div>
      </div>

      <!-- TRẠM 2: VOCAB PRACTICE -->
      <div id="rev-st-2" class="hidden space-y-4">
        <div class="space-y-2.5">
          <div class="text-xs font-extrabold text-indigo-700">2A. Odd One Out — Chọn 1 từ khác nhóm:</div>
          ${rl.vocabPractice.oddOneOut.map((q, i) => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="flex flex-wrap gap-2">${q.options.map(opt => `<label class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1.5"><input type="radio" name="rev-ooo-${q.id}" value="${opt}"> ${opt}</label>`).join('')}</div>
              <div id="rev-fb-${q.id}" class="hidden text-[11px]"></div>
            </div>
          `).join('')}
        </div>
        <div class="space-y-2.5 pt-2 border-t border-slate-100">
          <div class="text-xs font-extrabold text-indigo-700">2B. Điền từ vào chỗ trống — Word Bank: <span class="text-slate-700">${rl.vocabPractice.wordBank.join(' | ')}</span></div>
          ${rl.vocabPractice.gapFill.map(g => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-800">${g.text}</span>
                <select id="rev-gap-${g.id}" class="sm:w-44 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold"><option value="">— Chọn từ —</option>${rl.vocabPractice.wordBank.map(w => `<option value="${w}">${w}</option>`).join('')}</select>
              </div>
              <div id="rev-fb-${g.id}" class="hidden text-[11px]"></div>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          <span id="rev-st2-score" class="text-xs font-extrabold text-indigo-700">Chưa chấm</span>
          <div class="flex gap-2">
            <button onclick="checkReviewStation2()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">Chấm Trạm 2</button>
            <button onclick="switchReviewStation(3)" class="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Sang Trạm 3 →</button>
          </div>
        </div>
      </div>

      <!-- TRẠM 3: LISTENING FOR DETAILS & MINI DICTATION -->
      <div id="rev-st-3" class="hidden space-y-4">
        <div class="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xs font-extrabold text-blue-900">Listening (Hội thoại Anna &amp; Ben — giọng Anh-Mỹ tự nhiên)</div>
            <div class="text-[11px] text-blue-700">Chuyển sang Trạm khác audio sẽ tự dừng. Script sẽ mở sau khi bấm Chấm bài.</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="playReviewListening(1.0)" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow"><i class="fa-solid fa-play mr-1"></i> Nghe (1.0x)</button>
            <button onclick="playReviewListening(0.8)" class="px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 text-xs font-extrabold"><i class="fa-solid fa-gauge-simple-low mr-1"></i> Nghe chậm (0.8x)</button>
            <button id="btn-rev-pause" onclick="togglePauseReviewListening()" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold"><i class="fa-solid fa-pause mr-1"></i> Tạm dừng</button>
          </div>
        </div>
        <div class="space-y-2">
          <div class="text-xs font-extrabold text-blue-800">3A. Listening for Gist — Nghe nắm ý chính:</div>
          ${rl.listeningPatterns.listeningQuestions.map(q => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="text-xs font-bold text-slate-800">${q.q}</div>
              <div class="flex gap-2">${q.options.map(opt => `<label class="px-3 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1.5"><input type="radio" name="rev-s3-${q.id}" value="${opt}"> ${opt}</label>`).join('')}</div>
              <div id="rev-fb-${q.id}" class="hidden text-[11px]"></div>
            </div>
          `).join('')}
        </div>
        <div class="space-y-2 pt-2 border-t border-slate-100">
          <div class="text-xs font-extrabold text-indigo-700">3B. Listen &amp; Mini Dictation — Nghe kỹ âm &amp; chép đúng 1 từ vựng đã học:</div>
          ${(rl.listeningPatterns.miniDictation || []).map(d => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="text-xs sm:text-sm font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                <span>${d.before}</span>
                <input type="text" id="rev-dict-${d.id}" placeholder="gõ 1 từ..." class="w-32 px-2.5 py-1 bg-white border border-indigo-300 rounded-lg text-xs font-extrabold text-indigo-900 outline-none focus:ring-2 focus:ring-indigo-500">
                <span>${d.after}</span>
                <span class="text-[10px] font-semibold text-slate-400">(${d.hint})</span>
              </div>
              <div id="rev-fb-${d.id}" class="hidden text-[11px]"></div>
            </div>
          `).join('')}
        </div>
        <!-- Nút & Hộp Script chỉ mở sau khi bấm Chấm Trạm 3 -->
        <div class="space-y-2">
          <button id="btn-rev-toggle-script" onclick="toggleReviewScript()" class="hidden px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-extrabold">
            <i class="fa-regular fa-file-lines mr-1"></i> Hiện / Ẩn Script hội thoại để đối chiếu
          </button>
          <div id="rev-script-box" class="hidden p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-1.5">
            ${(rl.listeningPatterns.scriptLines || []).map(l => `<div><strong class="text-indigo-800">${l.speaker}:</strong> ${l.text}</div>`).join('')}
          </div>
        </div>
        <!-- Khung tham khảo nhanh mẫu câu -->
        <div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-[11px] text-emerald-900 space-y-1">
          <div class="font-extrabold"><i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i> Mẫu câu tham khảo nhanh (Units 1–7):</div>
          <div>• <em>Where are you from? → I am from Hanoi.</em></div>
          <div>• <em>What is your brother like? → He is funny and confident.</em></div>
          <div>• <em>What are you wearing? → I am wearing a white T-shirt.</em></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          <span id="rev-st3-score" class="text-xs font-extrabold text-emerald-700">Chưa chấm</span>
          <div class="flex gap-2">
            <button onclick="checkReviewStation3()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Chấm Trạm 3</button>
            <button onclick="switchReviewStation(4)" class="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Sang Trạm 4 →</button>
          </div>
        </div>
      </div>

      <!-- TRẠM 4: SPEAKING REFLEX -->
      <div id="rev-st-4" class="hidden space-y-3">
        <p class="text-xs text-slate-500">Bấm <strong>Nghe</strong> để nghe câu hỏi, sau đó bấm <strong>Ghi âm</strong> tự luyện phản xạ (tối thiểu 2 câu để nhận đủ điểm Trạm 4):</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${rl.speakingReflex.map(q => `
            <div class="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200 space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-extrabold text-amber-800">${q.topic}</span>
                  <div class="text-xs font-extrabold text-slate-900 mt-1">${q.id}. ${q.q}</div>
                </div>
                <button onclick="speakReviewWord('${q.q.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold shrink-0"><i class="fa-solid fa-volume-high mr-1"></i> Nghe</button>
              </div>
              <div class="flex items-center gap-2">
                <button id="rev-rec-btn-${q.id}" onclick="toggleReviewReflexRec(${q.id})" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"><i class="fa-solid fa-microphone mr-1"></i> Ghi âm</button>
                <span id="rev-rec-st-${q.id}" class="text-[11px] text-slate-500">Chưa thu</span>
              </div>
              <audio id="rev-rec-play-${q.id}" controls class="hidden w-full h-8"></audio>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
        <button id="btn-unlock-cycle-test" disabled onclick="markCycleReviewDone(${cycle.id})" class="px-6 py-3 bg-slate-200 text-slate-500 rounded-2xl text-sm font-extrabold cursor-not-allowed">
          <i class="fa-solid fa-lock mr-1"></i> Đạt ≥ ${rl.unlockThreshold || 70}% để mở Test (Hiện tại: 15%)
        </button>
      </div>
    `;
    panel.classList.remove('hidden');
    updateReviewProgressUI();
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (!cycle.reviewSummary) return;
  panel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
      <div>
        <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-600">Ôn tập trước khi thi • ${cycle.unitsLabel}</span>
        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Tổng hợp Review: ${cycle.title}</h3>
      </div>
      <button onclick="document.getElementById('cycle-review-panel').classList.add('hidden')" class="text-slate-400 hover:text-slate-700 text-xl"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${cycle.reviewSummary.map(item => `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-[11px] font-extrabold">${item.unit}</span>
            <span class="text-sm font-extrabold text-slate-900">${item.title}</span>
          </div>
          <div class="flex flex-wrap gap-1.5">${item.vocab.map(w => `<span class="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">${w}</span>`).join('')}</div>
          <div class="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 font-semibold"><i class="fa-solid fa-comment-dots mr-1"></i> ${item.pattern}</div>
        </div>
      `).join('')}
    </div>
    <div class="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-100">
      <button onclick="markCycleReviewDone(${cycle.id})" class="btn-3d px-6 py-3 bg-emerald-600 hover:bg-emerald-700 border-b-4 border-emerald-800 text-white rounded-2xl text-sm font-extrabold shadow-lg transition">
        <i class="fa-solid fa-circle-check mr-1"></i> Tôi đã ôn xong — Mở khóa bài Test 30 phút
      </button>
    </div>
  `;
  panel.classList.remove('hidden');
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getTestDraftKey(cycleId) {
  const u = (currentUser && currentUser.username) ? currentUser.username : 'guest';
  return `a1_test_draft_${u}_c${cycleId}`;
}

function saveTestDraft() {
  if (!activeCycleTest) return;
  const draft = { answers: collectTestAnswers(), timeRemainingSec: testTimeRemainingSec, violations: testTabViolations };
  try {
    localStorage.setItem(getTestDraftKey(activeCycleTest.id), JSON.stringify(draft));
    const el = document.getElementById('test-runner-draft-status');
    if (el) el.innerText = `Đã tự lưu nháp lúc ${new Date().toLocaleTimeString()}`;
  } catch (e) {}
}

function requestTestFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
}

function handleTestVisibilityOrBlur() {
  if (!testIsActive || !activeCycleTest) return;
  if (document.hidden || !document.hasFocus()) {
    testTabViolations++;
    const cntEl = document.getElementById('test-violation-count');
    if (cntEl) cntEl.innerText = testTabViolations;
    const warnBox = document.getElementById('test-cheat-warning');
    const warnTxt = document.getElementById('test-cheat-warning-text');
    const maxV = activeCycleTest.maxViolations || 3;
    if (warnBox && warnTxt) {
      warnTxt.innerText = `Cảnh báo (${testTabViolations}/${maxV}): Phát hiện bạn rời khỏi màn hình thi! Nếu vi phạm ${maxV} lần hệ thống sẽ tự động thu bài.`;
      warnBox.classList.remove('hidden');
    }
    saveTestDraft();
    if (testTabViolations >= maxV) {
      alert(`⛔ Bạn đã rời khỏi màn hình thi ${testTabViolations} lần. Hệ thống sẽ tự động nộp bài ngay bây giờ!`);
      submitCycleTest(true);
    }
  }
}

document.addEventListener('visibilitychange', handleTestVisibilityOrBlur);
window.addEventListener('blur', () => {
  if (testIsActive) setTimeout(() => { if (!document.hasFocus() && testIsActive) handleTestVisibilityOrBlur(); }, 300);
});

// Chặn copy / cut / paste / chuột phải trong vùng thi
['copy', 'cut', 'paste', 'contextmenu'].forEach(evtName => {
  document.addEventListener(evtName, (e) => {
    if (!testIsActive) return;
    const runner = document.getElementById('view-test-runner');
    if (runner && runner.contains(e.target)) {
      if (evtName === 'paste' && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) {
        e.preventDefault();
        alert('Không được phép dán (Paste) nội dung trong khi làm bài thi!');
      } else if (evtName !== 'paste') {
        e.preventDefault();
      }
    }
  });
});

function startCycleTest(cycleId) {
  const doneMap = getReviewDoneMap();
  if (!doneMap[cycleId]) {
    alert('Bạn cần hoàn thành mục Review của Cycle này trước khi vào làm bài Test 30 phút!');
    openCycleReview(cycleId);
    return;
  }
  const cycle = (window.A1_CYCLES_DATA || []).find(c => c.id === cycleId);
  if (!cycle || cycle.comingSoon) return;

  if (!confirm(`Bắt đầu ${cycle.title} (${cycle.durationMinutes} phút)?\n\nLưu ý:\n• Đồng hồ đếm ngược 30 phút, hết giờ tự nộp.\n• Không chuyển tab / mở ứng dụng khác (vi phạm 3 lần tự thu bài).\n• Không copy / paste nội dung đề.`)) {
    return;
  }

  activeCycleTest = cycle;
  testTimeRemainingSec = (cycle.durationMinutes || 30) * 60;
  testStartTimestamp = Date.now();
  testTabViolations = 0;
  testListeningPlays = 0;
  testSpeakingAudios = {};
  testIsActive = true;

  // Khôi phục bản nháp nếu có
  let savedDraft = null;
  try { savedDraft = JSON.parse(localStorage.getItem(getTestDraftKey(cycleId)) || 'null'); } catch (e) {}
  if (savedDraft && savedDraft.timeRemainingSec > 30) {
    testTimeRemainingSec = savedDraft.timeRemainingSec;
    testTabViolations = savedDraft.violations || 0;
  }

  document.getElementById('test-runner-title').innerText = `${cycle.title} (${cycle.unitsLabel})`;
  document.getElementById('test-violation-count').innerText = testTabViolations;
  document.getElementById('test-cheat-warning').classList.add('hidden');
  renderTestRunnerBody(cycle, savedDraft ? savedDraft.answers : null);
  navigate('test-runner');
  requestTestFullscreen();
  startTestTimer();
}

function startTestTimer() {
  clearInterval(testTimerInterval);
  const updateDisplay = () => {
    const m = String(Math.floor(testTimeRemainingSec / 60)).padStart(2, '0');
    const s = String(testTimeRemainingSec % 60).padStart(2, '0');
    const disp = document.getElementById('test-timer-display');
    const box = document.getElementById('test-timer-box');
    if (disp) disp.innerText = `${m}:${s}`;
    if (box) {
      box.className = testTimeRemainingSec <= 300
        ? "px-3.5 py-1.5 rounded-xl bg-rose-600 text-white font-mono text-sm sm:text-base font-black shadow animate-pulse"
        : "px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-mono text-sm sm:text-base font-black shadow";
    }
  };
  updateDisplay();
  testTimerInterval = setInterval(() => {
    if (!testIsActive) { clearInterval(testTimerInterval); return; }
    testTimeRemainingSec--;
    updateDisplay();
    if (testTimeRemainingSec % 15 === 0) saveTestDraft();
    if (testTimeRemainingSec <= 0) {
      clearInterval(testTimerInterval);
      alert('⏰ Đã hết 30 phút! Hệ thống tự động nộp bài của bạn.');
      submitCycleTest(true);
    }
  }, 1000);
}

function renderGenericTestTasks(tasks, savedMap) {
  const sm = savedMap || {};
  return tasks.map(t => {
    const val = sm[t.id] || '';
    if (t.type === 'radio') {
      return `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="text-xs sm:text-sm font-bold text-slate-800">${t.label}</div>
          <div class="flex flex-wrap gap-2">
            ${t.options.map(opt => `
              <label class="px-3.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1.5 hover:border-indigo-400">
                <input type="radio" name="t-gen-${t.id}" value="${opt}" onchange="saveTestDraft()" ${val === opt ? 'checked' : ''}> ${opt}
              </label>
            `).join('')}
          </div>
        </div>`;
    }
    if (t.type === 'select') {
      return `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="text-xs sm:text-sm font-bold text-slate-800">${t.label}</div>
          <select id="t-gen-${t.id}" onchange="saveTestDraft()" class="sm:w-64 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="">— Chọn đáp án —</option>
            ${t.options.map(opt => `<option value="${opt}" ${val === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>`;
    }
    return `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
        <label class="block text-xs sm:text-sm font-bold text-slate-800">${t.label}</label>
        <input type="text" id="t-gen-${t.id}" oninput="saveTestDraft()" value="${val}" placeholder="${t.placeholder || 'Nhập đáp án...'}" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500 select-text">
      </div>`;
  }).join('');
}

function renderTestRunnerBody(cycle, draftAnswers) {
  const body = document.getElementById('test-runner-body');
  if (!body) return;
  const da = draftAnswers || { listening: {}, matching: {}, choices: {}, notes: {}, tf: {}, writing: {}, tasks: {} };

  if (Array.isArray(cycle.listening.tasks)) {
    const tMap = da.tasks || {};
    body.innerHTML = `
      <!-- PART 1: LISTENING -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">${cycle.listening.title}</h3>
            <p class="text-xs text-slate-500 mt-0.5">${cycle.listening.instruction}</p>
          </div>
          <button id="btn-play-test-listening" onclick="playTestListeningAudio()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow flex items-center gap-2 transition">
            <i class="fa-solid fa-headphones"></i> Nghe hội thoại (<span id="test-listen-plays">0</span>/${cycle.listening.maxPlays})
          </button>
        </div>
        ${cycle.listening.wordBank ? `<div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs"><span class="font-extrabold text-blue-900 mr-2">Word Bank:</span>${cycle.listening.wordBank.map(w => `<span class="inline-block px-2.5 py-0.5 mr-1.5 mb-1 rounded-lg bg-white border border-blue-200 font-bold text-slate-700">${w}</span>`).join('')}</div>` : ''}
        <div class="space-y-2.5">${renderGenericTestTasks(cycle.listening.tasks, tMap)}</div>
      </div>

      <!-- PART 2: VOCAB & GRAMMAR -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div class="border-b border-slate-100 pb-3">
          <h3 class="text-base font-extrabold text-slate-900">${cycle.vocabGrammar.title}</h3>
        </div>
        ${cycle.vocabGrammar.wordBank ? `<div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs"><span class="font-extrabold text-indigo-900 mr-2">Word Bank:</span>${cycle.vocabGrammar.wordBank.map(w => `<span class="inline-block px-2.5 py-0.5 mr-1.5 mb-1 rounded-lg bg-white border border-indigo-200 font-bold text-slate-700">${w}</span>`).join('')}</div>` : ''}
        <div class="space-y-2.5">${renderGenericTestTasks(cycle.vocabGrammar.tasks, tMap)}</div>
      </div>

      <!-- PART 3: READING -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div class="border-b border-slate-100 pb-3">
          <h3 class="text-base font-extrabold text-slate-900">${cycle.reading.title}</h3>
        </div>
        <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-slate-800 leading-relaxed font-medium">${cycle.reading.passage}</div>
        <div class="space-y-2.5">${renderGenericTestTasks(cycle.reading.tasks, tMap)}</div>
      </div>

      <!-- PART 4: WRITING -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        <div class="border-b border-slate-100 pb-3">
          <h3 class="text-base font-extrabold text-slate-900">${cycle.writing.title}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${cycle.writing.instruction}</p>
        </div>
        <div class="space-y-3">
          ${cycle.writing.prompts.map((p, i) => `
            <div class="space-y-1">
              <label class="block text-xs sm:text-sm font-extrabold text-slate-800">${i + 1}. ${p.q}</label>
              <textarea id="t-write-${p.id}" oninput="saveTestDraft()" rows="2" placeholder="${p.placeholder}" class="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 select-text">${(da.writing && da.writing[p.id]) || ''}</textarea>
            </div>`).join('')}
        </div>
      </div>

      <!-- PART 5: SPEAKING -->
      <div class="bg-white rounded-2xl border-2 border-amber-300 shadow-sm p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4">
          <div class="w-14 h-14 rounded-full overflow-hidden ring-2 ring-amber-400 shrink-0 bg-[#fdf3d7]">
            <img src="mr_henry_christmas.jpg" alt="Mr Henry" class="w-full h-full object-cover object-top">
          </div>
          <div>
            <h3 class="text-base font-extrabold text-slate-900">${cycle.speaking.title}</h3>
            <p class="text-xs text-slate-500 mt-0.5">${cycle.speaking.instruction}</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${cycle.speaking.questions.map(q => `
            <div class="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200 space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-extrabold text-amber-800">${q.topic}</span>
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900 mt-1">${q.id}. ${q.q}</div>
                </div>
                <button onclick="speakTestQuestion(${q.id})" class="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shrink-0"><i class="fa-solid fa-volume-high mr-1"></i> Nghe</button>
              </div>
              <div class="flex items-center gap-2">
                <button id="btn-test-rec-${q.id}" onclick="toggleTestSpeakingRec(${q.id})" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 transition"><i class="fa-solid fa-microphone"></i> Ghi âm trả lời</button>
                <span id="test-rec-status-${q.id}" class="text-[11px] font-semibold text-slate-500">Chưa ghi âm</span>
              </div>
              <audio id="test-rec-play-${q.id}" controls class="hidden w-full h-8"></audio>
            </div>`).join('')}
        </div>
      </div>
    `;
    return;
  }

  body.innerHTML = `
    <!-- PART 1: LISTENING -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 class="text-base font-extrabold text-slate-900">${cycle.listening.title}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${cycle.listening.instruction}</p>
        </div>
        <button id="btn-play-test-listening" onclick="playTestListeningAudio()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow flex items-center gap-2 transition">
          <i class="fa-solid fa-headphones"></i> Nghe hội thoại (<span id="test-listen-plays">0</span>/${cycle.listening.maxPlays})
        </button>
      </div>
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs">
        <span class="font-extrabold text-blue-900 mr-2">Word Bank:</span>
        ${cycle.listening.wordBank.map(w => `<span class="inline-block px-2.5 py-0.5 mr-1.5 mb-1 rounded-lg bg-white border border-blue-200 font-bold text-slate-700">${w}</span>`).join('')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${cycle.listening.items.map(it => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label class="block text-xs font-bold text-slate-700">${it.label}</label>
            <select id="t-listen-${it.id}" onchange="saveTestDraft()" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">— Chọn từ —</option>
              ${cycle.listening.wordBank.map(w => `<option value="${w}" ${da.listening && da.listening[it.id] === w ? 'selected' : ''}>${w}</option>`).join('')}
            </select>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- PART 2: VOCAB & GRAMMAR -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
      <div class="border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-900">${cycle.vocabGrammar.title}</h3>
      </div>
      <div class="space-y-2.5">
        <div class="text-xs font-extrabold text-indigo-700">${cycle.vocabGrammar.matchingInstruction}</div>
        ${cycle.vocabGrammar.matching.map(m => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="text-sm font-extrabold text-slate-900">${m.word} <span class="text-[11px] font-bold text-slate-400">(${m.unit})</span></div>
            <select id="t-match-${m.id}" onchange="saveTestDraft()" class="sm:w-64 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold outline-none">
              <option value="">— Chọn nghĩa —</option>
              ${cycle.vocabGrammar.matchingOptions.map(opt => `<option value="${opt}" ${da.matching && da.matching[m.id] === opt ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
        `).join('')}
      </div>
      <div class="space-y-2.5 pt-2 border-t border-slate-100">
        <div class="text-xs font-extrabold text-indigo-700">${cycle.vocabGrammar.choiceInstruction}</div>
        ${cycle.vocabGrammar.choices.map((c, idx) => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="text-xs sm:text-sm font-bold text-slate-800">${idx + 1}. ${c.q}</div>
            <div class="flex flex-wrap gap-2">
              ${c.options.map(opt => `
                <label class="px-3.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1.5 hover:border-indigo-400">
                  <input type="radio" name="t-choice-${c.id}" value="${opt}" onchange="saveTestDraft()" ${da.choices && da.choices[c.id] === opt ? 'checked' : ''}> ${opt}
                </label>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- PART 3: READING -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
      <div class="border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-900">${cycle.reading.title}</h3>
      </div>
      <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-slate-800 leading-relaxed font-medium">
        ${cycle.reading.passage}
      </div>
      <div class="space-y-2.5">
        <div class="text-xs font-extrabold text-emerald-700">${cycle.reading.noteInstruction}</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${cycle.reading.notes.map(n => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <label class="block text-xs font-bold text-slate-700">${n.label}</label>
              <input type="text" id="t-note-${n.id}" oninput="saveTestDraft()" value="${(da.notes && da.notes[n.id]) || ''}" placeholder="Điền 1 từ..." class="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500">
            </div>
          `).join('')}
        </div>
      </div>
      <div class="space-y-2.5 pt-2 border-t border-slate-100">
        <div class="text-xs font-extrabold text-emerald-700">${cycle.reading.tfInstruction}</div>
        ${cycle.reading.tf.map(q => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span class="text-xs sm:text-sm font-bold text-slate-800">${q.statement}</span>
            <div class="flex gap-2 shrink-0">
              ${['True', 'False'].map(v => `
                <label class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer flex items-center gap-1.5">
                  <input type="radio" name="t-tf-${q.id}" value="${v}" onchange="saveTestDraft()" ${da.tf && da.tf[q.id] === v ? 'checked' : ''}> ${v}
                </label>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- PART 4: WRITING -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
      <div class="border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-900">${cycle.writing.title}</h3>
        <p class="text-xs text-slate-500 mt-0.5">${cycle.writing.instruction}</p>
      </div>
      <div class="space-y-3">
        ${cycle.writing.prompts.map((p, i) => `
          <div class="space-y-1">
            <label class="block text-xs sm:text-sm font-extrabold text-slate-800">${i + 1}. ${p.q}</label>
            <textarea id="t-write-${p.id}" oninput="saveTestDraft()" rows="2" placeholder="${p.placeholder}" class="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 select-text">${(da.writing && da.writing[p.id]) || ''}</textarea>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- PART 5: SPEAKING (MR. HENRY ASKS ALOUD) -->
    <div class="bg-white rounded-2xl border-2 border-amber-300 shadow-sm p-5 sm:p-6 space-y-4">
      <div class="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4">
        <div class="w-14 h-14 rounded-full overflow-hidden ring-2 ring-amber-400 shrink-0 bg-[#fdf3d7]">
          <img src="mr_henry_christmas.jpg" alt="Mr Henry" class="w-full h-full object-cover object-top">
        </div>
        <div>
          <h3 class="text-base font-extrabold text-slate-900">${cycle.speaking.title}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${cycle.speaking.instruction}</p>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${cycle.speaking.questions.map(q => `
          <div class="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200 space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-extrabold text-amber-800">${q.topic}</span>
                <div class="text-xs sm:text-sm font-extrabold text-slate-900 mt-1">${q.id}. ${q.q}</div>
              </div>
              <button onclick="speakTestQuestion(${q.id})" class="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shrink-0" title="Mr. Henry đọc câu hỏi">
                <i class="fa-solid fa-volume-high mr-1"></i> Nghe
              </button>
            </div>
            <div class="flex items-center gap-2">
              <button id="btn-test-rec-${q.id}" onclick="toggleTestSpeakingRec(${q.id})" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 transition">
                <i class="fa-solid fa-microphone"></i> Ghi âm trả lời
              </button>
              <span id="test-rec-status-${q.id}" class="text-[11px] font-semibold text-slate-500">Chưa ghi âm</span>
            </div>
            <audio id="test-rec-play-${q.id}" controls class="hidden w-full h-8"></audio>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

let activeTestListeningAudioEl = null;

function playTestListeningAudio() {
  if (!activeCycleTest) return;
  const maxP = activeCycleTest.listening.maxPlays || 2;
  if (testListeningPlays >= maxP) {
    alert(`Bạn đã nghe đủ tối đa ${maxP} lần cho phần Listening!`);
    return;
  }

  const fallbackTTS = () => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt không hỗ trợ phát âm thanh.');
      return;
    }
    window.speechSynthesis.cancel();
    const lines = activeCycleTest.listening.scriptLines || [];
    let idx = 0;
    const speakNext = () => {
      if (idx >= lines.length) return;
      const line = lines[idx++];
      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = 'en-US';
      u.rate = 0.85;
      u.pitch = (line.speaker === 'B') ? 0.92 : 1.08;
      u.onend = () => setTimeout(speakNext, 280);
      window.speechSynthesis.speak(u);
    };
    speakNext();
  };

  testListeningPlays++;
  const cntEl = document.getElementById('test-listen-plays');
  if (cntEl) cntEl.innerText = testListeningPlays;

  if (activeCycleTest.listening.audioFile) {
    if (activeTestListeningAudioEl) {
      try { activeTestListeningAudioEl.pause(); activeTestListeningAudioEl.currentTime = 0; } catch (e) {}
    }
    activeTestListeningAudioEl = new Audio(activeCycleTest.listening.audioFile);
    activeTestListeningAudioEl.play().catch(() => {
      fallbackTTS();
    });
    return;
  }
  fallbackTTS();
}

function speakTestQuestion(qId) {
  if (!activeCycleTest || !('speechSynthesis' in window)) return;
  const q = activeCycleTest.speaking.questions.find(x => x.id === qId);
  if (!q) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(q.q);
  u.lang = 'en-US';
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

async function toggleTestSpeakingRec(qId) {
  const btn = document.getElementById(`btn-test-rec-${qId}`);
  const st = document.getElementById(`test-rec-status-${qId}`);
  const playEl = document.getElementById(`test-rec-play-${qId}`);

  if (testSpeakingRecorder && testSpeakingRecorder.state === 'recording' && testSpeakingActiveQId === qId) {
    testSpeakingRecorder.stop();
    return;
  }
  if (testSpeakingRecorder && testSpeakingRecorder.state === 'recording') {
    try { testSpeakingRecorder.stop(); } catch (e) {}
  }

  const stream = await getAudioStream();
  if (!stream) return;

  testSpeakingChunks = [];
  testSpeakingActiveQId = qId;
  try {
    testSpeakingRecorder = createCompatibleMediaRecorder(stream);
  } catch (e) {
    alert('Lỗi ghi âm: ' + e.message);
    return;
  }

  testSpeakingRecorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) testSpeakingChunks.push(ev.data);
  };
  testSpeakingRecorder.onstop = () => {
    const blob = buildRecordedAudioBlob(testSpeakingChunks, testSpeakingRecorder);
    if (playEl) {
      playEl.src = URL.createObjectURL(blob);
      playEl.classList.remove('hidden');
    }
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = () => {
      testSpeakingAudios[qId] = reader.result;
    };
    if (btn) {
      btn.className = "px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition";
      btn.innerHTML = `<i class="fa-solid fa-rotate-right"></i> Thu lại`;
    }
    if (st) {
      st.innerText = "Đã ghi âm xong ✓";
      st.className = "text-[11px] font-bold text-emerald-600";
    }
    testSpeakingActiveQId = null;
  };

  if (btn) {
    btn.className = "px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 recording-pulse";
    btn.innerHTML = `<i class="fa-solid fa-stop"></i> Dừng ghi âm`;
  }
  if (st) {
    st.innerText = "Đang ghi âm...";
    st.className = "text-[11px] font-bold text-rose-500";
  }
  testSpeakingRecorder.start();
}

function collectTestAnswers() {
  const out = { listening: {}, matching: {}, choices: {}, notes: {}, tf: {}, writing: {}, tasks: {} };
  if (!activeCycleTest) return out;
  if (Array.isArray(activeCycleTest.listening.tasks)) {
    const allTasks = [
      ...(activeCycleTest.listening.tasks || []),
      ...(activeCycleTest.vocabGrammar.tasks || []),
      ...(activeCycleTest.reading.tasks || [])
    ];
    allTasks.forEach(t => {
      if (t.type === 'radio') {
        const sel = document.querySelector(`input[name="t-gen-${t.id}"]:checked`);
        out.tasks[t.id] = sel ? sel.value : '';
      } else {
        out.tasks[t.id] = (document.getElementById(`t-gen-${t.id}`)?.value || '').trim();
      }
    });
    activeCycleTest.writing.prompts.forEach(p => { out.writing[p.id] = (document.getElementById(`t-write-${p.id}`)?.value || '').trim(); });
    return out;
  }
  activeCycleTest.listening.items.forEach(i => { out.listening[i.id] = document.getElementById(`t-listen-${i.id}`)?.value || ''; });
  activeCycleTest.vocabGrammar.matching.forEach(m => { out.matching[m.id] = document.getElementById(`t-match-${m.id}`)?.value || ''; });
  activeCycleTest.vocabGrammar.choices.forEach(c => {
    const sel = document.querySelector(`input[name="t-choice-${c.id}"]:checked`);
    out.choices[c.id] = sel ? sel.value : '';
  });
  activeCycleTest.reading.notes.forEach(n => { out.notes[n.id] = (document.getElementById(`t-note-${n.id}`)?.value || '').trim(); });
  activeCycleTest.reading.tf.forEach(q => {
    const sel = document.querySelector(`input[name="t-tf-${q.id}"]:checked`);
    out.tf[q.id] = sel ? sel.value : '';
  });
  activeCycleTest.writing.prompts.forEach(p => { out.writing[p.id] = (document.getElementById(`t-write-${p.id}`)?.value || '').trim(); });
  return out;
}

function scoreGenericTaskList(tasks, savedMap) {
  let total = 0;
  const sm = savedMap || {};
  (tasks || []).forEach(t => {
    const given = String(sm[t.id] || '').trim().toLowerCase();
    if (!given) return;
    const expected = Array.isArray(t.ans) ? t.ans.map(a => String(a).trim().toLowerCase()) : [String(t.ans).trim().toLowerCase()];
    if (expected.includes(given)) total += (Number(t.points) || 2);
  });
  return total;
}

function autoGradeCycleTest(cycle, answers) {
  if (Array.isArray(cycle.listening.tasks)) {
    return {
      lScore: scoreGenericTaskList(cycle.listening.tasks, answers.tasks),
      vgScore: scoreGenericTaskList(cycle.vocabGrammar.tasks, answers.tasks),
      rScore: scoreGenericTaskList(cycle.reading.tasks, answers.tasks)
    };
  }
  let lScore = 0, vgScore = 0, rScore = 0;
  cycle.listening.items.forEach(i => {
    if ((answers.listening[i.id] || '').trim().toLowerCase() === i.ans.toLowerCase()) lScore += 4;
  });
  cycle.vocabGrammar.matching.forEach(m => {
    if ((answers.matching[m.id] || '').trim().toLowerCase() === m.ans.toLowerCase()) vgScore += 2;
  });
  cycle.vocabGrammar.choices.forEach(c => {
    if ((answers.choices[c.id] || '').trim().toLowerCase() === c.ans.toLowerCase()) vgScore += 2;
  });
  cycle.reading.notes.forEach(n => {
    if ((answers.notes[n.id] || '').trim().toLowerCase() === n.ans.toLowerCase()) rScore += 4;
  });
  cycle.reading.tf.forEach(q => {
    if ((answers.tf[q.id] || '').trim().toLowerCase() === q.ans.toLowerCase()) rScore += 4;
  });
  return { lScore, vgScore, rScore };
}

function buildAutoDraftFeedback(scores) {
  const lines = [];
  if (scores.lScore >= 16) lines.push('• Listening: Nghe tốt các từ khóa cơ bản.');
  else lines.push('• Listening: Cần nghe lại chậm và chú ý từ khóa chính khi điền thông tin.');
  if (scores.vgScore >= 16) lines.push('• Vocab & Grammar: Nhớ tốt từ vựng Units 1–7 và dùng đúng mẫu câu cơ bản.');
  else lines.push('• Vocab & Grammar: Cần ôn lại từ vựng và cấu trúc trọng tâm của Cycle 1.');
  if (scores.rScore >= 16) lines.push('• Reading: Đọc hiểu tốt, xác định thông tin chính xác.');
  else lines.push('• Reading: Cần đọc kỹ lại đoạn văn chứa chi tiết trang phục, tính cách.');
  lines.push('• Writing & Speaking: (Giáo viên bổ sung nhận xét sau khi xem bài viết và nghe ghi âm)');
  return lines.join('\n');
}

async function submitCycleTest(isAuto = false) {
  if (!activeCycleTest) return;
  if (testSpeakingRecorder && testSpeakingRecorder.state === 'recording') {
    try { testSpeakingRecorder.stop(); } catch (e) {}
  }
  const answers = collectTestAnswers();
  if (!isAuto) {
    const recCount = Object.keys(testSpeakingAudios).length;
    if (!confirm(`Xác nhận nộp bài ${activeCycleTest.title}?\n• Số câu Speaking đã ghi âm: ${recCount}/${activeCycleTest.speaking.questions.length}\n(Sau khi nộp không thể làm lại lượt này).`)) {
      return;
    }
  }

  testIsActive = false;
  clearInterval(testTimerInterval);
  const submitBtn = document.getElementById('btn-submit-cycle-test');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu bài & Folder Drive...'; }

  try {
    const scores = autoGradeCycleTest(activeCycleTest, answers);
    const durationUsedSec = Math.max(1, Math.round((Date.now() - testStartTimestamp) / 1000));
    const draftFeedback = buildAutoDraftFeedback(scores);
    const payload = {
      action: 'submitTest',
      id: 'test_' + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      cycleId: activeCycleTest.id,
      cycleTitle: activeCycleTest.title,
      studentUsername: currentUser ? (currentUser.username || '') : '',
      studentName: currentUser ? currentUser.name : 'Ẩn danh',
      className: currentUser ? currentUser.className : 'Chưa phân lớp',
      durationUsedSec,
      tabViolations: testTabViolations,
      listeningScore: scores.lScore,
      vocabGrammarScore: scores.vgScore,
      readingScore: scores.rScore,
      answers,
      speakingAudios: testSpeakingAudios,
      draftFeedback
    };

    const url = getCloudUrl();
    const res = await syncToGoogleCloud(payload, url);
    if (!res.ok) {
      // Fallback gửi lại không kèm audio để giáo viên vẫn nhận được điểm & bài viết
      const { speakingAudios, ...noAudioPayload } = payload;
      await syncToGoogleCloud(noAudioPayload, url);
      alert('⚠️ Đã nộp điểm và bài viết thành công (file thu âm nặng nên chưa tải đủ). Giáo viên sẽ kiểm tra sớm!');
    } else {
      alert(`✅ Đã nộp bài ${activeCycleTest.title} thành công!\n• Điểm tự chấm: Listening ${scores.lScore}/20 | Vocab & Grammar ${scores.vgScore}/20 | Reading ${scores.rScore}/20.\n• Bài nói đã lưu vào Folder Google Drive riêng của bạn.\n• Kết quả tổng & nhận xét sẽ hiển thị trong mục "Hồ sơ & Feedback" sau khi Mr. Henry duyệt.`);
    }
    try { localStorage.removeItem(getTestDraftKey(activeCycleTest.id)); } catch (e) {}
    if (document.fullscreenElement && document.exitFullscreen) { document.exitFullscreen().catch(() => {}); }
    activeCycleTest = null;
    await fetchStudentTests(true);
    navigate('profile');
  } finally {
    if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Nộp bài Test 30 phút'; }
  }
}

async function fetchStudentTests(silent = true) {
  const url = getCloudUrl();
  if (!url || !studentSession || !studentSession.username) return;
  const res = await syncToGoogleCloud({
    action: 'studentGetTests',
    username: studentSession.username,
    password: studentSession.password
  }, url);
  if (res.ok && res.data && res.data.status === 'success') {
    studentTestsDB = Array.isArray(res.data.tests) ? res.data.tests : [];
    renderStudentTestsList();
    if (currentView === 'tests') renderCyclesRoadmap();
  } else if (!silent) {
    alert('Không thể tải kết quả Test.');
  }
}

function renderStudentTestsList() {
  const box = document.getElementById('profile-tests-list');
  if (!box) return;
  if (!studentTestsDB.length) {
    box.innerHTML = `<div class="text-center py-6 text-slate-400 text-xs">Bạn chưa nộp bài Test lộ trình nào.</div>`;
    return;
  }
  box.innerHTML = studentTestsDB.map(t => {
    const approved = t.status === 'Approved';
    return `
      <div class="p-4 rounded-2xl border ${approved ? 'border-emerald-200 bg-emerald-50/40' : 'border-amber-200 bg-amber-50/30'} space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-lg bg-red-100 text-red-700 text-xs font-extrabold">${t.cycleTitle}</span>
            <span class="text-xs font-bold text-slate-700">L: ${t.listeningScore}/20 • V&amp;G: ${t.vocabGrammarScore}/20 • R: ${t.readingScore}/20</span>
            ${approved ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">Tổng: ${t.totalScore}/100</span>` : `<span class="px-2 py-0.5 rounded-lg bg-amber-200 text-amber-900 text-[11px] font-bold">Chờ giáo viên duyệt</span>`}
          </div>
          <span class="text-[11px] text-slate-400 font-mono">${t.timestamp || ''}</span>
        </div>
        ${approved ? `
          <div class="pt-2 border-t border-emerald-200/70 text-xs space-y-1">
            <div class="font-bold text-emerald-900">Writing: ${t.writingScore}/10 • Speaking: ${t.speakingScore}/30</div>
            <div class="whitespace-pre-line text-slate-800 bg-white/80 p-3 rounded-xl border border-emerald-200">${t.teacherFeedback || 'Làm bài rất tốt!'}</div>
          </div>
        ` : `<div class="text-xs text-slate-500">Mr. Henry đang chấm phần Writing &amp; Speaking trước khi gửi nhận xét đầy đủ.</div>`}
      </div>
    `;
  }).join('');
}

async function loadTeacherTests(silent = false) {
  const tbody = document.getElementById('teacher-tests-tbody');
  if (!tbody || !teacherSession) return;
  tbody.innerHTML = `<tr><td colspan="7" class="p-6 text-center text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-1"></i> Đang tải bài Test...</td></tr>`;
  const res = await syncToGoogleCloud({
    action: 'teacherGetTests',
    teacherUser: teacherSession.username,
    teacherPass: teacherSession.password
  }, getCloudUrl());

  if (!res.ok || !res.data || res.data.status !== 'success') {
    tbody.innerHTML = `<tr><td colspan="7" class="p-6 text-center text-rose-500">Lỗi tải bài Test: ${(res.data && res.data.message) || res.error || 'Chưa xác thực'}</td></tr>`;
    return;
  }
  teacherTestsDB = Array.isArray(res.data.tests) ? res.data.tests : [];
  if (!teacherTestsDB.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="p-6 text-center text-slate-400">Chưa có bài Test nào được nộp.</td></tr>`;
    return;
  }
  tbody.innerHTML = teacherTestsDB.map(t => {
    const mins = Math.floor((t.durationUsedSec || 0) / 60);
    const secs = (t.durationUsedSec || 0) % 60;
    const isAppr = t.status === 'Approved';
    return `
      <tr class="hover:bg-slate-50">
        <td class="p-3">
          <div class="font-extrabold text-slate-900">${t.studentName}</div>
          <div class="text-[11px] text-slate-500">${t.className} ${t.studentUsername ? '• @' + t.studentUsername : ''}</div>
        </td>
        <td class="p-3 font-bold text-indigo-700">${t.cycleTitle}<div class="text-[10px] font-mono text-slate-400">${t.timestamp}</div></td>
        <td class="p-3">${mins}p${secs}s<div class="text-[11px] ${t.tabViolations > 0 ? 'text-rose-600 font-extrabold' : 'text-emerald-600'}">Rời tab: ${t.tabViolations} lần</div></td>
        <td class="p-3 font-bold">${t.listeningScore} / ${t.vocabGrammarScore} / ${t.readingScore}</td>
        <td class="p-3">${t.studentFolderUrl ? `<a href="${t.studentFolderUrl}" target="_blank" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 font-bold hover:bg-blue-100"><i class="fa-brands fa-google-drive mr-1"></i> Mở Folder</a>` : '—'}</td>
        <td class="p-3">${isAppr ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-extrabold">Đã duyệt (${t.totalScore}/100)</span>` : `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">Chờ duyệt</span>`}</td>
        <td class="p-3 text-right">
          <button onclick="openTestGradingModal('${t.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold">Chấm &amp; Duyệt</button>
        </td>
      </tr>
    `;
  }).join('');
  if (!silent) alert(`✅ Đã tải ${teacherTestsDB.length} bài Test!`);
}

function openTestGradingModal(testId) {
  const t = teacherTestsDB.find(x => x.id === testId);
  if (!t) return;
  currentGradingTest = t;
  const cycle = (window.A1_CYCLES_DATA || []).find(c => (t.cycleTitle || '').toLowerCase().includes(`cycle ${c.id}`)) || (window.A1_CYCLES_DATA || [])[0];
  document.getElementById('tgm-title').innerText = `Chấm bài: ${t.studentName} — ${t.cycleTitle}`;
  document.getElementById('tgm-subtitle').innerText = `Lớp: ${t.className} • Điểm tự chấm: L ${t.listeningScore}/20 | V&G ${t.vocabGrammarScore}/20 | R ${t.readingScore}/20 • Rời tab: ${t.tabViolations} lần`;
  document.getElementById('tgm-writing-score').value = t.writingScore !== null ? t.writingScore : 0;
  document.getElementById('tgm-speaking-score').value = t.speakingScore !== null ? t.speakingScore : 0;
  document.getElementById('tgm-feedback-text').value = t.teacherFeedback || '';

  const ans = t.answers || {};
  const spLinks = t.speakingDriveLinks || {};
  document.getElementById('tgm-details').innerHTML = `
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
      <div class="font-extrabold text-slate-800">Bài viết (Writing):</div>
      ${(cycle.writing.prompts || []).map((p, i) => `<div><strong>${i + 1}. ${p.q}</strong><div class="text-indigo-800 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 mt-0.5">${(ans.writing && ans.writing[p.id]) || '(Bỏ trống)'}</div></div>`).join('')}
    </div>
    <div class="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2">
      <div class="flex items-center justify-between">
        <span class="font-extrabold text-amber-900">File ghi âm Speaking trên Google Drive:</span>
        ${t.studentFolderUrl ? `<a href="${t.studentFolderUrl}" target="_blank" class="text-blue-700 font-bold underline"><i class="fa-brands fa-google-drive mr-1"></i>Mở toàn bộ Folder học viên</a>` : ''}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${(cycle.speaking.questions || []).map(q => {
          const url = spLinks[q.id];
          return `<div class="p-2 rounded-lg bg-white border border-amber-200 flex items-center justify-between gap-2">
            <span class="truncate"><strong>Q${q.id}.</strong> ${q.q}</span>
            ${url ? `<a href="${url}" target="_blank" class="px-2.5 py-1 rounded bg-indigo-600 text-white font-bold shrink-0">Nghe</a>` : `<span class="text-slate-400 shrink-0">Chưa có</span>`}
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  const tpl = cycle.quickFeedbackTemplates || {};
  const labelMap = { listening: 'Listening', vocabGrammar: 'Vocab & Grammar', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
  document.getElementById('tgm-quick-templates').innerHTML = Object.keys(labelMap).map(k => `
    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
      <div class="font-extrabold text-slate-800">${labelMap[k]}</div>
      ${(tpl[k] || []).map(sentence => `
        <label class="flex items-start gap-2 cursor-pointer text-[11px] text-slate-700 hover:text-indigo-700">
          <input type="checkbox" onchange="toggleQuickFeedbackSentence('${labelMap[k]}', this.checked, this.dataset.txt)" data-txt="${sentence.replace(/"/g, '&quot;')}" class="mt-0.5">
          <span>${sentence}</span>
        </label>
      `).join('')}
    </div>
  `).join('');

  document.getElementById('test-grading-modal').classList.remove('hidden');
}

function toggleQuickFeedbackSentence(skillLabel, checked, text) {
  const box = document.getElementById('tgm-feedback-text');
  if (!box) return;
  const line = `• ${skillLabel}: ${text}`;
  if (checked) {
    if (!box.value.includes(text)) {
      box.value = (box.value.trim() ? box.value.trim() + '\n' : '') + line;
    }
  } else {
    box.value = box.value.split('\n').filter(l => !l.includes(text)).join('\n');
  }
}

function generateDraftTestFeedback() {
  if (!currentGradingTest) return;
  document.getElementById('tgm-feedback-text').value = buildAutoDraftFeedback({
    lScore: currentGradingTest.listeningScore,
    vgScore: currentGradingTest.vocabGrammarScore,
    rScore: currentGradingTest.readingScore
  });
}

function closeTestGradingModal() {
  document.getElementById('test-grading-modal').classList.add('hidden');
}

async function saveTestFeedback(approvalStatus) {
  if (!currentGradingTest || !teacherSession) return;
  const writingScore = parseFloat(document.getElementById('tgm-writing-score').value) || 0;
  const speakingScore = parseFloat(document.getElementById('tgm-speaking-score').value) || 0;
  const teacherFeedback = document.getElementById('tgm-feedback-text').value.trim();

  const res = await syncToGoogleCloud({
    action: 'saveTestFeedback',
    teacherUser: teacherSession.username,
    teacherPass: teacherSession.password,
    id: currentGradingTest.id,
    writingScore,
    speakingScore,
    teacherFeedback,
    approvalStatus
  }, getCloudUrl());

  if (!res.ok || !res.data || res.data.status !== 'success') {
    alert('⚠️ Lỗi lưu feedback: ' + ((res.data && res.data.message) || res.error || 'Không xác định'));
    return;
  }
  closeTestGradingModal();
  await loadTeacherTests(true);
  alert(approvalStatus === 'Approved'
    ? `✅ Đã duyệt & gửi kết quả (${res.data.totalScore}/100) cho học viên!`
    : `💾 Đã lưu nháp (${res.data.totalScore}/100) — chưa gửi cho học viên.`);
}
