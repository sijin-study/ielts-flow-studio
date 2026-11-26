export type WritingQuestionType =
  | "agree"
  | "discuss"
  | "pros-cons"
  | "problem-solution"
  | "t1-trend"
  | "t1-map-process";

export interface WritingSentenceDrill {
  id: string;
  questionType: WritingQuestionType;
  questionTypeLabel: string;
  simonSource: string;
  essayId: string;
  taskZh: string;
  mustUse: string[];
  skeleton: string;
  simonModel: string;
  tipZh: string;
}

export const WRITING_QUESTION_TYPES: {
  id: WritingQuestionType;
  label: string;
  short: string;
}[] = [
  { id: "agree", label: "大作文 · 同意与否", short: "同意与否" },
  { id: "discuss", label: "大作文 · 双边讨论", short: "双边讨论" },
  { id: "pros-cons", label: "大作文 · 利弊分析", short: "利弊分析" },
  { id: "problem-solution", label: "大作文 · 问题对策", short: "问题对策" },
  { id: "t1-trend", label: "小作文 · 趋势对比", short: "小作文趋势" },
  { id: "t1-map-process", label: "小作文 · 地图流程", short: "地图/流程" },
];

export const WRITING_SENTENCE_DRILLS: WritingSentenceDrill[] = [
  // 1. Agree / Disagree
  {
    id: "wd-agree-1",
    questionType: "agree",
    questionTypeLabel: "同意与否 · 立场句",
    simonSource: "Simon 大作文 #4（薪水 vs 工作选择）",
    essayId: "t2-04",
    taskZh: "写出让步+立场句：虽然工作满足感很重要，但对大多数人来说薪水比其他激励因素更有分量。",
    mustUse: ["While", "outweighs"],
    skeleton: "While job satisfaction matters, for most people a good salary ______ all other motivators.",
    simonModel:
      "While job satisfaction is certainly important, I believe that money outweighs all other motivators for the majority of people.",
    tipZh: "同意与否题开头/主体段黄金公式：While [让步], I believe that [主观点] + outweighs。",
  },
  {
    id: "wd-agree-2",
    questionType: "agree",
    questionTypeLabel: "同意与否 · 反驳句",
    simonSource: "Simon 大作文 #2（外国游客多收费）",
    essayId: "t2-02",
    taskZh: "写出犀利反驳句：向外国游客收取更高门票是一种短视的看法，而且会适得其反。",
    mustUse: ["shortsighted", "counterproductive"],
    skeleton: "Charging foreign visitors higher fees is a ______ view and would prove ______.",
    simonModel:
      "I believe this to be a very shortsighted view, and it would be counterproductive to make foreign tourists pay more.",
    tipZh: "Simon 最爱用 shortsighted + counterproductive 组合做高分评价，清晰不绕弯。",
  },
  {
    id: "wd-agree-3",
    questionType: "agree",
    questionTypeLabel: "同意与否 · 公平论点",
    simonSource: "Simon 大作文 #15（大学各科男女生比例相等）",
    essayId: "t2-15",
    taskZh: "写出核心论点句：强行规定每个专业男女人数相等，既不切实际也不公平。",
    mustUse: ["impractical", "unfair"],
    skeleton: "Forcing universities to accept equal numbers of male and female students would be both ______ and ______.",
    simonModel:
      "Having the same number of men and women on all degree courses is simply unrealistic, and such a policy would be both impractical and unfair.",
    tipZh: "both A and B 形容词双杀（impractical and unfair）自带地道节奏感。",
  },

  // 2. Discuss Both Views
  {
    id: "wd-discuss-1",
    questionType: "discuss",
    questionTypeLabel: "双边讨论 · 一方观点",
    simonSource: "Simon 大作文 #23（企业盈利 vs 社会责任）",
    essayId: "t2-23",
    taskZh: "引出“盈利优先”一方：一方面，企业必须先赚取利润，才能支付日常运营成本并保住员工饭碗。",
    mustUse: ["On the one hand", "running costs"],
    skeleton: "______, businesses must generate profit to cover their ______ and keep staff employed.",
    simonModel:
      "On the one hand, companies must make money in order to cover their running costs, such as employees' wages and payments for buildings and utilities.",
    tipZh: "双边讨论题用 On the one hand 引出 A 方，再用具体例子（such as...）瞬间撑起字数。",
  },
  {
    id: "wd-discuss-2",
    questionType: "discuss",
    questionTypeLabel: "双边讨论 · 另一方转折",
    simonSource: "Simon 大作文 #16（博物馆娱乐 vs 教育）",
    essayId: "t2-16",
    taskZh: "自然过渡到另一方：然而，我也认为博物馆在保护文化遗产和教育公众方面发挥着至关重要的作用。",
    mustUse: ["However", "vital role"],
    skeleton: "______, I also believe that museums play a ______ in preserving heritage and educating the public.",
    simonModel:
      "However, I would argue that museums play a vital role in educating the public and preserving cultural heritage.",
    tipZh: "play a vital role in doing sth 是双边讨论题里的万能 7.5 支撑句。",
  },
  {
    id: "wd-discuss-3",
    questionType: "discuss",
    questionTypeLabel: "双边讨论 · 平衡总结",
    simonSource: "Simon 大作文 #26（学喜欢的专业 vs 实用专业）",
    essayId: "t2-26",
    taskZh: "写出平衡观点：选择自己热爱的专业能带来更大满足感，而实用技能则有助于职业发展。",
    mustUse: ["derive satisfaction", "career progression"],
    skeleton: "Studying a subject you love helps you ______, whereas practical skills support ______.",
    simonModel:
      "Students who pursue their passion often derive greater satisfaction from their studies, whereas practical qualifications tend to support faster career progression.",
    tipZh: "whereas 连接两半句形成精准对比，一举拉高语法多样性分数。",
  },

  // 3. Advantages / Disadvantages
  {
    id: "wd-pros-1",
    questionType: "pros-cons",
    questionTypeLabel: "利弊分析 · 弊端展开",
    simonSource: "Simon 大作文 #12（科技改变人际交流）",
    essayId: "t2-12",
    taskZh: "写科技弊端：尽管在线聊天很方便，但屏幕文字终究是面对面真实交流的劣质替代品。",
    mustUse: ["Although", "poor substitute"],
    skeleton: "______ online messaging is convenient, text replies are a ______ for real face-to-face contact.",
    simonModel:
      "Although digital messaging makes communication effortless, online chat is a poor substitute for real face-to-face interaction.",
    tipZh: "Simon #12 标志性神短语 a poor substitute for，科技/网课/AI 话题全都能套！",
  },
  {
    id: "wd-pros-2",
    questionType: "pros-cons",
    questionTypeLabel: "利弊分析 · 因果连锁",
    simonSource: "Simon 大作文 #9（电脑游戏利与弊）",
    essayId: "t2-09",
    taskZh: "写健康负面后果：沉迷屏幕会助长久坐的生活方式，结果导致视力和健康问题。",
    mustUse: ["sedentary lifestyle", "As a result"],
    skeleton: "Spending hours gaming encourages a ______. ______, players may suffer from health problems.",
    simonModel:
      "Excessive gaming encourages a sedentary lifestyle. As a result, young people are more likely to experience obesity and poor posture.",
    tipZh: "先抛现象短语 + As a result 接具体后果，逻辑链条考官一眼看懂。",
  },
  {
    id: "wd-pros-3",
    questionType: "pros-cons",
    questionTypeLabel: "利弊分析 · 推高成本",
    simonSource: "Simon 大作文 #25（独居人群增加）",
    essayId: "t2-25",
    taskZh: "写社会经济弊端：越来越多人选择独居会增加住房需求，从而推高房价。",
    mustUse: ["living alone", "push up"],
    skeleton: "A rise in people ______ increases demand for housing and can ______ property prices.",
    simonModel:
      "An increase in the number of people living alone drives up housing demand, which in turn tends to push up property prices.",
    tipZh: "which in turn（进而/反过来）是把两个因果动作优雅串起来的 8 分利器。",
  },

  // 4. Problem & Solution
  {
    id: "wd-prob-1",
    questionType: "problem-solution",
    questionTypeLabel: "问题对策 · 对策总起",
    simonSource: "Simon 大作文 #10（人口老龄化问题与对策）",
    essayId: "t2-10",
    taskZh: "写对策段首句：不过，政府可以采取多项切实措施来缓解这些潜在问题。",
    mustUse: ["Nevertheless", "mitigate"],
    skeleton: "______, governments can take several practical steps to ______ these potential problems.",
    simonModel:
      "Nevertheless, there are various measures that governments could take to mitigate these potential problems.",
    tipZh: "几乎所有“原因+方案”大作文的对策段第一句都可以直接用这句！",
  },
  {
    id: "wd-prob-2",
    questionType: "problem-solution",
    questionTypeLabel: "问题对策 · 具体措施",
    simonSource: "Simon 大作文 #24（如何让大城市生活更美好）",
    essayId: "t2-24",
    taskZh: "写城市交通对策：在高峰时段收取拥堵费能够有效遏制私家车出行并改善生活质量。",
    mustUse: ["peak hours", "curb"],
    skeleton: "Introducing a congestion charge during ______ could ______ car journeys and enhance life quality.",
    simonModel:
      "Introducing a congestion charge during peak hours would help curb private car use and enhance the quality of urban life.",
    tipZh: "动词 curb（遏制）+ enhance（提升）一抑一扬，画面极度清晰。",
  },
  {
    id: "wd-prob-3",
    questionType: "problem-solution",
    questionTypeLabel: "问题对策 · 政策威慑",
    simonSource: "Simon 大作文 #22（严惩交通违章）",
    essayId: "t2-22",
    taskZh: "写法律威慑效果：对危险驾驶施以更严厉的罚款，能对鲁莽司机起到有效的威慑作用。",
    mustUse: ["stricter fines", "deterrent"],
    skeleton: "Imposing ______ for dangerous driving can act as an effective ______ to reckless drivers.",
    simonModel:
      "Imposing stricter fines on dangerous drivers can act as a strong deterrent and encourage safer habits on the road.",
    tipZh: "act as a deterrent（起到威慑作用）是犯罪/法律/交通类话题第一高频词组。",
  },

  // 5. Task 1 Trend & Comparison
  {
    id: "wd-t1-1",
    questionType: "t1-trend",
    questionTypeLabel: "小作文动态 · 反超趋势",
    simonSource: "Simon 小作文 #1（美国手机与座机消费）",
    essayId: "t1-01",
    taskZh: "写趋势反超句：总体来看，手机消费急剧上升，并在 2006 年反超了座机消费。",
    mustUse: ["Overall", "overtook"],
    skeleton: "______, spending on mobile phones rose sharply and ______ residential phone spending in 2006.",
    simonModel:
      "Overall, expenditure on cell phone services rose steadily and overtook that of residential services in 2006.",
    tipZh: "小作文写两条线交叉，用 overtook（反超）比 became higher than 地道十倍。",
  },
  {
    id: "wd-t1-2",
    questionType: "t1-trend",
    questionTypeLabel: "小作文静态 · 最大占比",
    simonSource: "Simon 小作文 #8（全球用水结构）",
    essayId: "t1-08",
    taskZh: "写比例最高项：农业用水在全球淡水消费中占了最大比例，远远超过家庭用水。",
    mustUse: ["accounted for", "largest proportion"],
    skeleton: "Agricultural irrigation ______ the ______ of global water use, far exceeding household consumption.",
    simonModel:
      "Agriculture accounted for the largest proportion of global water consumption, far higher than industrial or domestic use.",
    tipZh: "饼图、表格、静态柱状图必考表达：accounted for the largest proportion of。",
  },
  {
    id: "wd-t1-3",
    questionType: "t1-trend",
    questionTypeLabel: "小作文数据 · 翻倍与差距缩小",
    simonSource: "Simon 小作文 #21（美加墨互联网普及率）",
    essayId: "t1-21",
    taskZh: "写高速增长：在十年间，三个国家的互联网使用比例都翻了倍以上，其中加拿大增长最快。",
    mustUse: ["doubled", "fastest"],
    skeleton: "Over the decade, Internet usage more than ______ in all three countries, with Canada seeing the ______ growth.",
    simonModel:
      "Over the ten-year period, the percentage of Internet users more than doubled in all three nations, with Canada experiencing the fastest growth.",
    tipZh: "with + 对象 + doing 伴随状语，轻松把主趋势和最高值合并成 1 句 8 分长难句。",
  },

  // 6. Task 1 Map & Process
  {
    id: "wd-map-1",
    questionType: "t1-map-process",
    questionTypeLabel: "小作文地图 · 改造替换",
    simonSource: "Simon 小作文 #15（美术馆平面图改造）",
    essayId: "t1-15",
    taskZh: "写室内地图改造：一楼原本的前台区域已经被改造成了一个面向访客的教育区。",
    mustUse: ["converted into", "former"],
    skeleton: "The ______ reception area on the ground floor has been ______ an education space for visitors.",
    simonModel:
      "The former reception area on the ground floor has been converted into a dedicated education area for visiting groups.",
    tipZh: "地图题三大被动神词：be converted into（改造成）、be replaced by、be relocated to。",
  },
  {
    id: "wd-map-2",
    questionType: "t1-map-process",
    questionTypeLabel: "小作文地图 · 交通带动扩张",
    simonSource: "Simon 小作文 #22（Chorleywood 村庄百年扩张）",
    essayId: "t1-22",
    taskZh: "写地图总述：总体而言，该村庄在百年间大幅扩张，主要沿着新建的交通基础设施向外延伸。",
    mustUse: ["expanded", "transport infrastructure"],
    skeleton: "Overall, the village ______ dramatically over the century, mainly along new ______.",
    simonModel:
      "Overall, the village expanded considerably between 1868 and 1994, with most development taking place around new transport infrastructure.",
    tipZh: "写城镇扩张地图，用 expanded considerably + around new transport infrastructure 精准概括全图。",
  },
  {
    id: "wd-map-3",
    questionType: "t1-map-process",
    questionTypeLabel: "小作文流程 · 步骤衔接",
    simonSource: "Simon 小作文 #20（澳大利亚天气预报流程）",
    essayId: "t1-20",
    taskZh: "写流程图衔接：数据收集完毕后，会被发送给计算机进行分析，然后制作成电视广播预报。",
    mustUse: ["Once", "analysed"],
    skeleton: "______ the data has been collected, it is sent to computers to be ______ before being broadcast.",
    simonModel:
      "Once the raw data has been collected, it is analysed by computer systems before the final forecast is broadcast to the public.",
    tipZh: "流程图绝杀连词：Once A has been done, B is done before C is done（被动语态贯穿全场）。",
  },
];
