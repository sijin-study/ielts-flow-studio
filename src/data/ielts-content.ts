import { SIMON_TASK2_ESSAYS } from "./simon-task2";
import { SIMON_TASK1_ESSAYS } from "./simon-task1";

export type {
  SentenceRole,
  GoldPhrase,
  EssaySegment,
  SimonEssayItem,
} from "./simon-types";

export const SIMON_ESSAYS = [...SIMON_TASK2_ESSAYS, ...SIMON_TASK1_ESSAYS];

export type SkillCategory = "listening" | "writing" | "speaking" | "paraphrase" | "ritual";

export interface ScheduleSlot {
  id: string;
  timeRange: string;
  startHour: number;
  endHour: number;
  title: string;
  energyLabel: string;
  durationHint: string;
  normalTask: string;
  tiredTask: string;
  recommendedTab: "listening" | "writing" | "speaking";
  recommendedActionLabel: string;
}

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: "morning",
    timeRange: "09:00 – 09:40",
    startHour: 9,
    endHour: 10,
    title: "早起黄金深潜",
    energyLabel: "高电量",
    durationHint: "40 分钟",
    normalTask:
      "单日去剑雅官网做 1 篇阅读并把抓到的新替换词加进消消乐；双日进【Simon 写作】写 1 个主体段。",
    tiredTask:
      "玩 1 轮随机【同义替换消消乐】+ 3 道【盲听抓词】，15 分钟内带着成就感去上班。",
    recommendedTab: "writing",
    recommendedActionLabel: "去写 1 个主体段",
  },
  {
    id: "noon",
    timeRange: "11:30 – 12:00",
    startHour: 11,
    endHour: 12,
    title: "午间零压力赏析",
    energyLabel: "中低电量",
    durationHint: "20–30 分钟",
    normalTask:
      "随机刷 1 篇 Simon 小作文或大作文赏析，听一遍原声段落，不用背，直接去吃午饭。",
    tiredTask:
      "玩 1 局【排雷雷达】当成午间听力小游戏，轻松练耳朵 10 分钟即可。",
    recommendedTab: "listening",
    recommendedActionLabel: "玩一局排雷雷达",
  },
  {
    id: "afternoon",
    timeRange: "16:30 – 18:00",
    startHour: 16,
    endHour: 18,
    title: "下班关机重启 + 主力突破",
    energyLabel: "需切换频道",
    durationHint: "45–75 分钟",
    normalTask:
      "开启右上角白噪音切频道，做 1 个剑雅官网听力 Part + 精听复盘，或针对卡壳题型听 20 分钟网课。",
    tiredTask:
      "工作太累绝不硬撑！只听 15 分钟网课方法片段，或刷 5 道【盲听抓词】直接收工。",
    recommendedTab: "listening",
    recommendedActionLabel: "开启听力微游戏",
  },
  {
    id: "evening",
    timeRange: "19:00 – 20:00",
    startHour: 19,
    endHour: 20,
    title: "晚间轻口语 + 留白",
    energyLabel: "低耗表达",
    durationHint: "35 分钟足矣",
    normalTask:
      "在【真实口语】随机抽 1 个话题，对照 7.0+ 词块录 1 分钟回听，19:35 后去享受生活。",
    tiredTask:
      "打开战利品账本回看今日收获，给口语卡片跟读 3 句话，19:20 准时停手。",
    recommendedTab: "speaking",
    recommendedActionLabel: "去录一段口语",
  },
];

// 1. Listening Keyword Spotter Challenges (16 items)
export interface ListeningSpotItem {
  id: string;
  scene: string;
  partTag: string;
  audioText: string;
  promptBefore: string;
  promptAfter: string;
  answer: string;
  acceptableAnswers?: string[];
  hint: string;
  chineseMeaning: string;
  collocationTip: string;
}

