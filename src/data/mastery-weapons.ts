import { MASTERY_WEAPONS_PACK_2 } from "./mastery-weapons-pack2";
import { MASTERY_WEAPONS_PACK_3 } from "./mastery-weapons-pack3";
import { MASTERY_WEAPONS_SPECIAL } from "./mastery-weapons-special";

export type WeaponTheme =
  | "打工人日常"
  | "政府与社会"
  | "科技与教育"
  | "城市与环保"
  | "文化与消费"
  | "小作文专项"
  | "口语Part2串题";

export interface WeaponRhythmPart {
  en: string;
  zh: string;
}

export interface WeaponWritingShell {
  id: string;
  topicTag: string;
  questionZh: string;
  beforeBlank: string;
  beforeZh: string;
  afterBlank: string;
  afterZh: string;
  targetFill: string;
  fullZh: string;
  whyBand75: string;
}

export interface WeaponSpeakBeat {
  en: string;
  zh: string;
  isWeapon?: boolean;
}

export interface MasteryWeapon {
  id: string;
  num: number;
  theme: WeaponTheme;
  hookTitle: string;
  phrase: string;
  meaningZh: string;
  replacePlain: string;
  rhythmParts: WeaponRhythmPart[];
  storyHookZh: string;
  quickCheck: {
    promptZh: string;
    options: {
      labelZh: string;
      enSnippet: string;
      isCorrect: boolean;
      feedbackZh: string;
    }[];
  };
  listeningDrill: {
    partTag: string;
    scenarioZh: string;
    audioText: string;
    questionZh: string;
    options: {
      labelZh: string;
      isCorrect: boolean;
      noteZh: string;
    }[];
    paraphraseExamEn: string;
    paraphraseAudioEn: string;
    paraphraseTipZh: string;
  };
  writingShells: WeaponWritingShell[];
  speakingRescue: {
    partTag: string;
    examinerEn: string;
    examinerZh: string;
    beats: WeaponSpeakBeat[];
    swapEndings: {
      en: string;
      zh: string;
    }[];
  };
  realLifeTransfer: {
    promptZh: string;
    starterHintEn: string;
    starterHintZh: string;
    keywords: string[];
  };
  bossCheck: {
    scenarioZh: string;
    correctEn: string;
    distractorsEn: [string, string];
  };
}

export const WEAPON_THEMES: readonly ("全部" | WeaponTheme)[] = [
  "全部",
  "打工人日常",
  "政府与社会",
  "科技与教育",
  "城市与环保",
  "文化与消费",
  "小作文专项",
  "口语Part2串题",
];

