// =========================================================================
// A1 ENGLISH COMMUNICATION PORTAL - PROGRESS TEST & REVIEW DATABASE
// Cycle 1 (Units 1–7) strictly aligned with a1_units_data.js, UNIT_4_CONTENT,
// Review _ U3-U7.pptx, and [Check]_ Speaking Check-up _ Cycle 1 A1.pdf
// =========================================================================

window.A1_CYCLES_DATA = [
  {
    id: 1,
    title: "Cycle 1 Check-up",
    unitsLabel: "Units 1 – 7",
    reviewFile: "Review _ U3-U7.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Tổng ôn & Kiểm tra 4 kỹ năng + Speaking (Personal Info, Small Talk, Family, Personality, Clothes, Music, Favorite & Hobbies).",

    // === PHẦN ÔN TẬP (REVIEW) TRƯỚC KHI MỞ KHÓA BÀI TEST ===
    reviewSummary: [
      {
        unit: "Unit 1",
        title: "Personal Info",
        vocab: ["name", "first name", "last name", "age", "hometown", "city", "country", "student", "teacher", "email"],
        pattern: "What is your name? → My name is... / Where are you from? → I am from..."
      },
      {
        unit: "Unit 2",
        title: "Small Talk",
        vocab: ["hello", "good morning", "good afternoon", "fine", "great", "tired", "busy", "friend", "thank you", "see you"],
        pattern: "How are you? → I am great, thanks! / Nice to meet you, too!"
      },
      {
        unit: "Unit 3",
        title: "Family",
        vocab: ["family", "mother", "father", "grandparent", "child", "children", "aunt", "uncle", "son", "daughter", "brother", "sister", "cousin", "parent"],
        pattern: "How many people are in your family? → There are... / Do you have any brothers or sisters?"
      },
      {
        unit: "Unit 4",
        title: "Personality",
        vocab: ["kind", "friendly", "shy", "funny", "quiet", "hardworking", "confident", "patient", "calm", "smart"],
        pattern: "What is he/she like? → He/She is very..., but a bit..."
      },
      {
        unit: "Unit 5",
        title: "Clothes & Fashion",
        vocab: ["clothes", "wear", "shirt", "T-shirt", "jacket", "sweater", "pants", "skirt", "jeans", "shoes", "socks", "bag", "dress", "suit"],
        pattern: "What are you wearing? → I am wearing a..."
      },
      {
        unit: "Unit 6",
        title: "Music",
        vocab: ["music", "song", "sing", "singer", "band", "play", "piano", "guitar", "classical", "opera", "pop", "heavy music"],
        pattern: "What music do you like? → I like/love... / I don't like..."
      },
      {
        unit: "Unit 7",
        title: "Favorite & Hobbies",
        vocab: ["favorite", "game", "video games", "books", "newspaper", "magazine", "food", "sport", "movie", "actor", "actress", "hobby"],
        pattern: "What is your favorite...? → My favorite... is... / Who is your favorite singer/actor?"
      }
    ],

    // === BÀI HỌC REVIEW 4 TRẠM (TRƯỚC KHI MỞ KHÓA TEST 30 PHÚT >= 70%) ===
    reviewLesson: {
      unlockThreshold: 70,
      trickyVocab: [
        { word: "hometown", unit: "U1", ipa: "/ˈhəʊmtaʊn/", vn: "quê quán", tip: "Đọc rõ âm đôi /əʊ/ – /aʊ/ và khép môi ở /m/" },
        { word: "student", unit: "U1", ipa: "/ˈstjuːdənt/", vn: "học sinh, sinh viên", tip: "Bật cụm /st/ đầu và âm cuối /t/" },
        { word: "thank you", unit: "U2", ipa: "/ˈθæŋk juː/", vn: "cảm ơn bạn", tip: "Đặt lưỡi giữa 2 răng cho âm /θ/" },
        { word: "brother", unit: "U3", ipa: "/ˈbrʌðər/", vn: "anh/em trai", tip: "Âm /ð/ rung cổ họng, không đọc thành /d/" },
        { word: "daughter", unit: "U3", ipa: "/ˈdɔːtər/", vn: "con gái", tip: "Chữ 'gh' câm — đọc /ˈdɔːtər/" },
        { word: "hardworking", unit: "U4", ipa: "/ˌhɑːrdˈwɜːrkɪŋ/", vn: "chăm chỉ", tip: "Trọng âm chính rơi vào 'WOR-king'" },
        { word: "patient", unit: "U4", ipa: "/ˈpeɪʃənt/", vn: "kiên nhẫn", tip: "Chữ 'ti' đọc là /ʃ/, bật âm cuối /t/" },
        { word: "calm", unit: "U4", ipa: "/kɑːm/", vn: "bình tĩnh", tip: "Chữ 'l' câm — KHÔNG đọc /kɑːlm/" },
        { word: "clothes", unit: "U5", ipa: "/kləʊðz/", vn: "quần áo", tip: "Chú ý âm cuối /ðz/ rất dễ nuốt" },
        { word: "shirt", unit: "U5", ipa: "/ʃɜːt/", vn: "áo sơ mi", tip: "Âm /ʃ/ chu môi (khác với 'skirt' /s/)" },
        { word: "guitar", unit: "U6", ipa: "/ɡɪˈtɑː/", vn: "đàn guitar", tip: "Trọng âm rơi vào âm thứ 2: gi-'TAR" },
        { word: "favorite", unit: "U7", ipa: "/ˈfeɪvərɪt/", vn: "yêu thích nhất", tip: "Trọng âm 1: 'FA-vo-rite, bật /t/" }
      ],
      vocabPractice: {
        oddOneOut: [
          { id: "ro1", options: ["mother", "uncle", "sister", "jacket"], ans: "jacket", explain: "'jacket' là quần áo (U5), 3 từ còn lại là gia đình (U3)." },
          { id: "ro2", options: ["shirt", "jeans", "guitar", "shoes"], ans: "guitar", explain: "'guitar' là nhạc cụ (U6), 3 từ còn lại là trang phục (U5)." },
          { id: "ro3", options: ["kind", "patient", "calm", "piano"], ans: "piano", explain: "'piano' là nhạc cụ (U6), 3 từ còn lại là tính cách (U4)." },
          { id: "ro4", options: ["singer", "band", "song", "hometown"], ans: "hometown", explain: "'hometown' là quê quán (U1), 3 từ còn lại thuộc chủ đề âm nhạc (U6)." }
        ],
        wordBank: ["calm", "clothes", "guitar", "hometown"],
        gapFill: [
          { id: "rg1", text: "My _______ is Da Nang.", ans: "hometown", explain: "hometown = quê quán (U1)." },
          { id: "rg2", text: "She never gets angry. She is very _______.", ans: "calm", explain: "calm = bình tĩnh (U4)." },
          { id: "rg3", text: "He is wearing nice _______ today.", ans: "clothes", explain: "clothes = quần áo (U5)." },
          { id: "rg4", text: "I can play the _______ in my free time.", ans: "guitar", explain: "play the guitar = chơi đàn guitar (U6)." }
        ]
      },
      listeningPatterns: {
        audioFile: "audio/tests/c1_review_listening.wav",
        scriptLines: [
          { speaker: "A", text: "Hello! Nice to meet you. Where are you from?" },
          { speaker: "B", text: "Hi Anna! I am from Hanoi. I am a teacher." },
          { speaker: "A", text: "Oh, nice! What is your brother like?" },
          { speaker: "B", text: "He is very funny and confident, but sometimes he is a bit quiet." },
          { speaker: "A", text: "I see! Do you like music?" },
          { speaker: "B", text: "Yes! I love classical music, and I play the piano. Oh, and my favorite movie is a comedy!" }
        ],
        listeningQuestions: [
          { id: "rl1", q: "1. What is Ben's job?", options: ["teacher", "student"], ans: "teacher" },
          { id: "rl2", q: "2. Ben's brother is funny and:", options: ["confident", "shy"], ans: "confident" },
          { id: "rl3", q: "3. What music does Ben love?", options: ["classical", "pop"], ans: "classical" }
        ],
        miniDictation: [
          { id: "rd1", before: "1. I am a", after: ".", ans: "teacher", hint: "U1 — nghề nghiệp" },
          { id: "rd2", before: "2. He is very funny and", after: ".", ans: "confident", hint: "U4 — tự tin" },
          { id: "rd3", before: "3. Sometimes he is a bit", after: ".", ans: "quiet", hint: "U4 — trầm lặng" },
          { id: "rd4", before: "4. I play the", after: ".", ans: "piano", hint: "U6 — nhạc cụ" }
        ],
        patternPrompts: [
          { id: "rp1", q: "1. A: Where are you from? → B: I _______ from Hanoi.", options: ["am", "is"], ans: "am" },
          { id: "rp2", q: "2. A: _______ is your sister like? → B: She is kind and patient.", options: ["What", "Who"], ans: "What" },
          { id: "rp3", q: "3. A: What are you wearing? → B: I am _______ a white T-shirt.", options: ["wearing", "wear"], ans: "wearing" }
        ]
      },
      speakingReflex: [
        { id: 1, topic: "U1 Personal Info", q: "Where are you from and what is your job?" },
        { id: 2, topic: "U2 Small Talk", q: "How are you today?" },
        { id: 3, topic: "U3 Family", q: "How many people are there in your family?" },
        { id: 4, topic: "U4 Personality", q: "What is your best friend like?" },
        { id: 5, topic: "U5 Clothes", q: "What are you wearing right now?" },
        { id: 6, topic: "U6–7 Music & Hobby", q: "What music do you like and what is your hobby?" }
      ]
    },

    // === ĐỀ KIỂM TRA 30 PHÚT (5 PHẦN) ===
    listening: {
      maxScore: 20,
      maxPlays: 2,
      audioFile: "audio/tests/c1_listening.wav",
      title: "Part 1: Listening — Nghe và điền vào Thẻ Thông Tin",
      instruction: "Bấm nút Nghe hội thoại (tối đa 2 lần). Chọn hoặc điền đúng từ từ Ngân hàng từ (Word Bank) vào 5 ô trống.",
      wordBank: ["Da Nang", "student", "four", "white shirt", "pop", "friendly"],
      scriptLines: [
        { speaker: "A", voice: "en-US", text: "Hello! Good morning. What is your name?" },
        { speaker: "B", voice: "en-US", text: "Hi! My name is Minh. I am a student. I am from Da Nang." },
        { speaker: "A", voice: "en-US", text: "How many people are in your family?" },
        { speaker: "B", voice: "en-US", text: "There are four people in my family: my mother, my father, my sister, and me. My mother is very kind and friendly." },
        { speaker: "A", voice: "en-US", text: "What are you wearing today?" },
        { speaker: "B", voice: "en-US", text: "I am wearing a white shirt and blue jeans." },
        { speaker: "A", voice: "en-US", text: "What music do you like?" },
        { speaker: "B", voice: "en-US", text: "I love pop music. I play the guitar in my free time." }
      ],
      items: [
        { id: "l1", label: "City (Thành phố)", ans: "Da Nang" },
        { id: "l2", label: "Job (Nghề nghiệp)", ans: "student" },
        { id: "l3", label: "People in family (Số người)", ans: "four" },
        { id: "l4", label: "Wearing today (Đang mặc)", ans: "white shirt" },
        { id: "l5", label: "Music (Âm nhạc yêu thích)", ans: "pop" }
      ]
    },

    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Units 1 – 7)",
      matchingInstruction: "2A. Nối từ vựng đã học với nghĩa tiếng Việt đúng (5 câu × 2đ):",
      matchingOptions: [
        "sở thích",
        "áo khoác",
        "chú, bác",
        "ca sĩ",
        "kiên nhẫn, điềm tĩnh"
      ],
      matching: [
        { id: "m1", word: "uncle", unit: "U3", ans: "chú, bác" },
        { id: "m2", word: "patient", unit: "U4", ans: "kiên nhẫn, điềm tĩnh" },
        { id: "m3", word: "jacket", unit: "U5", ans: "áo khoác" },
        { id: "m4", word: "singer", unit: "U6", ans: "ca sĩ" },
        { id: "m5", word: "hobby", unit: "U7", ans: "sở thích" }
      ],
      choiceInstruction: "2B. Chọn 1 đáp án đúng để hoàn thành câu (5 câu × 2đ):",
      choices: [
        { id: "c1", q: "_______ is your name? — My name is Lan.", options: ["What", "Where"], ans: "What" },
        { id: "c2", q: "How many people _______ in your family?", options: ["is", "are"], ans: "are" },
        { id: "c3", q: "What is your brother like? — He is _______ and funny.", options: ["smart", "shirt"], ans: "smart" },
        { id: "c4", q: "I _______ a red T-shirt right now.", options: ["am wearing", "wear"], ans: "am wearing" },
        { id: "c5", q: "What music _______ you like? — I like classical music.", options: ["do", "is"], ans: "do" }
      ]
    },

    reading: {
      maxScore: 20,
      title: "Part 3: Reading — Đọc đoạn văn ngắn",
      passage: "Hello! My name is Lan. I am a student from Hanoi. I have four people in my family: my mother, my father, my brother, and me. My mother is kind and patient. My brother is funny, but he is quiet. Today I am wearing a black skirt and a T-shirt. My favorite music is pop. I love reading books and watching movies.",
      noteInstruction: "3A. Điền 1 từ lấy từ đoạn văn vào chỗ trống (3 câu × 4đ):",
      notes: [
        { id: "r1", label: "Lan is from:", ans: "Hanoi" },
        { id: "r2", label: "Lan's mother is kind and:", ans: "patient" },
        { id: "r3", label: "Lan's favorite music is:", ans: "pop" }
      ],
      tfInstruction: "3B. Chọn True (Đúng) hoặc False (Sai) (2 câu × 4đ):",
      tf: [
        { id: "tf1", statement: "There are four people in Lan's family.", ans: "True" },
        { id: "tf2", statement: "Today Lan is wearing jeans and a jacket.", ans: "False" }
      ]
    },

    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Đọc câu hỏi và viết câu trả lời đầy đủ bằng tiếng Anh của riêng bạn:",
      prompts: [
        { id: "w1", q: "What is your name? Where are you from?", placeholder: "My name is... I am from..." },
        { id: "w2", q: "What is your mother's or father's personality?", placeholder: "My mother/father is..." },
        { id: "w3", q: "What are you wearing today?", placeholder: "Today I am wearing..." }
      ]
    },

    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (14 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi (mỗi câu hỏi 1 lần), sau đó bấm Ghi âm trả lời rõ ràng thành câu đầy đủ.",
      questions: [
        { id: 1, topic: "Personal Info", q: "What's your name?" },
        { id: 2, topic: "Personal Info", q: "What's your job?" },
        { id: 3, topic: "Personal Info", q: "Where are you from?" },
        { id: 4, topic: "Family", q: "How many people are there in your family?" },
        { id: 5, topic: "Family", q: "How many brothers and sisters do you have?" },
        { id: 6, topic: "Family", q: "Do you have any uncles or aunts?" },
        { id: 7, topic: "Clothing", q: "What are you wearing?" },
        { id: 8, topic: "Clothing", q: "What are your favorite clothes?" },
        { id: 9, topic: "Personality", q: "What is your personality?" },
        { id: 10, topic: "Personality", q: "What is your mother's personality?" },
        { id: 11, topic: "Music", q: "What music do you like?" },
        { id: 12, topic: "Music", q: "Who is your favorite singer?" },
        { id: 13, topic: "Free time + Film", q: "What is your hobby?" },
        { id: 14, topic: "Free time + Film", q: "What is your favorite movie?" }
      ]
    },

    // === MẪU CÂU TICK NHANH FEEDBACK THEO TỪNG KỸ NĂNG ===
    quickFeedbackTemplates: {
      listening: [
        "Nghe tốt các từ khóa cơ bản (thành phố, nghề nghiệp, trang phục, âm nhạc).",
        "Nắm được ý chính nhưng cần nghe lại chậm và chú ý từ khóa chính khi điền thông tin.",
        "Nên nghe lại file audio 2–3 lần và luyện phản xạ từ vựng Units 1–7."
      ],
      vocabGrammar: [
        "Nhớ tốt từ vựng Units 1–7 và dùng đúng các mẫu câu cơ bản.",
        "Cần ôn lại phân biệt 'What is... like?' và 'What music do you like?'.",
        "Chú ý mẫu câu 'am/is/are wearing' và 'How many people are in your family?'."
      ],
      reading: [
        "Đọc hiểu tốt, điền thông tin và xác định Đúng/Sai chính xác.",
        "Cần đọc kỹ lại câu chứa từ chỉ trang phục và tính cách."
      ],
      writing: [
        "Trả lời đủ ý, câu rõ ràng, dùng đúng từ vựng đã học.",
        "Cần viết hoa đầu câu, thêm dấu chấm và trả lời thành câu đầy đủ.",
        "Chú ý dùng 'a/an' trước nghề nghiệp và từ chỉ trang phục số ít."
      ],
      speaking: [
        "Phát âm rõ, tự tin, phản xạ tốt 14 câu hỏi.",
        "Trả lời đúng ý nhưng nên nói thành câu đầy đủ hơn thay vì chỉ nói 1–2 từ.",
        "Chú ý âm cuối (-s, -t, -d) và trọng âm (hardworking, friendly, patient, favorite).",
        "Nên mở rộng thêm ý bằng 'and / but' để câu trả lời tự nhiên hơn."
      ]
    }
  },
  {
    id: 2,
    title: "Cycle 2 Check-up",
    unitsLabel: "Units 8 – 11",
    reviewFile: "Review U8-U11.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Sport, Time, Daily Routine 1 & 2 (Listening hội thoại 35s, Unscramble, Word Bank, Reading ~55 từ, Writing & 10 câu Speaking).",
    reviewSummary: [
      { unit: "Unit 8", title: "Sport", vocab: ["sport", "soccer", "swimming", "volleyball", "tennis", "running", "good", "bad", "easy", "hard", "fun", "boring"], pattern: "What do you think of soccer/swimming? → I think it is fun/easy/hard." },
      { unit: "Unit 9", title: "Time", vocab: ["time", "clock", "o'clock", "second", "minute", "hour", "day", "night", "week", "weekend", "morning", "afternoon", "evening"], pattern: "What time is it? → It is [seven] o'clock." },
      { unit: "Unit 10", title: "Daily Routine 1", vocab: ["wake up", "get up", "have a shower", "dress up", "have breakfast", "go to work", "work", "eat lunch", "finish work", "come home", "have dinner", "go to sleep"], pattern: "What time do you wake up? → I wake up at 6 o'clock." },
      { unit: "Unit 11", title: "Daily Routine 2", vocab: ["first", "next", "later", "study", "wash clothes", "clean the house", "talk with family", "go out", "write letters", "read books", "meet friends", "do exercise", "watch TV"], pattern: "First, I... Next, I... Later, I..." }
    ],
    listening: {
      maxScore: 20, maxPlays: 2,
      audioFile: "audio/tests/c2_listening.wav",
      title: "Part 1: Listening — Nghe hội thoại (~35 giây)",
      instruction: "Nghe cuộc hội thoại giữa Lan và Nam (tối đa 2 lần). Chọn đáp án đúng và điền giờ nghe được.",
      scriptLines: [
        { speaker: "A", text: "Hey Nam! How are you today?" },
        { speaker: "B", text: "Hi Lan! I'm great, thanks. I just came back from playing soccer with my brother." },
        { speaker: "A", text: "Oh, nice! Do you like soccer?" },
        { speaker: "B", text: "Yes, I love it! I think it's really fun and easy. How about you?" },
        { speaker: "A", text: "Hmm, I don't like soccer. It's hard for me. I like swimming!" },
        { speaker: "B", text: "Swimming is good! What time do you usually swim?" },
        { speaker: "A", text: "I wake up early, at 6 o'clock. First, I have breakfast. Next, I go swimming at 7 o'clock." },
        { speaker: "B", text: "Wow, so early! I watch TV in the evening and go to sleep at 10 o'clock." }
      ],
      tasks: [
        { id: "c2_l1", type: "radio", points: 4, label: "1. Who plays soccer with Nam?", options: ["his father", "his brother"], ans: "his brother" },
        { id: "c2_l2", type: "radio", points: 4, label: "2. What does Lan think of soccer?", options: ["hard", "fun"], ans: "hard" },
        { id: "c2_l3", type: "radio", points: 4, label: "3. What sport does Lan like?", options: ["swimming", "tennis"], ans: "swimming" },
        { id: "c2_l4", type: "text", points: 4, label: "4. Lan wakes up at (vd: 6 o'clock):", placeholder: "6 o'clock", ans: ["6 o'clock", "6", "6:00", "six o'clock"] },
        { id: "c2_l5", type: "text", points: 4, label: "5. Nam goes to sleep at:", placeholder: "10 o'clock", ans: ["10 o'clock", "10", "10:00", "ten o'clock"] }
      ]
    },
    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Unscramble • Word Bank • Sắp xếp câu)",
      wordBank: ["wake up", "have dinner", "First", "watch TV"],
      tasks: [
        { id: "c2_v1", type: "text", points: 2, label: "1. Sắp xếp chữ cái: c / s / o / e / c / r", placeholder: "Nhập từ...", ans: ["soccer"] },
        { id: "c2_v2", type: "text", points: 2, label: "2. Sắp xếp chữ cái: g / r / n / i / o / b", placeholder: "Nhập từ...", ans: ["boring"] },
        { id: "c2_v3", type: "text", points: 2, label: "3. Sắp xếp chữ cái: k / e / w / e / n / e / d", placeholder: "Nhập từ...", ans: ["weekend"] },
        { id: "c2_v4", type: "select", points: 2, label: "4. I _______ at 6 o'clock in the morning.", options: ["wake up", "have dinner", "First", "watch TV"], ans: "wake up" },
        { id: "c2_v5", type: "select", points: 2, label: "5. _______, I have a shower. Next, I have breakfast.", options: ["wake up", "have dinner", "First", "watch TV"], ans: "First" },
        { id: "c2_v6", type: "select", points: 2, label: "6. In the evening, I come home and _______.", options: ["wake up", "have dinner", "First", "watch TV"], ans: "have dinner" },
        { id: "c2_v7", type: "select", points: 2, label: "7. After dinner, I _______ with my family.", options: ["wake up", "have dinner", "First", "watch TV"], ans: "watch TV" },
        { id: "c2_v8", type: "text", points: 2, label: "8. Sắp xếp câu: is / What / it / time / ?", placeholder: "Viết câu hoàn chỉnh...", ans: ["what time is it?", "what time is it"] },
        { id: "c2_v9", type: "text", points: 2, label: "9. Sắp xếp câu: it / think / I / is / fun / .", placeholder: "Viết câu hoàn chỉnh...", ans: ["i think it is fun.", "i think it is fun"] },
        { id: "c2_v10", type: "text", points: 2, label: "10. Sắp xếp câu: friends / meet / I / the weekend / on / .", placeholder: "Viết câu hoàn chỉnh...", ans: ["i meet friends on the weekend.", "i meet friends on the weekend"] }
      ]
    },
    reading: {
      maxScore: 20,
      title: "Part 3: Reading — True/False & Trả lời ngắn (~55 từ)",
      passage: "Hi! My name is Hoa. On weekdays, I wake up at 6 o'clock in the morning. First, I have a shower and dress up. Next, I eat breakfast and go to work at 8 o'clock. In the evening, I come home, clean the house, and do exercise. I love volleyball because it is fun! On the weekend, I read books and meet my friends.",
      tasks: [
        { id: "c2_r1", type: "radio", points: 4, label: "1. Hoa wakes up at 8 o'clock.", options: ["True", "False"], ans: "False" },
        { id: "c2_r2", type: "radio", points: 4, label: "2. Hoa cleans the house in the evening.", options: ["True", "False"], ans: "True" },
        { id: "c2_r3", type: "radio", points: 4, label: "3. Hoa thinks volleyball is boring.", options: ["True", "False"], ans: "False" },
        { id: "c2_r4", type: "text", points: 4, label: "4. What time does Hoa go to work?", placeholder: "Trả lời ngắn...", ans: ["8 o'clock", "at 8 o'clock", "8", "8:00"] },
        { id: "c2_r5", type: "text", points: 4, label: "5. What does Hoa do on the weekend? (viết 1–3 từ)", placeholder: "Trả lời ngắn...", ans: ["read books and meet friends", "read books and meet my friends", "read books", "meet friends", "meet my friends"] }
      ]
    },
    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Đọc câu hỏi và viết câu trả lời đầy đủ bằng tiếng Anh:",
      prompts: [
        { id: "w1", q: "What sport do you like? What do you think of it?", placeholder: "I like... I think it is..." },
        { id: "w2", q: "What time do you wake up and go to sleep?", placeholder: "I wake up at... and go to sleep at..." },
        { id: "w3", q: "What do you do in the evening?", placeholder: "In the evening, I..." }
      ]
    },
    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (10 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi (mỗi câu hỏi 1 lần), sau đó bấm Ghi âm trả lời rõ ràng.",
      questions: [
        { id: 1, topic: "Personal Info", q: "What's your name and how old are you?" },
        { id: 2, topic: "Personal Info", q: "Where are you from?" },
        { id: 3, topic: "Personality", q: "What is your personality?" },
        { id: 4, topic: "Personality", q: "What is your mother's personality?" },
        { id: 5, topic: "Favorite", q: "What are your favorite clothes?" },
        { id: 6, topic: "Favorite", q: "Who is your favorite singer or actor?" },
        { id: 7, topic: "Sports", q: "What sport do you like?" },
        { id: 8, topic: "Sports", q: "What do you think of soccer and swimming?" },
        { id: 9, topic: "Daily Routine", q: "What time do you wake up and go to sleep?" },
        { id: 10, topic: "Daily Routine", q: "Do you go out and meet friends on the weekend?" }
      ]
    },
    quickFeedbackTemplates: {
      listening: ["Nghe tốt từ khóa về thể thao và giờ giấc.", "Cần nghe lại chậm để nắm rõ giờ thức dậy / đi ngủ."],
      vocabGrammar: ["Nhớ tốt từ vựng thể thao, thời gian và thói quen hằng ngày.", "Cần ôn lại cấu trúc 'at + giờ' và từ nối 'First / Next'."],
      reading: ["Đọc hiểu tốt và trả lời đúng thông tin bài đọc.", "Cần đọc kỹ mốc giờ và hoạt động buổi tối/cuối tuần."],
      writing: ["Viết câu rõ ràng, đủ chủ ngữ và động từ.", "Chú ý viết hoa đầu câu và thêm 'at' trước giờ."],
      speaking: ["Phản xạ tốt, phát âm rõ ràng các từ vựng thể thao và thói quen.", "Nên trả lời thành câu đầy đủ thay vì chỉ nói 1–2 từ."]
    }
  },
  {
    id: 3,
    title: "Cycle 3 Check-up",
    unitsLabel: "Units 12 – 16",
    reviewFile: "Review U12-16.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Present Continuous, Home, Furniture, Place, Direction (Listening T/F ~38s, Phân loại từ, Sửa lỗi, Reading ~62 từ, Writing & 10 câu Speaking).",
    reviewSummary: [
      { unit: "Unit 12", title: "Present Continuous", vocab: ["cook", "clean", "speak", "call", "cut", "learn", "practice", "bring", "give", "find", "get", "build", "travel"], pattern: "What are you doing right now? → I am learning English. / She is cooking dinner." },
      { unit: "Unit 13", title: "Home", vocab: ["kitchen", "bedroom", "bathroom", "living room", "dining room", "garden", "big", "small", "old", "new", "comfortable", "convenient"], pattern: "What is your place like? → It is comfortable. There are..." },
      { unit: "Unit 14", title: "Home Furniture", vocab: ["armchair", "carpet", "light", "sofa", "shelf", "fridge", "cabinet", "stove", "sink", "trash bin", "bed", "lamp", "desk", "closet", "mirror"], pattern: "Where can I find a sofa / fridge? → You can find it in the..." },
      { unit: "Unit 15", title: "Place & Location", vocab: ["in", "on", "next to", "behind", "at", "mall", "post office", "library", "museum", "drugstore", "hair salon", "parking lot", "bus station"], pattern: "Where is the library? → It is next to / behind the..." },
      { unit: "Unit 16", title: "Direction", vocab: ["stadium", "bridge", "bus stop", "taxi stand", "university", "station", "turn left", "turn right", "go past", "go straight"], pattern: "How can I get to the stadium? → Go straight, go past..., and turn left/right." }
    ],
    listening: {
      maxScore: 20, maxPlays: 2,
      audioFile: "audio/tests/c3_listening.wav",
      title: "Part 1: Listening — Nghe hội thoại & Chọn True / False (~38 giây)",
      instruction: "Nghe hội thoại giữa Minh và Mai (tối đa 2 lần) rồi chọn True (Đúng) hoặc False (Sai).",
      scriptLines: [
        { speaker: "A", text: "Hi Mai! Are you busy right now?" },
        { speaker: "B", text: "Hey Minh! Not really. I'm just cleaning the living room. What are you doing?" },
        { speaker: "A", text: "I'm learning English at home. My dad is cooking dinner in the kitchen." },
        { speaker: "B", text: "Oh, sounds nice! Is your house big?" },
        { speaker: "A", text: "No, it's small, but it's very comfortable. There's a new sofa in the living room. By the way, do you know where the library is?" },
        { speaker: "B", text: "Sure! Go straight, go past the mall, and turn left. It's next to the post office." },
        { speaker: "A", text: "Great, thank you so much!" }
      ],
      tasks: [
        { id: "c3_l1", type: "radio", points: 4, label: "1. Mai is cooking dinner right now.", options: ["True", "False"], ans: "False" },
        { id: "c3_l2", type: "radio", points: 4, label: "2. Minh is learning English at home.", options: ["True", "False"], ans: "True" },
        { id: "c3_l3", type: "radio", points: 4, label: "3. Minh's house is big and old.", options: ["True", "False"], ans: "False" },
        { id: "c3_l4", type: "radio", points: 4, label: "4. There is a new sofa in Minh's living room.", options: ["True", "False"], ans: "True" },
        { id: "c3_l5", type: "radio", points: 4, label: "5. The library is next to the post office.", options: ["True", "False"], ans: "True" }
      ]
    },
    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Phân loại nhóm từ • Chọn từ sửa câu)",
      tasks: [
        { id: "c3_v1", type: "select", points: 2, label: "1. Xếp nhóm từ 'bathroom':", options: ["Rooms", "Furniture", "Places"], ans: "Rooms" },
        { id: "c3_v2", type: "select", points: 2, label: "2. Xếp nhóm từ 'fridge':", options: ["Rooms", "Furniture", "Places"], ans: "Furniture" },
        { id: "c3_v3", type: "select", points: 2, label: "3. Xếp nhóm từ 'sofa':", options: ["Rooms", "Furniture", "Places"], ans: "Furniture" },
        { id: "c3_v4", type: "select", points: 2, label: "4. Xếp nhóm từ 'library':", options: ["Rooms", "Furniture", "Places"], ans: "Places" },
        { id: "c3_v5", type: "select", points: 2, label: "5. Xếp nhóm từ 'mall':", options: ["Rooms", "Furniture", "Places"], ans: "Places" },
        { id: "c3_v6", type: "radio", points: 2, label: "6. My mother is _______ in the kitchen now.", options: ["cook", "cooking"], ans: "cooking" },
        { id: "c3_v7", type: "radio", points: 2, label: "7. How many bedrooms _______ there?", options: ["is", "are"], ans: "are" },
        { id: "c3_v8", type: "radio", points: 2, label: "8. The bed is _______ the bedroom.", options: ["on", "in"], ans: "in" },
        { id: "c3_v9", type: "radio", points: 2, label: "9. The park is _______ the museum.", options: ["next to", "turn left"], ans: "next to" },
        { id: "c3_v10", type: "radio", points: 2, label: "10. _______ and turn right at the corner.", options: ["Go straight", "Behind"], ans: "Go straight" }
      ]
    },
    reading: {
      maxScore: 20,
      title: "Part 3: Reading — Hoàn thành tóm tắt & Nối đồ vật (~62 từ)",
      passage: "Hello! I am Mai. I live in a new apartment. It is small, but comfortable and convenient. There are two bedrooms, a living room, a kitchen, and a small bathroom. In the living room, there is an armchair, a sofa, and a carpet. In the kitchen, there is a fridge and a sink. Right now, my brother is calling a friend in his bedroom. Near my apartment, there is a drugstore behind the bus station.",
      tasks: [
        { id: "c3_r1", type: "text", points: 4, label: "1. Mai's apartment is small, comfortable, and:", placeholder: "Điền 1 từ...", ans: ["convenient"] },
        { id: "c3_r2", type: "text", points: 4, label: "2. Right now, Mai's brother is _______ a friend.", placeholder: "Điền 1 từ...", ans: ["calling"] },
        { id: "c3_r3", type: "text", points: 4, label: "3. The drugstore is behind the bus:", placeholder: "Điền 1 từ...", ans: ["station"] },
        { id: "c3_r4", type: "select", points: 4, label: "4. Phòng nào có 'armchair, sofa, carpet'?", options: ["living room", "kitchen", "bathroom"], ans: "living room" },
        { id: "c3_r5", type: "select", points: 4, label: "5. Phòng nào có 'fridge, sink'?", options: ["living room", "kitchen", "bedroom"], ans: "kitchen" }
      ]
    },
    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Viết câu trả lời đầy đủ bằng tiếng Anh:",
      prompts: [
        { id: "w1", q: "What are you doing right now?", placeholder: "I am..." },
        { id: "w2", q: "What is your house or apartment like? How many rooms are there?", placeholder: "My house is... There are..." },
        { id: "w3", q: "Where can I find a sofa and a fridge in your house?", placeholder: "You can find a sofa in... and a fridge in..." }
      ]
    },
    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (10 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi, sau đó bấm Ghi âm trả lời rõ ràng.",
      questions: [
        { id: 1, topic: "Present Continuous", q: "What are you doing now?" },
        { id: 2, topic: "Home", q: "What is your house or apartment like?" },
        { id: 3, topic: "Home", q: "How many rooms are there in your house?" },
        { id: 4, topic: "Home", q: "Is there a garden or a dining room in your house?" },
        { id: 5, topic: "Furniture", q: "Where can I find a sofa and an armchair?" },
        { id: 6, topic: "Furniture", q: "Where can I find a bed and a closet?" },
        { id: 7, topic: "Location", q: "Where is the library?" },
        { id: 8, topic: "Location", q: "Where is the supermarket or post office?" },
        { id: 9, topic: "Direction", q: "How can I get to the stadium?" },
        { id: 10, topic: "Direction", q: "How can I get to the university?" }
      ]
    },
    quickFeedbackTemplates: {
      listening: ["Nghe phân biệt tốt hoạt động hiện tại và vị trí địa điểm.", "Cần nghe kỹ hơn người đang làm gì (Mai vs Minh)."],
      vocabGrammar: ["Nắm vững nhóm từ phòng ốc, nội thất và địa điểm.", "Cần ôn lại thì Hiện tại tiếp diễn (am/is/are + V-ing) và giới từ chỉ vị trí."],
      reading: ["Đọc hiểu tốt chi tiết trong đoạn văn mô tả căn hộ.", "Cần chú ý vị trí từng món đồ nội thất theo từng phòng."],
      writing: ["Dùng đúng thì hiện tại tiếp diễn và 'There are...'.", "Chú ý giới từ 'in the living room / in the kitchen'."],
      speaking: ["Mô tả nhà cửa và chỉ đường rõ ràng, tự nhiên.", "Luyện thêm mẫu câu 'Go straight, go past..., turn left/right'."]
    }
  },
  {
    id: 4,
    title: "Cycle 4 Check-up",
    unitsLabel: "Units 17 – 19",
    reviewFile: "[Review] U17-U19.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Shopping, Frequency, Common Adjectives (Listening bảng thông tin ~40s, Từ trái nghĩa, Reading ~68 từ, Writing & 9 câu Speaking).",
    reviewSummary: [
      { unit: "Unit 17", title: "Shopping & Prices", vocab: ["many", "much", "cost", "price", "fare", "sale", "expensive", "cheap", "reasonable"], pattern: "How much is this shirt? → It costs 12 dollars. It is cheap/expensive." },
      { unit: "Unit 18", title: "Frequency", vocab: ["always", "usually", "often", "sometimes", "never", "once", "twice", "every", "month", "year"], pattern: "How often do you...? → I usually... / once/twice a month." },
      { unit: "Unit 19", title: "Common Adjectives", vocab: ["heavy", "light", "clean", "dirty", "high", "low", "fast", "slow", "same", "different", "cool", "thin"], pattern: "Is your bag heavy or light? → It is light and clean." }
    ],
    listening: {
      maxScore: 20, maxPlays: 2,
      audioFile: "audio/tests/c4_listening.wav",
      title: "Part 1: Listening — Điền bảng thông tin mua sắm (~40 giây)",
      instruction: "Nghe hội thoại giữa Tuấn và nhân viên cửa hàng (tối đa 2 lần) rồi chọn từ đúng trong Word Bank.",
      wordBank: ["20", "cheap", "light", "clean", "once a month", "expensive"],
      scriptLines: [
        { speaker: "A", text: "Hello! Can I help you?" },
        { speaker: "B", text: "Hi! Yes, how much is this blue jacket?" },
        { speaker: "A", text: "It's 20 dollars. Today it's on sale, so the price is very cheap!" },
        { speaker: "B", text: "Oh, great! Wait — is this bag heavy or light?" },
        { speaker: "A", text: "It's very light and clean. Many students love it." },
        { speaker: "B", text: "Nice! I'll take the jacket. I usually buy clothes once a month, so I want something good." },
        { speaker: "A", text: "Sure! Here you go. Thank you!" }
      ],
      tasks: [
        { id: "c4_l1", type: "select", points: 4, label: "1. Price of the jacket (dollars):", options: ["20", "cheap", "light", "clean", "once a month", "expensive"], ans: "20" },
        { id: "c4_l2", type: "select", points: 4, label: "2. Price opinion:", options: ["20", "cheap", "light", "clean", "once a month", "expensive"], ans: "cheap" },
        { id: "c4_l3", type: "select", points: 4, label: "3. Bag weight:", options: ["20", "cheap", "light", "clean", "once a month", "expensive"], ans: "light" },
        { id: "c4_l4", type: "select", points: 4, label: "4. Bag condition:", options: ["20", "cheap", "light", "clean", "once a month", "expensive"], ans: "clean" },
        { id: "c4_l5", type: "select", points: 4, label: "5. How often Tuan buys clothes:", options: ["20", "cheap", "light", "clean", "once a month", "expensive"], ans: "once a month" }
      ]
    },
    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Từ trái nghĩa • Điền từ)",
      wordBank: ["much", "many", "often", "always", "never"],
      tasks: [
        { id: "c4_v1", type: "select", points: 2, label: "1. Trái nghĩa của 'expensive':", options: ["cheap", "light", "slow", "dirty", "low"], ans: "cheap" },
        { id: "c4_v2", type: "select", points: 2, label: "2. Trái nghĩa của 'heavy':", options: ["cheap", "light", "slow", "dirty", "low"], ans: "light" },
        { id: "c4_v3", type: "select", points: 2, label: "3. Trái nghĩa của 'fast':", options: ["cheap", "light", "slow", "dirty", "low"], ans: "slow" },
        { id: "c4_v4", type: "select", points: 2, label: "4. Trái nghĩa của 'clean':", options: ["cheap", "light", "slow", "dirty", "low"], ans: "dirty" },
        { id: "c4_v5", type: "select", points: 2, label: "5. Trái nghĩa của 'high':", options: ["cheap", "light", "slow", "dirty", "low"], ans: "low" },
        { id: "c4_v6", type: "select", points: 2, label: "6. How _______ is this shirt? — 12 dollars.", options: ["much", "many", "often", "always", "never"], ans: "much" },
        { id: "c4_v7", type: "select", points: 2, label: "7. How _______ bags do you have?", options: ["much", "many", "often", "always", "never"], ans: "many" },
        { id: "c4_v8", type: "select", points: 2, label: "8. How _______ do you go shopping? — Twice a month.", options: ["much", "many", "often", "always", "never"], ans: "often" },
        { id: "c4_v9", type: "select", points: 2, label: "9. I _______ wake up at 6 a.m. every day.", options: ["much", "many", "often", "always", "never"], ans: "always" },
        { id: "c4_v10", type: "select", points: 2, label: "10. I _______ eat candy at night.", options: ["much", "many", "often", "always", "never"], ans: "never" }
      ]
    },
    reading: {
      maxScore: 20,
      title: "Part 3: Reading — Bảng giá mua sắm & Yes/No (~68 từ)",
      passage: "On the weekend, Tuan always goes to the mall with his sister. Today, there is a big sale! Tuan wants a shirt and a new bag. The shirt costs 12 dollars, so it is cheap and reasonable. The bag costs 50 dollars. It is expensive, but it is very light, clean, and has a cool design. His sister buys shoes for 25 dollars. They usually go shopping twice a month.",
      tasks: [
        { id: "c4_r1", type: "text", points: 4, label: "1. Shirt price (số tiền):", placeholder: "12", ans: ["12", "12 dollars", "$12"] },
        { id: "c4_r2", type: "text", points: 4, label: "2. Bag price (số tiền):", placeholder: "50", ans: ["50", "50 dollars", "$50"] },
        { id: "c4_r3", type: "text", points: 4, label: "3. Shoes price (số tiền):", placeholder: "25", ans: ["25", "25 dollars", "$25"] },
        { id: "c4_r4", type: "radio", points: 4, label: "4. Is the shirt expensive?", options: ["Yes", "No"], ans: "No" },
        { id: "c4_r5", type: "radio", points: 4, label: "5. Do they usually go shopping twice a month?", options: ["Yes", "No"], ans: "Yes" }
      ]
    },
    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Viết câu trả lời đầy đủ bằng tiếng Anh:",
      prompts: [
        { id: "w1", q: "How often do you listen to music or meet friends?", placeholder: "I usually..." },
        { id: "w2", q: "How much is your favorite shirt or bag? Is it cheap or expensive?", placeholder: "It is... dollars. It is..." },
        { id: "w3", q: "Describe your phone or bag using 2 adjectives (light, heavy, clean, new, old, cool).", placeholder: "My phone/bag is... and..." }
      ]
    },
    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (9 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi, sau đó bấm Ghi âm trả lời rõ ràng.",
      questions: [
        { id: 1, topic: "Personal Info", q: "What is your full name?" },
        { id: 2, topic: "Personal Info", q: "Do you work or study? Do you like it?" },
        { id: 3, topic: "Daily Routine", q: "What do you usually do in the morning?" },
        { id: 4, topic: "Frequency", q: "How often do you meet friends and watch TV?" },
        { id: 5, topic: "Direction", q: "How can I find the cafe or grocery store?" },
        { id: 6, topic: "Shopping", q: "How much is the comic?" },
        { id: 7, topic: "Shopping", q: "How much is the chocolate bar?" },
        { id: 8, topic: "Describing", q: "Describe this smartphone." },
        { id: 9, topic: "Describing", q: "Describe this living room." }
      ]
    },
    quickFeedbackTemplates: {
      listening: ["Nghe tốt giá tiền, tính từ và tần suất.", "Cần chú ý nghe kỹ con số và trạng từ tần suất."],
      vocabGrammar: ["Nắm tốt các cặp tính từ trái nghĩa và phân biệt much/many.", "Cần ôn lại vị trí trạng từ tần suất (always, usually, never)."],
      reading: ["Đọc hiểu chính xác thông tin giá cả trong đoạn văn.", "Cần đọc kỹ để tránh nhầm giá giữa các món đồ."],
      writing: ["Viết câu rõ ràng, dùng đúng tính từ mô tả.", "Chú ý dùng đúng 'is/are' khi nói về giá tiền."],
      speaking: ["Phản xạ tốt câu hỏi giá cả và mô tả đồ vật.", "Nên mở rộng câu bằng tính từ (light, clean, cool, cheap)."]
    }
  },
  {
    id: 5,
    title: "Cycle 5 Check-up",
    unitsLabel: "Units 20 – 22",
    reviewFile: "Review _ U20-22.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Food 1, Food 2, Eating Habits (Listening nối & Yes/No ~42s, Odd One Out, much/many/some/any, Reading ~74 từ, Writing & 10 câu Speaking).",
    reviewSummary: [
      { unit: "Unit 20", title: "Food 1", vocab: ["food", "cake", "nuts", "vegetable", "fruit", "grapes", "peach", "banana", "meat", "fish", "chicken"], pattern: "Do you eat much fruit? / Do you eat many bananas? → Yes, I eat a lot of..." },
      { unit: "Unit 21", title: "Food 2 (Ingredients)", vocab: ["tomato", "onion", "cucumber", "carrot", "pepper", "sugar", "salt", "butter", "oil", "flour", "juice"], pattern: "I need some tomatoes. / Do you need any butter?" },
      { unit: "Unit 22", title: "Eating Habits", vocab: ["cereal", "bread", "sandwich", "toast", "salad", "rice", "jam", "potato chips", "candy", "yogurt", "iced tea", "soda"], pattern: "What do you have for breakfast? → I have bread and yogurt." }
    ],
    listening: {
      maxScore: 20, maxPlays: 2,
      audioFile: "audio/tests/c5_listening.wav",
      title: "Part 1: Listening — Nối bữa ăn & Yes/No (~42 giây)",
      instruction: "Nghe hội thoại giữa Hoa và Minh (tối đa 2 lần) rồi hoàn thành 5 câu.",
      scriptLines: [
        { speaker: "A", text: "Hey Minh, what are you making for dinner?" },
        { speaker: "B", text: "Hi Hoa! I want to make a big salad and some chicken." },
        { speaker: "A", text: "Yum! Do you need any vegetables? I can go to the store for you." },
        { speaker: "B", text: "That's so kind! I need some tomatoes and cucumbers, please. Oh, and do we have any butter?" },
        { speaker: "A", text: "No, we don't have any butter, but we have a lot of oil. What about breakfast tomorrow?" },
        { speaker: "B", text: "Let's buy some bread, yogurt, and bananas! I never drink soda — let's get orange juice." },
        { speaker: "A", text: "Perfect! I'll be right back." }
      ],
      tasks: [
        { id: "c5_l1", type: "select", points: 4, label: "1. Dinner:", options: ["salad and chicken", "bread, yogurt, and bananas", "orange juice"], ans: "salad and chicken" },
        { id: "c5_l2", type: "select", points: 4, label: "2. Breakfast tomorrow:", options: ["salad and chicken", "bread, yogurt, and bananas", "orange juice"], ans: "bread, yogurt, and bananas" },
        { id: "c5_l3", type: "select", points: 4, label: "3. Drink:", options: ["salad and chicken", "bread, yogurt, and bananas", "orange juice"], ans: "orange juice" },
        { id: "c5_l4", type: "radio", points: 4, label: "4. Does Minh need tomatoes and cucumbers?", options: ["Yes", "No"], ans: "Yes" },
        { id: "c5_l5", type: "radio", points: 4, label: "5. Do they have butter at home?", options: ["Yes", "No"], ans: "No" }
      ]
    },
    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Odd One Out • much/many/some/any)",
      tasks: [
        { id: "c5_v1", type: "radio", points: 2, label: "1. Odd One Out (Chọn từ khác nhóm):", options: ["banana", "peach", "grapes", "jacket"], ans: "jacket" },
        { id: "c5_v2", type: "radio", points: 2, label: "2. Odd One Out (Chọn từ khác nhóm):", options: ["tomato", "onion", "carrot", "sofa"], ans: "sofa" },
        { id: "c5_v3", type: "radio", points: 2, label: "3. Odd One Out (Chọn từ khác nhóm):", options: ["bread", "cereal", "rice", "soccer"], ans: "soccer" },
        { id: "c5_v4", type: "radio", points: 2, label: "4. Odd One Out (Chọn từ khác nhóm):", options: ["iced tea", "juice", "soda", "kitchen"], ans: "kitchen" },
        { id: "c5_v5", type: "radio", points: 2, label: "5. Odd One Out (Chọn từ khác nhóm):", options: ["chicken", "fish", "meat", "guitar"], ans: "guitar" },
        { id: "c5_v6", type: "select", points: 2, label: "6. Do you eat _______ fruit?", options: ["much", "many", "some", "any"], ans: "much" },
        { id: "c5_v7", type: "select", points: 2, label: "7. Do you eat _______ bananas?", options: ["much", "many", "some", "any"], ans: "many" },
        { id: "c5_v8", type: "select", points: 2, label: "8. I need _______ tomatoes for my salad.", options: ["much", "many", "some", "any"], ans: "some" },
        { id: "c5_v9", type: "select", points: 2, label: "9. Do you need _______ sugar?", options: ["much", "many", "some", "any"], ans: "any" },
        { id: "c5_v10", type: "select", points: 2, label: "10. There isn't _______ butter in the fridge.", options: ["much", "many", "some", "any"], ans: "any" }
      ]
    },
    reading: {
      maxScore: 20,
      title: "Part 3: Reading — Chọn món đúng & Sửa từ sai (~74 từ)",
      passage: "Hi, I am Hoa. I always try to eat good food every day. For breakfast, I usually have cereal and yogurt with a banana. For lunch, I eat rice, chicken, and vegetables. I eat a lot of fruit like grapes and peaches. I never eat candy or potato chips because I don't like too much sugar and oil. For dinner, I often make a fresh salad with tomatoes, onions, and cucumbers, and drink iced tea.",
      tasks: [
        { id: "c5_r1", type: "radio", points: 4, label: "1. Món nào Hoa CÓ ăn buổi sáng?", options: ["yogurt", "soda"], ans: "yogurt" },
        { id: "c5_r2", type: "radio", points: 4, label: "2. Món nào Hoa CÓ ăn buổi trưa?", options: ["chicken", "candy"], ans: "chicken" },
        { id: "c5_r3", type: "radio", points: 4, label: "3. Đồ uống nào Hoa CÓ uống buổi tối?", options: ["iced tea", "potato chips"], ans: "iced tea" },
        { id: "c5_r4", type: "text", points: 4, label: "4. Sửa 1 từ sai: 'Hoa eats a lot of [candy] like grapes and peaches.'", placeholder: "Nhập từ đúng...", ans: ["fruit"] },
        { id: "c5_r5", type: "text", points: 4, label: "5. Sửa 1 từ sai: 'She makes a salad with tomatoes, onions, and [carrots].'", placeholder: "Nhập từ đúng...", ans: ["cucumbers", "cucumber"] }
      ]
    },
    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Viết câu trả lời đầy đủ bằng tiếng Anh:",
      prompts: [
        { id: "w1", q: "What do you usually have for breakfast and lunch?", placeholder: "For breakfast, I have..." },
        { id: "w2", q: "What is your favorite food? How often do you eat it?", placeholder: "My favorite food is..." },
        { id: "w3", q: "What do you need to make a salad or sandwich?", placeholder: "I need some..." }
      ]
    },
    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (10 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi, sau đó bấm Ghi âm trả lời rõ ràng.",
      questions: [
        { id: 1, topic: "Food", q: "What is your favorite food?" },
        { id: 2, topic: "Eating Habits", q: "How often do you eat fruit and vegetables?" },
        { id: 3, topic: "Meals", q: "What do you like to eat for breakfast, lunch, and dinner?" },
        { id: 4, topic: "Ingredients", q: "What do you need to make a sandwich or juice?" },
        { id: 5, topic: "Routine", q: "How often do you read books and make dinner?" },
        { id: 6, topic: "Direction", q: "Where is the factory or theater?" },
        { id: 7, topic: "Direction", q: "Where is the bus station or hospital?" },
        { id: 8, topic: "Describing", q: "Describe this house." },
        { id: 9, topic: "Describing", q: "Describe this park." },
        { id: 10, topic: "Shopping List", q: "How much are the apples and orange juice?" }
      ]
    },
    quickFeedbackTemplates: {
      listening: ["Nghe rõ món ăn, nguyên liệu và phân biệt tốt Yes/No.", "Cần nghe kỹ hơn các danh từ chỉ đồ ăn không đếm được."],
      vocabGrammar: ["Phân biệt tốt much/many và some/any.", "Cần ôn lại khi nào dùng 'some' (câu khẳng định) và 'any' (phủ định/câu hỏi)."],
      reading: ["Đọc hiểu tốt và phát hiện đúng từ sai trong câu.", "Cần đọc kỹ lại chi tiết các loại rau củ và bữa ăn."],
      writing: ["Dùng đúng 'some / any' và từ vựng chủ đề ăn uống.", "Chú ý danh từ số nhiều khi nói về hoa quả, rau củ."],
      speaking: ["Diễn đạt tự nhiên thói quen ăn uống và nguyên liệu món ăn.", "Luyện thêm cách liệt kê nhiều món và giá tiền rõ ràng."]
    }
  },
  {
    id: 6,
    title: "Cycle 6 Check-up",
    unitsLabel: "Units 23 – 25",
    reviewFile: "Review_ U23-U25.pptx",
    durationMinutes: 30,
    maxViolations: 3,
    comingSoon: false,
    description: "Past Events 1 & 2, Planning & Future (Listening sắp xếp thứ tự ~44s, Nối V1-V2, Past/Future, Reading ~80 từ, Writing & 10 câu Speaking).",
    reviewSummary: [
      { unit: "Unit 23", title: "Past Events 1", vocab: ["start / started", "stop / stopped", "choose / chose", "help / helped", "pay / paid", "take / took", "see / saw", "talk / talked", "ask / asked", "need / needed", "want / wanted", "put / put"], pattern: "What did you do yesterday? → Yesterday, I helped my mother / saw a movie." },
      { unit: "Unit 24", title: "Past Events 2", vocab: ["yesterday", "last weekend", "last night", "go / went", "eat / ate", "meet / met", "buy / bought", "stay / stayed", "visit / visited", "fun / wonderful"], pattern: "How was your weekend? → It was fun! I went to... / stayed home." },
      { unit: "Unit 25", title: "Planning & Future", vocab: ["plan", "tomorrow", "next week", "next weekend", "next month", "holiday", "trip", "beach", "party", "relax"], pattern: "What are you going to do next weekend? → I am going to take a trip to the beach." }
    ],
    listening: {
      maxScore: 20, maxPlays: 2,
      audioFile: "audio/tests/c6_listening.wav",
      title: "Part 1: Listening — Sắp xếp thứ tự sự kiện 1→4 & Điền từ (~44 giây)",
      instruction: "Nghe hội thoại giữa Mai và Minh (tối đa 2 lần) rồi đánh số thứ tự xảy ra 1 → 4.",
      scriptLines: [
        { speaker: "A", text: "Hey Minh! How was your weekend? Did you stay home?" },
        { speaker: "B", text: "No, it was wonderful! On Saturday morning, I woke up early and helped my mother clean the house." },
        { speaker: "A", text: "Oh, you're so hardworking! What did you do next?" },
        { speaker: "B", text: "In the afternoon, I met my best friend, and we saw a really funny movie. Then, last night, we ate fish and salad together!" },
        { speaker: "A", text: "Sounds great! Do you have any plans for next weekend?" },
        { speaker: "B", text: "Yes! I'm going to take a trip to the beach with my family and just relax." },
        { speaker: "A", text: "Wow, have a nice holiday!" }
      ],
      tasks: [
        { id: "c6_l1", type: "select", points: 4, label: "1. Thứ tự của: 'Helped his mother clean the house.'", options: ["1", "2", "3", "4"], ans: "1" },
        { id: "c6_l2", type: "select", points: 4, label: "2. Thứ tự của: 'Met his friend and saw a funny movie.'", options: ["1", "2", "3", "4"], ans: "2" },
        { id: "c6_l3", type: "select", points: 4, label: "3. Thứ tự của: 'Ate fish and salad together last night.'", options: ["1", "2", "3", "4"], ans: "3" },
        { id: "c6_l4", type: "select", points: 4, label: "4. Thứ tự của: 'Take a trip to the beach next weekend.'", options: ["1", "2", "3", "4"], ans: "4" },
        { id: "c6_l5", type: "text", points: 4, label: "5. Minh thinks his weekend was (1 từ):", placeholder: "Điền 1 từ...", ans: ["wonderful"] }
      ]
    },
    vocabGrammar: {
      maxScore: 20,
      title: "Part 2: Vocabulary & Grammar (Nối V1–V2 • Phân loại Past / Future)",
      tasks: [
        { id: "c6_v1", type: "select", points: 2, label: "1. Quá khứ của 'go':", options: ["went", "ate", "bought", "saw", "helped"], ans: "went" },
        { id: "c6_v2", type: "select", points: 2, label: "2. Quá khứ của 'eat':", options: ["went", "ate", "bought", "saw", "helped"], ans: "ate" },
        { id: "c6_v3", type: "select", points: 2, label: "3. Quá khứ của 'buy':", options: ["went", "ate", "bought", "saw", "helped"], ans: "bought" },
        { id: "c6_v4", type: "select", points: 2, label: "4. Quá khứ của 'see':", options: ["went", "ate", "bought", "saw", "helped"], ans: "saw" },
        { id: "c6_v5", type: "select", points: 2, label: "5. Quá khứ của 'help':", options: ["went", "ate", "bought", "saw", "helped"], ans: "helped" },
        { id: "c6_v6", type: "radio", points: 2, label: "6. 'Yesterday, I stayed home.' thuộc thì:", options: ["Past", "Future"], ans: "Past" },
        { id: "c6_v7", type: "radio", points: 2, label: "7. 'Next week, I am going to visit my uncle.' thuộc thì:", options: ["Past", "Future"], ans: "Future" },
        { id: "c6_v8", type: "radio", points: 2, label: "8. 'Did you meet your friend last night?' thuộc thì:", options: ["Past", "Future"], ans: "Past" },
        { id: "c6_v9", type: "radio", points: 2, label: "9. 'Tomorrow, we are going to go to the beach.' thuộc thì:", options: ["Past", "Future"], ans: "Future" },
        { id: "c6_v10", type: "radio", points: 2, label: "10. 'Last weekend, I bought a new shirt.' thuộc thì:", options: ["Past", "Future"], ans: "Past" }
      ]
    },
    reading: {
      maxScore: 20,
      title: "Part 3: Reading — Phân loại Past/Future & Trả lời ngắn (~80 từ)",
      passage: "Last weekend was really fun for Minh! On Saturday morning, he woke up at 7 o'clock and helped his mother clean the kitchen. In the afternoon, he met his friend Tuan and bought two books at the mall. Last night, he stayed home, ate rice with fish, and watched TV. Now, Minh is planning his next holiday. Next month, he is going to take a trip to the beach with his family. They are going to swim and relax for three days!",
      tasks: [
        { id: "c6_r1", type: "radio", points: 4, label: "1. 'helped his mother clean the kitchen':", options: ["Past", "Future"], ans: "Past" },
        { id: "c6_r2", type: "radio", points: 4, label: "2. 'bought two books at the mall':", options: ["Past", "Future"], ans: "Past" },
        { id: "c6_r3", type: "radio", points: 4, label: "3. 'take a trip to the beach and relax':", options: ["Past", "Future"], ans: "Future" },
        { id: "c6_r4", type: "text", points: 4, label: "4. Where did Minh buy two books?", placeholder: "at the...", ans: ["at the mall", "mall", "the mall"] },
        { id: "c6_r5", type: "text", points: 4, label: "5. How many days are they going to stay at the beach?", placeholder: "three days", ans: ["three days", "3 days", "three", "3"] }
      ]
    },
    writing: {
      maxScore: 10,
      title: "Part 4: Writing — Trả lời câu hỏi trực tiếp (Giáo viên chấm)",
      instruction: "Viết câu trả lời đầy đủ bằng tiếng Anh:",
      prompts: [
        { id: "w1", q: "What did you do yesterday?", placeholder: "Yesterday, I..." },
        { id: "w2", q: "Where did you go last weekend? How was it?", placeholder: "Last weekend, I went to... It was..." },
        { id: "w3", q: "What are you going to do next weekend or next month?", placeholder: "Next weekend, I am going to..." }
      ]
    },
    speaking: {
      maxScore: 30,
      title: "Part 5: Speaking — Mr. Henry hỏi trực tiếp (10 câu độc lập)",
      instruction: "Bấm nút Loa để Mr. Henry đọc câu hỏi, sau đó bấm Ghi âm trả lời rõ ràng.",
      questions: [
        { id: 1, topic: "Personal Interest", q: "Do you like your job or study? Why?" },
        { id: 2, topic: "Daily Routine", q: "What time do you usually eat breakfast and dinner?" },
        { id: 3, topic: "Food", q: "Do you prefer sandwiches, hamburgers, milk, or tea?" },
        { id: 4, topic: "Past Events", q: "What did you do last week?" },
        { id: 5, topic: "Past Events", q: "Did you go out or study English last weekend?" },
        { id: 6, topic: "Past Events", q: "What did you eat last night?" },
        { id: 7, topic: "Future Plan", q: "What are you going to do next month?" },
        { id: 8, topic: "Future Plan", q: "Are you going to meet friends or watch TV tomorrow?" },
        { id: 9, topic: "Describing", q: "Describe the kitchen picture." },
        { id: 10, topic: "Price", q: "How much are the carrots and grapes?" }
      ]
    },
    quickFeedbackTemplates: {
      listening: ["Nghe và sắp xếp trình tự sự kiện rất chính xác.", "Cần chú ý các mốc thời gian (Saturday morning, last night, next weekend)."],
      vocabGrammar: ["Nhớ tốt động từ bất quy tắc (V2) và phân biệt Past / Future.", "Cần ôn lại cấu trúc 'be going to + V' và chia động từ quá khứ đơn."],
      reading: ["Đọc hiểu tốt đoạn văn dài và xác định đúng Past vs Future.", "Cần đọc kỹ để lấy đúng thông tin ngắn (địa điểm, số ngày)."],
      writing: ["Chia đúng thì quá khứ đơn và tương lai gần.", "Chú ý dùng V2/V-ed khi kể chuyện đã qua."],
      speaking: ["Kể lại cuối tuần và nói về kế hoạch tương lai rất tự tin.", "Luyện thêm phát âm đuôi -ed (-t, -d, -id) ở các động từ quá khứ."]
    }
  }
];