export const LISTENING_SPOT_ITEMS: ListeningSpotItem[] = [
  {
    id: "ls-1",
    scene: "租房/酒店",
    partTag: "Part 1",
    audioText:
      "If you book before Friday, the weekly rent includes electricity and water, though heating is charged separately.",
    promptBefore: "Weekly rent covers electricity and water, except for",
    promptAfter: ".",
    answer: "heating",
    hint: "7 个字母，“暖气”",
    chineseMeaning: "周五前预订包含水电，但暖气费另算。",
    collocationTip: "听到转折词 though / except for 立刻竖起耳朵！",
  },
  {
    id: "ls-2",
    scene: "会议改期",
    partTag: "Part 1",
    audioText:
      "We used to hold the team briefing in the basement studio, but it has been relocated to the conference room on the third floor.",
    promptBefore: "The team briefing is now held in the",
    promptAfter: "on the 3rd floor.",
    answer: "conference room",
    acceptableAnswers: ["conference room", "conference"],
    hint: "两个词，“会议室”",
    chineseMeaning: "简报会以前在地下室，现在搬到三楼会议室。",
    collocationTip: "now held = relocated to，注意听被动语态。",
  },
  {
    id: "ls-3",
    scene: "活动预约",
    partTag: "Part 2",
    audioText:
      "Unlike last year's outdoor exhibition, all workshops this season require advance registration due to limited seating.",
    promptBefore: "Visitors need",
    promptAfter: "to join the workshops.",
    answer: "advance registration",
    acceptableAnswers: ["advance registration", "registration"],
    hint: "两个词，“提前登记”",
    chineseMeaning: "因座位有限，本季所有工作坊需提前登记。",
    collocationTip: "require advance registration 是 Part 2 高频考点。",
  },
  {
    id: "ls-4",
    scene: "城市交通",
    partTag: "Part 4",
    audioText:
      "Introducing a congestion charge in the city centre significantly curbed private car journeys during peak hours.",
    promptBefore: "The congestion charge helped reduce driving during",
    promptAfter: ".",
    answer: "peak hours",
    acceptableAnswers: ["peak hours", "rush hour"],
    hint: "两个词，“高峰时段”",
    chineseMeaning: "市中心收拥堵费显著减少了高峰期私家车出行。",
    collocationTip: "化自 Simon 第 24 篇！curb = reduce。",
  },
  {
    id: "ls-5",
    scene: "职场效率",
    partTag: "Part 3",
    audioText:
      "Rather than working longer hours, most employees become far more productive when given flexible schedules.",
    promptBefore: "Productivity rises when staff are offered",
    promptAfter: ".",
    answer: "flexible schedules",
    acceptableAnswers: ["flexible schedules", "flexible schedule"],
    hint: "两个词，“灵活的时间表”（注意复数）",
    chineseMeaning: "给员工提供灵活时间表，效率会比单纯加班高得多。",
    collocationTip: "听力填空注意复数结尾 /z/ 音。",
  },
  {
    id: "ls-6",
    scene: "建筑科普",
    partTag: "Part 4",
    audioText:
      "In warmer regions, reflective materials and roof overhangs are commonly used to prevent indoor overheating.",
    promptBefore: "Warm-climate homes use",
    promptAfter: "materials to block heat.",
    answer: "reflective",
    hint: "10 个字母，“反射的”",
    chineseMeaning: "炎热地区常用反光材料和屋檐防止室内过热。",
    collocationTip: "化自 Simon 小作文 #13。",
  },
  {
    id: "ls-7",
    scene: "会员收费",
    partTag: "Part 1",
    audioText:
      "The standard annual membership is eighty-five pounds, though students and pensioners pay a reduced fee of fifty-four pounds.",
    promptBefore: "Reduced membership fee: £",
    promptAfter: "",
    answer: "54",
    acceptableAnswers: ["54", "fifty-four", "fifty four"],
    hint: "填数字即可",
    chineseMeaning: "标准年费 85 镑，学生与退休人员优惠价 54 镑。",
    collocationTip: "区分 14 和 40 / 54 和 45，听重音位置。",
  },
  {
    id: "ls-8",
    scene: "企业责任",
    partTag: "Part 3",
    audioText:
      "Although profitability remains the primary goal, modern firms increasingly invest in local environmental initiatives.",
    promptBefore: "Besides profit, companies also fund",
    promptAfter: ".",
    answer: "environmental initiatives",
    acceptableAnswers: ["environmental initiatives", "environmental projects"],
    hint: "两个词，“环保项目”（来自 Simon #23）",
    chineseMeaning: "虽然盈利仍是首要目标，现代企业越来越重视资助本地环保项目。",
    collocationTip: "invest in = fund（资助）。",
  },
  {
    id: "ls-9",
    scene: "图书馆规则",
    partTag: "Part 2",
    audioText:
      "Audio equipment can be borrowed for up to three days, provided that you leave a refundable deposit at the main desk.",
    promptBefore: "Borrowers must pay a",
    promptAfter: "for audio equipment.",
    answer: "refundable deposit",
    acceptableAnswers: ["refundable deposit", "deposit"],
    hint: "两个词，“可退还的押金”",
    chineseMeaning: "音频设备最多可借 3 天，前提是在前台交可退押金。",
    collocationTip: "provided that = if（只要/前提是），紧跟条件答案。",
  },
  {
    id: "ls-10",
    scene: "健康研究",
    partTag: "Part 4",
    audioText:
      "Researchers concluded that a sedentary lifestyle poses a greater risk to heart health than occasional sweet snacks.",
    promptBefore: "Heart health is threatened most by a",
    promptAfter: ".",
    answer: "sedentary lifestyle",
    hint: "两个词，“久坐的生活方式”（来自 Simon #9）",
    chineseMeaning: "研究者认为久坐不动比偶尔吃甜食更伤心脏。",
    collocationTip: "poses a greater risk to = threatened most by。",
  },
  {
    id: "ls-11",
    scene: "博物馆改造",
    partTag: "Part 2",
    audioText:
      "The ground floor reception has been converted into an interactive education area for visiting school groups.",
    promptBefore: "The former reception is now an",
    promptAfter: ".",
    answer: "education area",
    acceptableAnswers: ["education area", "interactive education area"],
    hint: "两个词，“教育区”（来自 Simon 小作文 #15）",
    chineseMeaning: "一楼大厅已被改造成面向学校团体的互动教育区。",
    collocationTip: "has been converted into = is now（地图改造题必听词）。",
  },
  {
    id: "ls-12",
    scene: "日期与截止",
    partTag: "Part 1",
    audioText:
      "Submissions were originally due on March the twelfth, yet due to system maintenance we have extended the deadline to March the nineteenth.",
    promptBefore: "New submission deadline: March",
    promptAfter: ".",
    answer: "19",
    acceptableAnswers: ["19", "19th", "nineteenth"],
    hint: "填日期数字",
    chineseMeaning: "原定 3 月 12 日截止，因系统维护延长至 3 月 19 日。",
    collocationTip: "听到 originally 就可以直接准备划掉第一个日期了。",
  },
  {
    id: "ls-13",
    scene: "农业与水资源",
    partTag: "Part 4",
    audioText:
      "Almost seventy percent of global freshwater extraction goes directly into agricultural irrigation rather than household use.",
    promptBefore: "Most freshwater globally is consumed by",
    promptAfter: ".",
    answer: "agricultural irrigation",
    acceptableAnswers: ["agricultural irrigation", "irrigation", "agriculture"],
    hint: "两个词，“农业灌溉”",
    chineseMeaning: "全球近七成淡水开采用于农业灌溉而非家庭用水。",
    collocationTip: "goes directly into = is consumed by。",
  },
  {
    id: "ls-14",
    scene: "学术讨论",
    partTag: "Part 3",
    audioText:
      "I thought the questionnaire data was unreliable, whereas my tutor felt the sample size was actually quite sufficient.",
    promptBefore: "The tutor believed the",
    promptAfter: "was adequate.",
    answer: "sample size",
    hint: "两个词，“样本量”",
    chineseMeaning: "我觉得问卷数据不可靠，但导师认为样本量其实很充分。",
    collocationTip: "quite sufficient = adequate（充分的）。",
  },
  {
    id: "ls-15",
    scene: "就业趋势",
    partTag: "Part 4",
    audioText:
      "Unlike previous generations who sought a secure job for life, young graduates today prioritise career progression and flexibility.",
    promptBefore: "Younger workers value",
    promptAfter: "and flexibility.",
    answer: "career progression",
    hint: "两个词，“职业晋升/发展”（来自 Simon #26）",
    chineseMeaning: "不像追求铁饭碗的上一代，如今毕业生更看重职业发展和灵活性。",
    collocationTip: "prioritise = value（重视）。",
  },
  {
    id: "ls-16",
    scene: "社区活动",
    partTag: "Part 2",
    audioText:
      "Volunteers are asked to bring waterproof gloves, as tools and safety goggles will be supplied on site.",
    promptBefore: "Volunteers need to bring their own",
    promptAfter: ".",
    answer: "waterproof gloves",
    acceptableAnswers: ["waterproof gloves", "gloves"],
    hint: "两个词，“防水手套”",
    chineseMeaning: "请志愿者自带防水手套，工具和护目镜现场提供。",
    collocationTip: "分清哪些自备 (bring) 哪些现场发 (supplied)。",
  },
];

// 2. Distractor Trap Detector (12 items organized by IELTS Listening Part 1-4)
export type ListeningPartTag = "Part 1" | "Part 2" | "Part 3" | "Part 4";

export interface DistractorTrapItem {
  id: string;
  partTag: ListeningPartTag;
  tag: string;
  audioText: string;
  question: string;
  options: { label: string; isCorrect: boolean; note: string }[];
  trapAnalysis: string;
}

