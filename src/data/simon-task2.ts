import type { SimonEssayItem } from "./simon-types";

export const SIMON_TASK2_ESSAYS: SimonEssayItem[] = [
  {
    id: "t2-01",
    sourceLabel: "大作文 #1 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "1. 政府是否该支持本土电影",
    promptEn:
      "Many people prefer to watch foreign films rather than locally produced films. Why could this be? Should governments give more financial support to local film industries?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that foreign films are more popular in many countries than domestically produced films.", role: "topic" },
          { text: " There could be several reasons why this is the case, and I believe that governments should promote local film-making by subsidising the industry.", role: "logic" },
        ],
      },
      {
        heading: "主体段 1：为何外国大片更受欢迎",
        segments: [
          { text: "There are various reasons why many people find foreign films more enjoyable than the films produced in their own countries.", role: "topic" },
          { text: " Firstly, the established film industries in certain countries have huge budgets for action, special effects and to shoot scenes in spectacular locations.", role: "logic" },
          { text: " Hollywood blockbusters like ‘Avatar’ or the James Bond films are examples of such productions and the global appeal that they have.", role: "example" },
          { text: " Another reason why these big-budget films are so successful is that they often star the most famous actors and actresses, and they are made by the most accomplished producers and directors. The poor quality, low-budget filmmaking in many countries suffers in comparison.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 2：为何政府应该资助本土电影",
        segments: [
          { text: "In my view, governments should support local film industries financially.", role: "topic" },
          { text: " In every country, there may be talented amateur film-makers who just need to be given the opportunity to prove themselves. To compete with big-budget productions from overseas, these people need money to pay for film crews, actors and a host of other costs related to producing high-quality films.", role: "logic" },
          { text: " If governments did help with these costs, they would see an increase in employment in the film industry, income from film sales, and perhaps even a rise in tourist numbers. New Zealand, for example, has seen an increase in tourism related to the 'Lord of the Rings' films, which were partly funded by government subsidies.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, I believe that increased financial support could help to raise the quality of locally made films and allow them to compete with the foreign productions that currently dominate the market.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "domestically produced", zh: "本土制作的", tip: "替换 locally made，避免重复。" },
      { phrase: "subsidising the industry", zh: "资助该行业", tip: "政府财政支持类题目万金油动词。" },
      { phrase: "global appeal", zh: "全球吸引力", tip: "描述文化产品流行度很地道。" },
      { phrase: "dominate the market", zh: "主导市场", tip: "比 control the market 更高级。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么政府扶持本土文化产业（如电影/传统艺术）能带来经济回报？",
    argumentSparks: [
      "提供就业机会（film crews, actors）并带动周边产业。",
      "提升国家文化软实力与旅游业（例如《指环王》带动新西兰旅游）。",
    ],
  },
  {
    id: "t2-02",
    sourceLabel: "大作文 #2 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "2. 外国游客该比本地游客花更多钱吗",
    promptEn:
      "Foreign visitors should pay more than local visitors for cultural and historical attractions. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is sometimes argued that tourists from overseas should be charged more than local residents to visit important sites and monuments.", role: "topic" },
          { text: " I completely disagree with this idea.", role: "logic" },
        ],
      },
      {
        heading: "主体段 1：反方理由及反驳",
        segments: [
          { text: "The argument in favour of higher prices for foreign tourists would be that cultural or historical attractions often depend on state subsidies to keep them going, which means that the resident population already pays money to these sites through the tax system.", role: "topic" },
          { text: " However, I believe this to be a very shortsighted view.", role: "contrast" },
          { text: " Foreign tourists contribute to the economy of the host country with the money they spend on a wide range of goods and services, including food, souvenirs, accommodation and travel.", role: "example" },
          { text: " The governments and inhabitants of every country should be happy to subsidise important tourist sites and encourage people from the rest of the world to visit them.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：涨价的负面后果",
        segments: [
          { text: "If travellers realised that they would have to pay more to visit historical and cultural attractions in a particular nation, they would perhaps decide not to go to that country on holiday.", role: "topic" },
          { text: " To take the UK as an example, the tourism industry and many related jobs rely on visitors coming to the country to see places like Windsor Castle or Saint Paul’s Cathedral. These two sites charge the same price regardless of nationality, and this helps to promote the nation’s cultural heritage.", role: "example" },
          { text: " If overseas tourists stopped coming due to higher prices, there would be a risk of insufficient funding for the maintenance of these important buildings.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, I believe that every effort should be made to attract tourists from overseas, and it would be counterproductive to make them pay more than local residents.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "a very shortsighted view", zh: "非常短视的观点", tip: "优雅反驳对方论点的利器。" },
      { phrase: "regardless of nationality", zh: "不论国籍", tip: "平等与政策类话题常用短语。" },
      { phrase: "counterproductive", zh: "适得其反的", tip: "极佳高分形容词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么对外来游客多收费反而会损害本地经济和文化传播？",
    argumentSparks: [
      "游客本身已经在餐饮、住宿和交通上贡献大量税收。",
      "差别定价会让人觉得不公平，劝退游客，最终减少景点维护经费。",
    ],
  },
  {
    id: "t2-03",
    sourceLabel: "大作文 #3",
    taskType: "Task 2",
    category: "科技与生活",
    titleZh: "3. 现代人更独立还是更依赖彼此",
    promptEn:
      "Some people think that in the modern world we are more dependent on each other, while others think that people have become more independent. Discuss both views and give your own opinion.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "People have different views about whether we are more or less dependent on others nowadays. In my view, modern life forces us to be more independent than people were in the past.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：更依赖彼此的一面",
        segments: [
          { text: "There are two main reasons why it could be argued that we are more dependent on each other now.", role: "topic" },
          { text: " Firstly, life is more complex and difficult, especially because the cost of living has increased so dramatically. For example, young adults tend to rely on their parents for help when buying a house.", role: "example" },
          { text: " Secondly, people seem to be more ambitious nowadays, and they want a better quality of life for their families. This means that both parents usually need to work full-time, and they depend on support from grandparents and babysitters for child care.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：更独立的一面（己方立场）",
        segments: [
          { text: "However, I would agree with those who believe that people are more independent these days.", role: "contrast" },
          { text: " In most countries, families are becoming smaller and more dispersed, which means that people cannot count on relatives as much as they used to.", role: "logic" },
          { text: " For example, many students choose to study abroad instead of going to their local university, and this experience makes them more independent as they learn to live alone.", role: "example" },
          { text: " Another factor in this growing independence is technology, which allows us to work alone and from any part of the world.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, while there are some reasons to believe that people now depend on each other more, my own view is that we are more independent than ever.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "the cost of living", zh: "生活成本", tip: "经济与生活压力话题高频词。" },
      { phrase: "pay a deposit and a mortgage", zh: "付首付和房贷", tip: "真实职场生活场景词。" },
      { phrase: "count on relatives", zh: "指望亲戚", tip: "口语写作皆可用的自然动词短语。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么现代科技和远程工作让人变得越来越独立？",
    argumentSparks: [
      "家庭规模变小且分布分散，很多事只能自己解决。",
      "互联网让人可以在世界上任何角落独自完成工作与学习。",
    ],
  },
  {
    id: "t2-04",
    sourceLabel: "大作文 #4 · 职场必读",
    taskType: "Task 2",
    category: "职场与经济",
    titleZh: "4. 选工作最重要的考虑因素是薪水吗",
    promptEn:
      "When choosing a job, the salary is the most important consideration. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Many people choose their jobs based on the size of the salary offered.", role: "topic" },
          { text: " Personally, I disagree with the idea that money is the key consideration when deciding on a career, because I believe that other factors are equally important.", role: "logic" },
        ],
      },
      {
        heading: "主体段 1：承认薪水满足基本需求",
        segments: [
          { text: "On the one hand, I agree that money is necessary in order for people to meet their basic needs.", role: "topic" },
          { text: " For example, we all need money to pay for housing, food, bills, health care, and education.", role: "example" },
          { text: " Most people consider it a priority to at least earn a salary that allows them to cover these needs and have a reasonable quality of life.", role: "logic" },
          { text: " If people chose their jobs based on enjoyment or other non-financial factors, they might find it difficult to support themselves.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 2：同事、氛围与成就感同样重要",
        segments: [
          { text: "Nevertheless, I believe that other considerations are just as important as what we earn in our jobs.", role: "topic" },
          { text: " Firstly, personal relationships and the atmosphere in a workplace are extremely important when choosing a job. Having a good manager or friendly colleagues, for example, can make a huge difference to workers’ levels of happiness and general quality of life.", role: "example" },
          { text: " Secondly, many people’s feelings of job satisfaction come from their professional achievements, the skills they learn, and the position they reach, rather than the money they earn.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, while salaries certainly affect people’s choice of profession, I do not believe that money outweighs all other motivators.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "meet their basic needs", zh: "满足基本生活需求", tip: "替代 live a good life。" },
      { phrase: "make a huge difference to", zh: "对……产生巨大影响", tip: "简单好拼又地道。" },
      { phrase: "job satisfaction", zh: "工作满足感", tip: "职场话题核武器词汇。" },
      { phrase: "outweighs all other motivators", zh: "压倒所有其他激励因素", tip: "结尾段升华金句。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么“好上司/好同事”或“个人成长感”比单纯高薪更留得住人？",
    argumentSparks: [
      "每天三分之一时间在公司，friendly colleagues 直接决定幸福感。",
      "学到核心技能与职业成就感 (job satisfaction) 带来长期安全感。",
    ],
  },
  {
    id: "t2-05",
    sourceLabel: "大作文 #5 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "5. 动物实验是否应该禁止",
    promptEn:
      "Nowadays animal experiments are widely used to develop new medicines and to test the safety of other products. Discuss both views and give your own opinion.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that medicines and other products are routinely tested on animals before they are cleared for human use.", role: "topic" },
          { text: " While I tend towards the viewpoint that animal testing is morally wrong, I would have to support a limited amount of animal experimentation for the development of medicines.", role: "logic" },
        ],
      },
      {
        heading: "主体段 1：道德反对理由",
        segments: [
          { text: "On the one hand, there are clear ethical arguments against animal experimentation.", role: "topic" },
          { text: " To use a common example of this practice, laboratory mice may be given an illness so that the effectiveness of a new drug can be measured.", role: "example" },
          { text: " Opponents of such research argue that humans have no right to subject animals to this kind of trauma, and that the lives of all creatures should be respected.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：医学研究中的必要之恶",
        segments: [
          { text: "On the other hand, reliable alternatives to animal experimentation may not always be available.", role: "contrast" },
          { text: " Supporters of the use of animals in medical research believe that a certain amount of suffering on the part of mice or rats can be justified if human lives are saved.", role: "logic" },
          { text: " Personally, I agree with the banning of animal testing for non-medical products, but I feel that it may be a necessary evil where new drugs and medical procedures are concerned.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it seems to me that it would be wrong to ban testing on animals for vital medical research until equally effective alternatives have been developed.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "subject animals to this kind of trauma", zh: "让动物承受这种痛苦", tip: "subject A to B 书面表达极佳。" },
      { phrase: "a necessary evil", zh: "必要的恶（权衡后的无奈选择）", tip: "讨论两难伦理话题极好用。" },
      { phrase: "reliable alternatives", zh: "可靠的替代方案", tip: "科技与环保题通用。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么非医疗用品（如化妆品）应该禁止动物实验，但救命新药暂时难以替代？",
    argumentSparks: [
      "非医疗日用品并非生死攸关，不应让动物承受不必要的痛苦。",
      "在出现可靠替代手段前，拯救人类生命使医学实验成为 necessary evil。",
    ],
  },
  {
    id: "t2-06",
    sourceLabel: "大作文 #6",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "6. 政府是否该资助艺术工作者",
    promptEn:
      "Some people think that governments should give financial support to creative artists such as painters and musicians. Others believe they should be funded by alternative sources. Discuss both views and give your opinion.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "People have different views about the funding of creative artists. While some people disagree with the idea of government support for artists, I believe that money for art projects should come from both governments and other sources.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：公共艺术需要政府掏钱",
        segments: [
          { text: "Some art projects definitely require help from the state.", role: "topic" },
          { text: " In Liverpool, for example, there are several new statues and sculptures in the docks area of the city, which has been redeveloped recently. These artworks represent culture, heritage and history.", role: "example" },
          { text: " Governments and local councils should pay creative artists to produce this kind of art, because without their funding our cities would be much less interesting and attractive.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：政府预算应优先保民生",
        segments: [
          { text: "On the other hand, I can understand the arguments against government funding for art.", role: "contrast" },
          { text: " State budgets need to be spent on education, healthcare, infrastructure and security, among other areas. These public services are vital for a country to function properly, whereas the work of creative artists, even in public places, is a luxury.", role: "logic" },
          { text: " Another reason for this opinion is that artists do a job like any other professional, and they should therefore earn their own money by selling their work.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, there are good reasons why artists should rely on alternative sources of financial support, but in my opinion government help is sometimes necessary.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "state budgets", zh: "国家预算", tip: "政府财政话题最地道主语。" },
      { phrase: "function properly", zh: "正常运转", tip: "形容公共服务必不可少。" },
      { phrase: "a luxury", zh: "一种奢侈品（非必需品）", tip: "与 vital public services 形成绝佳对比。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么政府应该把有限的预算优先花在医疗教育，而不是全部补贴艺术家？",
    argumentSparks: [
      "医疗、教育与基建关系到社会能否 function properly。",
      "艺术家可以通过商业化或企业赞助自负盈亏。",
    ],
  },
  {
    id: "t2-07",
    sourceLabel: "大作文 #7 · Band 9",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "7. 青少年应该无偿为社区工作吗",
    promptEn:
      "Some people think that all teenagers should be required to do unpaid work in their free time to help the local community. Do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Many young people work on a volunteer basis, and this can only be beneficial for both the individual and society as a whole.", role: "topic" },
          { text: " However, I do not agree that we should therefore force all teenagers to do unpaid work.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 1：学业压力已经够大了",
        segments: [
          { text: "Most young people are already under enough pressure with their studies, without being given the added responsibility of working in their spare time.", role: "topic" },
          { text: " School is just as demanding as a full-time job, and teachers expect their students to do homework and exam revision on top of attending lessons every day.", role: "logic" },
          { text: " When young people do have some free time, we should encourage them to enjoy it with their friends or to spend it doing sports and other leisure activities.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：强迫做义工会适得其反",
        segments: [
          { text: "At the same time, I do not believe that society has anything to gain from obliging young people to do unpaid work.", role: "topic" },
          { text: " In fact, I would argue that it goes against the values of a free and fair society to force a group of people to do something against their will.", role: "logic" },
          { text: " Doing this can only lead to resentment amongst young people, who would feel that they were being used, and parents, who would not want to be told how to raise their children.", role: "contrast" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, teenagers may choose to work for free and help others, but in my opinion we should not make this compulsory.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "on a volunteer basis", zh: "在自愿基础上", tip: "替换 voluntarily。" },
      { phrase: "just as demanding as", zh: "和……一样要求高/累人", tip: "类比加班或学业压力超好用。" },
      { phrase: "against their will", zh: "违背他们的意愿", tip: "反对强制措施类题目的金句。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么强制义务劳动会引起反感，不如保留自主选择？",
    argumentSparks: [
      "强制做事违背自愿原则，容易引发抵触情绪 (resentment)。",
      "学生平时学业已经很累，需要用空闲时间恢复精力。",
    ],
  },
  {
    id: "t2-08",
    sourceLabel: "大作文 #8 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "8. 我们为什么需要音乐 / 传统音乐的重要性",
    promptEn:
      "There are many different types of music in the world today. Why do we need music? Is the traditional music of a country more important than international music?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that a rich variety of musical styles can be found around the world. Music is a vital part of all human cultures for a range of reasons, and I would argue that traditional music is more important than modern, international music.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：人类为什么需要音乐",
        segments: [
          { text: "Music is something that accompanies all of us throughout our lives.", role: "topic" },
          { text: " As children, we are taught songs by our parents and teachers as a means of learning language, or simply as a form of enjoyment. Children delight in singing with others, and it would appear that the act of singing in a group creates a connection between participants, regardless of their age.", role: "example" },
          { text: " Music both expresses and arouses emotions in a way that words alone cannot. In short, it is difficult to imagine life without it.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：传统音乐比流行音乐更重要",
        segments: [
          { text: "In my opinion, traditional music should be valued over the international music that has become so popular.", role: "topic" },
          { text: " International pop music is often catchy and fun, but it is essentially a commercial product that is marketed and sold by business people.", role: "contrast" },
          { text: " Traditional music, by contrast, expresses the culture, customs and history of a country. It would be a real pity if pop music became so predominant that these national styles disappeared.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, music is a necessary part of human existence, and I believe that traditional music should be given more importance than international music.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "expresses and arouses emotions", zh: "表达并唤起情感", tip: "写艺术、电影、音乐的万能动词搭配。" },
      { phrase: "essentially a commercial product", zh: "本质上是一种商业产品", tip: "分析流行文化时极其深刻。" },
      { phrase: "became so predominant", zh: "变得如此占主导地位", tip: "替换 everywhere / too popular。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：音乐如何帮人在忙碌或压力大的生活里调节情绪？",
    argumentSparks: [
      "音乐能用单纯的语言做不到的方式表达与唤起情绪 (arouses emotions)。",
      "一起听音乐或唱歌能让人放松并建立人与人之间的联结。",
    ],
  },
  {
    id: "t2-09",
    sourceLabel: "大作文 #9 · Band 9",
    taskType: "Task 2",
    category: "科技与生活",
    titleZh: "9. 电脑游戏的利与弊",
    promptEn:
      "Some people regard video games as harmless fun, or even as a useful educational tool. Others believe that video games are having an adverse effect. Do drawbacks outweigh benefits?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Many people, and children in particular, enjoy playing computer games. While I accept that these games can sometimes have a positive effect on the user, I believe that they are more likely to have a harmful impact.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：游戏的教育与娱乐价值",
        segments: [
          { text: "On the one hand, video games can be both entertaining and educational.", role: "topic" },
          { text: " Users, or gamers, are transported into virtual worlds which are often more exciting and engaging than real-life pastimes.", role: "logic" },
          { text: " From an educational perspective, these games encourage imagination and creativity, as well as concentration, logical thinking and problem solving, all of which are useful skills outside the gaming context.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：成瘾机制与久坐危害（弊大于利）",
        segments: [
          { text: "However, I would argue that these benefits are outweighed by the drawbacks.", role: "contrast" },
          { text: " Gaming can be highly addictive because users are constantly given scores, new targets and frequent rewards to keep them playing.", role: "logic" },
          { text: " The rise in obesity in recent years has also been linked in part to the sedentary lifestyle and lack of exercise that often accompany gaming addiction.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it seems to me that the potential dangers of video games are more significant than the possible benefits.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "exciting and engaging", zh: "刺激且引人入胜的", tip: "形容游戏化学习或心流体验超合适！" },
      { phrase: "frequent rewards", zh: "高频即时奖励", tip: "解释上瘾或心流机制的精准名词。" },
      { phrase: "sedentary lifestyle", zh: "久坐不动的生活方式", tip: "健康与办公类话题必考词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么游戏能让人“废寝忘食”？（提示：拆解 clear targets + frequent rewards）",
    argumentSparks: [
      "清晰的小目标与频繁的即时奖励 (frequent rewards) 让人沉浸。",
      "但如果失控就会导致缺乏睡眠与久坐问题 (sedentary lifestyle)。",
    ],
  },
  {
    id: "t2-10",
    sourceLabel: "大作文 #10 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "10. 人口老龄化的问题与对策",
    promptEn:
      "In the developed world, average life expectancy is increasing. What problems will this cause for individuals and society? Suggest some measures.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that people in industrialised nations can expect to live longer than ever before. Although there will undoubtedly be some negative consequences of this trend, societies can take steps to mitigate these potential problems.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：老龄化带来的问题",
        segments: [
          { text: "As people live longer and the populations of developed countries grow older, several related problems can be anticipated.", role: "topic" },
          { text: " The main issue is that there will obviously be more people of retirement age who will be eligible to receive a pension. The proportion of younger, working adults will be smaller, and governments will therefore receive less money in taxes.", role: "logic" },
          { text: " In other words, an ageing population will mean a greater tax burden for working adults. Further pressures will include a rise in the demand for healthcare, and the fact young adults will increasingly have to look after their elderly relatives.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：可行的应对措施",
        segments: [
          { text: "There are several actions that governments could take to solve the problems described above.", role: "topic" },
          { text: " Firstly, a simple solution would be to increase the retirement age for working adults, perhaps from 65 to 70.", role: "example" },
          { text: " A second measure would be for governments to encourage immigration in order to increase the number of working adults who pay taxes.", role: "logic" },
          { text: " Finally, money from national budgets will need to be taken from other areas and spent on vital healthcare, accommodation and transport facilities for the rising numbers of older citizens.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, various measures can be taken to tackle the problems that are certain to arise as the populations of countries grow older.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "mitigate these potential problems", zh: "缓解这些潜在问题", tip: "Report 类作文解决方案段开篇神句。" },
      { phrase: "eligible to receive a pension", zh: "有资格领取养老金", tip: "比 can get pension 地道很多。" },
      { phrase: "a greater tax burden", zh: "更重的税收负担", tip: "社科经济类精准搭配。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：老龄化社会给年轻上班族和政府财政带来了哪些具体压力？",
    argumentSparks: [
      "领养老金的人增多，缴税的在职青壮年比例减少，导致 tax burden 加重。",
      "医疗需求上升，年轻人还要兼顾照顾家中长辈。",
    ],
  },
  {
    id: "t2-11",
    sourceLabel: "大作文 #11 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "11. 我们应该只关心自己的国家吗",
    promptEn:
      "We cannot help everyone in the world that needs help, so we should only be concerned with our own communities and countries. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Some people believe that we should not help people in other countries as long as there are problems in our own society. I disagree with this view because I believe that we should try to help as many people as possible.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：帮助本地社区的重要性",
        segments: [
          { text: "On the one hand, I accept that it is important to help our neighbours and fellow citizens.", role: "topic" },
          { text: " In most communities there are people who are impoverished or disadvantaged in some way. In the UK, people can help in a variety of ways, from donating clothing to serving free food in a soup kitchen.", role: "example" },
          { text: " As the problems are on our doorstep, and there are obvious ways to help, I can understand why some people feel that we should prioritise local charity.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：跨国援助往往性价比更高",
        segments: [
          { text: "At the same time, I believe that we have an obligation to help those who live beyond our national borders.", role: "contrast" },
          { text: " For example, when children are dying from curable diseases in African countries, governments and individuals in richer countries can save lives simply by paying for vaccines that already exist.", role: "example" },
          { text: " A small donation to an international charity might have a much greater impact than helping in our local area.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it is true that we cannot help everyone, but in my opinion national boundaries should not stop us from helping those who are in need.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "impoverished or disadvantaged", zh: "贫困或处于弱势的", tip: "替换 poor people 的高分并列词。" },
      { phrase: "on our doorstep", zh: "就在我们家门口（身边的）", tip: "极有画面感的地道习语。" },
      { phrase: "prioritise local charity", zh: "优先考虑本地慈善", tip: "用动词 prioritise 简化长句。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么我们仍有责任在力所能及的范围内援助其他国家的弱势群体？",
    argumentSparks: [
      "有些发展中国家的问题更严峻，小额捐赠（如买疫苗）就能挽救生命。",
      "人道主义关怀不应被国界限制。",
    ],
  },
  {
    id: "t2-12",
    sourceLabel: "大作文 #12 · 科技必读",
    taskType: "Task 2",
    category: "科技与生活",
    titleZh: "12. 科技如何影响人们的日常交流",
    promptEn:
      "Nowadays the way many people interact with each other has changed because of technology. In what ways has technology affected relationships? Has this been positive or negative?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that new technologies have had an influence on communication between people. Technology has affected relationships in various ways, and in my opinion there are both positive and negative effects.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：改变了商务、教育与社交方式",
        segments: [
          { text: "Technology has had an impact on relationships in business, education and social life.", role: "topic" },
          { text: " Firstly, telephones and the Internet allow business people in different countries to interact without ever meeting each other.", role: "example" },
          { text: " Secondly, services like Skype create new possibilities for relationships between students and teachers. Finally, many people use social networks to make new friends and find people who share common interests.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：效率提升 vs 真实社交被替代",
        segments: [
          { text: "On the one hand, these developments can be extremely positive. Nowadays, interactions by email, phone or video are almost as good as face-to-face meetings.", role: "logic" },
          { text: " On the other hand, the availability of new communication technologies can also have the result of isolating people and discouraging real interaction.", role: "contrast" },
          { text: " For example, many young people choose to make friends online rather than mixing with their peers in the real world, and these ‘virtual’ relationships are a poor substitute for real friendships.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, technology has certainly revolutionised communication between people, but not all of the outcomes of this revolution have been positive.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "share common interests", zh: "有共同兴趣", tip: "社交类口语写作通用。" },
      { phrase: "discouraging real interaction", zh: "抑制真实的线下互动", tip: "discourage + 名词表负面影响。" },
      { phrase: "a poor substitute for", zh: "……的劣质替代品", tip: "极其优雅的对比句型。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：即时通讯虽然提高工作效率，为什么有时让人感到更孤立？",
    argumentSparks: [
      "线上消息碎片化打断专注，也减少了面对面交流的机会。",
      "虚拟互动往往只是真实友情的 poor substitute。",
    ],
  },
  {
    id: "t2-13",
    sourceLabel: "大作文 #13 · 心流必读",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "13. 兴趣爱好一定要很困难才有趣吗",
    promptEn:
      "Some people believe that hobbies need to be difficult to be enjoyable. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Some hobbies are relatively easy, while others present more of a challenge. Personally, I believe that both types of hobby can be fun, and I therefore disagree with the statement that hobbies need to be difficult in order to be enjoyable.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：简单的爱好一样快乐",
        segments: [
          { text: "On the one hand, many people enjoy easy hobbies.", role: "topic" },
          { text: " One example of an activity that is easy for most people is swimming. This hobby requires very little equipment, it is simple to learn, and it is inexpensive.", role: "example" },
          { text: " Despite being straightforward, taking photos is a satisfying activity.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 2：带点挑战的爱好带来心流成就感",
        segments: [
          { text: "On the other hand, difficult hobbies can sometimes be more exciting.", role: "topic" },
          { text: " If an activity is more challenging, we might feel a greater sense of satisfaction when we manage to do it successfully.", role: "logic" },
          { text: " For example, film editing is a hobby that requires a high level of knowledge and expertise. In my case, it took me around two years before I became competent at this activity, but now I enjoy it much more than I did when I started.", role: "example" },
          { text: " I believe that many hobbies give us more pleasure when we reach a higher level of performance because the results are better and the feeling of achievement is greater.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, simple hobbies can be fun and relaxing, but difficult hobbies can be equally pleasurable for different reasons.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "straightforward", zh: "简单直接的", tip: "替换 easy。" },
      { phrase: "a greater sense of satisfaction", zh: "更强烈的满足感", tip: "描述学习正反馈。" },
      { phrase: "became competent at", zh: "熟练掌握了", tip: "替换 became good at。" },
      { phrase: "feeling of achievement", zh: "成就感", tip: "心流主题核心词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么带有一点难度的学习/爱好（如学外语、摄影剪辑）比纯消遣更有持久快感？",
    argumentSparks: [
      "克服小挑战后会获得强烈的 feeling of achievement。",
      "随着技能越来越熟练 (become competent at)，过程本身会变得越来越好玩。",
    ],
  },
  {
    id: "t2-14",
    sourceLabel: "大作文 #14",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "14. 平等社会与个人成就的关系",
    promptEn:
      "Some people believe that individuals can achieve more in egalitarian societies. Others believe high achievement is possible only if people are free to succeed or fail on their merits. What is your view?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "In my opinion, an egalitarian society is one in which everyone has the same rights and the same opportunities. I completely agree that people can achieve more in this kind of society.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：教育机会平等决定个人起跑线",
        segments: [
          { text: "Education is an important factor with regard to personal success in life. I believe that all children should have access to free schooling, and higher education should be either free or affordable.", role: "topic" },
          { text: " In a society without free schooling, only children from wealthier families would have access to the best learning opportunities. This kind of inequality would ensure the success of some but harm the prospects of others.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 2：公平让人更有动力奋斗",
        segments: [
          { text: "I would argue that equal rights and opportunities are not in conflict with people’s freedom to succeed or fail.", role: "topic" },
          { text: " On the contrary, I believe that most people would feel more motivated to work hard and reach their potential if they thought that they lived in a fair society.", role: "logic" },
          { text: " Inequality, on the other hand, would be more likely to demotivate people because they would know that the odds of success were stacked in favour of those from privileged backgrounds.", role: "contrast" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it seems to me that there is a positive relationship between equality and personal success.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "reach their potential", zh: "发挥潜力", tip: "教育和职场题高频搭配。" },
      { phrase: "demotivate people", zh: "打击人的积极性", tip: "motivate 的反义词，超级实用。" },
      { phrase: "stacked in favour of", zh: "天平偏向于……", tip: "地道神级短语。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么公平的机会反而更能激发普通人的奋斗动力？",
    argumentSparks: [
      "知道努力会有回报时，人们更愿意 reach their potential。",
      "若机会只偏袒特权阶层，普通人容易被 demotivate。",
    ],
  },
  {
    id: "t2-15",
    sourceLabel: "大作文 #15 · Band 9",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "15. 大学每个科目的男女生人数应该相等吗",
    promptEn:
      "Universities should accept equal numbers of male and female students in every subject. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "In my opinion, men and women should have the same educational opportunities. However, I do not agree with the idea of accepting equal proportions of each gender in every university subject.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：现实中各专业报名性别天然不均",
        segments: [
          { text: "Having the same number of men and women on all degree courses is simply unrealistic.", role: "topic" },
          { text: " In reality, many courses are more popular with one gender than the other, and it would not be practical to aim for equal proportions. For example, nursing courses tend to attract more female applicants.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：录取应看成绩能力而非性别",
        segments: [
          { text: "Apart from the practical concerns expressed above, I also believe that it would be unfair to base admission to university courses on gender.", role: "topic" },
          { text: " Universities should continue to select the best candidates for each course according to their qualifications.", role: "logic" },
          { text: " If a female student is the best candidate for a place on a course, it is surely wrong to reject her in favour of a male student with lower grades or fewer qualifications.", role: "contrast" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, the selection of university students should be based on merit, and it would be both impractical and unfair to change to a selection procedure based on gender.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "simply unrealistic", zh: "简直不切实际", tip: "表达强烈反对时的简洁表达。" },
      { phrase: "in favour of", zh: "为了偏向/选择后者而放弃前者", tip: "reject A in favour of B 必学句型。" },
      { phrase: "based on merit", zh: "择优/按能力选拔", tip: "教育与招聘类主题核心词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么大学录取或职场招聘应该坚持 based on merit（择优录取）？",
    argumentSparks: [
      "按成绩与能力选拔对努力的人最公平。",
      "人为限制性别比例在实际申请中 unrealistic，也会误伤优秀申请者。",
    ],
  },
  {
    id: "t2-16",
    sourceLabel: "大作文 #16 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "16. 博物馆的目的是娱乐还是教育",
    promptEn:
      "Some people think that museums should be enjoyable places to entertain people, while others believe that the purpose of museums is to educate. Discuss both views and give your own opinion.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "People have different views about the role and function of museums. In my opinion, museums can and should be both entertaining and educational.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：为什么博物馆需要有趣/娱乐性",
        segments: [
          { text: "On the one hand, it can be argued that the main role of a museum is to entertain.", role: "topic" },
          { text: " The average visitor may become bored if he or she has to read or listen to too much educational content, so museums often put more of an emphasis on enjoyment rather than learning. This type of museum is designed to be visually spectacular, and may have interactive activities or even games as part of its exhibitions.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：博物馆的教育使命",
        segments: [
          { text: "On the other hand, some people argue that museums should focus on education. The aim of any exhibition should be to teach visitors something that they did not previously know.", role: "topic" },
          { text: " Some museums employ professional guides to talk to their visitors, while other museums offer headsets so that visitors can listen to detailed commentary about the exhibition.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it seems to me that a good museum should be able to offer an interesting, enjoyable and educational experience so that people can have fun and learn something at the same time.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "visually spectacular", zh: "视觉震撼的", tip: "描述景点、电影、展馆超好用。" },
      { phrase: "interactive activities", zh: "互动体验活动", tip: "寓教于乐话题必用词。" },
      { phrase: "detailed commentary", zh: "详尽的讲解", tip: "博物馆导览与听力 Part 2 常考词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么“寓教于乐 (interactive activities)”比枯燥灌输更有效？",
    argumentSparks: [
      "纯文字灌输容易让普通人走神感到无聊。",
      "互动与游戏化的方式能同时激发兴趣并加深记忆。",
    ],
  },
  {
    id: "t2-17",
    sourceLabel: "大作文 #17 · Band 9",
    taskType: "Task 2",
    category: "职场与经济",
    titleZh: "17. 毕业后应该上大学还是直接工作",
    promptEn:
      "Some people believe that studying at university or college is the best route to a successful career, while others believe that it is better to get a job straight after school. Discuss both views and give your opinion.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "When they finish school, teenagers face the dilemma of whether to get a job or continue their education. While there are some benefits to getting a job straight after school, I would argue that it is better to go to college or university.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：直接工作的吸引力",
        segments: [
          { text: "The option to start work straight after school is attractive for several reasons.", role: "topic" },
          { text: " Many young people want to start earning money as soon as possible. In this way, they can become independent. In terms of their career, young people who decide to find work may progress more quickly because they gain real experience and learn practical skills.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：读大学的长期优势",
        segments: [
          { text: "On the other hand, I believe that it is more beneficial for students to continue their studies.", role: "contrast" },
          { text: " Firstly, academic qualifications are required in many professions. For example, it is impossible to become a doctor, teacher or lawyer without having the relevant degree.", role: "example" },
          { text: " Secondly, the job market is becoming increasingly competitive, and sometimes there are hundreds of applicants for one position in a company.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "For the reasons mentioned above, it seems to me that students are more likely to be successful in their careers if they continue their studies beyond school level.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "face the dilemma of", zh: "面临……的两难境地", tip: "所有二选一话题的黄金开头句。" },
      { phrase: "academic qualifications", zh: "学历资历", tip: "比 diploma 更正式准确。" },
      { phrase: "increasingly competitive", zh: "竞争日益激烈的", tip: "职场与教育话题必背修饰。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么在竞争激烈的就业市场里，高学历或持续进修依然很重要？",
    argumentSparks: [
      "医生、律师、工程等专业岗位有硬性学历门槛。",
      "一个岗位常有上百人竞争，学历和技能是重要的筛选门槛。",
    ],
  },
  {
    id: "t2-18",
    sourceLabel: "大作文 #18",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "18. 政府是否该出钱保护濒危语言",
    promptEn:
      "Several languages are in danger of extinction because they are spoken by very small numbers of people. Some people say governments should spend public money on saving these languages, while others believe that would be a waste of money.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that some minority languages may disappear in the near future. Although it can be argued that governments could save money by allowing this to happen, I believe that these languages should be protected and preserved.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：反对花钱的理由",
        segments: [
          { text: "There are several reasons why saving minority languages could be seen as a waste of money.", role: "topic" },
          { text: " Firstly, expensive education programmes will be needed to make sure that more people learn it. Secondly, it would be much cheaper and more efficient for countries to have just one language.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：为何必须保护",
        segments: [
          { text: "Despite the above arguments, I believe that governments should try to preserve languages that are less widely spoken.", role: "contrast" },
          { text: " A language is much more than simply a means of communication; it has a vital connection with the cultural identity of the people who speak it. If a language disappears, a whole way of life will disappear with it, and we will lose the rich cultural diversity that makes societies more interesting.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, it may save money in the short term if we allow minority languages to disappear, but in the long term this would have an extremely negative impact on our cultural heritage.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "a means of communication", zh: "一种交流工具", tip: "语言类话题标配结构。" },
      { phrase: "cultural identity", zh: "文化认同感", tip: "传统文化题核心概念。" },
      { phrase: "in the short term ... in the long term", zh: "短期来看……长远来看", tip: "极稳的结尾对比句型。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：语言为什么不只是沟通工具，还承载着一个群体的文化与生活方式？",
    argumentSparks: [
      "语言与历史、习俗和 cultural identity 紧密相连。",
      "一种语言消失，随之消逝的是整套文化多样性。",
    ],
  },
  {
    id: "t2-19",
    sourceLabel: "大作文 #19",
    taskType: "Task 2",
    category: "环境与城市",
    titleZh: "19. 环境污染的方式与应对",
    promptEn:
      "Explain some of the ways in which humans are damaging the environment. What can governments do to address these problems? What can individual people do?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Humans are responsible for a variety of environmental problems, but we can also take steps to reduce the damage that we are causing to the planet.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：大气与垃圾污染",
        segments: [
          { text: "Two of the biggest threats to the environment are air pollution and waste.", role: "topic" },
          { text: " Gas emissions from factories and exhaust fumes from vehicles lead to global warming, which may have a devastating effect on the planet in the future.", role: "logic" },
          { text: " As the human population increases, we are also producing ever greater quantities of waste, which contaminates the earth and pollutes rivers and oceans.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：政府措施 + 个人行动",
        segments: [
          { text: "Governments could introduce laws to limit emissions from factories or to force companies to use renewable energy. They could also impose ‘green taxes’ on drivers and airline companies.", role: "logic" },
          { text: " Individuals should also take responsibility for the impact they have on the environment. They can take public transport rather than driving, choose products with less packaging, and recycle as much as possible.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, both national governments and individuals must play their part in looking after the environment.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "exhaust fumes", zh: "汽车尾气", tip: "环保题最精确搭配。" },
      { phrase: "devastating effect", zh: "毁灭性的影响", tip: "替换 very bad effect。" },
      { phrase: "play their part in", zh: "在……中尽自己的一份力", tip: "结尾段收尾百搭短语。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：普通上班族在日常生活中可以通过哪些具体行动减少环境污染？",
    argumentSparks: [
      "尽量乘坐公共交通通勤而不是天天开私家车。",
      "减少过度包装消费，随身带环保袋并分类回收。",
    ],
  },
  {
    id: "t2-20",
    sourceLabel: "大作文 #20 · Band 9",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "20. 为何幸福很难定义及如何获得幸福",
    promptEn:
      "Happiness is considered very important in life. Why is it difficult to define? What factors are important in achieving happiness?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is no doubt true that the majority of people would like to be happy in their lives. While the personal nature of happiness makes it difficult to describe, there do seem to be some common needs that we all share with regard to experiencing or achieving happiness.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：为什么幸福难定义",
        segments: [
          { text: "Happiness is difficult to define because it means something different to each individual person.", role: "topic" },
          { text: " Nobody can fully understand or experience another person’s feelings, and we all have our own particular passions from which we take pleasure. Some people, for example, derive a sense of satisfaction from earning money or achieving success, whereas for others, health and family are much more important.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：获得幸福的共同前提",
        segments: [
          { text: "Although it seems almost impossible to give a precise definition of happiness, most people would agree that there are some basic preconditions to achieving it.", role: "topic" },
          { text: " Firstly, our basic survival needs must surely be met before we can lead a pleasant life.", role: "logic" },
          { text: " Secondly, the greatest joy in life is usually found in shared experiences with family and friends. Other key factors could be individual freedom and a sense of purpose in life.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, happiness is difficult to define because it is particular to each individual, but I believe that our basic needs for shelter, food and company need to be fulfilled before we can experience it.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "derive a sense of satisfaction from", zh: "从……中获得满足感", tip: "高分高级动词搭配！" },
      { phrase: "basic preconditions", zh: "基本前提条件", tip: "非常有逻辑力的名词。" },
      { phrase: "a sense of purpose", zh: "目标感 / 意义感", tip: "聊生活与心流极佳表达。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：对你来说，除了收入之外，什么才能让你在日常忙碌中感到踏实的幸福？",
    argumentSparks: [
      "基本生活安全感得到满足后，与家人朋友的 shared experiences 最重要。",
      "每天有一点个人自由时间和清晰的目标感 (a sense of purpose)。",
    ],
  },
  {
    id: "t2-21",
    sourceLabel: "大作文 #21 · Band 9",
    taskType: "Task 2",
    category: "环境与城市",
    titleZh: "21. 保护野生动物是浪费资源吗",
    promptEn:
      "Wild animals have no place in the 21st century, so protecting them is a waste of resources. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Some people argue that it is pointless to spend money on the protection of wild animals because we humans have no need for them. I completely disagree with this point of view.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：地球并非人类独有",
        segments: [
          { text: "In my opinion, it is absurd to argue that wild animals have no place in the 21st century. I do not believe that planet Earth exists only for the benefit of humans.", role: "topic" },
          { text: " There is plenty of room for us to exist side by side with wild animals, and this should be our aim.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：保护栖息地也是保护人类自己",
        segments: [
          { text: "I also disagree with the idea that protecting animals is a waste of resources. It is usually the protection of natural habitats that ensures the survival of wild animals, and most scientists agree that these habitats are also crucial for human survival.", role: "topic" },
          { text: " For example, rainforests produce oxygen, absorb carbon dioxide and stabilise the Earth’s climate. By protecting wild animals and their habitats, we maintain the natural balance of all life on Earth.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, we have no right to decide whether or not wild animals should exist, and I believe that we should do everything we can to protect them.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "exist side by side with", zh: "与……并存共处", tip: "人与自然和谐共处的优雅说法。" },
      { phrase: "crucial for human survival", zh: "对人类生存至关重要", tip: "强力论证。" },
      { phrase: "maintain the natural balance", zh: "维持自然生态平衡", tip: "环保结尾万能句。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么花钱保护野生动物和自然栖息地其实是在救人类自己？",
    argumentSparks: [
      "保护动物往往靠保护自然栖息地（如雨林），而雨林能制氧并稳定气候。",
      "若生态失衡，人类后续承受的灾害治理成本远高于保护成本。",
    ],
  },
  {
    id: "t2-22",
    sourceLabel: "大作文 #22",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "22. 严厉惩罚交通肇事能提高安全吗",
    promptEn:
      "Some people think that strict punishments for driving offences are the key to reducing traffic accidents. Others believe other measures would be more effective. Discuss both views.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "People have differing views with regard to the question of how to make our roads safer. In my view, both punishments and a range of other measures can be used together to promote better driving habits.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：惩罚的威慑作用",
        segments: [
          { text: "On the one hand, strict punishments can certainly help to encourage people to drive more safely. Penalties for dangerous drivers can act as a deterrent, meaning that people avoid repeating the same offence.", role: "topic" },
          { text: " As a result, we would hope that drivers become more disciplined and alert, and that they follow the rules more carefully.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：教育、道路设计与公共交通",
        segments: [
          { text: "On the other hand, I believe that safe driving can be promoted in several different ways that do not punish drivers.", role: "contrast" },
          { text: " Firstly, it is vitally important to educate people properly before they start to drive. Secondly, more attention could be paid to safe road design, such as speed bumps and speed cameras.", role: "example" },
          { text: " Finally, governments could reduce road accidents by investing in better public transport, which would mean that fewer people would need to travel by car.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, while punishments can help to prevent bad driving, I believe that other road safety measures should also be introduced.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "act as a deterrent", zh: "起到威慑作用", tip: "法律与处罚话题灵魂词组！" },
      { phrase: "disciplined and alert", zh: "守规矩且保持警觉的", tip: "修饰司机或员工都很棒。" },
      { phrase: "safe road design", zh: "安全道路设计", tip: "替代 better roads。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：除了罚款扣分之外，还有哪些非惩罚性办法能让马路更安全？",
    argumentSparks: [
      "加强驾照考前教育与安全意识培养。",
      "优化道路标识、减速带与抓拍，以及大力发展公共交通减少私家车流量。",
    ],
  },
  {
    id: "t2-23",
    sourceLabel: "大作文 #23 · 职场必读",
    taskType: "Task 2",
    category: "职场与经济",
    titleZh: "23. 企业除了赚钱还要承担社会责任吗",
    promptEn:
      "As well as making money, businesses also have social responsibilities. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Businesses have always sought to make a profit, but it is becoming increasingly common to hear people talk about the social obligations that companies have. I completely agree with the idea that businesses should do more for society than simply make money.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：公司先得活下来（财务健康）",
        segments: [
          { text: "On the one hand, I accept that businesses must make money in order to survive in a competitive world. It seems logical that the priority of any company should be to cover its running costs, such as employees’ wages and payments for buildings and utilities.", role: "topic" },
          { text: " In other words, a company can only make a positive contribution to society if it is in good financial health.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：企业的三大社会责任",
        segments: [
          { text: "On the other hand, companies should not be run with the sole aim of maximising profit; they have a wider role to play in society.", role: "contrast" },
          { text: " One social obligation that owners and managers have is to treat their employees well, rather than exploiting them. For example, they could pay a “living wage” to ensure that workers have a good quality of life.", role: "example" },
          { text: " Finally, instead of trying to minimise their tax payments by using accounting loopholes, I believe that company bosses should be happy to contribute to society through the tax system.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, I believe that companies should place as much importance on their social responsibilities as they do on their financial objectives.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "cover its running costs", zh: "支付运营成本", tip: "商业类话题核心动词搭配。" },
      { phrase: "in good financial health", zh: "财务状况良好", tip: "比 rich / have money 高级太多。" },
      { phrase: "living wage", zh: "能维持体面生活的工资", tip: "地道社会经济术语。" },
      { phrase: "accounting loopholes", zh: "会计/税务漏洞", tip: "职场人读起来超有共鸣的词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：一家盈利良好的公司，应该如何善待员工并回馈社会？",
    argumentSparks: [
      "不压榨员工、提供合理薪酬与休息时间 (living wage)。",
      "依法纳税不钻漏洞，并支持地方环保或慈善公益。",
    ],
  },
  {
    id: "t2-24",
    sourceLabel: "大作文 #24 · Band 9",
    taskType: "Task 2",
    category: "环境与城市",
    titleZh: "24. 政府如何让大城市生活更美好",
    promptEn:
      "More and more people are migrating to cities in search of a better life, but city life can be extremely difficult. Explain some difficulties and how governments can make urban life better.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "Cities are often seen as places of opportunity, but there are also some major drawbacks of living in a large metropolis. In my opinion, governments could do much more to improve city life for the average inhabitant.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：城市生活的痛点",
        segments: [
          { text: "The main problem for anyone who hopes to migrate to a large city is that the cost of living is likely to be much higher than it is in a small town or village.", role: "topic" },
          { text: " Furthermore, the air quality in cities is often poor, due to pollution from traffic, and the streets and public transport systems are usually overcrowded. As a result, city life can be unhealthy and stressful.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：政府的三大解法",
        segments: [
          { text: "However, there are various steps that governments could take to tackle these problems.", role: "topic" },
          { text: " Firstly, they could invest money in the building of affordable or social housing to reduce the cost of living. Secondly, politicians have the power to ban vehicles from city centres and promote cleaner public transport.", role: "example" },
          { text: " A third option would be to develop provincial towns and rural areas, by moving industry and jobs to those regions, in order to reduce the pressure on major cities.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, governments could certainly implement a range of measures to enhance the quality of life for all city residents.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "a large metropolis", zh: "大都市", tip: "替换 big city。" },
      { phrase: "affordable or social housing", zh: "保障性/经济适用房", tip: "城市房价题必备词。" },
      { phrase: "curb the traffic problem", zh: "遏制交通拥堵问题", tip: "curb 是地道高频动词。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：针对大城市的房租贵、通勤挤，政府能采取哪两条最有用的措施？",
    argumentSparks: [
      "建设更多保障性住房 (affordable housing) 降低居住成本。",
      "优化公共交通并把部分产业转移至周边卫星城分流压力。",
    ],
  },
  {
    id: "t2-25",
    sourceLabel: "大作文 #25 · Band 9",
    taskType: "Task 2",
    category: "科技与生活",
    titleZh: "25. 越来越多人选择独居是好是坏",
    promptEn:
      "In some countries, many more people are choosing to live alone nowadays than in the past. Do you think this is a positive or negative development?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "In recent years it has become far more normal for people to live alone, particularly in large cities in the developed world. In my opinion, this trend could have both positive and negative consequences in equal measure.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：积极面（个人独立 + 经济拉动）",
        segments: [
          { text: "The rise in one-person households can be seen as positive for both personal and broader economic reasons.", role: "topic" },
          { text: " On an individual level, people who choose to live alone may become more independent and self-reliant. A young adult who lives alone will need to learn to cook, clean, pay bills and manage his or her budget.", role: "example" },
          { text: " From an economic perspective, the trend towards living alone will result in greater demand for housing.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：消极面（孤独感 + 推高房租）",
        segments: [
          { text: "However, the personal and economic arguments given above can be considered from the opposite angle.", role: "contrast" },
          { text: " Firstly, people who live alone may experience feelings of loneliness, isolation and worry. They miss out on the emotional support and daily conversation that family or flatmates can provide, and they must bear the weight of all household bills.", role: "example" },
          { text: " Secondly, a rise in demand for housing is likely to push up property prices and rents.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, the increase in one-person households will have both beneficial and detrimental effects on individuals and on the economy.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "in equal measure", zh: "同等程度地", tip: "折中立场极高级用法。" },
      { phrase: "independent and self-reliant", zh: "独立且自力更生的", tip: "人物性格高分并列。" },
      { phrase: "miss out on", zh: "错失", tip: "自然口语写作通用。" },
      { phrase: "bear the weight of", zh: "独自承担……重担", tip: "画面感极强。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：独居生活如何既锻炼了人的独立性，又可能带来心理与经济压力？",
    argumentSparks: [
      "学会理财、做饭、打理日常 (self-reliant)。",
      "但也可能 miss out on emotional support 并独自承担全部房租水电。",
    ],
  },
  {
    id: "t2-26",
    sourceLabel: "大作文 #26 · Band 9",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "26. 大学生该学喜欢的还是有用的专业",
    promptEn:
      "Some people think university students should study whatever they like. Others believe they should only study subjects useful in the future, such as science and technology. Discuss both views.",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "People have different views about how much choice students should have with regard to what they can study at university. While some argue that it would be better for students to be forced into certain key subject areas, I believe that everyone should be able to study the course of their choice.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：实用学科的理由",
        segments: [
          { text: "There are various reasons why people believe that universities should only offer subjects that will be useful in the future.", role: "topic" },
          { text: " From a personal perspective, courses like medicine, engineering and information technology provide more job opportunities, career progression, and better salaries.", role: "example" },
          { text: " On the societal level, governments can ensure that any knowledge and skill gaps in the economy are covered.", role: "logic" },
        ],
      },
      {
        heading: "主体段 2：热爱与未知未来的重要性",
        segments: [
          { text: "In spite of these arguments, I believe that university students should be free to choose their preferred areas of study.", role: "contrast" },
          { text: " In my opinion, society will benefit more if our students are passionate about what they are learning.", role: "logic" },
          { text: " Besides, nobody can really predict which areas of knowledge will be most useful to society in the future, and it may be that employers begin to value creative thinking skills above practical or technical skills.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, although it might seem sensible for universities to focus only on the most useful subjects, I personally prefer the current system in which people have the right to study whatever they like.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "career progression", zh: "职业晋升/发展", tip: "职场和教育双杀好词。" },
      { phrase: "skill gaps", zh: "技能缺口", tip: "宏观经济/就业讨论好词。" },
      { phrase: "creative thinking skills", zh: "创造性思维能力", tip: "对比技术技能时的绝佳角度。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么允许人按照兴趣学习，长期来看对个人和社会反而创造更大价值？",
    argumentSparks: [
      "有热情 (passionate) 的学习才能让人坚持深入，而不是应付差事。",
      "没人能准确预测十年后什么技能最吃香，创意与人文思维同样不可替代。",
    ],
  },
  {
    id: "t2-27",
    sourceLabel: "大作文 #27 · Band 9",
    taskType: "Task 2",
    category: "社会与政策",
    titleZh: "27. 让改过自新的犯人现身说法警示青少年",
    promptEn:
      "Some people who have been in prison become good citizens later, and it is argued these are the best people to talk to teenagers about the dangers of crime. To what extent do you agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that ex-prisoners can become normal, productive members of society. I completely agree with the idea that allowing such people to speak to teenagers about their experiences is the best way to discourage them from breaking the law.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：亲身经历最有说服力",
        segments: [
          { text: "In my opinion, teenagers are more likely to accept advice from someone who can speak from experience.", role: "topic" },
          { text: " Reformed offenders can tell young people about how they became involved in crime, the dangers of a criminal lifestyle, and what life in prison is really like. They can also dispel any ideas that teenagers may have about criminals leading glamorous lives.", role: "logic" },
          { text: " The vivid and perhaps shocking nature of these stories is likely to have a powerful impact.", role: "example" },
        ],
      },
      {
        heading: "主体段 2：警察、老师或宣传片的局限",
        segments: [
          { text: "The alternatives to using reformed criminals to educate teenagers about crime would be much less effective.", role: "contrast" },
          { text: " One option would be for police officers to visit schools, but young people are often reluctant to take advice from figures of authority. A second option would be for school teachers to speak to their students, but I doubt that students would see teachers as credible sources of information about this topic.", role: "example" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, I fully support the view that people who have turned their lives around after serving a prison sentence could help to deter teenagers from committing crimes.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "speak from experience", zh: "现身说法/凭亲身经历说话", tip: "所有“谁最适合教导别人”题型神短语。" },
      { phrase: "figures of authority", zh: "权威人士", tip: "替换 bosses / police / teachers。" },
      { phrase: "turned their lives around", zh: "彻底扭转了自己的人生", tip: "极其地道地道的动词短语。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：为什么“过来人现身说法”往往比老师或权威人士的说教更让人听得进去？",
    argumentSparks: [
      "年轻人常常抗拒来自 figures of authority 的说教。",
      "亲身踩过坑的人能讲述真实代价，故事生动有冲击力 (vivid and shocking)。",
    ],
  },
  {
    id: "t2-28",
    sourceLabel: "大作文 #28",
    taskType: "Task 2",
    category: "教育与个人",
    titleZh: "28. 传统思想在当代是否还有用",
    promptEn:
      "The older generations tend to have very traditional ideas about how people should live, think and behave. However, some people believe these ideas are not helpful in preparing younger generations for modern life. Agree or disagree?",
    paragraphs: [
      {
        heading: "开头段",
        segments: [
          { text: "It is true that many older people believe in traditional values that often seem incompatible with the needs of younger people. While I agree that some traditional ideas are outdated, I believe that others are still useful and should not be forgotten.", role: "topic" },
        ],
      },
      {
        heading: "主体段 1：哪些老观念确实过时了",
        segments: [
          { text: "On the one hand, many of the ideas that elderly people have about life are becoming less relevant for younger people.", role: "topic" },
          { text: " In the past, people were advised to learn a profession and find a secure job for life, but today’s workers expect much more variety and diversity from their careers.", role: "example" },
          { text: " But perhaps the greatest disparity between the generations can be seen in their attitudes towards gender roles. The traditional roles of men and women, as breadwinners and housewives, are no longer accepted as necessary or appropriate by most younger people.", role: "contrast" },
        ],
      },
      {
        heading: "主体段 2：哪些传统品质永不过时",
        segments: [
          { text: "On the other hand, some traditional views and values are certainly applicable to the modern world.", role: "topic" },
          { text: " For example, older generations attach great importance to working hard, doing one’s best, and taking pride in one’s work, and these behaviours can surely benefit young people as they enter today’s competitive job market.", role: "example" },
          { text: " Other characteristics that are perhaps seen as traditional are politeness and good manners. Finally, I believe that young people would lead happier lives if they had a more ‘old-fashioned’ sense of community and neighbourliness.", role: "logic" },
        ],
      },
      {
        heading: "结尾段",
        segments: [
          { text: "In conclusion, although the views of older people may sometimes seem unhelpful in today’s world, we should not dismiss all traditional ideas as irrelevant.", role: "overview" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "a secure job for life", zh: "一辈子的铁饭碗", tip: "职场代际差异话题神表达！" },
      { phrase: "attach great importance to", zh: "高度重视……", tip: "极好用的高级动词词组。" },
      { phrase: "taking pride in one’s work", zh: "为自己的工作感到自豪", tip: "工匠精神、职业认同必用。" },
    ],
    microPrompt: "只写 1 个主体段（约 80 词）：老一辈的哪些工作或生活态度（如敬业、礼貌、邻里互助）在今天依然很值钱？",
    argumentSparks: [
      "一辈子的“铁饭碗”已过时，但勤奋敬业 (taking pride in one's work) 永远有竞争力。",
      "礼貌待人和社区邻里温情能让人在现代高压城市生活得更开心。",
    ],
  },
];
