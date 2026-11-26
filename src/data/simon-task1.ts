import type { SimonEssayItem } from "./simon-types";

export const SIMON_TASK1_ESSAYS: SimonEssayItem[] = [
  {
    id: "t1-01",
    sourceLabel: "小作文 #1 · 线图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "1. 美国手机与座机消费对比 (2001–2010)",
    promptEn:
      "The line graph compares average yearly spending by Americans on mobile and landline phone services from 2001 to 2010.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The line graph compares average yearly spending by Americans on mobile and landline phone services from 2001 to 2010.", role: "topic" },
          { text: " It is clear that spending on landline phones fell steadily over the 10-year period, while mobile phone expenditure rose quickly. The year 2006 marks the point at which expenditure on mobile services overtook that for residential phone services.", role: "overview" },
        ],
      },
      {
        heading: "细节对比段",
        segments: [
          { text: "In 2001, US consumers spent an average of nearly $700 on residential phone services, compared to only around $200 on cell phone services. Over the following five years, average yearly spending on landlines dropped by nearly $200. By contrast, expenditure on mobiles rose by approximately $300.", role: "example" },
          { text: " In the year 2006, the average American paid out the same amount of money on both types of phone service, spending just over $500 on each. By 2010, expenditure on mobile phones had reached around $750, while the figure for spending on residential services had fallen to just over half this amount.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "marks the point at which", zh: "标志着……的交汇/转折点", tip: "两线交叉神句！" },
      { phrase: "overtook that for", zh: "超过了……的数值", tip: "用 that 指代前文名词避免重复。" },
      { phrase: "just over half this amount", zh: "略高于该数值的一半", tip: "做倍数对比最地道的方式。" },
    ],
    microPrompt: "练习写 1 句线图交叉句（35 词）：用 marks the point at which 描述某项支出反超另一项。",
    argumentSparks: ["2006 年两者持平于约 500 美元。", "2010 年手机支出达到座机的将近两倍。"],
  },
  {
    id: "t1-02",
    sourceLabel: "小作文 #2 · 流程图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "2. 蜜蜂生命周期示意图",
    promptEn: "The diagram illustrates the various stages in the life of a honey bee.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The diagram illustrates the various stages in the life of a honey bee.", role: "topic" },
          { text: " We can see that the complete life cycle lasts between 34 and 36 days. It is also noticeable that there are five main stages in the development of the honey bee, from egg to mature adult insect.", role: "overview" },
        ],
      },
      {
        heading: "流程细节",
        segments: [
          { text: "The life cycle of the honey bee begins when the female adult lays an egg; the female typically lays one or two eggs every 3 days. Between 9 and 10 days later, each egg hatches and the immature insect, or nymph, appears.", role: "example" },
          { text: " During the third stage of the life cycle, the nymph grows in size and sheds its skin three times. After a total of 30 to 31 days from the start of the cycle, the young adult honey bee emerges from its final moulting stage, and in the space of only 4 days it reaches full maturity.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "lasts between ... and ... days", zh: "持续……到……天", tip: "生物周期图开篇必备。" },
      { phrase: "in the space of only", zh: "在短短……的时间内", tip: "替换 in just。" },
      { phrase: "reaches full maturity", zh: "达到完全成熟阶段", tip: "收尾自然地道。" },
    ],
    microPrompt: "练习写流程图 Overview（30 词）：说明全周期总耗时和共有几个主要阶段。",
    argumentSparks: ["共 5 个主阶段，总周期 34–36 天。", "用 begins when... 和 reaches full maturity 串起首尾。"],
  },
  {
    id: "t1-03",
    sourceLabel: "小作文 #3 · 混合气候图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "3. 加尔各答全年气温与降水量",
    promptEn:
      "The chart compares average figures for temperature and precipitation over the course of a calendar year in Kolkata.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The chart compares average figures for temperature and precipitation over the course of a calendar year in Kolkata.", role: "topic" },
          { text: " It is noticeable that monthly figures for precipitation in Kolkata vary considerably, whereas monthly temperatures remain relatively stable. Rainfall is highest from July to August, while temperatures are highest in April and May.", role: "overview" },
        ],
      },
      {
        heading: "分月对比",
        segments: [
          { text: "Between the months of January and May, average temperatures in Kolkata rise from their lowest point at around 20°C to a peak of just over 30°C. Average rainfall in the city also rises over the same period, from approximately 20mm of rain in January to 100mm in May.", role: "example" },
          { text: " While temperatures stay roughly the same for the next four months, the amount of rainfall more than doubles between May and June, peaking at around 330mm in July.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "vary considerably", zh: "变化幅度很大", tip: "对比稳定 (remain relatively stable) 的最佳拍档。" },
      { phrase: "over the course of", zh: "在……整个期间", tip: "比 during 更书面。" },
      { phrase: "more than doubles", zh: "增长一倍多", tip: "动词化倍数表达。" },
    ],
    microPrompt: "练习写一句对比句（35 词）：用 vary considerably 和 remain relatively stable 对比两组波动数据。",
    argumentSparks: ["先写最值月份，再写 5–6 月降雨量翻倍。"],
  },
  {
    id: "t1-04",
    sourceLabel: "小作文 #4 · 柱状图",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "4. 不同年龄段进修原因与雇主支持",
    promptEn:
      "The bar charts compare students of different ages in terms of why they are studying and whether they are supported by an employer.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The bar charts compare students of different ages in terms of why they are studying and whether they are supported by an employer.", role: "topic" },
          { text: " It is clear that the proportion of students who study for career purposes is far higher among the younger age groups, while the oldest students are more likely to study for interest. Employer support is more commonly given to younger students.", role: "overview" },
        ],
      },
      {
        heading: "细节数据对比",
        segments: [
          { text: "Around 80% of students aged under 26 study to further their careers, whereas only 10% study purely out of interest. The gap between these two proportions narrows as students get older, and the figures for those in their forties are the same, at about 40%.", role: "example" },
          { text: " Just over 60% of students aged under 26 are supported by their employers. By contrast, the 30-39 age group is the most self-sufficient, with only 30% being given time off and help with fees.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "to further their careers", zh: "推进职业发展", tip: "比 improve job 精准。" },
      { phrase: "The gap ... narrows", zh: "两者差距缩小", tip: "柱图动态感必备表达。" },
      { phrase: "self-sufficient", zh: "自给自足的", tip: "一词精准概括较少拿补贴的群体。" },
    ],
    microPrompt: "练习写 Overview（40 词）：总结年轻群体 vs 年长群体进修动机的核心差异。",
    argumentSparks: ["年轻为职业，年长为兴趣。", "雇主支持主要向年轻员工倾斜。"],
  },
  {
    id: "t1-05",
    sourceLabel: "小作文 #5 · 柱状图",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "5. 五种公共交通的事故与受伤率",
    promptEn:
      "The bar chart compares the number of incidents and injuries for every 100 million passenger miles travelled on five different types of public transport in 2002.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The bar chart compares the number of incidents and injuries for every 100 million passenger miles travelled on five different types of public transport in 2002.", role: "topic" },
          { text: " It is clear that the most incidents and injuries took place on demand-response vehicles. By contrast, commuter rail services recorded by far the lowest figures.", role: "overview" },
        ],
      },
      {
        heading: "极值与分类对比",
        segments: [
          { text: "A total of 225 incidents and 173 injuries, per 100 million passenger miles travelled, took place on demand-response transport services. These figures were nearly three times as high as those for the second highest category, bus services.", role: "example" },
          { text: " Rail services experienced fewer problems. The number of incidents on light rail trains equalled the figure recorded for buses, but there were significantly fewer injuries, at only 39. In fact, only 20 incidents and 17 injuries occurred on commuter trains.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "by far the lowest figures", zh: "迄今为止最低的数据", tip: "强调极值必用。" },
      { phrase: "nearly three times as high as", zh: "接近……的三倍", tip: "倍数模板句。" },
    ],
    microPrompt: "练习写 1 句倍数比较句（30 词）：用 nearly three times as high as 对比最高和次高交通方式。",
    argumentSparks: ["最高是 demand-response，次高是 bus，铁路整体最安全。"],
  },
  {
    id: "t1-06",
    sourceLabel: "小作文 #6 · 预测线图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "6. 美瑞日三国老龄人口比例 (1940–2040)",
    promptEn:
      "The line graph compares the percentage of people aged 65 or more in three countries over a period of 100 years.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The line graph compares the percentage of people aged 65 or more in three countries over a period of 100 years.", role: "topic" },
          { text: " It is clear that the proportion of elderly people increases in each country between 1940 and 2040. Japan is expected to see the most dramatic changes in its elderly population.", role: "overview" },
        ],
      },
      {
        heading: "过去与未来时态切换",
        segments: [
          { text: "In 1940, around 9% of Americans were aged 65 or over, compared to about 7% of Swedish people and 5% of Japanese people. The proportions of elderly people in the USA and Sweden rose gradually over the next 50 years, reaching just under 15% in 1990.", role: "example" },
          { text: " Looking into the future, a sudden increase in the percentage of elderly people is predicted for Japan, with a jump of over 15% in just 10 years from 2030 to 2040. By 2040, it is thought that around 27% of the Japanese population will be 65 years old or more.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "Looking into the future", zh: "展望未来", tip: "预测图从过去切入未来的自然过渡语。" },
      { phrase: "is predicted for", zh: "预计发生在……", tip: "避免全篇只会用 will。" },
      { phrase: "it is thought that", zh: "据预测/人们认为", tip: "预测数据常用客套表达。" },
    ],
    microPrompt: "练习写一句将来预测句（30 词）：用 is predicted / it is thought that 描述 2040 年的日本老龄化。",
    argumentSparks: ["注意过去时 (rose) 与将来预测 (will be / is predicted) 的时态切换。"],
  },
  {
    id: "t1-07",
    sourceLabel: "小作文 #7 · 表格",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "7. 五国消费者三类支出占比 (2002)",
    promptEn:
      "The table shows percentages of consumer expenditure for three categories of products and services in five countries in 2002.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The table shows percentages of consumer expenditure for three categories of products and services in five countries in 2002.", role: "topic" },
          { text: " It is clear that the largest proportion of consumer spending in each country went on food, drinks and tobacco. On the other hand, the leisure/education category has the lowest percentages in the table.", role: "overview" },
        ],
      },
      {
        heading: "数据分组对比",
        segments: [
          { text: "Out of the five countries, consumer spending on food, drinks and tobacco was noticeably higher in Turkey, at 32.14%, and Ireland, at nearly 29%. Expenditure on clothing and footwear was significantly higher in Italy, at 9%, than in any of the other countries.", role: "example" },
          { text: " It can be seen that Sweden had the lowest percentages of national consumer expenditure for food/drinks/tobacco and for clothing/footwear, at nearly 16% and just over 5% respectively.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "went on", zh: "花在……上", tip: "替代 was spent on，超级自然。" },
      { phrase: "noticeably higher", zh: "明显更高", tip: "对比表格数据时很好用。" },
      { phrase: "respectively", zh: "分别地", tip: "合并两组数据的必备副词。" },
    ],
    microPrompt: "练习用 respectively 合并写出两个国家在食品与服饰上的最低占比。",
    argumentSparks: ["食品烟酒最高，休闲教育最低；土耳其与意大利分别占两项单项第一。"],
  },
  {
    id: "t1-08",
    sourceLabel: "小作文 #8 · 混合图表",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "8. 全球用水变化 & 巴西与刚果对比",
    promptEn:
      "The charts compare the amount of water used for agriculture, industry and homes around the world, and water use in Brazil and the Democratic Republic of Congo.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The charts compare the amount of water used for agriculture, industry and homes around the world, and water use in Brazil and the Democratic Republic of Congo.", role: "topic" },
          { text: " It is clear that global water needs rose significantly between 1900 and 2000, and that agriculture accounted for the largest proportion of water used. We can also see that water consumption was considerably higher in Brazil than in the Congo.", role: "overview" },
        ],
      },
      {
        heading: "分图数据描写",
        segments: [
          { text: "In 1900, around 500km³ of water was used by the agriculture sector worldwide. The figures for industrial and domestic water consumption stood at around one fifth of that amount. By 2000, global water use for agriculture had increased to around 3000km³.", role: "example" },
          { text: " Water consumption per person in Brazil, at 359m³, was much higher than that in the Congo, at only 8m³, and this could be explained by the fact that Brazil had 265 times more irrigated land.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "accounted for the largest proportion", zh: "占最大比例", tip: "饼图/占比描述金句。" },
      { phrase: "stood at around one fifth of", zh: "约为……的五分之一", tip: "分数比较极精炼。" },
      { phrase: "explained by the fact that", zh: "原因在于……", tip: "混合图表因果串联。" },
    ],
    microPrompt: "练习写 1 句混合图 Overview（35 词）：同时概括时间图趋势和表格两国差距。",
    argumentSparks: ["图 1 讲百年总用水猛增且农业为主；图 2 讲巴西人均用水远超刚果。"],
  },
  {
    id: "t1-09",
    sourceLabel: "小作文 #9 · 柱状图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "9. 五大城市房价涨幅变化 (1989–2002)",
    promptEn:
      "The bar chart compares the cost of an average house in five major cities over a period of 13 years from 1989.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The bar chart compares the cost of an average house in five major cities over a period of 13 years from 1989.", role: "topic" },
          { text: " We can see that house prices fell overall between 1990 and 1995, but most of the cities saw rising prices between 1996 and 2002. London experienced by far the greatest changes in house prices over the 13-year period.", role: "overview" },
        ],
      },
      {
        heading: "分时间段对比",
        segments: [
          { text: "Over the 5 years after 1989, the cost of average homes in Tokyo and London dropped by around 7%, while New York house prices went down by 5%. By contrast, prices rose by approximately 2% in both Madrid and Frankfurt.", role: "example" },
          { text: " Between 1996 and 2002, London house prices jumped to around 12% above the 1989 average, while prices in Frankfurt remained stable.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "experienced by far the greatest changes", zh: "经历了迄今为止最大的变化", tip: "城市/国家拟人化作主语。" },
      { phrase: "jumped to ... above", zh: "跃升至高于……的水平", tip: "变化率图专用表述。" },
    ],
    microPrompt: "练习分两个时间段写出上涨和下跌城市的对比（40 词）。",
    argumentSparks: ["前半段东京伦敦跌，马德里法兰克福涨；后半段伦敦大涨。"],
  },
  {
    id: "t1-10",
    sourceLabel: "小作文 #10 · 表格",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "10. 澳大利亚六类家庭贫困率 (1999)",
    promptEn:
      "The table gives information about poverty rates among six types of household in Australia in the year 1999.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The table gives information about poverty rates among six types of household in Australia in the year 1999.", role: "topic" },
          { text: " It is noticeable that levels of poverty were higher for single people than for couples, and people with children were more likely to be poor than those without. Poverty rates were considerably lower among elderly people.", role: "overview" },
        ],
      },
      {
        heading: "三组特征对比",
        segments: [
          { text: "Overall, 11% of Australians, or 1,837,000 people, were living in poverty in 1999. Aged people were the least likely to be poor, with poverty levels of 6% and 4% for single aged people and aged couples respectively.", role: "example" },
          { text: " Just over one fifth of single parents were living in poverty, whereas only 12% of parents living with a partner were classed as poor. While 19% of single people with no children were living below the poverty line, the figure for couples was much lower, at only 7%.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "the least likely to be", zh: "最不可能……的", tip: "静态对比句型神器。" },
      { phrase: "were classed as", zh: "被归类为", tip: "替换 were considered as。" },
      { phrase: "below the poverty line", zh: "在贫困线以下", tip: "社会类数据精准词汇。" },
    ],
    microPrompt: "练习写 Overview（35 词）：用两条规律概括 6 行复杂表格（单身 vs 伴侣、有孩 vs 无孩、老人）。",
    argumentSparks: ["表格不要逐行报数！找出规律分两组对比即可。"],
  },
  {
    id: "t1-11",
    sourceLabel: "小作文 #11 · 选址地图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "11. 新建超市两个候选地址对比 (S1 vs S2)",
    promptEn:
      "The map shows two potential locations (S1 and S2) for a new supermarket in a town called Garlsdon.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The map shows two potential locations (S1 and S2) for a new supermarket in a town called Garlsdon.", role: "topic" },
          { text: " The main difference between the two sites is that S1 is outside the town, whereas S2 is in the town centre. The sites can also be compared in terms of access by road or rail, and their positions relative to three smaller towns.", role: "overview" },
        ],
      },
      {
        heading: "区位与交通细节",
        segments: [
          { text: "S1 is in the countryside to the northwest of Garlsdon, but it is close to the residential area of the town. S2 is also close to the housing area, which surrounds the town centre.", role: "example" },
          { text: " There are main roads from Hindon, Bransdon and Cransdon to Garlsdon town centre, but this is a no traffic zone, so there would be no access to S2 by car. Both supermarket sites are close to the railway that runs through Garlsdon.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "in terms of access by road or rail", zh: "就公路或铁路通达性而言", tip: "选址类地图题必背结构。" },
      { phrase: "no traffic zone", zh: "禁行区（无车区）", tip: "地图图例高频词。" },
    ],
    microPrompt: "练习写选址地图对比句（35 词）：对比城郊 S1 和市中心 S2 在开车通达性上的差异。",
    argumentSparks: ["市中心是无车区开车进不去，城郊主干道直达但离另两镇远。"],
  },
  {
    id: "t1-12",
    sourceLabel: "小作文 #12 · 柱状图",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "12. 欧洲四国在六类商品上的消费",
    promptEn:
      "The bar chart compares consumer spending on six different items in Germany, Italy, France and Britain.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The bar chart compares consumer spending on six different items in Germany, Italy, France and Britain.", role: "topic" },
          { text: " It is clear that British people spent significantly more money than people in the other three countries on all six goods. Of the six items, consumers spent the most money on photographic film.", role: "overview" },
        ],
      },
      {
        heading: "细节比较",
        segments: [
          { text: "People in Britain spent just over £170,000 on photographic film, which is the highest figure shown on the chart. By contrast, Germans were the lowest overall spenders, with roughly the same figures (just under £150,000) for each of the six products.", role: "example" },
          { text: " The figures for spending on toys were the same in both France and Italy, at nearly £160,000. The amount spent by French people on tennis racquets, around £145,000, is the lowest figure shown on the chart.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "the lowest overall spenders", zh: "整体支出最低的群体", tip: "国家主语换成国民群体超自然。" },
      { phrase: "roughly the same figures", zh: "大致相同的数值", tip: "合并相近柱子时省字数神器。" },
    ],
    microPrompt: "练习把 24 个柱子浓缩成 2 句 Overview（35 词）：谁全项第一，哪项商品整体消费最高。",
    argumentSparks: ["英国六项全第一，胶卷整体最高，德国整体最低且平均。"],
  },
  {
    id: "t1-13",
    sourceLabel: "小作文 #13 · 原理对比图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "13. 冷暖气候房屋设计差异",
    promptEn: "The diagrams show how house designs differ according to climate.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The diagrams show how house designs differ according to climate.", role: "topic" },
          { text: " The most noticeable difference between houses designed for cool and warm climates is in the shape of the roof. The designs also differ with regard to the windows and the use of insulation.", role: "overview" },
        ],
      },
      {
        heading: "构造与功能对比",
        segments: [
          { text: "We can see that the cool climate house has a high-angled roof, which allows sunlight to enter through the window. By contrast, the roof of the warm climate house has a peak in the middle and roof overhangs to shade the windows.", role: "example" },
          { text: " Insulation and thermal building materials are used in cool climates to reduce heat loss, whereas insulation and reflective materials are used to keep the heat out in warm climates. By opening the two windows at night, the house designed for warm climates can be ventilated.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "with regard to", zh: "关于 / 在……方面", tip: "Overview 引出次要对比维度超好用。" },
      { phrase: "reduce heat loss / keep the heat out", zh: "减少热量流失 / 隔绝外部热气", tip: "功能目的动词表达非常精准。" },
    ],
    microPrompt: "练习用 whereas 对比冷暖气候房屋在窗户和建筑材料上的设计目的。",
    argumentSparks: ["冷：保温材料减少热量散失；暖：反光材料+屋檐遮阴+夜间通风。"],
  },
  {
    id: "t1-14",
    sourceLabel: "小作文 #14 · 自然循环图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "14. 自然界水循环示意图",
    promptEn:
      "The picture illustrates the way in which water passes from ocean to air to land during the natural process known as the water cycle.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The picture illustrates the way in which water passes from ocean to air to land during the natural process known as the water cycle.", role: "topic" },
          { text: " Three main stages are shown on the diagram. Ocean water evaporates, falls as rain, and eventually runs back into the oceans again.", role: "overview" },
        ],
      },
      {
        heading: "三阶段描述",
        segments: [
          { text: "Beginning at the evaporation stage, we can see that 80% of water vapour in the air comes from the oceans. Heat from the sun causes water to evaporate, and water vapour condenses to form clouds.", role: "example" },
          { text: " At the third stage in the cycle, rainwater may take various paths. Some of it may fall into lakes or return to the oceans via ‘surface runoff’. Otherwise, rainwater may filter through the ground, reaching the impervious layer of the earth.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "condenses to form clouds", zh: "凝结成云", tip: "自然流程固定动词搭配。" },
      { phrase: "to complete the cycle", zh: "完成整个循环", tip: "循环图最漂亮的结尾句。" },
    ],
    microPrompt: "练习用 3 个短句写出水循环的 Overview：蒸发 → 降水 → 回到海洋。",
    argumentSparks: ["evaporates -> falls as rain -> runs back into the oceans."],
  },
  {
    id: "t1-15",
    sourceLabel: "小作文 #15 · 室内改造地图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "15. 美术馆平面图与改造方案",
    promptEn:
      "The first picture shows the layout of an art gallery, and the second shows some proposed changes to the gallery space.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The first picture shows the layout of an art gallery, and the second shows some proposed changes to the gallery space.", role: "topic" },
          { text: " It is clear that significant changes will be made in terms of the use of floor space in the gallery. There will be a completely new entrance and more space for exhibitions.", role: "overview" },
        ],
      },
      {
        heading: "空间改造对比",
        segments: [
          { text: "At present, visitors enter the gallery through doors which lead into a lobby. However, the plan is to move the entrance to the Parkinson Court side of the building, and visitors will walk straight into the exhibition area. In place of the lobby and office areas, the new gallery plan shows an education area and a small storage area.", role: "example" },
          { text: " The permanent exhibition space in the redeveloped gallery will be about twice as large as it is now because it will occupy the area that is now used for temporary exhibitions.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "In place of", zh: "替代原来的……", tip: "室内改造地图核心介词短语！" },
      { phrase: "twice as large as it is now", zh: "是现在面积的两倍", tip: "空间面积大小对比必备。" },
    ],
    microPrompt: "练习用 In place of... 写 1 句改建后的功能区替换句子。",
    argumentSparks: ["注意将来的计划要用一般将来时 (will be) 或 the plan is to..."],
  },
  {
    id: "t1-16",
    sourceLabel: "小作文 #16 · 表格",
    taskType: "Task 1",
    category: "静态对比",
    titleZh: "16. 全球六大城市地铁网络数据",
    promptEn: "The table shows data about the underground rail networks in six major cities.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The table compares the six networks in terms of their age, size and the number of people who use them each year.", role: "topic" },
          { text: " It is clear that the three oldest underground systems are larger and serve significantly more passengers than the newer systems.", role: "overview" },
        ],
      },
      {
        heading: "新旧两组对比",
        segments: [
          { text: "The London underground is the oldest system, having opened in 1863. It is also the largest system, with 394 kilometres of route. While only third in terms of size, the Tokyo system is easily the most used, with 1927 million passengers per year.", role: "example" },
          { text: " Of the three newer networks, the Washington DC underground is the most extensive, with 126 kilometres of route. The Los Angeles network is the newest, having opened in 2001, while the Kyoto network is the smallest and serves only 45 million passengers per year.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "having opened in", zh: "建于……年（分词作定语/状语）", tip: "一招提升句子丰富度！" },
      { phrase: "easily the most used", zh: "毫无悬念是使用人数最多的", tip: "形容极值超级自然。" },
    ],
    microPrompt: "练习模仿 having opened in... 写 1 句介绍最老或最新的地铁网络。",
    argumentSparks: ["先把 6 个城市按“三个老地铁 vs 三个新地铁”分组，思路瞬间清晰。"],
  },
  {
    id: "t1-17",
    sourceLabel: "小作文 #17 · 饼图对比",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "17. 澳大利亚与法国五种发电来源 (1980 vs 2000)",
    promptEn:
      "The pie charts compare the amount of electricity produced using five different sources of fuel in two countries over two separate years.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The pie charts compare the amount of electricity produced using five different sources of fuel in two countries over two separate years.", role: "topic" },
          { text: " Total electricity production increased dramatically from 1980 to 2000 in both Australia and France. While the totals for both countries were similar, there were big differences in the fuel sources used.", role: "overview" },
        ],
      },
      {
        heading: "能源结构对比",
        segments: [
          { text: "Coal was used to produce 50 of the total 100 units of electricity in Australia in 1980, rising to 130 out of 170 units in 2000. By contrast, nuclear power became the most important fuel source in France in 2000, producing almost 75% of the country’s electricity.", role: "example" },
          { text: " Both countries relied on natural gas for electricity production significantly more in 1980 than in 2000.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "130 out of 170 units", zh: "总 170 单位中的 130 单位", tip: "写饼图非百分比数值的精准法。" },
      { phrase: "relied on ... for", zh: "依赖……来获得", tip: "能源饼图高频动词。" },
    ],
    microPrompt: "练习用 1 句话同时对比两国 2000 年最依赖的发电燃料（澳大利亚煤炭 vs 法国核电）。",
    argumentSparks: ["注意题目给的是 units（单位数）而不是纯百分比。"],
  },
  {
    id: "t1-18",
    sourceLabel: "小作文 #18 · 移民数据图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "18. 英国移入、移出与净移民人数 (1999–2008)",
    promptEn:
      "The chart gives information about UK immigration, emigration and net migration between 1999 and 2008.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The chart gives information about UK immigration, emigration and net migration between 1999 and 2008.", role: "topic" },
          { text: " Both immigration and emigration rates rose over the period shown, but the figures for immigration were significantly higher. Net migration peaked in 2004 and 2007.", role: "overview" },
        ],
      },
      {
        heading: "分段变化",
        segments: [
          { text: "In 1999, over 450,000 people came to live in the UK, while the number of people who emigrated stood at just under 300,000. From 1999 to 2004, the immigration rate rose by nearly 150,000 people, and net migration peaked at almost 250,000 people in 2004.", role: "example" },
          { text: " After 2004, the rate of immigration remained high, but the number of people emigrating fluctuated. Emigration fell suddenly in 2007, before peaking at about 420,000 people in 2008.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "stood at just under", zh: "停留在略低于……的水平", tip: "起始数据描述必备。" },
      { phrase: "fluctuated", zh: "波动", tip: "折线上下跳动最省事的动词。" },
    ],
    microPrompt: "练习写出 2007 年移出人数暴跌后在 2008 年触顶的转折句。",
    argumentSparks: ["用 fell suddenly in 2007, before peaking at... in 2008。"],
  },
  {
    id: "t1-19",
    sourceLabel: "小作文 #19 · 双柱状图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "19. 发达国家与发展中国家教育科研对比",
    promptEn:
      "The charts compare education and science in industrialised and developing countries between 1980 and 1990.",
    paragraphs: [
      {
        heading: "Overview 总述",
        segments: [
          { text: "It is clear from the charts that the figures for developed countries are much higher than those for developing nations. Also, the charts show an overall increase in participation in education and science from 1980 to 1990.", role: "overview" },
        ],
      },
      {
        heading: "教育年限与科研投入对比",
        segments: [
          { text: "People in developing nations attended school for an average of around 3 years, with only a slight increase from 1980 to 1990. On the other hand, the figure for industrialised countries rose from nearly 9 years of schooling in 1980 to nearly 11 years in 1990.", role: "example" },
          { text: " From 1980 to 1990, the number of scientists and technicians in industrialised countries almost doubled to about 70 per 1000 people, and spending on research and development reached $350 billion. By contrast, research spending in developing countries fell from about $50 billion to only $25 billion.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "years of schooling", zh: "受教育年限", tip: "准确替换 study time。" },
      { phrase: "almost doubled to", zh: "几乎翻倍达到", tip: "数据翻倍极佳句型。" },
    ],
    microPrompt: "练习用 almost doubled to 和 By contrast 对比两类国家科研支出的反差。",
    argumentSparks: ["发达国家翻倍增长，发展中国家反而从 50B 跌到 25B。"],
  },
  {
    id: "t1-20",
    sourceLabel: "小作文 #20 · 流程图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "20. 澳大利亚气象局天气预报流程",
    promptEn:
      "The diagram below shows how the Australian Bureau of Meteorology collects up-to-the-minute information on the weather in order to produce reliable forecasts.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The figure illustrates the process used by the Australian Bureau of Meteorology to forecast the weather.", role: "topic" },
          { text: " There are four stages in the process, beginning with the collection of information about the weather. This information is then analysed, prepared for presentation, and finally broadcast to the public.", role: "overview" },
        ],
      },
      {
        heading: "四步工序细节",
        segments: [
          { text: "Looking at the first and second stages of the process, there are three ways of collecting weather data and three ways of analysing it. Firstly, incoming information can be received by satellite and presented as a satellite photo, or passed to a radar station and presented on a radar screen or synoptic chart.", role: "example" },
          { text: " At the third stage of the process, the weather broadcast is prepared on computers. Finally, it is delivered to the public on television, on the radio, or as a recorded telephone announcement.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "There are four stages in the process", zh: "该流程共有四个阶段", tip: "所有流程图第一段黄金公式。" },
      { phrase: "delivered to the public", zh: "发布/传递给公众", tip: "被动语态收尾非常工整。" },
    ],
    microPrompt: "练习写气象预报流程的 Overview（35 词）：把 4 个阶段动词（收集、分析、制作、播报）串成一句。",
    argumentSparks: ["collected -> analysed -> prepared -> broadcast to the public。"],
  },
  {
    id: "t1-21",
    sourceLabel: "小作文 #21 · 线图",
    taskType: "Task 1",
    category: "动态图表",
    titleZh: "21. 美加墨三国互联网普及率 (1999–2009)",
    promptEn:
      "The line graph compares the percentage of people in three countries who used the Internet between 1999 and 2009.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The line graph compares the percentage of people in three countries who used the Internet between 1999 and 2009.", role: "topic" },
          { text: " It is clear that the proportion of the population who used the Internet increased in each country over the period shown. Overall, a much larger percentage of Canadians and Americans had access to the Internet in comparison with Mexicans, and Canada experienced the fastest growth.", role: "overview" },
        ],
      },
      {
        heading: "关键年份节点",
        segments: [
          { text: "In 1999, the proportion of people using the Internet in the USA was about 20%. The figures for Canada and Mexico were lower, at about 10% and 5% respectively.", role: "example" },
          { text: " In 2005, Internet usage in both the USA and Canada rose to around 70% of the population. By 2009, almost 100% of Canadians used the Internet, compared to about 80% of Americans and only 40% of Mexicans.", role: "contrast" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "had access to", zh: "能够使用/接入", tip: "科技普及率高频表达。" },
      { phrase: "experienced the fastest growth", zh: "经历了最快的增长", tip: "斜率最大那条线的标准描述。" },
    ],
    microPrompt: "练习写 2009 年终点的三国数据对比句（30 词）：Canada 100% vs USA 80% vs Mexico 40%。",
    argumentSparks: ["用 By 2009... compared to... and only... 一句写完三国终点。"],
  },
  {
    id: "t1-22",
    sourceLabel: "小作文 #22 · 变迁地图",
    taskType: "Task 1",
    category: "地图与流程",
    titleZh: "22. Chorleywood 村庄百年扩张史 (1868–1994)",
    promptEn: "The map shows the growth of a village called Chorleywood between 1868 and 1994.",
    paragraphs: [
      {
        heading: "开头 + Overview 总述",
        segments: [
          { text: "The map shows the growth of a village called Chorleywood between 1868 and 1994.", role: "topic" },
          { text: " It is clear that the village grew as the transport infrastructure was improved. Four periods of development are shown on the map, and each of the populated areas is near to the main roads, the railway or the motorway.", role: "overview" },
        ],
      },
      {
        heading: "四个时期扩展",
        segments: [
          { text: "From 1868 to 1883, Chorleywood covered a small area next to one of the main roads. The village grew along the main road to the south between 1883 and 1922, and in 1909 a railway line was built crossing this area from west to east.", role: "example" },
          { text: " The expansion of Chorleywood continued to the east and west alongside the railway line until 1970. At that time, a motorway was built to the east of the village, and from 1970 to 1994, further development took place around motorway intersections.", role: "logic" },
        ],
      },
    ],
    goldPhrases: [
      { phrase: "transport infrastructure", zh: "交通基础设施", tip: "城市地图题点睛总结词。" },
      { phrase: "motorway intersections", zh: "高速公路交叉口", tip: "地图常见地标词。" },
    ],
    microPrompt: "练习写地图题 Overview（35 词）：点明村庄是随着交通基建完善沿着公路、铁路和高速逐步扩张的。",
    argumentSparks: ["grew as the transport infrastructure was improved。"],
  },
];