export const DISTRACTOR_TRAP_ITEMS: DistractorTrapItem[] = [
  {
    id: "trap-1",
    partTag: "Part 1",
    tag: "时间改期三连跳",
    audioText:
      "Let's schedule our design review for Tuesday morning. Oh, hang on, the client is visiting then. How about Wednesday afternoon? Actually, Wednesday is fully booked, so Thursday at ten works best.",
    question: "When will the design review finally take place?",
    options: [
      { label: "Tuesday morning", isCorrect: false, note: "被 'hang on' 否定" },
      { label: "Wednesday afternoon", isCorrect: false, note: "被 'Actually, fully booked' 否决" },
      { label: "Thursday at 10:00", isCorrect: true, note: "最终敲定！" },
    ],
    trapAnalysis: "听到 Oh, hang on / Actually 立刻划掉前面的时间。",
  },
  {
    id: "trap-2",
    partTag: "Part 2",
    tag: "过去 vs 现在切换",
    audioText:
      "The brochure says the museum entrance is free for all visitors, which used to be true last year. However, starting this month, there is a small five-pound fee for special exhibitions, though the main gallery stays free.",
    question: "What do visitors have to pay £5 for now?",
    options: [
      { label: "Entering the main gallery", isCorrect: false, note: "主展厅仍然免费 (stays free)" },
      { label: "Special exhibitions", isCorrect: true, note: "本月起特展收 5 镑" },
      { label: "All areas of the museum", isCorrect: false, note: "过度概括" },
    ],
    trapAnalysis: "留意 used to be... However, starting this month 时间轴反转。",
  },
  {
    id: "trap-3",
    partTag: "Part 3",
    tag: "三人观点反转",
    audioText:
      "Tom thought the marketing campaign should focus on TV commercials, and Sarah initially agreed. Yet after checking the budget, Sarah decided social media ads would give a better return, even though Tom remained skeptical.",
    question: "What did Sarah finally decide to use?",
    options: [
      { label: "TV commercials", isCorrect: false, note: "那是 Tom 的想法和 Sarah 一开始的意见" },
      { label: "Social media ads", isCorrect: true, note: "Yet after checking... Sarah decided..." },
      { label: "Print newspapers", isCorrect: false, note: "未提及" },
    ],
    trapAnalysis: "Part 3 听到 initially agreed 就预判后面必有 Yet 反转！",
  },
  {
    id: "trap-4",
    partTag: "Part 4",
    tag: "因果偷换陷阱",
    audioText:
      "Many people assume residents moved out of the town centre because of rising rents. While rents did go up slightly, our survey revealed the primary reason was actually persistent traffic noise.",
    question: "What was the main reason residents moved away?",
    options: [
      { label: "Rising rents", isCorrect: false, note: "只是次要背景 (While rents did go up slightly)" },
      { label: "Persistent traffic noise", isCorrect: true, note: "survey revealed the primary reason..." },
      { label: "Lack of parking", isCorrect: false, note: "未提及" },
    ],
    trapAnalysis: "While... actually... 是听读通用的“先让步再抛主因”结构。",
  },
  {
    id: "trap-5",
    partTag: "Part 2",
    tag: "地图方位修正",
    audioText:
      "Walk past the main reception and turn left towards the café. Wait—that corridor is under renovation today, so instead of going left, take the stairs on your right up to the library.",
    question: "How should visitors reach the library today?",
    options: [
      { label: "Turn left past reception", isCorrect: false, note: "今天正在装修 (under renovation)" },
      { label: "Walk straight through the café", isCorrect: false, note: "在左边走廊方向" },
      { label: "Take the stairs on the right", isCorrect: true, note: "instead of going left, take..." },
    ],
    trapAnalysis: "地图题听到 Wait / instead of 马上反向修改路线。",
  },
  {
    id: "trap-6",
    partTag: "Part 4",
    tag: "起点 vs 终点混淆",
    audioText:
      "According to the report, Canada had the fastest growth in Internet usage, jumping from ten percent to nearly a hundred percent. The USA started higher at twenty percent, but finished at eighty percent.",
    question: "Which country reached the highest percentage of Internet users by the end?",
    options: [
      { label: "The USA", isCorrect: false, note: "美国起点高 (20%)，但终点只有 80%" },
      { label: "Canada", isCorrect: true, note: "终点接近 100%（来自 Simon 小作文 #21）" },
      { label: "Both were equal", isCorrect: false, note: "终点不同" },
    ],
    trapAnalysis: "看清问题问的是起点 (started) 还是终点 (by the end)。",
  },
  {
    id: "trap-7",
    partTag: "Part 1",
    tag: "折扣条件陷阱",
    audioText:
      "Normally a day pass costs forty pounds, or thirty-two pounds if you book online. Since you're attending with a group of more than five colleagues, it comes down to twenty-five pounds per person.",
    question: "How much will this caller pay per person?",
    options: [
      { label: "£40", isCorrect: false, note: "原价" },
      { label: "£32", isCorrect: false, note: "普通网购价" },
      { label: "£25", isCorrect: true, note: "超过 5 人团购价" },
    ],
    trapAnalysis: "价格题听清说话人自己触发了哪一档优惠条件 (Since you're...)。",
  },
  {
    id: "trap-8",
    partTag: "Part 3",
    tag: "隐含否定态度",
    audioText:
      "The new office software was supposed to save us hours of manual typing. In practice, though, staff found the interface anything but intuitive, so productivity actually dipped during the first month.",
    question: "How did staff feel about the new software?",
    options: [
      { label: "Easy and intuitive to use", isCorrect: false, note: "'anything but intuitive' 意思是完全不直观！" },
      { label: "Hard to figure out", isCorrect: true, note: "正确！anything but = 绝非" },
      { label: "Helpful right from day one", isCorrect: false, note: "第一个月效率反而下降了" },
    ],
    trapAnalysis: "小心 anything but + 褒义词 = 完全不……！",
  },
  {
    id: "trap-9",
    partTag: "Part 3",
    tag: "双人妥协方案",
    audioText:
      "I wanted to hold the workshop outdoors in the courtyard, while Mike preferred the auditorium. In the end, neither seemed ideal for small group discussions, so we settled on the seminar room.",
    question: "Where will the workshop be held?",
    options: [
      { label: "The courtyard", isCorrect: false, note: "说话人原本想要的" },
      { label: "The auditorium", isCorrect: false, note: "Mike 原本想要的" },
      { label: "The seminar room", isCorrect: true, note: "settled on 最终敲定第三方方案" },
    ],
    trapAnalysis: "听到 neither seemed ideal... so we settled on... 直接锁定第三个选项。",
  },
  {
    id: "trap-10",
    partTag: "Part 4",
    tag: "预期 vs 实际结果",
    audioText:
      "Everyone expected the downtown congestion charge to hurt local retail shops. Surprisingly, foot traffic actually rose by twelve percent as quieter streets made walking much more pleasant.",
    question: "What happened to local shops after the congestion charge?",
    options: [
      { label: "They lost many customers", isCorrect: false, note: "那是大家的预期 (Everyone expected)" },
      { label: "They saw more visitors", isCorrect: true, note: "Surprisingly, foot traffic rose by 12%" },
      { label: "Sales dropped by 12%", isCorrect: false, note: "方向听反了，是 rose" },
    ],
    trapAnalysis: "expected 后面的内容往往是炮灰，Surprisingly 后才是真相。",
  },
  {
    id: "trap-11",
    partTag: "Part 1",
    tag: "拼写与字母修正",
    audioText:
      "My surname is Phillips—that's P-H-I-L-L-I-P-S. Oh sorry, people always put two L's, it's actually single L, double P: P-H-I-L-I-P-P-S.",
    question: "Which spelling is correct?",
    options: [
      { label: "PHILLIPS", isCorrect: false, note: "说话人纠正说 people always put two L's" },
      { label: "PHILIPPS", isCorrect: true, note: "single L, double P！" },
      { label: "PHILLIPPS", isCorrect: false, note: "L 多了一个" },
    ],
    trapAnalysis: "Part 1 字母拼写听到 Oh sorry 立刻准备改写后面。",
  },
  {
    id: "trap-12",
    partTag: "Part 2",
    tag: "局部 vs 全部范围",
    audioText:
      "Students often worry they'll have to buy all six textbooks on the reading list. In fact, chapters one to four are uploaded online for free, so you only really need to purchase the final handbook.",
    question: "What do students need to buy?",
    options: [
      { label: "All six textbooks", isCorrect: false, note: "只是学生的担忧" },
      { label: "Chapters one to four", isCorrect: false, note: "网上免费提供" },
      { label: "Only the final handbook", isCorrect: true, note: "only really need to purchase..." },
    ],
    trapAnalysis: "盯住 only really need 后面的核心名词。",
  },
];

// 3. Paraphrase Match Rounds (8 themed rounds = 48 pairs with memory hooks & scenario quizzes)
export interface ParaphrasePair {
  id: string;
  plain: string;
  academic: string;
  zh: string;
  usageTip: string;
  memoryHook?: string;
  quizBefore?: string;
  quizAfter?: string;
}

export interface ParaphraseRound {
  id: string;
  title: string;
  subtitle: string;
  pairs: ParaphrasePair[];
}