const CORE_MASTERY_WEAPONS: MasteryWeapon[] = [
  {
    id: "w-01-ease-burden",
    num: 1,
    theme: "打工人日常",
    hookTitle: "给打工人/政府「减减负」怎么说？1 招通吃 3 类大作文",
    phrase: "ease the burden on",
    meaningZh: "减轻……的负担",
    replacePlain: "make it less hard for",
    rhythmParts: [
      { en: "ease", zh: "松一口气" },
      { en: "the burden", zh: "背上的大包袱" },
      { en: "on", zh: "压在谁身上" },
    ],
    storyHookZh:
      "房贷、加班、早高峰像块大石头压在肩上（burden），帮人把石头往外挪一点松口气就是 ease。比初中英语 make it easier 高级两个段位！",
    quickCheck: {
      promptZh: "想说「地铁新线减轻了早高峰交通的负担」，哪个最地道？",
      options: [
        {
          labelZh: "用今天这招：给交通卸掉大包袱",
          enSnippet: "ease the burden on public transport",
          isCorrect: true,
          feedbackZh: "秒懂！ease + the burden + on，介词永远跟 on（压在谁肩上）。",
        },
        {
          labelZh: "中式直译：让交通没有重东西",
          enSnippet: "make the traffic no heavy thing",
          isCorrect: false,
          feedbackZh: "哈哈太直译啦！地道英文直接说 ease the burden on。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 1 · 职场福利",
      scenarioZh: "HR 正在跟新员工聊公司每周两天居家办公的好处。",
      audioText:
        "Working from home twice a week really helps ease the burden on commuters.",
      questionZh: "听完这句，居家办公主要帮到了什么？",
      options: [
        {
          labelZh: "减轻了通勤族每天挤车赶路的负担",
          isCorrect: true,
          noteZh: "精准抓住 ease the burden on commuters（通勤族）！",
        },
        {
          labelZh: "公司能省下一大半电费和房租",
          isCorrect: false,
          noteZh: "音频没提省钱，提的是帮 commuters（通勤的人）减负。",
        },
        {
          labelZh: "员工可以不用参加周一早会",
          isCorrect: false,
          noteZh: "音频说的是 weekly remote work 帮通勤族减负。",
        },
      ],
      paraphraseExamEn: "reduce daily stress for staff travelling to work",
      paraphraseAudioEn: "ease the burden on commuters",
      paraphraseTipZh:
        "雅思听力最爱把试卷上的 reduce stress 偷偷换成音频里的 ease the burden on！",
    },
    writingShells: [
      {
        id: "w01-s1",
        topicTag: "顾家北 #1 · 政府与医疗",
        questionZh: "政府应不应该提供免费医疗？",
        beforeBlank: "Free healthcare can",
        beforeZh: "免费医疗可以",
        afterBlank: "low-income families.",
        afterZh: "低收入家庭。",
        targetFill: "ease the burden on",
        fullZh: "免费医疗可以减轻低收入家庭的负担。",
        whyBand75: "动词 ease + 抽象名词 burden，考官一眼认出 7.5 级学术搭配。",
      },
      {
        id: "w01-s2",
        topicTag: "顾家北 #22 · 城市交通",
        questionZh: "大力发展公共交通的好处是什么？",
        beforeBlank: "Better subway lines",
        beforeZh: "更完善的地铁线",
        afterBlank: "city roads.",
        afterZh: "城市道路。",
        targetFill: "ease the burden on",
        fullZh: "更完善的地铁线减轻了城市道路的负担。",
        whyBand75: "不用背复杂交通词，换个主语和宾语就能稳拿高分！",
      },
      {
        id: "w01-s3",
        topicTag: "Simon Band 9 · 教育科技",
        questionZh: "AI 工具进入课堂有什么好处？",
        beforeBlank: "AI grading tools",
        beforeZh: "AI 批改工具",
        afterBlank: "busy teachers.",
        afterZh: "忙碌的老师。",
        targetFill: "ease the burden on",
        fullZh: "AI 批改工具减轻了忙碌老师的负担。",
        whyBand75: "同一套积木横跨医疗、交通、教育 3 大题库，根本不用死背！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 远程办公",
      examinerEn: "Do you think working from home is a good idea?",
      examinerZh: "你觉得在家办公是个好主意吗？",
      beats: [
        { en: "Definitely.", zh: "必须的。" },
        { en: "It really helps ease the burden on", zh: "它真的大大减轻了……的负担", isWeapon: true },
        { en: "people with a long commute.", zh: "通勤时间很长的人。" },
      ],
      swapEndings: [
        { en: "people with a long commute.", zh: "通勤时间很长的人" },
        { en: "busy working parents.", zh: "忙碌的职场爸妈" },
        { en: "tired office workers like me.", zh: "像我这样累瘫的打工人" },
      ],
    },
    realLifeTransfer: {
      promptZh: "换成你工作/生活里真实想说的一句话（只要用上 ease the burden on 就过关！）",
      starterHintEn: "Using AI tools can ease the burden on my team.",
      starterHintZh: "用 AI 工具能减轻我们团队的负担。",
      keywords: ["ease", "burden"],
    },
    bossCheck: {
      scenarioZh: "明天想用英文说「这招能减轻大家的压力/负担」，脱口而出哪个？",
      correctEn: "ease the burden on everyone",
      distractorsEn: ["down the heavy for everyone", "easy the pressure to everyone"],
    },
  },
  {
    id: "w-02-strike-balance",
    num: 2,
    theme: "打工人日常",
    hookTitle: "职场/环保/育儿万能金句：「在两者间找平衡」",
    phrase: "strike a balance between",
    meaningZh: "在……之间找到平衡",
    replacePlain: "keep both sides okay",
    rhythmParts: [
      { en: "strike", zh: "精准敲中" },
      { en: "a balance", zh: "天平的平衡点" },
      { en: "between", zh: "在 A 和 B 之间" },
    ],
    storyHookZh:
      "别再只用 find a balance 了！老外和 Simon 范文最爱用 strike（像敲钟一样精准敲出平衡），后面固定接 between A and B。",
    quickCheck: {
      promptZh: "想说「在工作和生活之间找到平衡」，哪个最拉风？",
      options: [
        {
          labelZh: "精准敲出天平平衡点",
          enSnippet: "strike a balance between work and life",
          isCorrect: true,
          feedbackZh: "绝了！动词 strike 一出来，考官就知道你词汇量很地道。",
        },
        {
          labelZh: "中式平铺直叙",
          enSnippet: "do a balance for work and life",
          isCorrect: false,
          feedbackZh: "英文不说 do a balance，记住动词是 strike，介词是 between！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 3 · 课题讨论",
      scenarioZh: "两位大学生正在商量小组报告怎么兼顾趣味性和专业度。",
      audioText:
        "We need to strike a balance between fun stories and hard data in our talk.",
      questionZh: "他们觉得这次演讲最需要做到什么？",
      options: [
        {
          labelZh: "在有趣的故事和硬核数据之间做好平衡",
          isCorrect: true,
          noteZh: "一下就听懂了！fun stories and hard data。",
        },
        {
          labelZh: "把所有数据删掉，只讲笑话",
          isCorrect: false,
          noteZh: "不是删掉，是 strike a balance（两者兼顾平衡）。",
        },
        {
          labelZh: "把演讲时间缩短一半",
          isCorrect: false,
          noteZh: "没提时长，重点是内容比例的平衡。",
        },
      ],
      paraphraseExamEn: "combine engaging examples with statistics equally",
      paraphraseAudioEn: "strike a balance between fun stories and hard data",
      paraphraseTipZh:
        "只要题干出现 equally / both ... and ...，竖起耳朵听音频里的 strike a balance！",
    },
    writingShells: [
      {
        id: "w02-s1",
        topicTag: "顾家北 #26 · 职场与幸福",
        questionZh: "现代人越来越忙，工作和生活怎么选？",
        beforeBlank: "Workers must",
        beforeZh: "打工人必须",
        afterBlank: "career and family.",
        afterZh: "事业和家庭。",
        targetFill: "strike a balance between",
        fullZh: "打工人必须在事业和家庭之间找到平衡。",
        whyBand75: "讨论双边观点（Discuss both views）的结尾万能收官句！",
      },
      {
        id: "w02-s2",
        topicTag: "顾家北 #34 · 经济与环保",
        questionZh: "发展经济和保护环境冲突怎么办？",
        beforeBlank: "Governments should",
        beforeZh: "政府应当",
        afterBlank: "growth and nature.",
        afterZh: "增长与自然。",
        targetFill: "strike a balance between",
        fullZh: "政府应当在经济增长与自然保护之间找到平衡。",
        whyBand75: "环保类大作文用这一句，立意瞬间拔高到 7.5+。",
      },
      {
        id: "w02-s3",
        topicTag: "Simon Band 9 · 教育方式",
        questionZh: "孩子应该专心学习还是多玩耍？",
        beforeBlank: "Schools need to",
        beforeZh: "学校需要",
        afterBlank: "study and play.",
        afterZh: "学习和玩耍。",
        targetFill: "strike a balance between",
        fullZh: "学校需要在学习和玩耍之间找到平衡。",
        whyBand75: "只要考题有两个对立选项，这招 100% 能用上！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 现代生活",
      examinerEn: "Is it hard for young people to manage their time today?",
      examinerZh: "现在年轻人管理时间是不是挺难的？",
      beats: [
        { en: "Honestly, yes.", zh: "老实说，是的。" },
        { en: "It's tough to strike a balance between", zh: "真的很难在……之间找到平衡", isWeapon: true },
        { en: "overtime work and rest.", zh: "加班和休息。" },
      ],
      swapEndings: [
        { en: "overtime work and rest.", zh: "加班和休息" },
        { en: "saving money and enjoying life.", zh: "存钱和享受生活" },
        { en: "studying IELTS and full-time work.", zh: "考雅思和全职工作" },
      ],
    },
    realLifeTransfer: {
      promptZh: "说说你现在最难平衡的两件事是什么？",
      starterHintEn: "I try to strike a balance between my job and IELTS.",
      starterHintZh: "我正努力在工作和备考雅思之间找平衡。",
      keywords: ["strike", "balance"],
    },
    bossCheck: {
      scenarioZh: "想在口语或作文里优雅地说「兼顾效率和质量」，选哪个？",
      correctEn: "strike a balance between speed and quality",
      distractorsEn: ["make a flat with speed and quality", "hit equal on speed and quality"],
    },
  },
  {
    id: "w-03-double-edged",
    num: 3,
    theme: "科技与教育",
    hookTitle: "所有科技/AI/手机题的万能开头：「一把双刃剑」",
    phrase: "a double-edged sword",
    meaningZh: "一把双刃剑（有利也有弊）",
    replacePlain: "has good and bad sides",
    rhythmParts: [
      { en: "a double-edged", zh: "两面都开刃的" },
      { en: "sword", zh: "宝剑（注意 w 不发音！）" },
    ],
    storyHookZh:
      "发音偷偷记个坑：sword 里的 w 是哑巴，读作 /sɔːd/，不是「斯沃德」！手机、AI、网购、旅游，凡是「好坏参半」的题全都能直接甩出这把剑。",
    quickCheck: {
      promptZh: "读音和意思双重小测试：关于 a double-edged sword 哪个是对的？",
      options: [
        {
          labelZh: "w 不发音，表示一件事「有利也有弊」",
          enSnippet: "AI is a double-edged sword",
          isCorrect: true,
          feedbackZh: "记住了！不读 w，而且直接替代烂大街的 has advantages and disadvantages。",
        },
        {
          labelZh: "表示一件事「百害而无一利」",
          enSnippet: "totally bad",
          isCorrect: false,
          feedbackZh: "双刃剑是指「两面锋利」——用好了帮自己，用不好伤自己，即有利有弊！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 4 · 科技讲座",
      scenarioZh: "教授正在评价社交媒体对青少年交友的影响。",
      audioText:
        "Social media is a double-edged sword: it connects teens, yet raises anxiety.",
      questionZh: "教授对社交媒体的态度是？",
      options: [
        {
          labelZh: "既有好处（连接彼此），也有坏处（增加焦虑）",
          isCorrect: true,
          noteZh: "完全听懂！double-edged sword 后面一正一反完美呼应。",
        },
        {
          labelZh: "应该彻底禁止青少年上网",
          isCorrect: false,
          noteZh: "教授的态度是客观中立（有利有弊），并没有要求禁止。",
        },
        {
          labelZh: "社交媒体完全消除了孤独感",
          isCorrect: false,
          noteZh: "后面转折说了 yet raises anxiety（却提高了焦虑）。",
        },
      ],
      paraphraseExamEn: "brings both benefits and drawbacks",
      paraphraseAudioEn: "is a double-edged sword",
      paraphraseTipZh:
        "听到 double-edged sword，答案 99% 对应试卷上的 both positive and negative / mixed effects！",
    },
    writingShells: [
      {
        id: "w03-s1",
        topicTag: "顾家北 #18 · 科技与手机",
        questionZh: "智能手机让人更方便还是更孤单？",
        beforeBlank: "Smartphones are",
        beforeZh: "智能手机是",
        afterBlank: "for modern users.",
        afterZh: "对现代用户来说。",
        targetFill: "a double-edged sword",
        fullZh: "对现代用户来说，智能手机是一把双刃剑。",
        whyBand75: "放在大作文第一段最后一句，自然引出后文先写好处再写坏处！",
      },
      {
        id: "w03-s2",
        topicTag: "顾家北 #41 · 国际旅游",
        questionZh: "旅游业爆发对当地是好是坏？",
        beforeBlank: "Mass tourism is",
        beforeZh: "大众旅游是",
        afterBlank: "for small towns.",
        afterZh: "对小镇来说。",
        targetFill: "a double-edged sword",
        fullZh: "对小镇来说，大众旅游是一把双刃剑。",
        whyBand75: "短短 8 个词，直接立住高分全文总论点。",
      },
      {
        id: "w03-s3",
        topicTag: "Simon Band 9 · 人工智能",
        questionZh: "AI 替代人工工作是进步还是威胁？",
        beforeBlank: "Rapid AI growth acts as",
        beforeZh: "AI 的高速发展就像",
        afterBlank: "in the job market.",
        afterZh: "在职场中。",
        targetFill: "a double-edged sword",
        fullZh: "AI 的高速发展在职场中就像一把双刃剑。",
        whyBand75: "用 acts as 替换 is，画面感拉满！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 科技影响",
      examinerEn: "Has technology made our lives better?",
      examinerZh: "科技让我们的生活变好了吗？",
      beats: [
        { en: "I'd say it's", zh: "我觉得它就是" },
        { en: "a double-edged sword.", zh: "一把双刃剑。", isWeapon: true },
        { en: "It saves time, but we never log off.", zh: "它省了时间，但我们永远下不了班。" },
      ],
      swapEndings: [
        { en: "It saves time, but we never log off.", zh: "省了时间，但永远下不了班" },
        { en: "It's super handy, yet quite addictive.", zh: "超方便，但也挺让人上瘾的" },
        { en: "It helps us chat, yet feels less real.", zh: "方便聊天，但少点真实感" },
      ],
    },
    realLifeTransfer: {
      promptZh: "你觉得工作/生活里有什么东西也是「双刃剑」？（比如微信、咖啡、加班费）",
      starterHintEn: "Work chat apps are a double-edged sword for me.",
      starterHintZh: "办公聊天软件对我来说是一把双刃剑。",
      keywords: ["double-edged", "sword"],
    },
    bossCheck: {
      scenarioZh: "考官问「网购好不好」，你想帅气回答「它是把双刃剑」，选哪个？",
      correctEn: "Online shopping is a double-edged sword.",
      distractorsEn: ["Online shopping is a two-knife tool.", "Online shopping is double edge."],
    },
  },
  {
    id: "w-04-heavy-toll",
    num: 4,
    theme: "打工人日常",
    hookTitle: "吐槽熬夜/污染/内卷「太伤身体了」的 7.5 级表达",
    phrase: "take a heavy toll on",
    meaningZh: "对……造成沉重损耗/伤害",
    replacePlain: "be very bad for",
    rhythmParts: [
      { en: "take", zh: "收取" },
      { en: "a heavy toll", zh: "沉重的过路费/代价" },
      { en: "on", zh: "算在谁头上" },
    ],
    storyHookZh:
      "toll 本意是高速「过路费」。每天熬夜加班，身体就像一直在交高昂的过路费（take a heavy toll on your health），画面感一下就记牢了！",
    quickCheck: {
      promptZh: "想说「长期压力对心理健康伤害很大」，哪个最戳考官？",
      options: [
        {
          labelZh: "让心理健康付出沉重代价",
          enSnippet: "take a heavy toll on mental health",
          isCorrect: true,
          feedbackZh: "太地道了！再也不用干巴巴的 is very bad for health 了。",
        },
        {
          labelZh: "生硬直译",
          enSnippet: "hurt mental health very big",
          isCorrect: false,
          feedbackZh: "英语里表达「长期消耗伤害」，用 take a heavy toll on 最传神。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 2 · 健康广播",
      scenarioZh: "电台医生在聊长期睡眠不足对上班族的影响。",
      audioText:
        "Sleeping under six hours every night can take a heavy toll on your memory.",
      questionZh: "医生警告长期睡不够 6 小时会导致什么？",
      options: [
        {
          labelZh: "会对记忆力造成很严重的损耗",
          isCorrect: true,
          noteZh: "一耳命中！take a heavy toll on your memory。",
        },
        {
          labelZh: "让人白天更不容易发胖",
          isCorrect: false,
          noteZh: "音频说的是伤害 memory（记忆力）。",
        },
        {
          labelZh: "只影响老年人，不影响年轻人",
          isCorrect: false,
          noteZh: "音频没有区分年龄，强调的是每天睡不够 6 小时的后果。",
        },
      ],
      paraphraseExamEn: "seriously damage brain function",
      paraphraseAudioEn: "take a heavy toll on your memory",
      paraphraseTipZh:
        "听力题干写 seriously damage / negatively affect，音频常常变成 take a heavy toll on！",
    },
    writingShells: [
      {
        id: "w04-s1",
        topicTag: "顾家北 #29 · 健康与加班",
        questionZh: "现代快节奏生活有什么坏处？",
        beforeBlank: "Long working hours",
        beforeZh: "超长工作时间",
        afterBlank: "people's health.",
        afterZh: "人们的健康。",
        targetFill: "take a heavy toll on",
        fullZh: "超长工作时间对人们的健康造成沉重损耗。",
        whyBand75: "直接把 5.5 分的 bad for health 升级成 7.5+ 地道动宾短语。",
      },
      {
        id: "w04-s2",
        topicTag: "顾家北 #35 · 环境污染",
        questionZh: "过度使用塑料和汽车有什么后果？",
        beforeBlank: "Air pollution can",
        beforeZh: "空气污染会",
        afterBlank: "local wildlife.",
        afterZh: "当地野生动物。",
        targetFill: "take a heavy toll on",
        fullZh: "空气污染会对当地野生动物造成沉重伤害。",
        whyBand75: "环保题、气候题、动物保护题全都能直接套！",
      },
      {
        id: "w04-s3",
        topicTag: "Simon Band 9 · 社交媒体",
        questionZh: "青少年沉迷手机有什么害处？",
        beforeBlank: "Endless screen time may",
        beforeZh: "无休止的屏幕时间可能",
        afterBlank: "young eyes.",
        afterZh: "年轻人的眼睛。",
        targetFill: "take a heavy toll on",
        fullZh: "无休止的屏幕时间可能严重损耗年轻人的视力。",
        whyBand75: "情态动词 may + take a heavy toll on，语气客观又高级。",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 熬夜与睡眠",
      examinerEn: "Do you often stay up late?",
      examinerZh: "你经常熬夜吗？",
      beats: [
        { en: "I used to, yeah.", zh: "以前经常，是的。" },
        { en: "But it took a heavy toll on", zh: "但它真的太损耗我的……了", isWeapon: true },
        { en: "my focus at work.", zh: "上班时的专注力。" },
      ],
      swapEndings: [
        { en: "my focus at work.", zh: "上班时的专注力" },
        { en: "my mood the next day.", zh: "第二天的心情" },
        { en: "my skin and energy.", zh: "皮肤和精力" },
      ],
    },
    realLifeTransfer: {
      promptZh: "吐槽一句最近什么事最消耗你的精力或健康？",
      starterHintEn: "Daily overtime can take a heavy toll on my energy.",
      starterHintZh: "天天加班真的太消耗我的精力了。",
      keywords: ["toll", "on"],
    },
    bossCheck: {
      scenarioZh: "表达「空气污染严重伤害肺部」，哪个最地道？",
      correctEn: "take a heavy toll on our lungs",
      distractorsEn: ["give a big hurt to our lungs", "pay a heavy money on our lungs"],
    },
  },
  {
    id: "w-05-cut-down",
    num: 5,
    theme: "城市与环保",
    hookTitle: "高频 3 词小短语：少熬夜、少排碳、少花钱全用它！",
    phrase: "cut down on",
    meaningZh: "削减、减少……的量",
    replacePlain: "use less / eat less",
    rhythmParts: [
      { en: "cut", zh: "一刀砍" },
      { en: "down", zh: "砍下去" },
      { en: "on", zh: "针对某样东西" },
    ],
    storyHookZh:
      "超好记的 3 个小词！就像拿着剪刀咔嚓一刀把多余的奶茶、碳排放、屏幕时间给「砍下来」——口语极自然，听力必考，写作也能用！",
    quickCheck: {
      promptZh: "想说「我最近在少喝含糖饮料」，最自然的是？",
      options: [
        {
          labelZh: "咔嚓砍掉糖分摄入",
          enSnippet: "cut down on sugary drinks",
          isCorrect: true,
          feedbackZh: "满分！口语里说 cut down on 比 reduce 听起来像母语者多了。",
        },
        {
          labelZh: "逐字翻译",
          enSnippet: "small my sweet drinks",
          isCorrect: false,
          feedbackZh: "用 cut down on + 名词，什么都能减！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 1 · 社区环保",
      scenarioZh: "社区管理员在介绍新版垃圾分类和节能计划。",
      audioText:
        "This new green scheme helps households cut down on plastic waste by half.",
      questionZh: "这个绿色计划能帮每户家庭做到什么？",
      options: [
        {
          labelZh: "把塑料垃圾减少一半",
          isCorrect: true,
          noteZh: "听得太准了！cut down on plastic waste by half。",
        },
        {
          labelZh: "免费领取一半的新垃圾桶",
          isCorrect: false,
          noteZh: "by half 修饰的是减少塑料垃圾的幅度。",
        },
        {
          labelZh: "水电费直接打五折",
          isCorrect: false,
          noteZh: "音频讲的是 plastic waste（塑料垃圾），不是水电费。",
        },
      ],
      paraphraseExamEn: "lower domestic rubbish by 50%",
      paraphraseAudioEn: "cut down on plastic waste by half",
      paraphraseTipZh:
        "50% = by half，lower = cut down on，雅思听力就是这样玩换词游戏的！",
    },
    writingShells: [
      {
        id: "w05-s1",
        topicTag: "顾家北 #36 · 气候变化",
        questionZh: "个人能为环保做什么？",
        beforeBlank: "Drivers should",
        beforeZh: "开车的人应该",
        afterBlank: "private car trips.",
        afterZh: "私家车出行。",
        targetFill: "cut down on",
        fullZh: "开车的人应该减少私家车出行。",
        whyBand75: "短小精悍、零拼写风险，绝不会写错！",
      },
      {
        id: "w05-s2",
        topicTag: "顾家北 #30 · 饮食健康",
        questionZh: "如何解决城市肥胖问题？",
        beforeBlank: "People need to",
        beforeZh: "人们需要",
        afterBlank: "fast food.",
        afterZh: "快餐。",
        targetFill: "cut down on",
        fullZh: "人们需要减少吃快餐。",
        whyBand75: "口语、写作、健康类话题通吃。",
      },
      {
        id: "w05-s3",
        topicTag: "Simon Band 9 · 办公效率",
        questionZh: "远程办公对员工有什么好处？",
        beforeBlank: "Remote work helps staff",
        beforeZh: "远程办公帮员工",
        afterBlank: "daily commute time.",
        afterZh: "每天通勤时间。",
        targetFill: "cut down on",
        fullZh: "远程办公帮员工大幅减少每天的通勤时间。",
        whyBand75: "比 save time 更有「砍掉冗余消耗」的力度。",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 手机与习惯",
      examinerEn: "Do you spend too much time on your phone?",
      examinerZh: "你平时刷手机时间太多了吗？",
      beats: [
        { en: "Way too much, honestly.", zh: "老实说，太多了。" },
        { en: "I'm trying to cut down on", zh: "我最近正努力减少", isWeapon: true },
        { en: "short videos before bed.", zh: "睡前刷短视频。" },
      ],
      swapEndings: [
        { en: "short videos before bed.", zh: "睡前刷短视频" },
        { en: "late-night coffee.", zh: "半夜喝咖啡" },
        { en: "impulse online shopping.", zh: "冲动网购" },
      ],
    },
    realLifeTransfer: {
      promptZh: "你最近最想减少的一件小事是什么？（外卖、奶茶、刷手机、开无用会议？）",
      starterHintEn: "I want to cut down on milk tea this month.",
      starterHintZh: "我这个月想少喝点奶茶。",
      keywords: ["cut", "down", "on"],
    },
    bossCheck: {
      scenarioZh: "想告诉朋友「我在戒/少喝咖啡」，选哪个最自然？",
      correctEn: "I'm cutting down on coffee.",
      distractorsEn: ["I'm making short my coffee.", "I'm downing coffee now."],
    },
  },
  {
    id: "w-06-make-ends-meet",
    num: 6,
    theme: "打工人日常",
    hookTitle: "打工人秒懂：「月光、入不敷出」的地道神表达",
    phrase: "make ends meet",
    meaningZh: "勉强维持生计、收支相抵",
    replacePlain: "have enough money to live",
    rhythmParts: [
      { en: "make", zh: "让" },
      { en: "ends", zh: "月初和月末两头" },
      { en: "meet", zh: "勉强接上头" },
    ],
    storyHookZh:
      "发工资那头和交房租那头（两个 ends）勉强能接上（meet），就是「收支刚好打平」；如果前面加 struggle to，就是打工人最扎心的「入不敷出、勉强糊口」！",
    quickCheck: {
      promptZh: "「物价飞涨，很多年轻人入不敷出」，怎么搭最地道？",
      options: [
        {
          labelZh: "挣扎着让两头接上",
          enSnippet: "struggle to make ends meet",
          isCorrect: true,
          feedbackZh: "满分！struggle to make ends meet 是雅思写作口语双料王炸。",
        },
        {
          labelZh: "硬译成月底没钱",
          enSnippet: "month end no meet money",
          isCorrect: false,
          feedbackZh: "记住两头接上：make ends meet（ends 一定是复数哦）。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 3 · 社会调查",
      scenarioZh: "学生正在汇报大城市年轻租客的生活成本调查结果。",
      audioText:
        "With rising rents, many graduates struggle to make ends meet on a single salary.",
      questionZh: "调查发现大城市毕业生面临什么困境？",
      options: [
        {
          labelZh: "房租太贵，只靠一份工资很难维持生计",
          isCorrect: true,
          noteZh: "精准拿捏！struggle to make ends meet on a single salary。",
        },
        {
          labelZh: "大家觉得合租认识新朋友很开心",
          isCorrect: false,
          noteZh: "音频在讲房租上涨带来的经济压力。",
        },
        {
          labelZh: "毕业生毕业后都找不到第一份工作",
          isCorrect: false,
          noteZh: "他们有工作（a single salary），只是工资不够花。",
        },
      ],
      paraphraseExamEn: "cannot easily afford basic living costs",
      paraphraseAudioEn: "struggle to make ends meet",
      paraphraseTipZh:
        "题干写 afford living costs / financial difficulty，音频里经常出现 make ends meet！",
    },
    writingShells: [
      {
        id: "w06-s1",
        topicTag: "顾家北 #24 · 大城市高房价",
        questionZh: "大城市生活成本太高带来了什么问题？",
        beforeBlank: "Young workers struggle to",
        beforeZh: "年轻打工人勉强才能",
        afterBlank: "in big cities.",
        afterZh: "在大城市里。",
        targetFill: "make ends meet",
        fullZh: "年轻打工人很难在大城市里维持生计。",
        whyBand75: "比 have no money 学术又生动 10 倍！",
      },
      {
        id: "w06-s2",
        topicTag: "顾家北 #3 · 政府补贴与福利",
        questionZh: "政府应不应该补贴低收入群体？",
        beforeBlank: "Cash support helps poor families",
        beforeZh: "现金补贴帮贫困家庭",
        afterBlank: "during hard times.",
        afterZh: "在困难时期。",
        targetFill: "make ends meet",
        fullZh: "现金补贴帮贫困家庭在困难时期维持生计。",
        whyBand75: "顾家北政府福利类高频观点，直接秒杀！",
      },
      {
        id: "w06-s3",
        topicTag: "Simon Band 9 · 兼职与学生",
        questionZh: "为什么很多大学生要打兼职？",
        beforeBlank: "Many students take part-time jobs to",
        beforeZh: "很多学生做兼职来",
        afterBlank: "at university.",
        afterZh: "在大学期间。",
        targetFill: "make ends meet",
        fullZh: "很多学生做兼职来在大学期间维持生活开支。",
        whyBand75: "因果关系极度自然，考官读起来超顺耳。",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 赚钱与物价",
      examinerEn: "Why do some people take a second job?",
      examinerZh: "为什么有些人会找一份副业？",
      beats: [
        { en: "Living costs are crazy high.", zh: "生活成本高得离谱。" },
        { en: "Many folks just want to make ends meet", zh: "很多人只是想维持收支平衡", isWeapon: true },
        { en: "and save a bit for emergencies.", zh: "顺便存点应急钱。" },
      ],
      swapEndings: [
        { en: "and save a bit for emergencies.", zh: "顺便存点应急钱" },
        { en: "without borrowing from parents.", zh: "不用向父母开口借钱" },
        { en: "while paying off their rent.", zh: "同时把房租交上" },
      ],
    },
    realLifeTransfer: {
      promptZh: "用这招写 1 句你对物价/房租/兼职的真实感受：",
      starterHintEn: "High rent makes it hard to make ends meet.",
      starterHintZh: "高房租让人很难收支平衡。",
      keywords: ["make", "ends", "meet"],
    },
    bossCheck: {
      scenarioZh: "想说「靠这份兼职才能勉强糊口」，哪个拼写完全正确？",
      correctEn: "make ends meet",
      distractorsEn: ["make end meet", "let ends touch"],
    },
  },
  {
    id: "w-07-at-expense-of",
    num: 7,
    theme: "政府与社会",
    hookTitle: "一针见血指责缺点：「以牺牲……为代价」",
    phrase: "at the expense of",
    meaningZh: "以牺牲……为代价",
    replacePlain: "and destroy / hurt ...",
    rhythmParts: [
      { en: "at the expense", zh: "花掉……的代价" },
      { en: "of", zh: "（牺牲的是谁）" },
    ],
    storyHookZh:
      "expense 是「花费、代价」。赚钱不能靠透支健康，发展不能靠毁掉环境——凡是「拿 A 去换 B、牺牲了 B」，直接塞进 at the expense of B！",
    quickCheck: {
      promptZh: "「不能以牺牲环境为代价来发展经济」，选哪个？",
      options: [
        {
          labelZh: "牺牲环境作为代价",
          enSnippet: "at the expense of the environment",
          isCorrect: true,
          feedbackZh: "绝杀！这 4 个词一出现，论证深度直接从 6 分蹦到 7.5 分。",
        },
        {
          labelZh: "中式拼接",
          enSnippet: "use environment price to grow",
          isCorrect: false,
          feedbackZh: "记住固定铁块：at the expense of + 被牺牲的对象。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 4 · 商业伦理讲座",
      scenarioZh: "讲师在批评某些快时尚品牌盲目压低成本的做法。",
      audioText:
        "Fast fashion brands often boost profits at the expense of worker safety.",
      questionZh: "讲师认为快时尚品牌提高利润的方式有什么问题？",
      options: [
        {
          labelZh: "是以牺牲工人的安全为代价换来的",
          isCorrect: true,
          noteZh: "一听就明白！at the expense of worker safety。",
        },
        {
          labelZh: "把衣服价格定得太贵没人买",
          isCorrect: false,
          noteZh: "讲师批评的是牺牲工人安全（worker safety）。",
        },
        {
          labelZh: "花太多钱请明星拍广告",
          isCorrect: false,
          noteZh: "音频没提广告，重点是利润和工人安全的冲突。",
        },
      ],
      paraphraseExamEn: "sacrificing staff wellbeing to earn more",
      paraphraseAudioEn: "boost profits at the expense of worker safety",
      paraphraseTipZh:
        "试卷上的 sacrifice（牺牲）在听力里最常变身成 at the expense of！",
    },
    writingShells: [
      {
        id: "w07-s1",
        topicTag: "顾家北 #34 · 经济与环保",
        questionZh: "经济增长应该优先于环保吗？",
        beforeBlank: "We cannot chase growth",
        beforeZh: "我们不能盲目追求增长",
        afterBlank: "our planet.",
        afterZh: "我们的地球。",
        targetFill: "at the expense of",
        fullZh: "我们不能以牺牲地球为代价去盲目追求增长。",
        whyBand75: "短短一句，逻辑犀利得像经济学人专栏。",
      },
      {
        id: "w07-s2",
        topicTag: "顾家北 #27 · 职场与家庭",
        questionZh: "为了升职加薪拼命加班值得吗？",
        beforeBlank: "Some pursue success",
        beforeZh: "有些人追求成功",
        afterBlank: "family time.",
        afterZh: "陪伴家人的时间。",
        targetFill: "at the expense of",
        fullZh: "有些人以牺牲陪伴家人的时间为代价追求成功。",
        whyBand75: "写价值观、生活方式类作文的神级对比句！",
      },
      {
        id: "w07-s3",
        topicTag: "Simon Band 9 · 媒体与隐私",
        questionZh: "媒体为了流量曝光名人隐私对吗？",
        beforeBlank: "Media outlets chase clicks",
        beforeZh: "媒体为了追逐点击量",
        afterBlank: "personal privacy.",
        afterZh: "个人隐私。",
        targetFill: "at the expense of",
        fullZh: "媒体以牺牲个人隐私为代价追逐点击量。",
        whyBand75: "媒体类话题（顾家北高频）直接秒套！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 工作与健康",
      examinerEn: "Should people work overtime to earn more money?",
      examinerZh: "人们应该为了多赚钱而加班吗？",
      beats: [
        { en: "Maybe once in a while, not always.", zh: "偶尔可以，但不能天天这样。" },
        { en: "Never chase money at the expense of", zh: "千万别以牺牲……为代价去追钱", isWeapon: true },
        { en: "your physical health.", zh: "你的身体健康。" },
      ],
      swapEndings: [
        { en: "your physical health.", zh: "你的身体健康" },
        { en: "time with loved ones.", zh: "和爱人相处的时间" },
        { en: "your own happiness.", zh: "你自己的快乐" },
      ],
    },
    realLifeTransfer: {
      promptZh: "用这招写一句「千万别为了 X 牺牲 Y」：",
      starterHintEn: "Never rush a project at the expense of quality.",
      starterHintZh: "千万别以牺牲质量为代价赶项目。",
      keywords: ["expense", "of"],
    },
    bossCheck: {
      scenarioZh: "表达「不能以牺牲孩子童年为代价卷成绩」，选哪个？",
      correctEn: "at the expense of childhood",
      distractorsEn: ["in the cost for childhood", "on the expensive of childhood"],
    },
  },
  {
    id: "w-08-bridge-gap",
    num: 8,
    theme: "政府与社会",
    hookTitle: "政府/教育/代沟题必杀技：「弥合鸿沟、拉近距离」",
    phrase: "bridge the gap between",
    meaningZh: "弥合……之间的差距/鸿沟",
    replacePlain: "make the difference smaller",
    rhythmParts: [
      { en: "bridge", zh: "架起一座桥（作动词！）" },
      { en: "the gap", zh: "中间的裂缝/差距" },
      { en: "between", zh: "连接两边" },
    ],
    storyHookZh:
      "bridge 在这里是动词「架桥」！两座山中间有条大裂谷（gap），在上面架座桥（bridge the gap），贫富差距、城乡差距、代沟全都能用它连起来！",
    quickCheck: {
      promptZh: "「在线课程能缩小城乡教育差距」，哪个最像 7.5 范文？",
      options: [
        {
          labelZh: "在城乡之间架起一座桥",
          enSnippet: "bridge the gap between city and rural schools",
          isCorrect: true,
          feedbackZh: "漂亮！名词 bridge 当动词用，瞬间让句子高级起来。",
        },
        {
          labelZh: "平淡表述",
          enSnippet: "make city and rural schools same",
          isCorrect: false,
          feedbackZh: "用 bridge the gap between，既地道又精准！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 2 · 社区中心介绍",
      scenarioZh: "社区负责人正在介绍一个让年轻人教老人用手机的公益项目。",
      audioText:
        "Our weekend tech club aims to bridge the gap between seniors and teenagers.",
      questionZh: "这个周末科技俱乐部的主要目的是？",
      options: [
        {
          labelZh: "拉近老年人和青少年之间的代沟",
          isCorrect: true,
          noteZh: "一下听穿！seniors（老人）and teenagers（青少年）。",
        },
        {
          labelZh: "帮青少年修坏掉的电脑",
          isCorrect: false,
          noteZh: "重点是 bridge the gap（弥合两代人之间的距离）。",
        },
        {
          labelZh: "教老年人考大学",
          isCorrect: false,
          noteZh: "音频没有提考大学，是促进两代人交流。",
        },
      ],
      paraphraseExamEn: "improve understanding among different age groups",
      paraphraseAudioEn: "bridge the gap between seniors and teenagers",
      paraphraseTipZh:
        "听到 bridge the gap，就去选项里找 narrow differences / bring groups closer！",
    },
    writingShells: [
      {
        id: "w08-s1",
        topicTag: "顾家北 #5 · 贫富差距",
        questionZh: "政府如何缓解社会贫富差距？",
        beforeBlank: "Fair taxes can",
        beforeZh: "公平税收可以",
        afterBlank: "the rich and the poor.",
        afterZh: "富人和穷人。",
        targetFill: "bridge the gap between",
        fullZh: "公平税收可以缩小富人和穷人之间的差距。",
        whyBand75: "社会公平类大作文标准高分动作句！",
      },
      {
        id: "w08-s2",
        topicTag: "顾家北 #12 · 在线教育",
        questionZh: "网课对偏远地区学生有什么意义？",
        beforeBlank: "Online courses help",
        beforeZh: "在线课程有助于",
        afterBlank: "urban and rural students.",
        afterZh: "城市和农村学生。",
        targetFill: "bridge the gap between",
        fullZh: "在线课程有助于缩小城乡学生之间的差距。",
        whyBand75: "教育科技题直接套，逻辑无懈可击。",
      },
      {
        id: "w08-s3",
        topicTag: "Simon Band 9 · 代际沟通",
        questionZh: "家庭聚餐为什么很重要？",
        beforeBlank: "Shared meals can",
        beforeZh: "一起吃饭可以",
        afterBlank: "older and younger generations.",
        afterZh: "老一辈和年轻一代。",
        targetFill: "bridge the gap between",
        fullZh: "一起吃饭可以弥合老一辈和年轻一代之间的代沟。",
        whyBand75: "家庭/文化类话题照样丝滑接入！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 代沟与沟通",
      examinerEn: "How can young people get along better with older generations?",
      examinerZh: "年轻人怎么才能跟长辈相处得更好？",
      beats: [
        { en: "Teaching them fun apps really helps.", zh: "教他们玩有趣的 App 挺管用的。" },
        { en: "It's an easy way to bridge the gap between", zh: "这是弥合……之间代沟的简单办法", isWeapon: true },
        { en: "parents and kids.", zh: "父母和孩子。" },
      ],
      swapEndings: [
        { en: "parents and kids.", zh: "父母和孩子" },
        { en: "two different generations.", zh: "两代人" },
        { en: "old habits and new tech.", zh: "老习惯和新科技" },
      ],
    },
    realLifeTransfer: {
      promptZh: "工作或生活里，什么事情帮你拉近了两个群体/两代人的距离？",
      starterHintEn: "Clear feedback helps bridge the gap between teams.",
      starterHintZh: "清晰的反馈有助于弥合团队之间的分歧。",
      keywords: ["bridge", "gap"],
    },
    bossCheck: {
      scenarioZh: "想说「缩小理论和实践之间的差距」，选哪个？",
      correctEn: "bridge the gap between theory and practice",
      distractorsEn: ["road the hole between theory and practice", "close the wall of theory and practice"],
    },
  },
  {
    id: "w-09-broaden-horizons",
    num: 9,
    theme: "科技与教育",
    hookTitle: "旅行/读书/留学/交友全能王：「开阔眼界」",
    phrase: "broaden our horizons",
    meaningZh: "开阔我们的眼界/视野",
    replacePlain: "let us see more new things",
    rhythmParts: [
      { en: "broaden", zh: "拓宽（broad + en）" },
      { en: "our horizons", zh: "我们的地平线/眼界" },
    ],
    storyHookZh:
      "horizon 就是海天相接的「地平线」。站在原地只能看眼前一亩三分地，把地平线往外推宽（broaden），就是超有画面感的「开阔眼界」！（记得 horizons 通常用复数，也可以换成 their / one's）",
    quickCheck: {
      promptZh: "想说「出国旅游能开阔眼界」，哪个最有 7.5 气质？",
      options: [
        {
          labelZh: "把眼前的地平线推宽",
          enSnippet: "broaden our horizons",
          isCorrect: true,
          feedbackZh: "太顺了！broaden our horizons 既好读又高级。",
        },
        {
          labelZh: "直译打开眼睛",
          enSnippet: "open our big eyes",
          isCorrect: false,
          feedbackZh: "别说 open big eyes 啦，地道说法是 broaden our horizons！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 1 · 交换生咨询",
      scenarioZh: "老师在向学生推荐暑期海外交流项目。",
      audioText:
        "Living abroad for a month will truly broaden your horizons and boost confidence.",
      questionZh: "老师说出国住一个月会带来哪两个收获？",
      options: [
        {
          labelZh: "开阔眼界，并且增强自信心",
          isCorrect: true,
          noteZh: "全中！broaden your horizons + boost confidence。",
        },
        {
          labelZh: "能直接拿到奖学金和工作签证",
          isCorrect: false,
          noteZh: "音频没提钱和签证，强调的是眼界和自信。",
        },
        {
          labelZh: "可以免修下学期的所有考试",
          isCorrect: false,
          noteZh: "没提免考，抓关键词 horizons 和 confidence。",
        },
      ],
      paraphraseExamEn: "gain a wider view of the world",
      paraphraseAudioEn: "broaden your horizons",
      paraphraseTipZh:
        "题干写 wider perspective / new cultural insight，音频一出口就是 broaden horizons！",
    },
    writingShells: [
      {
        id: "w09-s1",
        topicTag: "顾家北 #41 · 国际旅游",
        questionZh: "出国旅游比在家看纪录片好在哪？",
        beforeBlank: "Travelling abroad can",
        beforeZh: "出国旅游可以",
        afterBlank: "in real life.",
        afterZh: "在真实生活中。",
        targetFill: "broaden our horizons",
        fullZh: "出国旅游可以在真实生活中开阔我们的眼界。",
        whyBand75: "旅游、留学、全球化 3 大话题的万金油得分点！",
      },
      {
        id: "w09-s2",
        topicTag: "顾家北 #14 · 阅读与艺术",
        questionZh: "除了专业课，为什么还要读课外书？",
        beforeBlank: "Reading history books helps",
        beforeZh: "读历史书有助于",
        afterBlank: "beyond textbooks.",
        afterZh: "超越课本。",
        targetFill: "broaden our horizons",
        fullZh: "读历史书有助于在课本之外开阔我们的眼界。",
        whyBand75: "教育、文化、阅读类大作文都能直接套用。",
      },
      {
        id: "w09-s3",
        topicTag: "Simon Band 9 · 跨文化交流",
        questionZh: "学一门外语有什么长远好处？",
        beforeBlank: "Learning a second language will",
        beforeZh: "学习一门外语将会",
        afterBlank: "and spark new ideas.",
        afterZh: "并激发新想法。",
        targetFill: "broaden our horizons",
        fullZh: "学习一门外语将会开阔我们的眼界并激发新想法。",
        whyBand75: "双动词并列，流畅度满分！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 2 · 难忘的旅行",
      examinerEn: "Why do you enjoy travelling to new places?",
      examinerZh: "你为什么喜欢去新地方旅行？",
      beats: [
        { en: "It gets me out of my daily routine.", zh: "它能让我跳出每天的死循环。" },
        { en: "Meeting locals really broadens my horizons", zh: "认识当地人真的能开阔我的眼界", isWeapon: true },
        { en: "in ways videos never can.", zh: "这是刷视频永远比不了的。" },
      ],
      swapEndings: [
        { en: "in ways videos never can.", zh: "这是刷视频永远比不了的" },
        { en: "and refreshes my mind.", zh: "并且让我大脑彻底换气" },
        { en: "every single time.", zh: "每一次都是这样" },
      ],
    },
    realLifeTransfer: {
      promptZh: "对你来说，哪件事最能帮你开阔眼界？（旅行、播客、看展、认识不同行业的人？）",
      starterHintEn: "Talking to people in other jobs can broaden our horizons.",
      starterHintZh: "和不同行业的人聊天能开阔我们的眼界。",
      keywords: ["broaden", "horizon"],
    },
    bossCheck: {
      scenarioZh: "想在口语里流畅说「旅行开阔了我的眼界」，选哪个？",
      correctEn: "Travel really broadens my horizons.",
      distractorsEn: ["Travel really bigs my sky.", "Travel opens my horizon wide."],
    },
  },
  {
    id: "w-10-pave-way",
    num: 10,
    theme: "科技与教育",
    hookTitle: "写好处、写未来趋势的神动词：「为……铺平道路」",
    phrase: "pave the way for",
    meaningZh: "为……铺平道路、打好基础",
    replacePlain: "make it possible for",
    rhythmParts: [
      { en: "pave", zh: "铺柏油/铺路" },
      { en: "the way", zh: "这条路" },
      { en: "for", zh: "为了后面的大好事" },
    ],
    storyHookZh:
      "pave 就是工人拿柏油把坑坑洼洼的土路铺平（pavement 就是人行道）。今天学好这 1 招，就是在为你的雅思 7.5「铺平道路」（pave the way for Band 7.5）！",
    quickCheck: {
      promptZh: "「早期技能培训为更好的职业发展铺平道路」，选哪个？",
      options: [
        {
          labelZh: "铺平通往好职业的路",
          enSnippet: "pave the way for a better career",
          isCorrect: true,
          feedbackZh: "绝了！比 help to get a good job 高级太多了。",
        },
        {
          labelZh: "中式造词",
          enSnippet: "build a flat street to career",
          isCorrect: false,
          feedbackZh: "记住动词 pave + the way + for！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 4 · 城市基建",
      scenarioZh: "工程师在介绍新高速铁路对周边小镇的长期意义。",
      audioText:
        "The new rail link will pave the way for greener trade across the region.",
      questionZh: "工程师认为这条新铁路将带来什么长远影响？",
      options: [
        {
          labelZh: "为整个地区的绿色贸易铺平道路",
          isCorrect: true,
          noteZh: "一秒听懂！pave the way for greener trade。",
        },
        {
          labelZh: "让当地火车票价立刻涨价",
          isCorrect: false,
          noteZh: "音频讲的是促进更环保的地区贸易（greener trade）。",
        },
        {
          labelZh: "彻底取代所有市内公交车",
          isCorrect: false,
          noteZh: "说的是区域铁路贸易，不是取代公交。",
        },
      ],
      paraphraseExamEn: "create opportunities for eco-friendly business",
      paraphraseAudioEn: "pave the way for greener trade",
      paraphraseTipZh:
        "试卷上的 create opportunities for / enable future growth，在音频里常变身 pave the way for！",
    },
    writingShells: [
      {
        id: "w10-s1",
        topicTag: "顾家北 #9 · 职业与大学教育",
        questionZh: "实习经历对大学生有什么价值？",
        beforeBlank: "Internships can",
        beforeZh: "实习经历可以",
        afterBlank: "future career success.",
        afterZh: "未来的职业成功。",
        targetFill: "pave the way for",
        fullZh: "实习经历可以为未来的职业成功铺平道路。",
        whyBand75: "顾家北教育/就业类话题高分因果推导！",
      },
      {
        id: "w10-s2",
        topicTag: "顾家北 #19 · 科技创新",
        questionZh: "为什么要投资基础科学研究？",
        beforeBlank: "Clean energy research will",
        beforeZh: "清洁能源研究将会",
        afterBlank: "a greener future.",
        afterZh: "一个更绿色的未来。",
        targetFill: "pave the way for",
        fullZh: "清洁能源研究将会为一个更绿色的未来铺平道路。",
        whyBand75: "环保、科技、政府投资 3 大类通杀！",
      },
      {
        id: "w10-s3",
        topicTag: "Simon Band 9 · 儿童习惯",
        questionZh: "小时候学理财/好习惯有什么好处？",
        beforeBlank: "Good childhood habits",
        beforeZh: "良好的童年习惯",
        afterBlank: "adult independence.",
        afterZh: "成年后的独立。",
        targetFill: "pave the way for",
        fullZh: "良好的童年习惯为成年后的独立铺平道路。",
        whyBand75: "ABC 逻辑链里最丝滑的 B → C 桥梁动词！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 学习新技能",
      examinerEn: "Why are you learning English right now?",
      examinerZh: "你现在为什么在学英语？",
      beats: [
        { en: "Honestly, it's for my next step.", zh: "老实说，是为了我的下一步。" },
        { en: "Getting a good score will pave the way for", zh: "考出好成绩会为……铺平道路", isWeapon: true },
        { en: "better global opportunities.", zh: "更好的国际发展机会。" },
      ],
      swapEndings: [
        { en: "better global opportunities.", zh: "更好的国际发展机会" },
        { en: "my dream master's degree.", zh: "我梦寐以求的硕士项目" },
        { en: "more freedom in my career.", zh: "职业上更多的选择权" },
      ],
    },
    realLifeTransfer: {
      promptZh: "写一句「每天吃透 1 招，正在为我的目标铺平道路」：",
      starterHintEn: "Small daily habits pave the way for big wins.",
      starterHintZh: "每天微小的好习惯会为大突破铺平道路。",
      keywords: ["pave", "way", "for"],
    },
    bossCheck: {
      scenarioZh: "想说「这段经历为我升职铺平了道路」，选哪个？",
      correctEn: "pave the way for my promotion",
      distractorsEn: ["open the floor to my promotion", "flat the road on my promotion"],
    },
  },
  {
    id: "w-11-run-risk",
    num: 11,
    theme: "打工人日常",
    hookTitle: "优雅警告「小心冒……的风险」，拒绝死板 be dangerous",
    phrase: "run the risk of",
    meaningZh: "冒着……的风险、可能会遭遇……",
    replacePlain: "might have the danger of",
    rhythmParts: [
      { en: "run", zh: "冲进/承担" },
      { en: "the risk", zh: "这个风险" },
      { en: "of", zh: "（后面加动词-ing 或名词！）" },
    ],
    storyHookZh:
      "超好记的小语法彩蛋：of 是介词，后面如果接动作要加 -ing（比如 run the risk of losing jobs 冒着丢工作的风险）。用来写大作文反面论证超级有力！",
    quickCheck: {
      promptZh: "想说「过度依赖 AI 会冒着丢掉独立思考能力的风险」，选哪个？",
      options: [
        {
          labelZh: "run the risk of + 动词 ing",
          enSnippet: "run the risk of losing key skills",
          isCorrect: true,
          feedbackZh: "满分！of 后面跟 losing，语法和地道度双赢。",
        },
        {
          labelZh: "直译跑危险",
          enSnippet: "walk the danger to lose skills",
          isCorrect: false,
          feedbackZh: "地道搭配是 run the risk of doing sth！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 3 · 论文指导",
      scenarioZh: "导师在提醒学生不要把问卷设计得太长。",
      audioText:
        "If the survey is too long, you run the risk of people quitting halfway.",
      questionZh: "导师担心问卷太长会发生什么？",
      options: [
        {
          labelZh: "受访者可能会填到一半就放弃了",
          isCorrect: true,
          noteZh: "秒杀！quitting halfway（半途而废）。",
        },
        {
          labelZh: "打印问卷的纸张费用会超预算",
          isCorrect: false,
          noteZh: "导师担心的是大家填一半不填了，不是打印费。",
        },
        {
          labelZh: "学校系统会自动删除问卷",
          isCorrect: false,
          noteZh: "音频说的是 people quitting halfway。",
        },
      ],
      paraphraseExamEn: "participants may fail to complete it",
      paraphraseAudioEn: "run the risk of people quitting halfway",
      paraphraseTipZh:
        "fail to complete = quitting halfway，may = run the risk of，这套组合在 Part 3 出现频率超高！",
    },
    writingShells: [
      {
        id: "w11-s1",
        topicTag: "顾家北 #20 · 过度依赖科技",
        questionZh: "凡事都靠 AI 和导航有什么隐患？",
        beforeBlank: "Overusing AI means we",
        beforeZh: "过度使用 AI 意味着我们",
        afterBlank: "losing critical thinking.",
        afterZh: "失去独立思考能力。",
        targetFill: "run the risk of",
        fullZh: "过度使用 AI 意味着我们冒着失去独立思考能力的风险。",
        whyBand75: "反面论证不用干巴巴写 it is dangerous，语气冷静客观！",
      },
      {
        id: "w11-s2",
        topicTag: "顾家北 #16 · 传统文化消失",
        questionZh: "如果年轻人只追逐流行文化会怎样？",
        beforeBlank: "Globalised cities",
        beforeZh: "全球化的城市",
        afterBlank: "losing local identity.",
        afterZh: "失去本土特色。",
        targetFill: "run the risk of",
        fullZh: "全球化的城市冒着失去本土特色的风险。",
        whyBand75: "文化、建筑、语言消失类话题直接套！",
      },
      {
        id: "w11-s3",
        topicTag: "Simon Band 9 · 职场透支",
        questionZh: "员工一直不休假会有什么后果？",
        beforeBlank: "Workaholics",
        beforeZh: "工作狂们",
        afterBlank: "burning out early.",
        afterZh: "过早身心透支。",
        targetFill: "run the risk of",
        fullZh: "工作狂们冒着过早身心透支的风险。",
        whyBand75: "burn out（倦怠透支）+ run the risk of，绝对地道！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 频繁跳槽",
      examinerEn: "Is it risky to change jobs very often?",
      examinerZh: "频繁换工作有风险吗？",
      beats: [
        { en: "A little bit, yes.", zh: "有一点吧，是的。" },
        { en: "You run the risk of", zh: "你会冒着……的风险", isWeapon: true },
        { en: "looking unstable to bosses.", zh: "在老板眼里显得不够稳定。" },
      ],
      swapEndings: [
        { en: "looking unstable to bosses.", zh: "在老板眼里显得不够稳定" },
        { en: "missing deep growth in one field.", zh: "错过在一个领域的深耕" },
        { en: "feeling stressed every few months.", zh: "每隔几个月就焦虑一次" },
      ],
    },
    realLifeTransfer: {
      promptZh: "写 1 句你平时提醒自己要避开的坑：",
      starterHintEn: "If I skip sleep, I run the risk of feeling foggy all day.",
      starterHintZh: "如果我不好好睡觉，就会冒着一整天脑子发懵的风险。",
      keywords: ["run", "risk", "of"],
    },
    bossCheck: {
      scenarioZh: "想提醒同事「不做备份有丢数据的风险」，选哪个？",
      correctEn: "run the risk of losing data",
      distractorsEn: ["run the risk to lose data", "walk the risk of losing data"],
    },
  },
  {
    id: "w-12-more-harm-than-good",
    num: 12,
    theme: "政府与社会",
    hookTitle: "鲜明亮态度！4 词秒杀「弊大于利」",
    phrase: "do more harm than good",
    meaningZh: "弊大于利、坏处多于好处",
    replacePlain: "have more bad things than good things",
    rhythmParts: [
      { en: "do more harm", zh: "造成的伤害更多" },
      { en: "than good", zh: "超过带来的好处" },
    ],
    storyHookZh:
      "超好背的顺口溜！动词是 do（做），不是 make。雅思大作文里问「你觉得利大于弊吗？」，不管站哪边，反手一句 do more harm than good（或倒过来 do more good than harm）直接立大功！",
    quickCheck: {
      promptZh: "「给小学生布置海量作业弊大于利」，动词用哪一个？",
      options: [
        {
          labelZh: "用 do：do more harm than good",
          enSnippet: "do more harm than good",
          isCorrect: true,
          feedbackZh: "稳！记住固定动词是 do，不是 make。",
        },
        {
          labelZh: "用 make：make more bad than good",
          enSnippet: "make more bad than good",
          isCorrect: false,
          feedbackZh: "英文习惯是 do harm / do good，连起来就是 do more harm than good！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 3 · 教育辩论",
      scenarioZh: "两位同学正在讨论考试排名公开贴在墙上好不好。",
      audioText:
        "Posting test scores publicly can do more harm than good for shy learners.",
      questionZh: "说话人对公开贴成绩单是什么看法？",
      options: [
        {
          labelZh: "对内向的学生来说弊大于利",
          isCorrect: true,
          noteZh: "一耳听穿！do more harm than good for shy learners。",
        },
        {
          labelZh: "能大幅提高全班平均分",
          isCorrect: false,
          noteZh: "说话人持反对态度，觉得弊大于利。",
        },
        {
          labelZh: "老师应该每周贴一次成绩",
          isCorrect: false,
          noteZh: "正好相反，他觉得公开贴成绩伤害更大。",
        },
      ],
      paraphraseExamEn: "is largely counterproductive for quiet students",
      paraphraseAudioEn: "do more harm than good for shy learners",
      paraphraseTipZh:
        "counterproductive（适得其反）在听力里最常见的口语表达就是 do more harm than good！",
    },
    writingShells: [
      {
        id: "w12-s1",
        topicTag: "顾家北 #11 · 惩罚与管教",
        questionZh: "严厉惩罚孩子能帮他们学好吗？",
        beforeBlank: "Harsh punishment may",
        beforeZh: "严厉惩罚可能会",
        afterBlank: "in the long run.",
        afterZh: "从长远来看。",
        targetFill: "do more harm than good",
        fullZh: "从长远来看，严厉惩罚可能会弊大于利。",
        whyBand75: "加上 in the long run，直接拥有 8 分考官视角！",
      },
      {
        id: "w12-s2",
        topicTag: "顾家北 #38 · 广告与消费",
        questionZh: "针对儿童的玩具广告应该限制吗？",
        beforeBlank: "Ads aimed at kids",
        beforeZh: "针对儿童的广告",
        afterBlank: "for young families.",
        afterZh: "对年轻家庭来说。",
        targetFill: "do more harm than good",
        fullZh: "对年轻家庭来说，针对儿童的广告弊大于利。",
        whyBand75: "直接回应「利弊题」题干，扣题率 100%！",
      },
      {
        id: "w12-s3",
        topicTag: "Simon Band 9 · 极限节食",
        questionZh: "网红推荐的极端减肥法靠谱吗？",
        beforeBlank: "Extreme diets often",
        beforeZh: "极端节食往往",
        afterBlank: "to our bodies.",
        afterZh: "对我们的身体。",
        targetFill: "do more harm than good",
        fullZh: "极端节食往往对我们的身体弊大于利。",
        whyBand75: "简单、有力、零语法雷区。",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 竞争与压力",
      examinerEn: "Is strong competition always good for employees?",
      examinerZh: "激烈的竞争对员工总是好事吗？",
      beats: [
        { en: "Not really, if it goes too far.", zh: "也不一定，如果过了头的话。" },
        { en: "Toxic rivalry can do more harm than good", zh: "恶性内卷其实弊大于利", isWeapon: true },
        { en: "because people stop helping each other.", zh: "因为大家不再互相帮忙了。" },
      ],
      swapEndings: [
        { en: "because people stop helping each other.", zh: "因为大家不再互相帮忙了" },
        { en: "and makes everyone super anxious.", zh: "还把所有人都搞得超焦虑" },
        { en: "in any team project.", zh: "在任何团队项目里都是" },
      ],
    },
    realLifeTransfer: {
      promptZh: "说一件你觉得「初衷是好的，但其实弊大于利」的事：",
      starterHintEn: "Endless meetings do more harm than good at work.",
      starterHintZh: "没完没了的开会在工作里真是弊大于利。",
      keywords: ["harm", "than", "good"],
    },
    bossCheck: {
      scenarioZh: "想干脆利落说「一味硬扛弊大于利」，选哪个？",
      correctEn: "It can do more harm than good.",
      distractorsEn: ["It can make more hurt than nice.", "It can give more bad than good."],
    },
  },
  {
    id: "w-13-boost-efficiency",
    num: 13,
    theme: "科技与教育",
    hookTitle: "职场/AI/交通都在夸的动作：「大幅拉升效率」",
    phrase: "boost efficiency",
    meaningZh: "大幅提升效率",
    replacePlain: "make work faster",
    rhythmParts: [
      { en: "boost", zh: "火箭助推一样猛拉上去" },
      { en: "efficiency", zh: "效率（重音在 fi！）" },
    ],
    storyHookZh:
      "别再一直用 improve 了！boost 就像给火箭点火助推，一脚油门把效率（efficiency）、信心（confidence）、经济（economy）全推上去！",
    quickCheck: {
      promptZh: "想说「自动化工具大幅提升了办公效率」，选哪个最利落？",
      options: [
        {
          labelZh: "火箭助推式提升效率",
          enSnippet: "boost office efficiency",
          isCorrect: true,
          feedbackZh: "干净利落！boost 后面还能接 productivity（生产力）和 confidence（信心）。",
        },
        {
          labelZh: "啰嗦表达",
          enSnippet: "make the office fast high",
          isCorrect: false,
          feedbackZh: "两个词就能搞定的事：boost efficiency！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 2 · 工厂参观",
      scenarioZh: "厂长在介绍新引进的智能分拣机器。",
      audioText:
        "Switching to smart sensors helped us boost efficiency without hiring extra staff.",
      questionZh: "换成智能传感器后，工厂实现了什么效果？",
      options: [
        {
          labelZh: "没多招人，但效率大幅提升了",
          isCorrect: true,
          noteZh: "听得太清了！boost efficiency without hiring extra staff。",
        },
        {
          labelZh: "必须新招一倍的工程师来维护",
          isCorrect: false,
          noteZh: "音频特意说了 without hiring extra staff（不用多招人）。",
        },
        {
          labelZh: "机器太吵，导致工人投诉",
          isCorrect: false,
          noteZh: "没提噪音，全句都是正面夸效率。",
        },
      ],
      paraphraseExamEn: "increase output with the same team size",
      paraphraseAudioEn: "boost efficiency without hiring extra staff",
      paraphraseTipZh:
        "increase output / work faster 经常在音频里变成 boost efficiency！",
    },
    writingShells: [
      {
        id: "w13-s1",
        topicTag: "顾家北 #19 · 人工智能办公",
        questionZh: "自动化对公司有什么好处？",
        beforeBlank: "Smart tools can",
        beforeZh: "智能工具可以",
        afterBlank: "and cut boring tasks.",
        afterZh: "并减少枯燥任务。",
        targetFill: "boost efficiency",
        fullZh: "智能工具可以大幅提升效率并减少枯燥任务。",
        whyBand75: "词少但信息密度极高，考官最喜欢这种不注水的句子。",
      },
      {
        id: "w13-s2",
        topicTag: "顾家北 #22 · 城市物流",
        questionZh: "修建高速交通网的意义是什么？",
        beforeBlank: "Modern transport networks",
        beforeZh: "现代交通网络",
        afterBlank: "for local businesses.",
        afterZh: "为当地企业。",
        targetFill: "boost efficiency",
        fullZh: "现代交通网络为当地企业大幅提升效率。",
        whyBand75: "城市基建、电商物流题直接拿来用！",
      },
      {
        id: "w13-s3",
        topicTag: "Simon Band 9 · 团队分工",
        questionZh: "专人专岗还是全能型员工更好？",
        beforeBlank: "Clear team roles",
        beforeZh: "清晰的团队分工",
        afterBlank: "on big projects.",
        afterZh: "在大项目上。",
        targetFill: "boost efficiency",
        fullZh: "清晰的团队分工在大项目上大幅提升效率。",
        whyBand75: "职场协作题的万能核心论点！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 常用工具/App",
      examinerEn: "What kind of apps do you use most at work?",
      examinerZh: "你工作时最常用哪类 App？",
      beats: [
        { en: "Mostly note and AI tools.", zh: "主要是笔记和 AI 工具。" },
        { en: "They really boost efficiency", zh: "它们真的大大提升效率", isWeapon: true },
        { en: "so I can leave work on time.", zh: "让我能准点下班。" },
      ],
      swapEndings: [
        { en: "so I can leave work on time.", zh: "让我能准点下班" },
        { en: "when deadlines get tight.", zh: "在截止日期很紧的时候" },
        { en: "and keep my desk tidy.", zh: "让一切井井有条" },
      ],
    },
    realLifeTransfer: {
      promptZh: "说说你平时靠什么小习惯或工具来提升工作效率？",
      starterHintEn: "Short focus blocks really boost efficiency for me.",
      starterHintZh: "短时专注真的能大幅提升我的效率。",
      keywords: ["boost", "efficiency"],
    },
    bossCheck: {
      scenarioZh: "想夸一个流程「大幅提升了效率」，选哪个？",
      correctEn: "This process really boosts efficiency.",
      distractorsEn: ["This process really ups fast.", "This process gives high quick."],
    },
  },
  {
    id: "w-14-cope-with-pressure",
    num: 14,
    theme: "打工人日常",
    hookTitle: "职场/备考必用：「扛住压力、应对压力」别再说 face",
    phrase: "cope with pressure",
    meaningZh: "应对压力、扛住压力",
    replacePlain: "face stress / stand stress",
    rhythmParts: [
      { en: "cope with", zh: "从容招架/应付" },
      { en: "pressure", zh: "重压" },
    ],
    storyHookZh:
      "别再说 face pressure（干瞪眼看着压力）啦！cope with 是「真的有办法去消化、去扛住」。运动、听雨声、深呼吸，都是帮你 cope with pressure 的好招！",
    quickCheck: {
      promptZh: "想说「运动帮我很好地应对工作压力」，选哪个？",
      options: [
        {
          labelZh: "用 cope with：从容应对压力",
          enSnippet: "cope with work pressure",
          isCorrect: true,
          feedbackZh: "太地道了！记住 cope 永远拉着 with 一起走。",
        },
        {
          labelZh: "漏掉介词 with",
          enSnippet: "cope work pressure",
          isCorrect: false,
          feedbackZh: "差一点点！cope 是不及物动词，必须带 with：cope with pressure。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 1 · 健身房咨询",
      scenarioZh: "教练在向新会员介绍下班后的瑜伽小班课。",
      audioText:
        "Our evening yoga class is designed to help office staff cope with pressure.",
      questionZh: "这个晚间瑜伽班主要是为谁、解决什么问题而设的？",
      options: [
        {
          labelZh: "帮上班族缓解和应对压力",
          isCorrect: true,
          noteZh: "一听就中！office staff + cope with pressure。",
        },
        {
          labelZh: "帮专业运动员备战马拉松",
          isCorrect: false,
          noteZh: "对象是 office staff（上班族），目的是减压。",
        },
        {
          labelZh: "教大家做高强度力量举重",
          isCorrect: false,
          noteZh: "是 evening yoga（晚间瑜伽），不是举重。",
        },
      ],
      paraphraseExamEn: "manage workplace stress",
      paraphraseAudioEn: "help office staff cope with pressure",
      paraphraseTipZh:
        "manage stress = cope with pressure，听力高频铁搭档！",
    },
    writingShells: [
      {
        id: "w14-s1",
        topicTag: "顾家北 #28 · 运动与减压",
        questionZh: "为什么成年人应该坚持体育锻炼？",
        beforeBlank: "Regular exercise helps adults",
        beforeZh: "规律运动帮助成年人",
        afterBlank: "in daily life.",
        afterZh: "在日常生活中。",
        targetFill: "cope with pressure",
        fullZh: "规律运动帮助成年人在日常生活中应对压力。",
        whyBand75: "健康、运动、工作生活题全都能直接复用！",
      },
      {
        id: "w14-s2",
        topicTag: "顾家北 #8 · 学校心理教育",
        questionZh: "学校除了教文化课，还该教什么？",
        beforeBlank: "Schools should teach kids how to",
        beforeZh: "学校应该教孩子如何",
        afterBlank: "before exams.",
        afterZh: "在考试前。",
        targetFill: "cope with pressure",
        fullZh: "学校应该教孩子如何在考前应对压力。",
        whyBand75: "教育类大作文写出「心理韧性」，考官眼前一亮！",
      },
      {
        id: "w14-s3",
        topicTag: "Simon Band 9 · 团队支持",
        questionZh: "好同事/好朋友在职场中重要吗？",
        beforeBlank: "Kind teammates make it easier to",
        beforeZh: "友善的同事让人更容易",
        afterBlank: "at busy times.",
        afterZh: "在忙碌时期。",
        targetFill: "cope with pressure",
        fullZh: "友善的同事让人在忙碌时期更容易应对压力。",
        whyBand75: "make it easier to + cope with pressure，句子流畅极了！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 放松方式",
      examinerEn: "How do you usually relax after a busy day?",
      examinerZh: "忙完一天后你通常怎么放松？",
      beats: [
        { en: "I put on rain sounds and walk.", zh: "我会听着雨声去散个步。" },
        { en: "It really helps me cope with pressure", zh: "这真的能帮我扛住压力", isWeapon: true },
        { en: "and clear my head.", zh: "还能让脑子彻底放空。" },
      ],
      swapEndings: [
        { en: "and clear my head.", zh: "让脑子彻底放空" },
        { en: "without spending a cent.", zh: "而且一分钱都不用花" },
        { en: "before going to sleep.", zh: "在睡觉前彻底松弛下来" },
      ],
    },
    realLifeTransfer: {
      promptZh: "说说你工作压力大时，靠什么来扛住压力？",
      starterHintEn: "Listening to music helps me cope with pressure.",
      starterHintZh: "听音乐能帮我缓解应对压力。",
      keywords: ["cope", "with", "pressure"],
    },
    bossCheck: {
      scenarioZh: "想说「我现在能更好地应对压力了」，选哪个？",
      correctEn: "I can cope with pressure better now.",
      distractorsEn: ["I can cope pressure better now.", "I can win pressure better now."],
    },
  },
  {
    id: "w-15-play-vital-role",
    num: 15,
    theme: "政府与社会",
    hookTitle: "拒绝烂大街 very important！「起关键作用」高级替身",
    phrase: "play a vital role in",
    meaningZh: "在……中起至关重要的作用",
    replacePlain: "be very important for",
    rhythmParts: [
      { en: "play", zh: "扮演" },
      { en: "a vital role", zh: "不可或缺的主角（vital = 关乎性命般重要）" },
      { en: "in", zh: "在某个舞台里" },
    ],
    storyHookZh:
      "把整件事想象成一部电影，谁在里面「演了生死攸关的大主角」（play a vital role in），谁就是绝对核心！后面接名词或动词 -ing 都可以。",
    quickCheck: {
      promptZh: "想把 Parents are very important for kids 升级成 7.5 级，选哪个？",
      options: [
        {
          labelZh: "在孩子成长中演主角",
          enSnippet: "play a vital role in shaping kids",
          isCorrect: true,
          feedbackZh: "满分！in 后面接动词 ing（shaping 塑造），地道极了。",
        },
        {
          labelZh: "介词用错",
          enSnippet: "play a vital role to kids",
          isCorrect: false,
          feedbackZh: "是在舞台「里」演主角，所以介词一定是 in！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 4 · 生态保护",
      scenarioZh: "生物学家在讲解蜜蜂对农业的意义。",
      audioText:
        "Honeybees play a vital role in keeping our food supply stable.",
      questionZh: "生物学家强调蜜蜂有什么作用？",
      options: [
        {
          labelZh: "对维持人类食物供应稳定起着关键作用",
          isCorrect: true,
          noteZh: "全听懂了！keeping our food supply stable。",
        },
        {
          labelZh: "蜂蜜是最昂贵的天然保健品",
          isCorrect: false,
          noteZh: "不是聊卖蜂蜜，是聊蜜蜂对粮食供应的生态作用。",
        },
        {
          labelZh: "蜜蜂只在冬季活动",
          isCorrect: false,
          noteZh: "音频完全没提季节。",
        },
      ],
      paraphraseExamEn: "are essential for agricultural production",
      paraphraseAudioEn: "play a vital role in keeping our food supply stable",
      paraphraseTipZh:
        "题干出现 essential / key / crucial，耳朵立刻捕捉音频里的 play a vital role in！",
    },
    writingShells: [
      {
        id: "w15-s1",
        topicTag: "顾家北 #7 · 家庭教育",
        questionZh: "孩子的习惯主要是学校教还是父母教？",
        beforeBlank: "Parents",
        beforeZh: "父母",
        afterBlank: "shaping a child's values.",
        afterZh: "塑造孩子的价值观。",
        targetFill: "play a vital role in",
        fullZh: "父母在塑造孩子价值观方面起着至关重要的作用。",
        whyBand75: "教育类大作文第一句亮观点，稳如泰山！",
      },
      {
        id: "w15-s2",
        topicTag: "顾家北 #2 · 政府与公共设施",
        questionZh: "城市公园和图书馆有必要花钱建吗？",
        beforeBlank: "Public parks",
        beforeZh: "公共公园",
        afterBlank: "community happiness.",
        afterZh: "社区幸福感。",
        targetFill: "play a vital role in",
        fullZh: "公共公园在提升社区幸福感方面起着关键作用。",
        whyBand75: "替换掉干巴巴的 are important，瞬间加分。",
      },
      {
        id: "w15-s3",
        topicTag: "Simon Band 9 · 公共交通",
        questionZh: "怎么才能让更多人不开私家车？",
        beforeBlank: "Affordable trains",
        beforeZh: "平价列车",
        afterBlank: "cutting city smog.",
        afterZh: "减少城市雾霾。",
        targetFill: "play a vital role in",
        fullZh: "平价列车在减少城市雾霾方面起着关键作用。",
        whyBand75: "in + cutting，动名词衔接超丝滑。",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 音乐与艺术",
      examinerEn: "Why is music popular in almost every culture?",
      examinerZh: "为什么几乎每种文化都喜欢音乐？",
      beats: [
        { en: "Music speaks to our feelings.", zh: "音乐能直接触动情绪。" },
        { en: "It plays a vital role in", zh: "它在……中扮演着关键角色", isWeapon: true },
        { en: "bringing people together.", zh: "把大家聚在一起。" },
      ],
      swapEndings: [
        { en: "bringing people together.", zh: "把大家聚在一起" },
        { en: "helping us unwind after work.", zh: "帮我们下班后松弛下来" },
        { en: "keeping traditions alive.", zh: "让传统活下去" },
      ],
    },
    realLifeTransfer: {
      promptZh: "说说在你眼里，什么东西在学好一门技能里起着最关键的作用？",
      starterHintEn: "Daily fun practice plays a vital role in learning English.",
      starterHintZh: "每天有趣的练习在学英语中起着至关重要的作用。",
      keywords: ["play", "vital", "role"],
    },
    bossCheck: {
      scenarioZh: "想把 Sleep is very important for health 升级成 7.5 级，选哪个？",
      correctEn: "Sleep plays a vital role in good health.",
      distractorsEn: ["Sleep acts a big part to health.", "Sleep plays vital on health."],
    },
  },
  {
    id: "w-16-invest-heavily",
    num: 16,
    theme: "城市与环保",
    hookTitle: "政府类大作文万能解法：「重金投入、大力投资」",
    phrase: "invest heavily in",
    meaningZh: "大力投入/重金投资于……",
    replacePlain: "spend a lot of money on",
    rhythmParts: [
      { en: "invest", zh: "投资（图长远回报）" },
      { en: "heavily", zh: "下重本、大手笔" },
      { en: "in", zh: "投进哪个领域" },
    ],
    storyHookZh:
      "spend money 听起来像「把钱花光了」，但 invest heavily in 听起来是「有远见地砸重金搞建设」！政府类、环保类、基建类、科研类大作文每篇都能塞一句！",
    quickCheck: {
      promptZh: "「政府应该大力投资清洁能源」，选哪个？",
      options: [
        {
          labelZh: "大手笔投资新能源",
          enSnippet: "invest heavily in clean energy",
          isCorrect: true,
          feedbackZh: "满分！副词 heavily 一加，画面感立刻变成真金白银的大投入。",
        },
        {
          labelZh: "介词用错",
          enSnippet: "invest heavily to clean energy",
          isCorrect: false,
          feedbackZh: "把钱投「进」某个领域，固定搭档是 invest in！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 2 · 市政新闻",
      scenarioZh: "市长发言人正在公布明年城市预算的重头戏。",
      audioText:
        "Next year, the council will invest heavily in bike lanes across the downtown area.",
      questionZh: "市政府明年打算把大笔预算花在哪？",
      options: [
        {
          labelZh: "在市中心大力修建自行车道",
          isCorrect: true,
          noteZh: "抓得太准了！bike lanes across the downtown area。",
        },
        {
          labelZh: "给市中心所有停车场降价",
          isCorrect: false,
          noteZh: "投的是自行车道（bike lanes），不是停车场。",
        },
        {
          labelZh: "在郊区建一座新机场",
          isCorrect: false,
          noteZh: "范围是市中心（downtown area）的自行车道。",
        },
      ],
      paraphraseExamEn: "allocate major funding to cycling paths",
      paraphraseAudioEn: "invest heavily in bike lanes",
      paraphraseTipZh:
        "allocate funding（拨款）在听力里几乎总是口语化成 invest heavily in！",
    },
    writingShells: [
      {
        id: "w16-s1",
        topicTag: "顾家北 #1 · 政府预算分配",
        questionZh: "政府应该花钱搞艺术还是搞民生？",
        beforeBlank: "Authorities should",
        beforeZh: "当局应该",
        afterBlank: "public hospitals first.",
        afterZh: "优先公立医院。",
        targetFill: "invest heavily in",
        fullZh: "当局应该优先大力投资公立医院。",
        whyBand75: "Authorities + invest heavily in，地道政府题模板！",
      },
      {
        id: "w16-s2",
        topicTag: "顾家北 #36 · 新能源转型",
        questionZh: "如何减少对化石燃料的依赖？",
        beforeBlank: "Nations must",
        beforeZh: "各国必须",
        afterBlank: "solar and wind power.",
        afterZh: "太阳能和风能。",
        targetFill: "invest heavily in",
        fullZh: "各国必须大力投资太阳能和风能。",
        whyBand75: "环保题写解决方案段（Solution）的黄金第一句！",
      },
      {
        id: "w16-s3",
        topicTag: "Simon Band 9 · 职场培训",
        questionZh: "公司如何留住核心人才？",
        beforeBlank: "Smart firms",
        beforeZh: "聪明的公司",
        afterBlank: "staff training.",
        afterZh: "员工培训。",
        targetFill: "invest heavily in",
        fullZh: "聪明的公司大力投资员工培训。",
        whyBand75: "不止政府能用，企业、个人投资自己也完全适用！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 3 · 城市改善",
      examinerEn: "What should your city spend more money on?",
      examinerZh: "你觉得你们城市应该在什么地方多花点钱？",
      beats: [
        { en: "Definitely green spaces.", zh: "那肯定是绿地公园。" },
        { en: "I hope they invest heavily in", zh: "我希望他们大力投入", isWeapon: true },
        { en: "quiet parks near offices.", zh: "写字楼附近的安静公园。" },
      ],
      swapEndings: [
        { en: "quiet parks near offices.", zh: "写字楼附近的安静公园" },
        { en: "more subway lines.", zh: "更多地铁线路" },
        { en: "free public libraries.", zh: "免费的公共图书馆" },
      ],
    },
    realLifeTransfer: {
      promptZh: "如果你是市长/老板，你会把钱重金投入在哪里？",
      starterHintEn: "Our city should invest heavily in clean public buses.",
      starterHintZh: "我们城市应该大力投入环保公交车。",
      keywords: ["invest", "heavily", "in"],
    },
    bossCheck: {
      scenarioZh: "把 spend lots of money on education 升级成 7.5 级表达：",
      correctEn: "invest heavily in education",
      distractorsEn: ["pay heavy on education", "invest big to education"],
    },
  },
  {
    id: "w-17-stay-connected",
    num: 17,
    theme: "科技与教育",
    hookTitle: "聊微信/异地/老同学的温暖表达：「保持联系」",
    phrase: "stay connected with",
    meaningZh: "与……保持联系、不失联",
    replacePlain: "keep talking to",
    rhythmParts: [
      { en: "stay", zh: "一直保持" },
      { en: "connected", zh: "连着线的状态" },
      { en: "with", zh: "和谁连着" },
    ],
    storyHookZh:
      "比教科书里老掉牙的 keep in touch with 更像现在老外聊微信、WhatsApp 的说法！就像信号一直满格连着线（connected），口语和科技作文超级常用。",
    quickCheck: {
      promptZh: "「视频通话让我跟异地父母保持联系」，选哪个最自然？",
      options: [
        {
          labelZh: "信号满格连着线",
          enSnippet: "stay connected with my parents",
          isCorrect: true,
          feedbackZh: "温暖又地道！口语里说出来考官会觉得你表达特别鲜活。",
        },
        {
          labelZh: "中式直译",
          enSnippet: "hold line with my parents",
          isCorrect: false,
          feedbackZh: "hold the line 是打电话让人「别挂稍等」，保持联系是 stay connected with！",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 1 · 留学生活",
      scenarioZh: "学姐在跟新生聊刚出国想家怎么办。",
      audioText:
        "Weekly video calls made it super easy to stay connected with friends back home.",
      questionZh: "学姐怎么解决出国想家的问题？",
      options: [
        {
          labelZh: "靠每周打视频电话和国内朋友保持联系",
          isCorrect: true,
          noteZh: "精准！Weekly video calls + stay connected with friends back home。",
        },
        {
          labelZh: "每个周末坐飞机飞回家一趟",
          isCorrect: false,
          noteZh: "是用视频电话（video calls），不是飞回家。",
        },
        {
          labelZh: "完全删掉国内社交媒体专心学习",
          isCorrect: false,
          noteZh: "正好相反，她靠视频电话保持联系。",
        },
      ],
      paraphraseExamEn: "keep in regular contact with people overseas",
      paraphraseAudioEn: "stay connected with friends back home",
      paraphraseTipZh:
        "试卷写 regular contact，音频就常说 stay connected with！",
    },
    writingShells: [
      {
        id: "w17-s1",
        topicTag: "顾家北 #18 · 社交媒体好处",
        questionZh: "社交软件最大的优点是什么？",
        beforeBlank: "Messaging apps help us",
        beforeZh: "聊天软件帮助我们",
        afterBlank: "distant relatives.",
        afterZh: "远方的亲戚。",
        targetFill: "stay connected with",
        fullZh: "聊天软件帮助我们与远方的亲戚保持联系。",
        whyBand75: "科技类正面论点，自然流畅零硬伤！",
      },
      {
        id: "w17-s2",
        topicTag: "顾家北 #25 · 远程团队",
        questionZh: "居家办公怎么防止团队生疏？",
        beforeBlank: "Brief video chats let staff",
        beforeZh: "简短的视频沟通让员工",
        afterBlank: "their teammates.",
        afterZh: "他们的队友。",
        targetFill: "stay connected with",
        fullZh: "简短的视频沟通让员工与队友保持联系。",
        whyBand75: "居家办公题正反都能写，实用度拉满。",
      },
      {
        id: "w17-s3",
        topicTag: "Simon Band 9 · 老年生活",
        questionZh: "教老人用智能手机有什么好处？",
        beforeBlank: "Smartphones help seniors",
        beforeZh: "智能手机帮老年人",
        afterBlank: "the outside world.",
        afterZh: "外面的世界。",
        targetFill: "stay connected with",
        fullZh: "智能手机帮老年人与外面的世界保持联系。",
        whyBand75: "老龄化社会话题的暖心高分句！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 社交软件",
      examinerEn: "How do you usually keep in touch with old friends?",
      examinerZh: "你平时怎么和老朋友保持联系？",
      beats: [
        { en: "Mainly through WeChat.", zh: "主要还是靠微信。" },
        { en: "It's the easiest way to stay connected with", zh: "这是和……保持联系最轻松的办法", isWeapon: true },
        { en: "friends in other cities.", zh: "在其他城市的朋友。" },
      ],
      swapEndings: [
        { en: "friends in other cities.", zh: "在其他城市的朋友" },
        { en: "my college roommates.", zh: "我的大学室友" },
        { en: "family when I'm super busy.", zh: "我忙翻天时的家人" },
      ],
    },
    realLifeTransfer: {
      promptZh: "写一句你平时靠什么方式跟在意的人保持联系：",
      starterHintEn: "Voice messages help me stay connected with my best friend.",
      starterHintZh: "发语音帮我和最好的朋友保持联系。",
      keywords: ["stay", "connected", "with"],
    },
    bossCheck: {
      scenarioZh: "想说「即使毕业了我们也一直保持联系」，选哪个？",
      correctEn: "We still stay connected with each other.",
      distractorsEn: ["We still keep wire with each other.", "We still stay link to each other."],
    },
  },
  {
    id: "w-18-addicted-to",
    num: 18,
    theme: "打工人日常",
    hookTitle: "吐槽刷手机/短视频/咖啡停不下来：「对……上瘾」",
    phrase: "be addicted to",
    meaningZh: "对……上瘾、沉迷于……",
    replacePlain: "cannot stop using / love too much",
    rhythmParts: [
      { en: "be", zh: "处于某种状态（am/is/are/get）" },
      { en: "addicted", zh: "上瘾的" },
      { en: "to", zh: "（介词！后面接名词或 -ing）" },
    ],
    storyHookZh:
      "雅思高频踩坑点顺手一次排干净：这里的 to 不是不定式，是介词！所以后面接动词要加 -ing（be addicted to scrolling 沉迷刷屏），接名词直接放（be addicted to coffee）。",
    quickCheck: {
      promptZh: "「很多年轻人沉迷刷短视频」，哪个语法 100% 对？",
      options: [
        {
          labelZh: "to 后面接 -ing（scrolling）",
          enSnippet: "are addicted to scrolling short videos",
          isCorrect: true,
          feedbackZh: "排雷成功！be addicted to doing sth，考官看到这个 -ing 直接给你语法加分！",
        },
        {
          labelZh: "to 后面接动词原形",
          enSnippet: "are addicted to scroll short videos",
          isCorrect: false,
          feedbackZh: "小心陷阱！这里的 to 是介词，后面动词要变成 scrolling 哦。",
        },
      ],
    },
    listeningDrill: {
      partTag: "听力 Part 3 · 心理学研究",
      scenarioZh: "两位同学在讨论为什么大家晚上放下手机这么难。",
      audioText:
        "Teens easily get addicted to endless feeds because each swipe triggers a tiny reward.",
      questionZh: "他们觉得青少年为什么容易对信息流上瘾？",
      options: [
        {
          labelZh: "因为每刷一下都会触发一点小小的多巴胺奖励",
          isCorrect: true,
          noteZh: "全听懂了！each swipe triggers a tiny reward。",
        },
        {
          labelZh: "因为学校要求晚上必须用手机交作业",
          isCorrect: false,
          noteZh: "说的是刷信息流（endless feeds）的即时奖励机制。",
        },
        {
          labelZh: "因为手机屏幕在晚上看起来更亮",
          isCorrect: false,
          noteZh: "不是亮度，是心理奖励机制（a tiny reward）。",
        },
      ],
      paraphraseExamEn: "become dependent on constant notifications",
      paraphraseAudioEn: "get addicted to endless feeds",
      paraphraseTipZh:
        "become dependent on（产生依赖）= get addicted to，科技和健康类听力常客！",
    },
    writingShells: [
      {
        id: "w18-s1",
        topicTag: "顾家北 #18 · 手机依赖",
        questionZh: "电子设备对青少年最大的负面影响是什么？",
        beforeBlank: "Many teenagers",
        beforeZh: "许多青少年",
        afterBlank: "online games.",
        afterZh: "网络游戏。",
        targetFill: "are addicted to",
        fullZh: "许多青少年沉迷于网络游戏。",
        whyBand75: "注意主语 teenagers 是复数，所以 be 动词自然变成 are！",
      },
      {
        id: "w18-s2",
        topicTag: "顾家北 #31 · 糖分与快餐",
        questionZh: "为什么很多人明知垃圾食品不健康还一直吃？",
        beforeBlank: "Some consumers",
        beforeZh: "一些消费者",
        afterBlank: "sugary snacks.",
        afterZh: "高糖零食。",
        targetFill: "are addicted to",
        fullZh: "一些消费者对高糖零食上瘾。",
        whyBand75: "健康/饮食/消费类大作文的绝佳原因句。",
      },
      {
        id: "w18-s3",
        topicTag: "Simon Band 9 · 社交媒体",
        questionZh: "社交媒体为什么让人难以专注？",
        beforeBlank: "Users easily get",
        beforeZh: "用户很容易变得",
        afterBlank: "checking likes.",
        afterZh: "不停刷新点赞数。",
        targetFill: "addicted to",
        fullZh: "用户很容易沉迷于不停刷新点赞数。",
        whyBand75: "get addicted to + checking，语法准确度满分！",
      },
    ],
    speakingRescue: {
      partTag: "口语 Part 1 · 咖啡/茶/小习惯",
      examinerEn: "Do you drink coffee every day?",
      examinerZh: "你每天都喝咖啡吗？",
      beats: [
        { en: "Pretty much every morning.", zh: "几乎每天早上都喝。" },
        { en: "I'm a bit addicted to", zh: "我稍微有点沉迷于", isWeapon: true },
        { en: "iced lattes before work.", zh: "上班前的冰拿铁。" },
      ],
      swapEndings: [
        { en: "iced lattes before work.", zh: "上班前的冰拿铁" },
        { en: "checking messages on weekends.", zh: "周末还忍不住看消息" },
        { en: "listening to podcasts on the subway.", zh: "地铁上听播客" },
      ],
    },
    realLifeTransfer: {
      promptZh: "坦白局：你生活里稍微有点「上瘾」的一件无伤大雅的小事是什么？",
      starterHintEn: "I am a bit addicted to iced coffee in the morning.",
      starterHintZh: "我早上稍微有点沉迷冰咖啡。",
      keywords: ["addicted", "to"],
    },
    bossCheck: {
      scenarioZh: "想说「他有点沉迷刷手机」，选出语法完全正确的一句：",
      correctEn: "He is addicted to checking his phone.",
      distractorsEn: ["He is addicted to check his phone.", "He addict his phone."],
    },
  },
];

export const MASTERY_WEAPONS: MasteryWeapon[] = [
  ...CORE_MASTERY_WEAPONS,
  ...MASTERY_WEAPONS_PACK_2,
  ...MASTERY_WEAPONS_PACK_3,
  ...MASTERY_WEAPONS_SPECIAL,
].map((item, index) => ({
  ...item,
  num: index + 1,
}));