export const PARAPHRASE_ROUNDS: ParaphraseRound[] = [
  {
    id: "pr-1",
    title: "1 · 考官高频核心词",
    subtitle: "先懂画面再闯关，拒绝干背",
    pairs: [
      {
        id: "p1",
        plain: "make a problem less serious",
        academic: "mitigate a problem",
        zh: "缓解/减轻问题",
        usageTip: "Simon #10：take steps to mitigate these potential problems",
        memoryHook: "词根 miti = mild（温和）。把大矛盾变温和 = 缓解问题。",
        quizBefore: "Planting more street trees can help",
        quizAfter: "of urban air pollution.",
      },
      {
        id: "p2",
        plain: "do the opposite of what you want",
        academic: "be counterproductive",
        zh: "适得其反",
        usageTip: "Simon #2：it would be counterproductive to make them pay more",
        memoryHook: "counter（对着干）+ productive（有效率）= 越努力越翻车！比如强迫加班结果大家集体摸鱼。",
        quizBefore: "Forcing exhausted staff to work late can",
        quizAfter: "and lower output.",
      },
      {
        id: "p3",
        plain: "not thinking about the future",
        academic: "a shortsighted view",
        zh: "短视的看法",
        usageTip: "Simon #2：I believe this to be a very shortsighted view",
        memoryHook: "short（短）+ sighted（视力）= 近视眼只看眼前 3 厘米，不管以后。",
        quizBefore: "Cutting education funding to save money now is",
        quizAfter: ".",
      },
      {
        id: "p4",
        plain: "necessary for survival",
        academic: "vital / crucial",
        zh: "至关重要的",
        usageTip: "写作/口语彻底替换掉土气的 very important",
        memoryHook: "vit = 生命（像 vitamin 维他命）。关乎命根子的事 = 至关重要。",
        quizBefore: "Sleep is",
        quizAfter: "for staying focused during a busy workday.",
      },
      {
        id: "p5",
        plain: "be more important than",
        academic: "outweigh",
        zh: "比……更重要（分量压倒）",
        usageTip: "Simon #4：money outweighs all other motivators",
        memoryHook: "天平上 out（超出）+ weigh（重量）= 一头直接把另一头翘起来！",
        quizBefore: "In the long run, the benefits of flexible work",
        quizAfter: "the risks.",
      },
      {
        id: "p6",
        plain: "keep someone motivated",
        academic: "act as an incentive",
        zh: "充当激励因素",
        usageTip: "职场和教育话题万能替换",
        memoryHook: "想象老板发奖金像在驴面前挂胡萝卜——那就是 incentive（诱因/激励）。",
        quizBefore: "A Friday afternoon off can",
        quizAfter: "for teams to finish tasks early.",
      },
    ],
  },
  {
    id: "pr-2",
    title: "2 · 职场与打工人日常",
    subtitle: "用你每天经历的场景瞬间记住",
    pairs: [
      {
        id: "w1",
        plain: "change your job often",
        academic: "switch careers",
        zh: "换工作/转行",
        usageTip: "比干巴巴的 change jobs 地道很多",
        memoryHook: "switch 就是任天堂 Switch 的“切换”开关！啪一下切换职业赛道。",
        quizBefore: "Nowadays, young professionals are less afraid to",
        quizAfter: "in their thirties.",
      },
      {
        id: "w2",
        plain: "pay basic living bills",
        academic: "cover running costs",
        zh: "支付日常开销/运营成本",
        usageTip: "Simon #4 & #23 原词",
        memoryHook: "running costs = 机器“跑起来”要烧的油费电费，cover = 兜底盖住账单。",
        quizBefore: "Ticket sales alone are barely enough to",
        quizAfter: "of the museum.",
      },
      {
        id: "w3",
        plain: "sit at a desk all day",
        academic: "a sedentary lifestyle",
        zh: "久坐不动的生活方式",
        usageTip: "Simon #9 原词",
        memoryHook: "sed 谐音“死等”/词根 sit（坐）。每天像粘在工位上一样 = sedentary。",
        quizBefore: "Evening walks help office workers offset",
        quizAfter: ".",
      },
      {
        id: "w4",
        plain: "depend on someone",
        academic: "count on / rely on",
        zh: "依赖/指望",
        usageTip: "Simon #3 高频替换",
        memoryHook: "count on = 数着指头指望某人，比 depend on 更口语自然。",
        quizBefore: "Many elderly residents",
        quizAfter: "their families for daily support.",
      },
      {
        id: "w5",
        plain: "do what you really love",
        academic: "pursue one's passion",
        zh: "追随热爱",
        usageTip: "聊爱好与心流极佳",
        memoryHook: "pursue = 追逐（像警察追逃犯那样拼命追），passion = 满腔热爱。",
        quizBefore: "Leaving a dull job to",
        quizAfter: "takes real courage.",
      },
      {
        id: "w6",
        plain: "move up at work",
        academic: "career progression",
        zh: "职业发展/晋升",
        usageTip: "Simon #26 原词",
        memoryHook: "pro（向前）+ gress（走）= 职场一路升级打怪往前走。",
        quizBefore: "Graduates often value",
        quizAfter: "just as much as starting salary.",
      },
    ],
  },
  {
    id: "pr-3",
    title: "3 · 剑雅听读必考开关词",
    subtitle: "阅读定位 & 听力同义替换高频炸弹",
    pairs: [
      {
        id: "l1",
        plain: "drop very quickly",
        academic: "plummet",
        zh: "暴跌/跳水",
        usageTip: "图表与听力变化高频词",
        memoryHook: "想象一个大铅锤（plumb）“扑通”垂直掉进水里 = 断崖式暴跌！",
        quizBefore: "After the scandal, user trust began to",
        quizAfter: "overnight.",
      },
      {
        id: "l2",
        plain: "stop something bad growing",
        academic: "curb / deter",
        zh: "遏制/威慑",
        usageTip: "Simon #24 & #27 原词",
        memoryHook: "curb 本意是马路牙子（路缘石），把乱停的车“卡住拦下来” = 遏制。",
        quizBefore: "Higher fines were introduced to",
        quizAfter: "illegal parking downtown.",
      },
      {
        id: "l3",
        plain: "too expensive to afford",
        academic: "prohibitively costly",
        zh: "贵得让人望而却步",
        usageTip: "聊房价、学费瞬间提分",
        memoryHook: "prohibit（禁止）+ costly（昂贵）= 价格高到像挂了块“穷人免进”的牌子！",
        quizBefore: "Renting a flat near the centre has become",
        quizAfter: "for young people.",
      },
      {
        id: "l4",
        plain: "make quality better",
        academic: "enhance",
        zh: "提升/增强",
        usageTip: "Simon #24：enhance the quality of life",
        memoryHook: "en（使）+ hance（高）= 像给照片拉高画质一样提升体验。",
        quizBefore: "Quiet background rain sounds can",
        quizAfter: "your evening concentration.",
      },
      {
        id: "l5",
        plain: "not realistic in real life",
        academic: "impractical",
        zh: "不切实际的",
        usageTip: "Simon #15：both impractical and unfair",
        memoryHook: "im（不）+ practical（实用的/可实操的）= 听着很美但根本没法落地。",
        quizBefore: "Studying three hours every single night after work is",
        quizAfter: ".",
      },
      {
        id: "l6",
        plain: "seen everywhere now",
        academic: "predominant",
        zh: "占主导的/随处可见的",
        usageTip: "Simon #8：became so predominant",
        memoryHook: "pre（在最前）+ dominant（支配老大）= 满大街都是它当老大！",
        quizBefore: "Short-video apps have become the",
        quizAfter: "form of entertainment.",
      },
    ],
  },
  {
    id: "pr-4",
    title: "4 · 心流与自我提升",
    subtitle: "描述“不逼自己也能学进去”的高级词",
    pairs: [
      {
        id: "f1",
        plain: "get good at something",
        academic: "become competent at",
        zh: "变得熟练胜任",
        usageTip: "Simon #13 原句",
        memoryHook: "compete（竞争）同源：有实力上场跟人竞争了 = 胜任、拿捏住了。",
        quizBefore: "With 15 minutes of daily speaking, you soon",
        quizAfter: "expressing ideas.",
      },
      {
        id: "f2",
        plain: "simple and easy to understand",
        academic: "straightforward",
        zh: "直截了当/清晰好懂",
        usageTip: "完美替代土气的 too easy",
        memoryHook: "straight（笔直）+ forward（向前）= 一条直线通到底，完全不绕弯子。",
        quizBefore: "A",
        quizAfter: "checklist helps tired brains start faster.",
      },
      {
        id: "f3",
        plain: "feel happy from succeeding",
        academic: "derive satisfaction from",
        zh: "从……中获得满足感",
        usageTip: "Simon #20 原词",
        memoryHook: "de（向下）+ rive（river 河水）= 像从源头小河里舀出满满的快乐水。",
        quizBefore: "Players",
        quizAfter: "clearing small daily challenges.",
      },
      {
        id: "f4",
        plain: "lose interest and give up",
        academic: "demotivate",
        zh: "打击积极性/泄气",
        usageTip: "Simon #14 原词",
        memoryHook: "de（往下拽）+ motivate（动力）= 把血条和动力值直接往下抽空。",
        quizBefore: "Endless dry word lists easily",
        quizAfter: "busy adult learners.",
      },
      {
        id: "f5",
        plain: "forget how much time passed",
        academic: "lose track of time",
        zh: "忘记时间流逝",
        usageTip: "口语描述心流标志词",
        memoryHook: "track 是时间轨迹：专注到把时间表彻底跟丢了 = 进入心流！",
        quizBefore: "When a game feels just right, you completely",
        quizAfter: ".",
      },
      {
        id: "f6",
        plain: "do something because you must",
        academic: "treat it like a chore",
        zh: "把它当成苦差事",
        usageTip: "对比强迫学习与主动热爱",
        memoryHook: "chore 是家务杂活（刷碗倒垃圾）。别把学英语变成下班后的又一次“刷碗”！",
        quizBefore: "I used to",
        quizAfter: ", so I always quit after three days.",
      },
    ],
  },
  {
    id: "pr-5",
    title: "5 · 科技与人际关系",
    subtitle: "科技利弊、手机社交高频表达",
    pairs: [
      {
        id: "t1",
        plain: "make people feel alone",
        academic: "isolate individuals",
        zh: "孤立个体",
        usageTip: "Simon #12 原词",
        memoryHook: "词根 isol = island（孤岛）。把每个人变成一座互不相连的小岛。",
        quizBefore: "Excessive screen time can gradually",
        quizAfter: "from real communities.",
      },
      {
        id: "t2",
        plain: "stop people talking in person",
        academic: "discourage real interaction",
        zh: "抑制真实互动",
        usageTip: "Simon #12 原词",
        memoryHook: "dis（去掉）+ courage（勇气）= 让人懒得开口去面对面交流。",
        quizBefore: "Constant notifications often",
        quizAfter: "at the dinner table.",
      },
      {
        id: "t3",
        plain: "much worse than the real thing",
        academic: "a poor substitute for",
        zh: "……的劣质替代品",
        usageTip: "Simon #12 金句",
        memoryHook: "sub（在下面替补）+ stitute = 替补队员，而且还是个很水（poor）的替补。",
        quizBefore: "Emoji replies are",
        quizAfter: "a warm conversation with a friend.",
      },
      {
        id: "t4",
        plain: "has both good and bad sides",
        academic: "a double-edged sword",
        zh: "一把双刃剑",
        usageTip: "口语 Part 3 万金油",
        memoryHook: "两面都开刃的宝剑：砍得了敌人，一不小心也能割伤自己。",
        quizBefore: "Working from home is",
        quizAfter: "for mental health.",
      },
      {
        id: "t5",
        plain: "completely change how we live",
        academic: "revolutionise",
        zh: "彻底变革",
        usageTip: "Simon #12 结尾段动词",
        memoryHook: "revolution（革命）加个 ise 变成动词 = 掀桌子式的彻底改造。",
        quizBefore: "Smartphones have continued to",
        quizAfter: "how people shop and commute.",
      },
      {
        id: "t6",
        plain: "can be used by people",
        academic: "have access to",
        zh: "能够接触/使用",
        usageTip: "Simon #14 & #21 高频",
        memoryHook: "access 想象成通往宝库的门禁卡：手握门禁就能进去用。",
        quizBefore: "Online tools allow anyone to",
        quizAfter: "native audio anytime.",
      },
    ],
  },
  {
    id: "pr-6",
    title: "6 · 城市、住房与交通",
    subtitle: "听力地图与大作文城市题核心词",
    pairs: [
      {
        id: "c1",
        plain: "very big city",
        academic: "a large metropolis",
        zh: "大都市",
        usageTip: "Simon #24 原词",
        memoryHook: "metro（地铁）+ polis（城市）= 有密密麻麻地铁的大都会（如上海/伦敦）。",
        quizBefore: "Living in",
        quizAfter: "offers great jobs but higher stress.",
      },
      {
        id: "c2",
        plain: "cheap houses built by city",
        academic: "affordable housing",
        zh: "保障房/买得起的住房",
        usageTip: "Simon #24 原词",
        memoryHook: "afford（负担得起）+ able = 钱包不哭泣的房子。",
        quizBefore: "City planners should invest in",
        quizAfter: "for young families.",
      },
      {
        id: "c3",
        plain: "make house prices go up",
        academic: "push up property prices",
        zh: "推高房价",
        usageTip: "Simon #25 原词",
        memoryHook: "像一只大手把房价（property prices）硬生生往上抬（push up）。",
        quizBefore: "Speculative investment can rapidly",
        quizAfter: "across the city.",
      },
      {
        id: "c4",
        plain: "cars and trains system",
        academic: "transport infrastructure",
        zh: "交通基础设施",
        usageTip: "Simon 小作文 #22 原词",
        memoryHook: "infra（底下的基础）+ structure（结构）= 修路架桥建地铁这些底层基建。",
        quizBefore: "Expanding",
        quizAfter: "helps cut daily commuting times.",
      },
      {
        id: "c5",
        plain: "move to another place",
        academic: "relocate to",
        zh: "搬迁至",
        usageTip: "听力 Part 1/2 改地点高频",
        memoryHook: "re（重新）+ locate（定位）= 把公司/办公室的地图大头针拔起来插到新地方。",
        quizBefore: "The design team had to",
        quizAfter: "a bigger studio downtown.",
      },
      {
        id: "c6",
        plain: "busy time on the road",
        academic: "peak hours",
        zh: "高峰时段",
        usageTip: "听力与写作通用",
        memoryHook: "peak 是山峰尖尖——早晚九点堵成珠穆朗玛峰的那几个小时！",
        quizBefore: "Congestion charges reduce traffic during",
        quizAfter: ".",
      },
    ],
  },
  {
    id: "pr-7",
    title: "7 · 政府、法律与社会",
    subtitle: "政策讨论与社会现象高频词",
    pairs: [
      {
        id: "g1",
        plain: "give money from government",
        academic: "state subsidies",
        zh: "国家补贴",
        usageTip: "Simon #1 & #2 原词",
        memoryHook: "sub（在底下托住）+ sid（坐）= 国家在下面用钱托着你（发补贴）。",
        quizBefore: "Clean energy projects often rely on",
        quizAfter: "to get started.",
      },
      {
        id: "g2",
        plain: "stop crime before it happens",
        academic: "act as a deterrent",
        zh: "起到威慑作用",
        usageTip: "Simon #22 原词",
        memoryHook: "de（吓走）+ ter（terror 恐惧）= 亮出惩罚让人吓得不敢越界。",
        quizBefore: "Strict speeding cameras",
        quizAfter: "to reckless drivers.",
      },
      {
        id: "g3",
        plain: "keep traditions alive",
        academic: "preserve cultural heritage",
        zh: "保护文化遗产",
        usageTip: "Simon #18 原词",
        memoryHook: "preserve（像做水果罐头一样保鲜）+ heritage（老祖宗留下的遗产）。",
        quizBefore: "Museums play a vital role in efforts to",
        quizAfter: ".",
      },
      {
        id: "g4",
        plain: "work properly",
        academic: "function properly",
        zh: "正常运转",
        usageTip: "Simon #6 原词",
        memoryHook: "把机械/大脑/社会当成一台精密机器，function properly 就是不卡顿地正常转。",
        quizBefore: "Without decent sleep, the brain cannot",
        quizAfter: ".",
      },
      {
        id: "g5",
        plain: "live together peacefully",
        academic: "exist side by side",
        zh: "并存共处",
        usageTip: "Simon #21 原词",
        memoryHook: "肩并肩（side by side）站在一起过日子，画面感拉满。",
        quizBefore: "Historic temples and glass skyscrapers",
        quizAfter: "in the old quarter.",
      },
      {
        id: "g6",
        plain: "tricks to pay less tax",
        academic: "accounting loopholes",
        zh: "财务/税务漏洞",
        usageTip: "Simon #23 原词",
        memoryHook: "loop（绳圈）+ hole（洞）= 法律条文织成的网里有个刚好能钻过去的圆洞！",
        quizBefore: "New tax laws aim to close",
        quizAfter: "used by giant firms.",
      },
    ],
  },
  {
    id: "pr-8",
    title: "8 · 小作文数据动态词",
    subtitle: "刷完这关，Task 1 动词精准度飙升",
    pairs: [
      {
        id: "d1",
        plain: "go up and down",
        academic: "fluctuate",
        zh: "波动",
        usageTip: "Simon #18 原词",
        memoryHook: "flux 是流动起伏：想象心电图/K线图那样上上下下跳。",
        quizBefore: "Coffee prices continued to",
        quizAfter: "between 2015 and 2020.",
      },
      {
        id: "d2",
        plain: "become bigger than",
        academic: "overtake",
        zh: "反超/超过",
        usageTip: "Simon #1 原词",
        memoryHook: "赛车弯道超车（over + take），后车一脚油门超过前车！",
        quizBefore: "Solar power is expected to",
        quizAfter: "coal within a decade.",
      },
      {
        id: "d3",
        plain: "difference gets smaller",
        academic: "the gap narrows",
        zh: "差距缩小",
        usageTip: "Simon #4 原词",
        memoryHook: "narrow（变窄）作动词：两条本来离很远的线越靠越近。",
        quizBefore: "By 2022,",
        quizAfter: "between online and offline sales.",
      },
      {
        id: "d4",
        plain: "make up the biggest share",
        academic: "account for the largest proportion",
        zh: "占最大比例",
        usageTip: "Simon #8 原词",
        memoryHook: "大饼图里切下来最大的一整块披萨，就用 account for！",
        quizBefore: "Housing expenses",
        quizAfter: "of a household budget.",
      },
      {
        id: "d5",
        plain: "change a lot",
        academic: "vary considerably",
        zh: "差异/变化很大",
        usageTip: "Simon #3 原词",
        memoryHook: "variety（多样）同源：各个地区数据五花八门差很多。",
        quizBefore: "Commuting times",
        quizAfter: "across different neighbourhoods.",
      },
      {
        id: "d6",
        plain: "grow two times bigger",
        academic: "double",
        zh: "翻倍",
        usageTip: "Simon #3 & #19 原词",
        memoryHook: "直接当动词用，比 increase by 100% 干净十倍！",
        quizBefore: "The number of remote workers",
        quizAfter: "in just three years.",
      },
    ],
  },
];

// 4. Speaking Real-Life Sandbox (12 everyday topics)
export interface SpeakingTopicItem {
  id: string;
  category: string;
  titleZh: string;
  part1Questions: string[];
  part2CueCard: {
    prompt: string;
    bullets: string[];
  };
  part3Question: string;
  levelComparison: {
    plain55: string;
    upgraded75: string;
    whyItWorks: string;
    naturalChunks: { chunk: string; zh: string }[];
  };
}

export const SPEAKING_TOPICS: SpeakingTopicItem[] = [
  {
    id: "sp-work",
    category: "工作解压",
    titleZh: "你的工作日常 & 下班怎么切换状态",
    part1Questions: [
      "What kind of work do you do, and what does a typical workday look like?",
      "Do you find it easy to switch off after work?",
    ],
    part2CueCard: {
      prompt: "Describe something you do to help you relax after a busy day at work.",
      bullets: ["what it is", "when and where you do it", "why it helps you unwind", "how you feel afterwards"],
    },
    part3Question: "Why do so many office workers struggle to focus on personal goals after work?",
    levelComparison: {
      plain55: "I work in an office. Every day I am very busy and tired. After work, I want to study English, but my brain is tired so I just look at my phone.",
      upgraded75: "To be honest, my job keeps me pretty tied to my screen, and constant messages can easily drain my focus. That's why I'm trying to build a short 'switch-off' ritual after work—making a cup of tea and listening to quiet rain sounds—before doing anything that takes brainpower.",
      whyItWorks: "用 tied to my screen / drain my focus 替换 very busy/tired，真实自然。",
      naturalChunks: [
        { chunk: "To be honest...", zh: "说实话（缓冲思考）" },
        { chunk: "drain my focus", zh: "耗尽我的注意力" },
        { chunk: "switch off after work", zh: "下班后关掉工作频道" },
        { chunk: "takes brainpower", zh: "需要动脑力的" },
      ],
    },
  },
  {
    id: "sp-hobby",
    category: "心流爱好",
    titleZh: "让你忘记时间的专注时刻",
    part1Questions: [
      "What do you enjoy doing in your spare time?",
      "Do you prefer relaxing hobbies or challenging ones?",
    ],
    part2CueCard: {
      prompt: "Describe a skill or hobby you enjoy learning in your free time.",
      bullets: ["what you are learning", "how you find time for it", "what difficulties you faced", "why you enjoy it"],
    },
    part3Question: "Do difficult hobbies bring greater satisfaction than easy ones?",
    levelComparison: {
      plain55: "I am learning English for IELTS now. Before, I thought it was boring because I had to memorize many words. Now I try to make it fun.",
      upgraded75: "Actually, I used to treat learning English like a chore—forcing myself to memorise word lists after work, which never lasted. Lately, I've realized that when I turn it into bite-sized challenges, I lose track of time and get a real sense of achievement.",
      whyItWorks: "treat X like a chore 和 lose track of time 都是极加分的口语真实表达。",
      naturalChunks: [
        { chunk: "treat it like a chore", zh: "把它当成苦差事" },
        { chunk: "bite-sized challenges", zh: "一口大小的微挑战" },
        { chunk: "lose track of time", zh: "忘记时间流逝" },
        { chunk: "a real sense of achievement", zh: "实实在在的成就感" },
      ],
    },
  },
  {
    id: "sp-tech",
    category: "手机社交",
    titleZh: "手机、消息提醒与真实交流",
    part1Questions: [
      "How much time do you spend on your phone each day?",
      "Do you prefer messaging or talking face to face?",
    ],
    part2CueCard: {
      prompt: "Describe a time when you stayed away from your phone or social media.",
      bullets: ["when it happened", "why you decided to do it", "what you did instead", "how you felt"],
    },
    part3Question: "Has modern technology made relationships closer or more distant?",
    levelComparison: {
      plain55: "Technology is convenient. We can talk on WeChat every day. But sometimes people only look at their phones and don't talk face to face.",
      upgraded75: "I think it's a double-edged sword. On one hand, messaging apps make staying in touch effortless, especially with busy schedules. On the other hand, quick text replies are a poor substitute for real face-to-face conversations.",
      whyItWorks: "直接借用 Simon #12 的 a poor substitute for。",
      naturalChunks: [
        { chunk: "a double-edged sword", zh: "双刃剑" },
        { chunk: "staying in touch effortless", zh: "保持联系毫不费力" },
        { chunk: "a poor substitute for", zh: "……的劣质替代品" },
      ],
    },
  },
  {
    id: "sp-city",
    category: "城市通勤",
    titleZh: "城市生活与通勤碎片时间",
    part1Questions: [
      "What do you like or dislike about the city you live in?",
      "How do you usually commute to work?",
    ],
    part2CueCard: {
      prompt: "Describe a quiet place in your city where you like to spend time.",
      bullets: ["where it is", "how often you go there", "what you do there", "why you like it"],
    },
    part3Question: "What can governments do to improve the quality of life in crowded cities?",
    levelComparison: {
      plain55: "My city is crowded and traffic is bad. Every morning I spend much time on the subway. On weekends I go to a quiet café.",
      upgraded75: "Living in a big metropolis definitely comes with trade-offs. The commuting rush can be stressful, so I've turned my subway rides into audio-learning time. On weekends, though, I love escaping to a quiet neighbourhood café just to recharge.",
      whyItWorks: "comes with trade-offs 和 just to recharge 非常自然地地道。",
      naturalChunks: [
        { chunk: "comes with trade-offs", zh: "总是有得有失" },
        { chunk: "the commuting rush", zh: "通勤高峰" },
        { chunk: "escaping to ... just to recharge", zh: "躲到……仅仅为了充充电" },
      ],
    },
  },
  {
    id: "sp-money",
    category: "薪水与幸福",
    titleZh: "赚钱、工作满足感与幸福感",
    part1Questions: [
      "Are you good at managing your money?",
      "What makes you feel happy in everyday life?",
    ],
    part2CueCard: {
      prompt: "Describe an achievement at work or in study that made you proud.",
      bullets: ["what it was", "how long it took", "what challenges you overcame", "why it mattered"],
    },
    part3Question: "Is a high salary the most important thing when choosing a job?",
    levelComparison: {
      plain55: "Money is important because we need to pay rent and buy food. But if coworkers are not friendly, I will still feel unhappy.",
      upgraded75: "Of course we need a decent income to cover our basic needs, so salary matters up to a point. Beyond that, though, working with supportive colleagues and feeling a sense of progression make a far bigger difference to my daily happiness.",
      whyItWorks: "直接融汇 Simon #4，cover basic needs + up to a point + make a bigger difference。",
      naturalChunks: [
        { chunk: "cover our basic needs", zh: "满足基本生活需求" },
        { chunk: "matters up to a point", zh: "在一定程度上确实重要" },
        { chunk: "supportive colleagues", zh: "支持你的好同事" },
      ],
    },
  },
  {
    id: "sp-learn",
    category: "阅读与学习",
    titleZh: "看书、网上课程与自我提升",
    part1Questions: [
      "Do you prefer reading paper books or e-books?",
      "Have you taken any online courses recently?",
    ],
    part2CueCard: {
      prompt: "Describe something interesting you read or learned recently.",
      bullets: ["what it was", "where you found it", "what you learned from it", "why you found it interesting"],
    },
    part3Question: "Do you think online learning can replace traditional classrooms?",
    levelComparison: {
      plain55: "I bought online courses because I have to work. Online classes are flexible, so I can watch them anytime, even though sometimes I am too tired.",
      upgraded75: "Since I work full-time, online resources are a lifesaver because of their flexibility—I can study in short bursts whenever I have a spare half hour. The only catch is that without real interaction, you have to stay self-disciplined.",
      whyItWorks: "a lifesaver / in short bursts / The only catch is... 极适合职场人！",
      naturalChunks: [
        { chunk: "a lifesaver", zh: "救星（太实用了）" },
        { chunk: "study in short bursts", zh: "短时高频地学" },
        { chunk: "The only catch is that...", zh: "唯一的缺点/问题在于……" },
      ],
    },
  },
  {
    id: "sp-music",
    category: "音乐与情绪",
    titleZh: "音乐如何帮你放松或专注",
    part1Questions: [
      "What kind of music do you usually listen to?",
      "Do you ever listen to music while working or studying?",
    ],
    part2CueCard: {
      prompt: "Describe a song or piece of music that means a lot to you.",
      bullets: ["what kind of music it is", "when you first heard it", "when you listen to it", "how it makes you feel"],
    },
    part3Question: "Why is music considered a universal language across cultures?",
    levelComparison: {
      plain55: "I like listening to quiet music when I study. Pop music with lyrics makes me distracted, so soft music is better.",
      upgraded75: "When I'm trying to concentrate, I always put on instrumental lo-fi or rain sounds rather than pop songs—lyrics easily pull my attention away. Quiet background audio really helps set the mood and block out office noise.",
      whyItWorks: "pull my attention away / set the mood / block out noise 非常生活化。",
      naturalChunks: [
        { chunk: "pull my attention away", zh: "把我的注意力拉走" },
        { chunk: "set the mood", zh: "营造氛围" },
        { chunk: "block out noise", zh: "隔绝噪音" },
      ],
    },
  },
  {
    id: "sp-health",
    category: "健康与运动",
    titleZh: "久坐上班族的运动与作息",
    part1Questions: [
      "What do you do to stay healthy?",
      "Do you think people today get enough exercise?",
    ],
    part2CueCard: {
      prompt: "Describe a healthy habit you would like to build or have already started.",
      bullets: ["what the habit is", "how you started it", "how often you do it", "why it benefits you"],
    },
    part3Question: "Why do many adults find it hard to keep up a fitness routine?",
    levelComparison: {
      plain55: "I sit in front of the computer all day, so my neck hurts. I try to walk after dinner for twenty minutes.",
      upgraded75: "Because my job involves sitting at a desk for hours, I try to offset that sedentary routine with a brisk evening walk. I don't push myself into intense gym sessions—keeping it manageable is the only way it actually sticks.",
      whyItWorks: "offset + sedentary routine + keep it manageable 精准高级又不装。",
      naturalChunks: [
        { chunk: "offset that sedentary routine", zh: "抵消久坐的影响" },
        { chunk: "a brisk evening walk", zh: "晚上快走" },
        { chunk: "keeping it manageable", zh: "保持难度可控" },
      ],
    },
  },
  {
    id: "sp-friends",
    category: "朋友与同事",
    titleZh: "真正的朋友 & 职场人际关系",
    part1Questions: [
      "Do you prefer having a few close friends or a large group of friends?",
      "Do you get along well with your colleagues?",
    ],
    part2CueCard: {
      prompt: "Describe a colleague or friend who has helped you a lot.",
      bullets: ["who this person is", "how you met", "how they helped you", "why you appreciate them"],
    },
    part3Question: "Is workplace friendship different from school friendship?",
    levelComparison: {
      plain55: "I have two very close friends. When I feel stressed at work, I talk to them and feel much better.",
      upgraded75: "I'm definitely someone who values a small circle of close friends over dozens of casual acquaintances. Whenever work gets overwhelming, grabbing dinner with someone who genuinely listens helps me bounce back quickly.",
      whyItWorks: "a small circle / casual acquaintances / bounce back 让表达很有质感。",
      naturalChunks: [
        { chunk: "a small circle of close friends", zh: "小小的挚友圈子" },
        { chunk: "casual acquaintances", zh: "泛泛之交" },
        { chunk: "bounce back quickly", zh: "很快恢复元气" },
      ],
    },
  },
  {
    id: "sp-travel",
    category: "旅行与假期",
    titleZh: "短途旅行与摆脱日常",
    part1Questions: [
      "Do you like travelling alone or with others?",
      "What kind of places do you prefer to visit on holiday?",
    ],
    part2CueCard: {
      prompt: "Describe a short trip you enjoyed recently.",
      bullets: ["where you went", "who you went with", "what you did there", "why it was memorable"],
    },
    part3Question: "Why do people need holidays away from their hometowns?",
    levelComparison: {
      plain55: "Last holiday I went to a quiet town. The scenery was nice and I didn't think about work for three days.",
      upgraded75: "For me, a good trip isn't about ticking off famous tourist spots—it's about getting a change of scenery and stepping away from daily routines. Even a two-day getaway to a quiet town refreshes my mind.",
      whyItWorks: "ticking off tourist spots / change of scenery / two-day getaway 地道满分。",
      naturalChunks: [
        { chunk: "ticking off tourist spots", zh: "打卡著名景点" },
        { chunk: "a change of scenery", zh: "换个环境看看风景" },
        { chunk: "step away from daily routines", zh: "跳出日常规律" },
      ],
    },
  },
  {
    id: "sp-decision",
    category: "重要决定",
    titleZh: "做决定（比如决定考雅思 7.5）",
    part1Questions: [
      "Are you good at making decisions quickly?",
      "Do you usually ask others for advice before deciding?",
    ],
    part2CueCard: {
      prompt: "Describe an important decision you made recently.",
      bullets: ["what the decision was", "when you made it", "why it was difficult", "what the result was"],
    },
    part3Question: "Why do some people hesitate when making major life decisions?",
    levelComparison: {
      plain55: "Recently I decided to get 7.5 in IELTS. At first I was worried because I have a full-time job, so it is a big challenge.",
      upgraded75: "Committing to an IELTS 7.5 target while working full-time wasn't an easy call. At first I felt overwhelmed by the time crunch, so I had to figure out a realistic rhythm rather than relying on pure willpower.",
      whyItWorks: "wasn't an easy call / time crunch / pure willpower 太适合你本人了！",
      naturalChunks: [
        { chunk: "wasn't an easy call", zh: "不是个容易做的决定" },
        { chunk: "the time crunch", zh: "时间紧迫感" },
        { chunk: "relying on pure willpower", zh: "光靠硬撑的意志力" },
      ],
    },
  },
  {
    id: "sp-change",
    category: "生活变化",
    titleZh: "最近培养的一个小改变",
    part1Questions: [
      "Have there been any positive changes in your daily routine lately?",
      "Do you like changes or prefer stability?",
    ],
    part2CueCard: {
      prompt: "Describe a positive change in your daily life.",
      bullets: ["what the change is", "when it started", "how difficult it was", "how it improved your life"],
    },
    part3Question: "Why do people often struggle to stick to new habits?",
    levelComparison: {
      plain55: "Before I tried to study two hours every night and gave up. Now I study in short periods and feel happier.",
      upgraded75: "Most people fail at new habits because they aim too high on day one and burn out fast. Once I stopped forcing myself into exhausting two-hour marathons and switched to playful 20-minute sessions, consistency came naturally.",
      whyItWorks: "aim too high / burn out fast / consistency came naturally 完美回答 Part 3。",
      naturalChunks: [
        { chunk: "aim too high on day one", zh: "第一天目标定太高" },
        { chunk: "burn out fast", zh: "很快耗竭" },
        { chunk: "consistency came naturally", zh: "坚持自然就水到渠成了" },
      ],
    },
  },
];

// 5. Tap-to-Build Sentence Lego (16 bite-sized 4-5 chunk puzzles: zero typing, pure flow!)
export interface SentenceLegoItem {
  id: string;
  tag: string;
  zhMeaning: string;
  chunks: string[];
  whyGreat: string;
}

export const SENTENCE_LEGO_ITEMS: SentenceLegoItem[] = [
  {
    id: "lego-1",
    tag: "口语7.5 · 心流",
    zhMeaning: "把学英语当成苦差事，很快就会让人泄气。",
    chunks: ["Treating English", "like a chore", "can easily", "demotivate you."],
    whyGreat: "动名词做主语 + treat X like a chore，口语写作通吃！",
  },
  {
    id: "lego-2",
    tag: "Simon大作文 · 职场",
    zhMeaning: "对大多数打工人来说，薪水确实比其他激励更重要。",
    chunks: ["For most workers,", "a decent salary", "outweighs", "all other motivators."],
    whyGreat: "化自 Simon #4 高分句，一个 outweigh 顶掉冗长比较级。",
  },
  {
    id: "lego-3",
    tag: "口语7.5 · 社交",
    zhMeaning: "敷衍的微信文字回复，根本代替不了真正面对面聊天。",
    chunks: ["Quick text replies", "are a poor substitute", "for real", "face-to-face talks."],
    whyGreat: "Simon #12 金句 a poor substitute for 直接挪到口语聊手机！",
  },
  {
    id: "lego-4",
    tag: "Simon大作文 · 效率",
    zhMeaning: "逼疲惫的员工通宵加班，其实往往会适得其反。",
    chunks: ["Forcing tired staff", "to work overtime", "can often", "be counterproductive."],
    whyGreat: "counterproductive（适得其反）放在句尾节奏感绝佳。",
  },
  {
    id: "lego-5",
    tag: "口语7.5 · 下班切换",
    zhMeaning: "每天下班后，我需要一个小仪式帮大脑切换频道。",
    chunks: ["After work,", "I need a short ritual", "to help my brain", "switch off."],
    whyGreat: "switch off（关掉工作模式）是考官最爱听的自然地道短语。",
  },
  {
    id: "lego-6",
    tag: "Simon大作文 · 健康",
    zhMeaning: "晚饭后快走二十分钟，能抵消一整天久坐的伤害。",
    chunks: ["A brisk evening walk", "helps offset", "a sedentary", "office lifestyle."],
    whyGreat: "offset（抵消）+ sedentary lifestyle（久坐生活）= 妥妥 7.5+ 搭配。",
  },
  {
    id: "lego-7",
    tag: "口语7.5 · 学习",
    zhMeaning: "每天只学十五分钟，坚持下来反而水到渠成。",
    chunks: ["When I study", "in short bursts,", "consistency", "comes naturally."],
    whyGreat: "in short bursts（短时高频）+ comes naturally，特别适合上班族聊学习。",
  },
  {
    id: "lego-8",
    tag: "Simon大作文 · 城市",
    zhMeaning: "在大都市生活，总是有得有失。",
    chunks: ["Living in", "a large metropolis", "definitely comes", "with trade-offs."],
    whyGreat: "comes with trade-offs（有得有失）是 Part 3 和大作文万能开场。",
  },
  {
    id: "lego-9",
    tag: "口语7.5 · 专注",
    zhMeaning: "一旦进入好玩的状态，我就会完全忘记时间流逝。",
    chunks: ["Once a task", "feels playful,", "I completely", "lose track of time."],
    whyGreat: "lose track of time 是描述心流体验最自然的英文表达。",
  },
  {
    id: "lego-10",
    tag: "Simon大作文 · 政策",
    zhMeaning: "只为了眼前省钱而砍掉教育预算，是极其短视的看法。",
    chunks: ["Cutting school budgets", "to save money now", "is a very", "shortsighted view."],
    whyGreat: "Simon #2 原汁原味评价句型，犀利又不失学术感。",
  },
  {
    id: "lego-11",
    tag: "Simon小作文 · 趋势",
    zhMeaning: "总体来看，线上用户的比例在十年间翻了一倍。",
    chunks: ["Overall,", "the proportion of", "online users", "doubled over the decade."],
    whyGreat: "Task 1 总述段黄金公式：Overall + the proportion of + doubled。",
  },
  {
    id: "lego-12",
    tag: "口语7.5 · 科技",
    zhMeaning: "远程办公对上班族的心理健康来说是一把双刃剑。",
    chunks: ["Working from home", "is a double-edged sword", "for mental", "well-being."],
    whyGreat: "a double-edged sword + well-being，自然引出正反两面。",
  },
  {
    id: "lego-13",
    tag: "Simon大作文 · 房价",
    zhMeaning: "市中心高昂的房租，已经贵得让年轻人望而却步。",
    chunks: ["Renting near", "the city centre", "has become", "prohibitively costly."],
    whyGreat: "prohibitively costly（贵得望而却步）轻松秒杀 too expensive。",
  },
  {
    id: "lego-14",
    tag: "口语7.5 · 假期",
    zhMeaning: "好旅行不是景点打卡，而是换个环境让脑子放空。",
    chunks: ["A good trip", "is about getting", "a change of scenery", "to recharge."],
    whyGreat: "a change of scenery + recharge，说出来像母语者一样轻松。",
  },
  {
    id: "lego-15",
    tag: "Simon大作文 · 环保",
    zhMeaning: "我们必须采取切实步骤，去缓解这些潜在问题。",
    chunks: ["We must take", "practical steps", "to mitigate", "these potential problems."],
    whyGreat: "Simon #10 结尾段万能收尾句，几乎所有问题解决类大作文都能用。",
  },
  {
    id: "lego-16",
    tag: "Simon小作文 · 对比",
    zhMeaning: "住房支出在家庭总预算中占了最大比例。",
    chunks: ["Housing expenses", "accounted for", "the largest proportion", "of household budgets."],
    whyGreat: "Task 1 饼图/柱状图必背第一高分句型：account for the largest proportion。",
  },
];
