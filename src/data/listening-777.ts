// Extracted directly from the user's uploaded "777听力词汇_压缩版.pdf" (《雅思核心词汇21天速听速记·听力篇》)
export interface Listening777Day {
  day: number;
  scene: string;
  part: "生活场景 · Part 1/2" | "学术场景 · Part 3/4";
  desc: string;
  count: number;
}

export interface Listening777Word {
  id: string;
  day: number;
  word: string;
  alt?: string;
  meaning: string;
  subtopic?: string;
  tip?: string;
}

export const LISTENING_777_DAYS: Listening777Day[] = [
  {
    "day": 1,
    "scene": "参观游览（上）",
    "part": "生活场景 · Part 1/2",
    "desc": "旅游国家、景点、交通与票务",
    "count": 93
  },
  {
    "day": 2,
    "scene": "参观游览（下）",
    "part": "生活场景 · Part 1/2",
    "desc": "行程路线、装备与旅游服务",
    "count": 75
  },
  {
    "day": 3,
    "scene": "租房住宿（上）",
    "part": "生活场景 · Part 1/2",
    "desc": "房型、区域位置与设施",
    "count": 105
  },
  {
    "day": 4,
    "scene": "租房住宿（下）",
    "part": "生活场景 · Part 1/2",
    "desc": "家电家具、租金账单与饮食",
    "count": 60
  },
  {
    "day": 5,
    "scene": "求职申请",
    "part": "生活场景 · Part 1/2",
    "desc": "简历、面试、资质与薪资福利",
    "count": 48
  },
  {
    "day": 6,
    "scene": "运动健身",
    "part": "生活场景 · Part 1/2",
    "desc": "球类项目、健身房与器材",
    "count": 46
  },
  {
    "day": 7,
    "scene": "维修保险",
    "part": "生活场景 · Part 1/2",
    "desc": "故障报修、装修与理赔",
    "count": 71
  },
  {
    "day": 8,
    "scene": "看病医疗",
    "part": "生活场景 · Part 1/2",
    "desc": "症状、科室、药品与治疗",
    "count": 77
  },
  {
    "day": 9,
    "scene": "节日活动",
    "part": "生活场景 · Part 1/2",
    "desc": "庆典、展览、演出与场馆",
    "count": 74
  },
  {
    "day": 10,
    "scene": "饮食就餐",
    "part": "生活场景 · Part 1/2",
    "desc": "食材、点餐、饮品与营养",
    "count": 93
  },
  {
    "day": 11,
    "scene": "购物消费（上）",
    "part": "生活场景 · Part 1/2",
    "desc": "商品种类、材质与支付",
    "count": 51
  },
  {
    "day": 12,
    "scene": "购物消费（下）",
    "part": "生活场景 · Part 1/2",
    "desc": "退换货、促销折扣与物流",
    "count": 56
  },
  {
    "day": 13,
    "scene": "新生入学",
    "part": "学术场景 · Part 3/4",
    "desc": "校园建筑、学位与注册流程",
    "count": 68
  },
  {
    "day": 14,
    "scene": "选课登记",
    "part": "学术场景 · Part 3/4",
    "desc": "学科专业、课程形式与考核",
    "count": 101
  },
  {
    "day": 15,
    "scene": "图书馆",
    "part": "学术场景 · Part 3/4",
    "desc": "借阅、期刊目录与馆内设施",
    "count": 66
  },
  {
    "day": 16,
    "scene": "论文写作",
    "part": "学术场景 · Part 3/4",
    "desc": "研究方法、调研问卷与参考文献",
    "count": 74
  },
  {
    "day": 17,
    "scene": "生态与动物",
    "part": "学术场景 · Part 3/4",
    "desc": "物种、栖息地与生物习性",
    "count": 85
  },
  {
    "day": 18,
    "scene": "环境与资源",
    "part": "学术场景 · Part 3/4",
    "desc": "气候污染、回收与清洁能源",
    "count": 67
  },
  {
    "day": 19,
    "scene": "商业经济",
    "part": "学术场景 · Part 3/4",
    "desc": "企业运营、市场营销与财务",
    "count": 82
  },
  {
    "day": 20,
    "scene": "工业科技",
    "part": "学术场景 · Part 3/4",
    "desc": "制造工艺、材料与前沿技术",
    "count": 55
  },
  {
    "day": 21,
    "scene": "健康文化",
    "part": "学术场景 · Part 3/4",
    "desc": "心理睡眠、营养与文化社会",
    "count": 44
  }
];

export const LISTENING_777_WORDS: Listening777Word[] = [
  {
    "id": "d01-1",
    "day": 1,
    "word": "Asia",
    "meaning": "n.亚洲",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-2",
    "day": 1,
    "word": "Africa",
    "meaning": "n.非洲",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-3",
    "day": 1,
    "word": "Europe",
    "meaning": "n.欧洲",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-4",
    "day": 1,
    "word": "European",
    "meaning": "n.欧洲人adj欧洲（人）的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-5",
    "day": 1,
    "word": "Antarctica",
    "meaning": "n.南极洲",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-6",
    "day": 1,
    "word": "Antarctic",
    "meaning": "adi南极的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-7",
    "day": 1,
    "word": "America",
    "meaning": "n.美国",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-8",
    "day": 1,
    "word": "American",
    "meaning": "n.美国人adj.美国（人）的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-9",
    "day": 1,
    "word": "Australia",
    "meaning": "n.澳大利亚",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-10",
    "day": 1,
    "word": "Australian",
    "meaning": "n.澳大利亚人adj澳大利亚（人）的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-11",
    "day": 1,
    "word": "Britain",
    "meaning": "n.英国",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-12",
    "day": 1,
    "word": "British",
    "meaning": "n.英国人adj.英国（人）的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-13",
    "day": 1,
    "word": "Canada",
    "meaning": "n.加拿大",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-14",
    "day": 1,
    "word": "Canadian",
    "meaning": "n.加拿大人adj加拿大（人）的",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-15",
    "day": 1,
    "word": "France",
    "meaning": "n.法国",
    "subtopic": "国家城市"
  },
  {
    "id": "d01-16",
    "day": 1,
    "word": "French",
    "meaning": "法国人；法语adj法国（人）的",
    "subtopic": "国家城市",
    "tip": "注意区别France和French的发音和拼写"
  },
  {
    "id": "d01-17",
    "day": 1,
    "word": "Greece",
    "meaning": "n.希腊"
  },
  {
    "id": "d01-18",
    "day": 1,
    "word": "Roman",
    "meaning": "n.罗马人；古罗马语言adj罗马（人）的"
  },
  {
    "id": "d01-19",
    "day": 1,
    "word": "Scotland",
    "meaning": "n.苏格兰"
  },
  {
    "id": "d01-20",
    "day": 1,
    "word": "Scottish",
    "meaning": "n.苏格兰人；苏格兰语adj.苏格兰（人）的"
  },
  {
    "id": "d01-21",
    "day": 1,
    "word": "Germany",
    "meaning": "n.德国"
  },
  {
    "id": "d01-22",
    "day": 1,
    "word": "German",
    "meaning": "n.德国人；德语adj.德国（人）的"
  },
  {
    "id": "d01-23",
    "day": 1,
    "word": "Italy",
    "meaning": "n.意大利"
  },
  {
    "id": "d01-24",
    "day": 1,
    "word": "Italian",
    "meaning": "n.意大利人；意大利语adj意大利（人）的"
  },
  {
    "id": "d01-25",
    "day": 1,
    "word": "Japan",
    "meaning": "n.日本"
  },
  {
    "id": "d01-26",
    "day": 1,
    "word": "India",
    "meaning": "n.印度"
  },
  {
    "id": "d01-27",
    "day": 1,
    "word": "Indian",
    "meaning": "n.印度人adi印度（人）的"
  },
  {
    "id": "d01-28",
    "day": 1,
    "word": "Russia",
    "meaning": "n.俄罗斯"
  },
  {
    "id": "d01-29",
    "day": 1,
    "word": "Russian",
    "meaning": "n.俄罗斯人；俄罗斯语adi.俄罗斯（人）的"
  },
  {
    "id": "d01-30",
    "day": 1,
    "word": "Spain",
    "meaning": "n.西班牙",
    "tip": "注意Spain和Spanish的拼写区别。"
  },
  {
    "id": "d01-31",
    "day": 1,
    "word": "New Zealand",
    "meaning": "n.新西兰"
  },
  {
    "id": "d01-32",
    "day": 1,
    "word": "Switzerland",
    "meaning": "n.瑞士"
  },
  {
    "id": "d01-33",
    "day": 1,
    "word": "Sweden",
    "meaning": "n.瑞典"
  },
  {
    "id": "d01-34",
    "day": 1,
    "word": "Swedish",
    "meaning": "瑞典人，瑞典语adj.瑞典（人）的"
  },
  {
    "id": "d01-35",
    "day": 1,
    "word": "England",
    "meaning": "n.英格兰"
  },
  {
    "id": "d01-36",
    "day": 1,
    "word": "London",
    "meaning": "n.伦敦"
  },
  {
    "id": "d01-37",
    "day": 1,
    "word": "New South Wales",
    "meaning": "n.新南威尔士州（澳大利亚州名）"
  },
  {
    "id": "d01-38",
    "day": 1,
    "word": "Sydney",
    "meaning": "n.悉尼"
  },
  {
    "id": "d01-39",
    "day": 1,
    "word": "Queensland",
    "meaning": "n.昆士兰（澳大利亚州名）"
  },
  {
    "id": "d01-40",
    "day": 1,
    "word": "Melbourne",
    "meaning": "n.墨尔本",
    "tip": "澳大利亚全国分为六个州和两个领地六个州分别为：新南威尔士州（NSW；首府悉尼）昆士兰（QLD；首府布里斯班）南澳大利亚（SA；首府阿德莱德）塔斯马尼亚（TAS：首府霍巴特）维多利亚（VIC：首府墨尔本）和西澳大利亚（WA；首府珀斯）。两个领地分别为：澳大利亚首都领地（ACT；首府堪培拉）和北领地（NT：首府达尔文）。"
  },
  {
    "id": "d01-41",
    "day": 1,
    "word": "Portugal",
    "meaning": "n.葡萄牙"
  },
  {
    "id": "d01-42",
    "day": 1,
    "word": "Portuguese",
    "meaning": "葡萄牙人；葡萄牙语adj葡萄牙（人）的",
    "tip": "在个人信息题中，如果题干问country，答案应当填写国家名称，如Australia；如果题干问的是nationality或citizenship（国籍），则应填写形容词性的单词，如Australian"
  },
  {
    "id": "d01-43",
    "day": 1,
    "word": "tourist attraction",
    "meaning": "旅游景点",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-44",
    "day": 1,
    "word": "resort",
    "meaning": "n.度假胜地",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-45",
    "day": 1,
    "word": "landscape",
    "meaning": "n.风景",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-46",
    "day": 1,
    "word": "bridge",
    "meaning": "n.桥",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-47",
    "day": 1,
    "word": "river",
    "meaning": "n.河",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-48",
    "day": 1,
    "word": "riverside",
    "meaning": "n.河畔adj河畔的",
    "subtopic": "景点景观",
    "tip": "《剑桥雅思真题集6》Test3Section1中曾考查过RiversideRoad这个街道名称的拼写。"
  },
  {
    "id": "d01-49",
    "day": 1,
    "word": "sea",
    "meaning": "n.海洋",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-50",
    "day": 1,
    "word": "seaside",
    "meaning": "n.海边adj海边的",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-51",
    "day": 1,
    "word": "coast",
    "meaning": "n.海岸；沿海地区",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-52",
    "day": 1,
    "word": "coastal",
    "meaning": "adj. 沿海的",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-53",
    "day": 1,
    "word": "coastline",
    "meaning": "n.海岸线",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-54",
    "day": 1,
    "word": "forest",
    "meaning": "n.森林",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-55",
    "day": 1,
    "word": "rainforest",
    "meaning": "n.雨林",
    "subtopic": "景点景观"
  },
  {
    "id": "d01-56",
    "day": 1,
    "word": "mountain",
    "meaning": "n.山脉",
    "subtopic": "景点景观",
    "tip": "这个街道名称的拼写。"
  },
  {
    "id": "d01-57",
    "day": 1,
    "word": "island",
    "meaning": "n.岛屿"
  },
  {
    "id": "d01-58",
    "day": 1,
    "word": "lake",
    "meaning": "n.湖"
  },
  {
    "id": "d01-59",
    "day": 1,
    "word": "bay",
    "meaning": "n.海湾"
  },
  {
    "id": "d01-60",
    "day": 1,
    "word": "beach",
    "meaning": "n.海滩"
  },
  {
    "id": "d01-61",
    "day": 1,
    "word": "harbour",
    "meaning": "n.（英/美）港口，港湾",
    "alt": "harbor"
  },
  {
    "id": "d01-62",
    "day": 1,
    "word": "park",
    "meaning": "n.公园v.停放（汽车等）"
  },
  {
    "id": "d01-63",
    "day": 1,
    "word": "farm",
    "meaning": "n.农场v种（田）；养殖"
  },
  {
    "id": "d01-64",
    "day": 1,
    "word": "farmer",
    "meaning": "n.农民"
  },
  {
    "id": "d01-65",
    "day": 1,
    "word": "farming",
    "meaning": "n.农业"
  },
  {
    "id": "d01-66",
    "day": 1,
    "word": "picnic",
    "meaning": "v. 野餐",
    "alt": "piknik"
  },
  {
    "id": "d01-67",
    "day": 1,
    "word": "castle",
    "meaning": "n.城堡",
    "tip": "注意castle的发音，其中字母t不发音。"
  },
  {
    "id": "d01-68",
    "day": 1,
    "word": "temple",
    "meaning": "n.庙宇"
  },
  {
    "id": "d01-69",
    "day": 1,
    "word": "tower",
    "meaning": "n.塔",
    "tip": "在《剑桥雅思真题集4》Test1Section1中曾考查过TowerofLondon这个景点名称的拼写。"
  },
  {
    "id": "d01-70",
    "day": 1,
    "word": "cliff",
    "meaning": "n.悬崖"
  },
  {
    "id": "d01-71",
    "day": 1,
    "word": "church",
    "meaning": "n.教堂"
  },
  {
    "id": "d01-72",
    "day": 1,
    "word": "cathedral",
    "meaning": "n.大教堂"
  },
  {
    "id": "d01-73",
    "day": 1,
    "word": "exhibition",
    "meaning": "n.展览"
  },
  {
    "id": "d01-74",
    "day": 1,
    "word": "exhibit",
    "meaning": "展出，展览n.展览品",
    "tip": "注意exhibition的发音，其中字母h不发音。"
  },
  {
    "id": "d01-75",
    "day": 1,
    "word": "theatre",
    "meaning": "n.（英/美）剧院",
    "alt": "theater"
  },
  {
    "id": "d01-76",
    "day": 1,
    "word": "cave",
    "meaning": "n.洞穴；窑洞"
  },
  {
    "id": "d01-77",
    "day": 1,
    "word": "desert",
    "meaning": "di'z3:t/v.抛弃",
    "alt": "dez at",
    "tip": "注意跟dessert（/diz3:t/n.甜点）的发音和拼写进行区分。"
  },
  {
    "id": "d01-78",
    "day": 1,
    "word": "gallery",
    "meaning": "n.画廊；走廊"
  },
  {
    "id": "d01-79",
    "day": 1,
    "word": "museum",
    "meaning": "n.博物馆",
    "tip": "《剑桥雅思真题集4》Test1Section1中曾考查过AmericanMuseum这个景点名称的拼写。"
  },
  {
    "id": "d01-80",
    "day": 1,
    "word": "palace",
    "meaning": "n.宫殿"
  },
  {
    "id": "d01-81",
    "day": 1,
    "word": "waterfall",
    "meaning": "n.瀑布",
    "tip": "注意waterfall的拼写，不要写成waterfull。"
  },
  {
    "id": "d01-82",
    "day": 1,
    "word": "wetland",
    "meaning": "n.湿地；沼泽地"
  },
  {
    "id": "d01-83",
    "day": 1,
    "word": "spring",
    "meaning": "n.泉水；春天"
  },
  {
    "id": "d01-84",
    "day": 1,
    "word": "aquarium",
    "meaning": "n.水族馆"
  },
  {
    "id": "d01-85",
    "day": 1,
    "word": "campsite",
    "meaning": "n.露营地"
  },
  {
    "id": "d01-86",
    "day": 1,
    "word": "camp",
    "meaning": "u.露营"
  },
  {
    "id": "d01-87",
    "day": 1,
    "word": "sunset",
    "meaning": "n.日落"
  },
  {
    "id": "d01-88",
    "day": 1,
    "word": "sunrise",
    "meaning": "n.日出"
  },
  {
    "id": "d01-89",
    "day": 1,
    "word": "bookshop",
    "meaning": "n.（英）书店"
  },
  {
    "id": "d01-90",
    "day": 1,
    "word": "bookstore",
    "meaning": "n.（美）书店"
  },
  {
    "id": "d01-91",
    "day": 1,
    "word": "sculpture",
    "meaning": "n.雕塑"
  },
  {
    "id": "d01-92",
    "day": 1,
    "word": "statue",
    "meaning": "n.雕像"
  },
  {
    "id": "d01-93",
    "day": 1,
    "word": "souvenir",
    "meaning": "n.纪念品"
  },
  {
    "id": "d02-94",
    "day": 2,
    "word": "reserve",
    "meaning": "v. 预定；保留",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-95",
    "day": 2,
    "word": "book",
    "meaning": "v. 预定n.书籍",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-96",
    "day": 2,
    "word": "reservation",
    "meaning": "预定；保留",
    "subtopic": "交通工具",
    "tip": "book和reserve是雅思听力选择题中考查的一对高频替换词。"
  },
  {
    "id": "d02-97",
    "day": 2,
    "word": "in advance",
    "meaning": "提前",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-98",
    "day": 2,
    "word": "bicycle",
    "meaning": "n.自行车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-99",
    "day": 2,
    "word": "bike",
    "meaning": "n.自行车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-100",
    "day": 2,
    "word": "bus",
    "meaning": "n.公共汽车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-101",
    "day": 2,
    "word": "minibus",
    "meaning": "n.小型公共汽车",
    "subtopic": "交通工具",
    "tip": "注意minibus是一个合成词。"
  },
  {
    "id": "d02-102",
    "day": 2,
    "word": "taxi",
    "meaning": "n.（英）出租车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-103",
    "day": 2,
    "word": "cab",
    "meaning": "n.（美）出租车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-104",
    "day": 2,
    "word": "car",
    "meaning": "n.汽车",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-105",
    "day": 2,
    "word": "tyre",
    "meaning": "n.（英/美）轮胎",
    "alt": "tire",
    "subtopic": "交通工具"
  },
  {
    "id": "d02-106",
    "day": 2,
    "word": "cable car",
    "meaning": "缆车"
  },
  {
    "id": "d02-107",
    "day": 2,
    "word": "coach",
    "meaning": "n.长途汽车；大巴"
  },
  {
    "id": "d02-108",
    "day": 2,
    "word": "motorbike",
    "meaning": "n.摩托车"
  },
  {
    "id": "d02-109",
    "day": 2,
    "word": "motorcycle",
    "meaning": "n.摩托车"
  },
  {
    "id": "d02-110",
    "day": 2,
    "word": "van",
    "meaning": "n.（厢式）货车"
  },
  {
    "id": "d02-111",
    "day": 2,
    "word": "minivan",
    "meaning": "n.小面包车"
  },
  {
    "id": "d02-112",
    "day": 2,
    "word": "caravan",
    "meaning": "n.（英）房车"
  },
  {
    "id": "d02-113",
    "day": 2,
    "word": "shuttle",
    "meaning": "n.短程穿梭航班或班车"
  },
  {
    "id": "d02-114",
    "day": 2,
    "word": "underground",
    "meaning": "n.（英）地铁"
  },
  {
    "id": "d02-115",
    "day": 2,
    "word": "subway",
    "meaning": "n.（美）地铁"
  },
  {
    "id": "d02-116",
    "day": 2,
    "word": "metro",
    "meaning": "（尤指巴黎）地铁"
  },
  {
    "id": "d02-117",
    "day": 2,
    "word": "tube",
    "meaning": "n.（尤指伦敦）地铁"
  },
  {
    "id": "d02-118",
    "day": 2,
    "word": "train",
    "meaning": "n.火车"
  },
  {
    "id": "d02-119",
    "day": 2,
    "word": "railway",
    "meaning": "n.铁路"
  },
  {
    "id": "d02-120",
    "day": 2,
    "word": "aeroplane",
    "meaning": "n.（英）飞机"
  },
  {
    "id": "d02-121",
    "day": 2,
    "word": "airplane",
    "meaning": "n.（美）飞机"
  },
  {
    "id": "d02-122",
    "day": 2,
    "word": "plane",
    "meaning": "n.飞机"
  },
  {
    "id": "d02-123",
    "day": 2,
    "word": "flight",
    "meaning": "n.航班"
  },
  {
    "id": "d02-124",
    "day": 2,
    "word": "helicopter",
    "meaning": "n.直升飞机"
  },
  {
    "id": "d02-125",
    "day": 2,
    "word": "boat",
    "meaning": "n.小船，小舟"
  },
  {
    "id": "d02-126",
    "day": 2,
    "word": "ship",
    "meaning": "n.大船；海轮"
  },
  {
    "id": "d02-127",
    "day": 2,
    "word": "shipping",
    "meaning": "n.船运",
    "tip": "注意shipping的拼写，需双写p。"
  },
  {
    "id": "d02-128",
    "day": 2,
    "word": "ferry",
    "meaning": "n.渡船"
  },
  {
    "id": "d02-129",
    "day": 2,
    "word": "camel",
    "meaning": "n.骆驼"
  },
  {
    "id": "d02-130",
    "day": 2,
    "word": "horse",
    "meaning": "n.马"
  },
  {
    "id": "d02-131",
    "day": 2,
    "word": "passport",
    "meaning": "n.护照",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-132",
    "day": 2,
    "word": "visa",
    "meaning": "n.签证",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-133",
    "day": 2,
    "word": "expire",
    "meaning": "（正式文件）到期",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-134",
    "day": 2,
    "word": "map",
    "meaning": "n.地图",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-135",
    "day": 2,
    "word": "compass",
    "meaning": "n.指南针",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-136",
    "day": 2,
    "word": "camera",
    "meaning": "n.照相机",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-137",
    "day": 2,
    "word": "towel",
    "meaning": "n.毛巾",
    "subtopic": "携带物品",
    "tip": "注意towel和tower（/taua（r）/n.塔）的发音区别，考试时可根据具体的场景来判断填写哪个词。"
  },
  {
    "id": "d02-138",
    "day": 2,
    "word": "umbrella",
    "meaning": "n.雨伞",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-139",
    "day": 2,
    "word": "raincoat",
    "meaning": "n.雨衣",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-140",
    "day": 2,
    "word": "rainwear",
    "meaning": "n.雨衣",
    "subtopic": "携带物品"
  },
  {
    "id": "d02-141",
    "day": 2,
    "word": "life jacket",
    "meaning": "救生衣"
  },
  {
    "id": "d02-142",
    "day": 2,
    "word": "sunhat",
    "meaning": "遮阳帽"
  },
  {
    "id": "d02-143",
    "day": 2,
    "word": "suncream",
    "meaning": "防晒霜",
    "alt": "sun cream"
  },
  {
    "id": "d02-144",
    "day": 2,
    "word": "sunblock",
    "meaning": "n.防晒霜"
  },
  {
    "id": "d02-145",
    "day": 2,
    "word": "sunglasses",
    "meaning": "n.(p/.)太阳镜",
    "tip": "注意跟sandglass（/saendgla:s/n.沙漏）进行区分。"
  },
  {
    "id": "d02-146",
    "day": 2,
    "word": "helmet",
    "meaning": "n.头盛"
  },
  {
    "id": "d02-147",
    "day": 2,
    "word": "headpiece",
    "meaning": "n.头"
  },
  {
    "id": "d02-148",
    "day": 2,
    "word": "boots",
    "meaning": "n.(pl.）靴子"
  },
  {
    "id": "d02-149",
    "day": 2,
    "word": "rope",
    "meaning": "n.绳，绳索"
  },
  {
    "id": "d02-150",
    "day": 2,
    "word": "battery",
    "meaning": "n.电池"
  },
  {
    "id": "d02-151",
    "day": 2,
    "word": "medicine",
    "meaning": "n.药物"
  },
  {
    "id": "d02-152",
    "day": 2,
    "word": "advertisement",
    "meaning": "n.广告（简写ad/advert)",
    "subtopic": "信息来源"
  },
  {
    "id": "d02-153",
    "day": 2,
    "word": "television",
    "meaning": "n.电视；电视机（简写TV）",
    "subtopic": "信息来源"
  },
  {
    "id": "d02-154",
    "day": 2,
    "word": "booklet",
    "meaning": "n.小册子",
    "subtopic": "信息来源"
  },
  {
    "id": "d02-155",
    "day": 2,
    "word": "leaflet",
    "meaning": "n.传单，小册子",
    "subtopic": "信息来源"
  },
  {
    "id": "d02-156",
    "day": 2,
    "word": "pamphlet",
    "meaning": "n.小册子"
  },
  {
    "id": "d02-157",
    "day": 2,
    "word": "brochure",
    "meaning": "n.小册子"
  },
  {
    "id": "d02-158",
    "day": 2,
    "word": "guidebook",
    "meaning": "n.旅行指南，旅游手册"
  },
  {
    "id": "d02-159",
    "day": 2,
    "word": "magazine",
    "meaning": "n.杂志"
  },
  {
    "id": "d02-160",
    "day": 2,
    "word": "newspaper",
    "meaning": "n.报纸"
  },
  {
    "id": "d02-161",
    "day": 2,
    "word": "newsletter",
    "meaning": "n.通讯，简报"
  },
  {
    "id": "d02-162",
    "day": 2,
    "word": "noticeboard",
    "meaning": "布告栏"
  },
  {
    "id": "d02-163",
    "day": 2,
    "word": "internet",
    "meaning": "n.因特网"
  },
  {
    "id": "d02-164",
    "day": 2,
    "word": "website",
    "meaning": "n.网站"
  },
  {
    "id": "d02-165",
    "day": 2,
    "word": "online",
    "meaning": "adi在线的，联网的"
  },
  {
    "id": "d02-166",
    "day": 2,
    "word": "radio",
    "meaning": "n.收音机"
  },
  {
    "id": "d02-167",
    "day": 2,
    "word": "friend",
    "meaning": "n.朋友"
  },
  {
    "id": "d02-168",
    "day": 2,
    "word": "neighbour",
    "meaning": "n.（英/美）邻居",
    "alt": "neighbor"
  },
  {
    "id": "d03-169",
    "day": 3,
    "word": "accommodation",
    "meaning": "n.住宿",
    "subtopic": "位置类型",
    "tip": "注意该词的拼写，需要双写c和m。"
  },
  {
    "id": "d03-170",
    "day": 3,
    "word": "address",
    "meaning": "n.地址",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-171",
    "day": 3,
    "word": "avenue",
    "meaning": "n.大道",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-172",
    "day": 3,
    "word": "lane",
    "meaning": "n.小巷",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-173",
    "day": 3,
    "word": "road",
    "meaning": "n.道路",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-174",
    "day": 3,
    "word": "street",
    "meaning": "n.街道",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-175",
    "day": 3,
    "word": "drive",
    "meaning": "n.道（用于路名）开车",
    "subtopic": "位置类型",
    "tip": "在个人信息address的考查中，road/street/avenue/lane/drive是剑桥真题和历年听力机经中常出现的表示道路的词汇。"
  },
  {
    "id": "d03-176",
    "day": 3,
    "word": "block",
    "meaning": "n.街区",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-177",
    "day": 3,
    "word": "location",
    "meaning": "n.位置",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-178",
    "day": 3,
    "word": "place",
    "meaning": "n.地点",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-179",
    "day": 3,
    "word": "site",
    "meaning": "n.地点",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-180",
    "day": 3,
    "word": "venue",
    "meaning": "n.地点",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-181",
    "day": 3,
    "word": "city centre",
    "meaning": "市中心",
    "alt": "center",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-182",
    "day": 3,
    "word": "downtown",
    "meaning": "n.市中心",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-183",
    "day": 3,
    "word": "central",
    "meaning": "adi中心的",
    "subtopic": "位置类型"
  },
  {
    "id": "d03-184",
    "day": 3,
    "word": "urban",
    "meaning": "adj. 城市的"
  },
  {
    "id": "d03-185",
    "day": 3,
    "word": "suburb",
    "meaning": "n.郊区"
  },
  {
    "id": "d03-186",
    "day": 3,
    "word": "outskirts",
    "meaning": "n.(p/.）郊区"
  },
  {
    "id": "d03-187",
    "day": 3,
    "word": "suburban",
    "meaning": "adj. 郊区的"
  },
  {
    "id": "d03-188",
    "day": 3,
    "word": "rural",
    "meaning": "adj. 乡村的"
  },
  {
    "id": "d03-189",
    "day": 3,
    "word": "countryside",
    "meaning": "n.农村"
  },
  {
    "id": "d03-190",
    "day": 3,
    "word": "flat",
    "meaning": "n.（英）公寓"
  },
  {
    "id": "d03-191",
    "day": 3,
    "word": "apartment",
    "meaning": "n.（美）公寓"
  },
  {
    "id": "d03-192",
    "day": 3,
    "word": "studio apartment",
    "meaning": "单身公寓",
    "tip": "studioapartment指集厨房、客厅、卧室为一间的住宿方式，一般只有浴室是独立的。"
  },
  {
    "id": "d03-193",
    "day": 3,
    "word": "bedsit",
    "meaning": "n.起居室兼卧室"
  },
  {
    "id": "d03-194",
    "day": 3,
    "word": "hall of residence",
    "meaning": "学生宿舍楼"
  },
  {
    "id": "d03-195",
    "day": 3,
    "word": "hall",
    "meaning": "n.（英）学生宿舍"
  },
  {
    "id": "d03-196",
    "day": 3,
    "word": "dormitory",
    "meaning": "n.寝室（简写dorm）"
  },
  {
    "id": "d03-197",
    "day": 3,
    "word": "host family",
    "meaning": "寄宿家庭"
  },
  {
    "id": "d03-198",
    "day": 3,
    "word": "homestay",
    "meaning": "n.寄宿家庭"
  },
  {
    "id": "d03-199",
    "day": 3,
    "word": "en-suite",
    "meaning": "n.套房",
    "tip": "en-suite是指带有浴室的卧室。"
  },
  {
    "id": "d03-200",
    "day": 3,
    "word": "hotel",
    "meaning": "n.宾馆，酒店"
  },
  {
    "id": "d03-201",
    "day": 3,
    "word": "motel",
    "meaning": "n.汽车旅馆",
    "tip": "motel主要是为驾车旅行的人提供方便住宿，一般设在高速路边或比较偏僻的公路旁边，价格会比hotel便宜一些。"
  },
  {
    "id": "d03-202",
    "day": 3,
    "word": "hostel",
    "meaning": "n.青年旅社",
    "tip": "hostel是背包旅行者喜欢的一种住宿方式，一般按照床位收费，所以是一种最便宜的住宿方式。"
  },
  {
    "id": "d03-203",
    "day": 3,
    "word": "cottage",
    "meaning": "n.小屋，村舍"
  },
  {
    "id": "d03-204",
    "day": 3,
    "word": "cabin",
    "meaning": "n.小木屋"
  },
  {
    "id": "d03-205",
    "day": 3,
    "word": "hut",
    "meaning": "n.小屋"
  },
  {
    "id": "d03-206",
    "day": 3,
    "word": "lodge",
    "meaning": "n.山间小屋"
  },
  {
    "id": "d03-207",
    "day": 3,
    "word": "tent",
    "meaning": "n.帐篷"
  },
  {
    "id": "d03-208",
    "day": 3,
    "word": "facility",
    "meaning": "n.设备",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-209",
    "day": 3,
    "word": "equipment",
    "meaning": "n.设备",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-210",
    "day": 3,
    "word": "decoration",
    "meaning": "n.（室内）装饰",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-211",
    "day": 3,
    "word": "kitchen",
    "meaning": "n.厨房",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-212",
    "day": 3,
    "word": "dining room",
    "meaning": "饭厅，餐厅",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-213",
    "day": 3,
    "word": "dine",
    "meaning": "进餐",
    "subtopic": "设备设施"
  },
  {
    "id": "d03-214",
    "day": 3,
    "word": "dinner",
    "meaning": "n.晚餐",
    "subtopic": "设备设施",
    "tip": "注意区分dining和dinner的拼写—n是否双写。"
  },
  {
    "id": "d03-215",
    "day": 3,
    "word": "balcony",
    "meaning": "n.阳台"
  },
  {
    "id": "d03-216",
    "day": 3,
    "word": "bathroom",
    "meaning": "n.浴室；卫生间"
  },
  {
    "id": "d03-217",
    "day": 3,
    "word": "bath",
    "meaning": "n.沐浴"
  },
  {
    "id": "d03-218",
    "day": 3,
    "word": "shower",
    "meaning": "n.淋浴"
  },
  {
    "id": "d03-219",
    "day": 3,
    "word": "bedroom",
    "meaning": "n.卧室"
  },
  {
    "id": "d03-220",
    "day": 3,
    "word": "garage",
    "meaning": "n.车库"
  },
  {
    "id": "d03-221",
    "day": 3,
    "word": "garden",
    "meaning": "n.花园"
  },
  {
    "id": "d03-222",
    "day": 3,
    "word": "yard",
    "meaning": "n.院子"
  },
  {
    "id": "d03-223",
    "day": 3,
    "word": "study",
    "meaning": "n.书房"
  },
  {
    "id": "d03-224",
    "day": 3,
    "word": "cloakroom",
    "meaning": "n.衣帽间；衣帽寄存处"
  },
  {
    "id": "d03-225",
    "day": 3,
    "word": "basement",
    "meaning": "n.地下室"
  },
  {
    "id": "d03-226",
    "day": 3,
    "word": "laundry room",
    "meaning": "洗衣房"
  },
  {
    "id": "d03-227",
    "day": 3,
    "word": "swimming pool",
    "meaning": "游泳池"
  },
  {
    "id": "d03-228",
    "day": 3,
    "word": "storeroom",
    "meaning": "n.储藏室"
  },
  {
    "id": "d03-229",
    "day": 3,
    "word": "storehouse",
    "meaning": "n.仓库，栈房"
  },
  {
    "id": "d03-230",
    "day": 3,
    "word": "warehouse",
    "meaning": "n.仓库，货栈"
  },
  {
    "id": "d03-231",
    "day": 3,
    "word": "store",
    "meaning": "n.商店.储藏"
  },
  {
    "id": "d03-232",
    "day": 3,
    "word": "single room",
    "meaning": "单人间"
  },
  {
    "id": "d03-233",
    "day": 3,
    "word": "double room",
    "meaning": "带一张双人床的房间"
  },
  {
    "id": "d03-234",
    "day": 3,
    "word": "shared room",
    "meaning": "合住房间"
  },
  {
    "id": "d04-235",
    "day": 4,
    "word": "furniture",
    "meaning": "n.家具",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-236",
    "day": 4,
    "word": "furnished",
    "meaning": "adj. 配有家具的",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-237",
    "day": 4,
    "word": "unfurnished",
    "meaning": "adj. 无家具设备的",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-238",
    "day": 4,
    "word": "carpet",
    "meaning": "n.地毯",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-239",
    "day": 4,
    "word": "rug",
    "meaning": "n.小地毯",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-240",
    "day": 4,
    "word": "mat",
    "meaning": "n.地垫；小垫子",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-241",
    "day": 4,
    "word": "armchair",
    "meaning": "n.扶手椅",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-242",
    "day": 4,
    "word": "sofa",
    "meaning": "n.沙发",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-243",
    "day": 4,
    "word": "cushion",
    "meaning": "n.垫子，靠垫",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-244",
    "day": 4,
    "word": "mattress",
    "meaning": "n.床垫",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-245",
    "day": 4,
    "word": "bedsheet",
    "meaning": "床单",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-246",
    "day": 4,
    "word": "blanket",
    "meaning": "n.毛毯，毯子",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-247",
    "day": 4,
    "word": "mirror",
    "meaning": "n.镜子",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-248",
    "day": 4,
    "word": "curtain",
    "meaning": "n.窗帘",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-249",
    "day": 4,
    "word": "cabinet",
    "meaning": "n.橱柜",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-250",
    "day": 4,
    "word": "cupboard",
    "meaning": "n.橱柜",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-251",
    "day": 4,
    "word": "drawer",
    "meaning": "n.抽屉",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-252",
    "day": 4,
    "word": "fireplace",
    "meaning": "n.壁炉",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-253",
    "day": 4,
    "word": "television",
    "meaning": "n.电视机（简写TV）",
    "subtopic": "家具家电"
  },
  {
    "id": "d04-254",
    "day": 4,
    "word": "washing machine",
    "meaning": "洗衣机"
  },
  {
    "id": "d04-255",
    "day": 4,
    "word": "dishwasher",
    "meaning": "n.洗碗机"
  },
  {
    "id": "d04-256",
    "day": 4,
    "word": "hairdryer",
    "meaning": "n.吹风机",
    "alt": "hairdrier"
  },
  {
    "id": "d04-257",
    "day": 4,
    "word": "fridge",
    "meaning": "n.冰箱（全称refrigerator）"
  },
  {
    "id": "d04-258",
    "day": 4,
    "word": "freezer",
    "meaning": "n.冷藏箱，冷冻柜"
  },
  {
    "id": "d04-259",
    "day": 4,
    "word": "freeze",
    "meaning": "（使）结冰"
  },
  {
    "id": "d04-260",
    "day": 4,
    "word": "air-conditioner",
    "meaning": "n.空调机"
  },
  {
    "id": "d04-261",
    "day": 4,
    "word": "air-conditioning",
    "meaning": "n.空调系统"
  },
  {
    "id": "d04-262",
    "day": 4,
    "word": "microwave oven",
    "meaning": "微波炉"
  },
  {
    "id": "d04-263",
    "day": 4,
    "word": "oven",
    "meaning": "n.烤炉",
    "tip": "微波炉也可直接说microwave，其中micro-是前缀，表示“微小的”，wave表示“波浪”，可结合进行记忆。"
  },
  {
    "id": "d04-264",
    "day": 4,
    "word": "toaster",
    "meaning": "n.烤面包机"
  },
  {
    "id": "d04-265",
    "day": 4,
    "word": "toast",
    "meaning": "烤面包"
  },
  {
    "id": "d04-266",
    "day": 4,
    "word": "water heater",
    "meaning": "热水器"
  },
  {
    "id": "d04-267",
    "day": 4,
    "word": "heating",
    "meaning": "暖气"
  },
  {
    "id": "d04-268",
    "day": 4,
    "word": "fan",
    "meaning": "n.风扇"
  },
  {
    "id": "d04-269",
    "day": 4,
    "word": "smoke alarm",
    "meaning": "烟雾警报器"
  },
  {
    "id": "d04-270",
    "day": 4,
    "word": "contract",
    "meaning": "n.合同",
    "subtopic": "租房费用"
  },
  {
    "id": "d04-271",
    "day": 4,
    "word": "rent",
    "meaning": "n.租金v出租",
    "subtopic": "租房费用"
  },
  {
    "id": "d04-272",
    "day": 4,
    "word": "deposit",
    "meaning": "n.押金",
    "subtopic": "租房费用",
    "tip": "一般收取一个月的租金作为押金，退租时如果房屋中的家具和设备完好无损，则会全额返还。"
  },
  {
    "id": "d04-273",
    "day": 4,
    "word": "bill",
    "meaning": "n.账单",
    "subtopic": "租房费用"
  },
  {
    "id": "d04-274",
    "day": 4,
    "word": "monthly",
    "meaning": "adv.每月的/每月一次",
    "alt": "m An eli",
    "subtopic": "租房费用"
  },
  {
    "id": "d04-275",
    "day": 4,
    "word": "weekly",
    "meaning": "adj/adv.每周的/每周一次",
    "subtopic": "租房费用"
  },
  {
    "id": "d04-276",
    "day": 4,
    "word": "annual",
    "meaning": "adi每年的",
    "subtopic": "租房费用",
    "tip": "在国外，租金一般是按每周收取的。"
  },
  {
    "id": "d04-277",
    "day": 4,
    "word": "special dietary requirements",
    "meaning": "特殊饮食要求",
    "subtopic": "其他要求"
  },
  {
    "id": "d04-278",
    "day": 4,
    "word": "vegetarian",
    "meaning": "n.素食主义者",
    "subtopic": "其他要求"
  },
  {
    "id": "d04-279",
    "day": 4,
    "word": "vegan",
    "meaning": "n.严格的素食主义者",
    "subtopic": "其他要求",
    "tip": "一般vegetarian不吃肉，但不排斥蛋类和奶制品；而vegan除了肉类不吃外，也不吃任何的蛋类和奶制品。"
  },
  {
    "id": "d04-280",
    "day": 4,
    "word": "allergy",
    "meaning": "n.过敏",
    "subtopic": "其他要求"
  },
  {
    "id": "d04-281",
    "day": 4,
    "word": "allergic",
    "meaning": "adj. 对...过敏",
    "subtopic": "其他要求",
    "tip": "考试中常会考到的过敏源为seafood、egg、nuts、peanuts、milk等。"
  },
  {
    "id": "d04-282",
    "day": 4,
    "word": "no red meat",
    "meaning": "不吃红肉（如牛肉、羊肉）",
    "subtopic": "其他要求"
  },
  {
    "id": "d04-283",
    "day": 4,
    "word": "cater",
    "meaning": "v. 为..提供饮食",
    "subtopic": "其他要求"
  },
  {
    "id": "d04-284",
    "day": 4,
    "word": "full board",
    "meaning": "全食宿",
    "subtopic": "其他要求",
    "tip": "fullboard指学校提供三餐：halfboard指学校只提供早餐和晚餐。"
  },
  {
    "id": "d04-285",
    "day": 4,
    "word": "quiet",
    "meaning": "adi安静的"
  },
  {
    "id": "d04-286",
    "day": 4,
    "word": "elderly",
    "meaning": "adi年老的"
  },
  {
    "id": "d04-287",
    "day": 4,
    "word": "older",
    "meaning": "adj.年长的"
  },
  {
    "id": "d04-288",
    "day": 4,
    "word": "senior",
    "meaning": "adj.年长的"
  },
  {
    "id": "d04-289",
    "day": 4,
    "word": "mature",
    "meaning": "adj.成熟的"
  },
  {
    "id": "d04-290",
    "day": 4,
    "word": "maturity",
    "meaning": "n.成熟"
  },
  {
    "id": "d04-291",
    "day": 4,
    "word": "friendly",
    "meaning": "adj. 友好的"
  },
  {
    "id": "d04-292",
    "day": 4,
    "word": "social",
    "meaning": "adj. 社交的；社会的"
  },
  {
    "id": "d04-293",
    "day": 4,
    "word": "non-smoking",
    "meaning": "adj.禁止吸烟的"
  },
  {
    "id": "d04-294",
    "day": 4,
    "word": "shared area",
    "meaning": "公共休息区"
  },
  {
    "id": "d03-295",
    "day": 3,
    "word": "application",
    "meaning": "n.申请；应用",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-296",
    "day": 3,
    "word": "apply",
    "meaning": "申请，请求",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-297",
    "day": 3,
    "word": "occupation",
    "meaning": "n.职业",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-298",
    "day": 3,
    "word": "vocation",
    "meaning": "n.职业；使命",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-299",
    "day": 3,
    "word": "department",
    "meaning": "n.部门",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-300",
    "day": 3,
    "word": "employee",
    "meaning": "n.雇员",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-301",
    "day": 3,
    "word": "staff",
    "meaning": "n.全体职员",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-302",
    "day": 3,
    "word": "employer",
    "meaning": "n.雇主",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-303",
    "day": 3,
    "word": "employ",
    "meaning": "雇佣",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-304",
    "day": 3,
    "word": "position",
    "meaning": "n.职位；位置",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-305",
    "day": 3,
    "word": "post",
    "meaning": "n.岗位；邮件",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-306",
    "day": 3,
    "word": "vacancy",
    "meaning": "n.（职位的）空缺",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-307",
    "day": 3,
    "word": "job",
    "meaning": "n.工作",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-308",
    "day": 3,
    "word": "work",
    "meaning": "n.工作",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-309",
    "day": 3,
    "word": "career",
    "meaning": "n.事业",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-310",
    "day": 3,
    "word": "full-time",
    "meaning": "adj/adv.全职的/全职地",
    "alt": "full time",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-311",
    "day": 3,
    "word": "part-time",
    "meaning": "adj./adu.兼职的/兼职地",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-312",
    "day": 3,
    "word": "casual",
    "meaning": "adj. 非正式的；临时的",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-313",
    "day": 3,
    "word": "recruit",
    "meaning": "v. 招聘",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-314",
    "day": 3,
    "word": "hire",
    "meaning": "u.雇用；租用",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-315",
    "day": 3,
    "word": "recruitment",
    "meaning": "n.招聘",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-316",
    "day": 3,
    "word": "interview",
    "meaning": "n.面试；采访",
    "subtopic": "申请职位"
  },
  {
    "id": "d03-317",
    "day": 3,
    "word": "interviewer",
    "meaning": "n.面试官；采访者"
  },
  {
    "id": "d03-318",
    "day": 3,
    "word": "accountant",
    "meaning": "n.会计师",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-319",
    "day": 3,
    "word": "account",
    "meaning": "n.账户",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-320",
    "day": 3,
    "word": "artist",
    "meaning": "n.艺术家",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-321",
    "day": 3,
    "word": "adviser",
    "meaning": "n.顾问；指导教师",
    "alt": "advisor",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-322",
    "day": 3,
    "word": "advise",
    "meaning": "建议",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-323",
    "day": 3,
    "word": "assistant",
    "meaning": "n.助手，助理",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-324",
    "day": 3,
    "word": "assist",
    "meaning": "援助",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-325",
    "day": 3,
    "word": "butler",
    "meaning": "n.男管家",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-326",
    "day": 3,
    "word": "chemist",
    "meaning": "n.药剂师；化学家",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-327",
    "day": 3,
    "word": "cook",
    "meaning": "n.厨师",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-328",
    "day": 3,
    "word": "chef",
    "meaning": "n.厨师",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-329",
    "day": 3,
    "word": "cooker",
    "meaning": "n.厨灶，炉具",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-330",
    "day": 3,
    "word": "cookery",
    "meaning": "n.烹饪术",
    "subtopic": "职业称谓",
    "tip": "chef是法语词，注意与chief的读音区别。"
  },
  {
    "id": "d03-331",
    "day": 3,
    "word": "cleaner",
    "meaning": "n.保洁员",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-332",
    "day": 3,
    "word": "consultant",
    "meaning": "n.咨询员",
    "subtopic": "职业称谓"
  },
  {
    "id": "d03-333",
    "day": 3,
    "word": "consult",
    "meaning": "咨询",
    "subtopic": "职业称谓"
  },
  {
    "id": "d05-334",
    "day": 5,
    "word": "dentist",
    "meaning": "n.牙科医生"
  },
  {
    "id": "d05-335",
    "day": 5,
    "word": "deputy",
    "meaning": "n.代理人adj副的"
  },
  {
    "id": "d05-336",
    "day": 5,
    "word": "doctor",
    "meaning": "n.医生"
  },
  {
    "id": "d05-337",
    "day": 5,
    "word": "designer",
    "meaning": "n.设计师"
  },
  {
    "id": "d05-338",
    "day": 5,
    "word": "design",
    "meaning": "设计；绘制"
  },
  {
    "id": "d05-339",
    "day": 5,
    "word": "director",
    "meaning": "n.董事"
  },
  {
    "id": "d05-340",
    "day": 5,
    "word": "engineer",
    "meaning": "n.工程师"
  },
  {
    "id": "d05-341",
    "day": 5,
    "word": "guidance",
    "meaning": "n.指导"
  },
  {
    "id": "d05-342",
    "day": 5,
    "word": "hairdresser",
    "meaning": "n.美发师"
  },
  {
    "id": "d05-343",
    "day": 5,
    "word": "journalist",
    "meaning": "n.新闻记者"
  },
  {
    "id": "d05-344",
    "day": 5,
    "word": "reporter",
    "meaning": "n.记者"
  },
  {
    "id": "d05-345",
    "day": 5,
    "word": "lawyer",
    "meaning": "n.律师"
  },
  {
    "id": "d05-346",
    "day": 5,
    "word": "leader",
    "meaning": "n.领导者"
  },
  {
    "id": "d05-347",
    "day": 5,
    "word": "lead",
    "meaning": "引导；指挥"
  },
  {
    "id": "d05-348",
    "day": 5,
    "word": "manager",
    "meaning": "n.经理"
  },
  {
    "id": "d05-349",
    "day": 5,
    "word": "manage",
    "meaning": "经营；使用"
  },
  {
    "id": "d05-350",
    "day": 5,
    "word": "management",
    "meaning": "n.管理"
  },
  {
    "id": "d05-351",
    "day": 5,
    "word": "programmer",
    "meaning": "n.程序员"
  },
  {
    "id": "d05-352",
    "day": 5,
    "word": "receptionist",
    "meaning": "n.接待员"
  },
  {
    "id": "d05-353",
    "day": 5,
    "word": "reception",
    "meaning": "n.接待处"
  },
  {
    "id": "d05-354",
    "day": 5,
    "word": "translator",
    "meaning": "n.翻译家"
  },
  {
    "id": "d05-355",
    "day": 5,
    "word": "supervisor",
    "meaning": "n.监督者"
  },
  {
    "id": "d05-356",
    "day": 5,
    "word": "reward",
    "meaning": "n.报酬奖赏",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-357",
    "day": 5,
    "word": "income",
    "meaning": "n.收入",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-358",
    "day": 5,
    "word": "earnings",
    "meaning": "n.收入",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-359",
    "day": 5,
    "word": "salary",
    "meaning": "n.薪水",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-360",
    "day": 5,
    "word": "wage",
    "meaning": "n.工资",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-361",
    "day": 5,
    "word": "annual",
    "meaning": "adj. 每年的",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-362",
    "day": 5,
    "word": "shift",
    "meaning": "n.轮班v改变",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-363",
    "day": 5,
    "word": "break",
    "meaning": "n.休息；破裂v打破",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-364",
    "day": 5,
    "word": "pension",
    "meaning": "n.退休金",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-365",
    "day": 5,
    "word": "benefit",
    "meaning": "n.救济金；益处",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-366",
    "day": 5,
    "word": "bonus",
    "meaning": "n.奖金红利",
    "subtopic": "福利待遇"
  },
  {
    "id": "d05-367",
    "day": 5,
    "word": "experienced",
    "meaning": "adj. 有经验的",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-368",
    "day": 5,
    "word": "experience",
    "meaning": "n.经验.亲身经历",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-369",
    "day": 5,
    "word": "hard-working",
    "meaning": "adj. 努力工作的",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-370",
    "day": 5,
    "word": "licence",
    "meaning": "n.许可证v特许",
    "alt": "license",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-371",
    "day": 5,
    "word": "driving licence",
    "meaning": "驾照",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-372",
    "day": 5,
    "word": "reference",
    "meaning": "n.推荐信；参考书；证明人",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-373",
    "day": 5,
    "word": "referee",
    "meaning": "n.证明人",
    "subtopic": "资质要求",
    "tip": "reference在Section1中出现大多为“推荐信”之意，在Section3中出现的referencematerial意为“参考资料”。"
  },
  {
    "id": "d05-374",
    "day": 5,
    "word": "Curriculum Vitae",
    "meaning": "n.简历（简写cV）",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-375",
    "day": 5,
    "word": "resume",
    "meaning": "n.简历",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-376",
    "day": 5,
    "word": "identification",
    "meaning": "n.身份证（简写ID）",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-377",
    "day": 5,
    "word": "professional",
    "meaning": "adj. 专业的n.专业人士",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-378",
    "day": 5,
    "word": "profession",
    "meaning": "n.职业；专业",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-379",
    "day": 5,
    "word": "attitude",
    "meaning": "n.态度",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-380",
    "day": 5,
    "word": "cooperation",
    "meaning": "n.合作",
    "subtopic": "资质要求"
  },
  {
    "id": "d05-381",
    "day": 5,
    "word": "cooperative",
    "meaning": "adj. 合作的；共同的",
    "subtopic": "资质要求",
    "tip": "在国外申请工作，尤其申请正式的全职工作时，通常会被要求提供推荐信（referenceletter），推荐信并不是由亲朋好友出具的，而是由导师（tutor）或以前的雇主（employer）经理（manager）提供，也只有这种推荐信才更具说服力。"
  },
  {
    "id": "d06-382",
    "day": 6,
    "word": "club",
    "meaning": "n.俱乐部",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-383",
    "day": 6,
    "word": "membership",
    "meaning": "n.会员资格",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-384",
    "day": 6,
    "word": "member",
    "meaning": "n.会员",
    "subtopic": "健身中心",
    "tip": "《剑桥雅思真题集》系列中出现过的会员类型有gold、silver、bronze、premiere等。"
  },
  {
    "id": "d06-385",
    "day": 6,
    "word": "assess",
    "meaning": "v.评定",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-386",
    "day": 6,
    "word": "evaluate",
    "meaning": "v. 评估",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-387",
    "day": 6,
    "word": "evaluation",
    "meaning": "n.评估",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-388",
    "day": 6,
    "word": "assessment",
    "meaning": "n.评估",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-389",
    "day": 6,
    "word": "fee",
    "meaning": "n.（加入组织或做某事付的）费",
    "subtopic": "健身中心",
    "tip": "考试中出现过的表示“费用”的词汇还有cost、expense、fare等。"
  },
  {
    "id": "d06-390",
    "day": 6,
    "word": "gym",
    "meaning": "n.体育馆；健身房",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-391",
    "day": 6,
    "word": "fitness centre",
    "meaning": "健身中心），健身房",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-392",
    "day": 6,
    "word": "peak",
    "meaning": "n.高峰达到高峰",
    "subtopic": "健身中心"
  },
  {
    "id": "d06-393",
    "day": 6,
    "word": "join",
    "meaning": "v.加入"
  },
  {
    "id": "d06-394",
    "day": 6,
    "word": "locker",
    "meaning": "n.寄物柜"
  },
  {
    "id": "d06-395",
    "day": 6,
    "word": "plan",
    "meaning": "n.计划v打算"
  },
  {
    "id": "d06-396",
    "day": 6,
    "word": "planner",
    "meaning": "n.计划者；策划人"
  },
  {
    "id": "d06-397",
    "day": 6,
    "word": "planning",
    "meaning": "n.规划"
  },
  {
    "id": "d06-398",
    "day": 6,
    "word": "playground",
    "meaning": "n.操场"
  },
  {
    "id": "d06-399",
    "day": 6,
    "word": "pool",
    "meaning": "n.泳池"
  },
  {
    "id": "d06-400",
    "day": 6,
    "word": "rule",
    "meaning": "n.规则v.统治"
  },
  {
    "id": "d06-401",
    "day": 6,
    "word": "safety",
    "meaning": "n.安全"
  },
  {
    "id": "d06-402",
    "day": 6,
    "word": "safe",
    "meaning": "adj.安全的"
  },
  {
    "id": "d06-403",
    "day": 6,
    "word": "equipment",
    "meaning": "n.器材"
  },
  {
    "id": "d06-404",
    "day": 6,
    "word": "well-equipped",
    "meaning": "adj. 设备很好的"
  },
  {
    "id": "d06-405",
    "day": 6,
    "word": "running machine",
    "meaning": "跑步机"
  },
  {
    "id": "d06-406",
    "day": 6,
    "word": "trainer",
    "meaning": "n.教练；运动鞋"
  },
  {
    "id": "d06-407",
    "day": 6,
    "word": "coach",
    "meaning": "n.教练.训练"
  },
  {
    "id": "d06-408",
    "day": 6,
    "word": "training",
    "meaning": "n.训练"
  },
  {
    "id": "d06-409",
    "day": 6,
    "word": "train",
    "meaning": "培训ln.火车"
  },
  {
    "id": "d06-410",
    "day": 6,
    "word": "ball",
    "meaning": "n.球",
    "subtopic": "运动类型"
  },
  {
    "id": "d06-411",
    "day": 6,
    "word": "organic",
    "meaning": "adj. 有机（体）的"
  },
  {
    "id": "d06-412",
    "day": 6,
    "word": "organ",
    "meaning": "n.器官"
  },
  {
    "id": "d06-413",
    "day": 6,
    "word": "outcome",
    "meaning": "n.结果；成果"
  },
  {
    "id": "d06-414",
    "day": 6,
    "word": "result",
    "meaning": "n.结果"
  },
  {
    "id": "d06-415",
    "day": 6,
    "word": "slim",
    "meaning": "adj.苗条的"
  },
  {
    "id": "d06-416",
    "day": 6,
    "word": "thin",
    "meaning": "adi瘦的"
  },
  {
    "id": "d06-417",
    "day": 6,
    "word": "regular",
    "meaning": "adj. 有规律的"
  },
  {
    "id": "d06-418",
    "day": 6,
    "word": "regularity",
    "meaning": "n.规贝性"
  },
  {
    "id": "d06-419",
    "day": 6,
    "word": "regulation",
    "meaning": "n.规则"
  },
  {
    "id": "d06-420",
    "day": 6,
    "word": "relax",
    "meaning": "v.放松"
  },
  {
    "id": "d06-421",
    "day": 6,
    "word": "relaxation",
    "meaning": "n.放松"
  },
  {
    "id": "d06-422",
    "day": 6,
    "word": "stress",
    "meaning": "n.压力"
  },
  {
    "id": "d06-423",
    "day": 6,
    "word": "pressure",
    "meaning": "n.压力"
  },
  {
    "id": "d06-424",
    "day": 6,
    "word": "strong",
    "meaning": "adj. 强壮的"
  },
  {
    "id": "d06-425",
    "day": 6,
    "word": "strength",
    "meaning": "n.力量；优点"
  },
  {
    "id": "d06-426",
    "day": 6,
    "word": "strengthen",
    "meaning": "加强；巩固"
  },
  {
    "id": "d06-427",
    "day": 6,
    "word": "weight",
    "meaning": "n.重量",
    "tip": "weight和wait读音一样，需要通过场景和搭配来判断是哪个词汇。"
  },
  {
    "id": "d07-428",
    "day": 7,
    "word": "broken",
    "meaning": "adj.破碎的",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-429",
    "day": 7,
    "word": "break",
    "meaning": "打破",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-430",
    "day": 7,
    "word": "accident",
    "meaning": "n.事故",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-431",
    "day": 7,
    "word": "complain",
    "meaning": "v.投诉；抱怨",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-432",
    "day": 7,
    "word": "condition",
    "meaning": "n.状态",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-433",
    "day": 7,
    "word": "contract",
    "meaning": "n.合同",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-434",
    "day": 7,
    "word": "damage",
    "meaning": "v.损害n.损害",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-435",
    "day": 7,
    "word": "danger",
    "meaning": "n.危险",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-436",
    "day": 7,
    "word": "dangerous",
    "meaning": "adj.危险的",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-437",
    "day": 7,
    "word": "delicate",
    "meaning": "adj. 易损的；纤弱的",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-438",
    "day": 7,
    "word": "destroy",
    "meaning": "v. 破坏",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-439",
    "day": 7,
    "word": "destruction",
    "meaning": "n.摧毁",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-440",
    "day": 7,
    "word": "fix",
    "meaning": "v. 修理；固定",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-441",
    "day": 7,
    "word": "fixed",
    "meaning": "adj.固定的",
    "subtopic": "险情描述"
  },
  {
    "id": "d07-442",
    "day": 7,
    "word": "intact",
    "meaning": "adj. 完好无损的",
    "subtopic": "险情描述",
    "tip": "《剑桥雅思真题集7》Test1Section4中考查过intact这个单词的拼写。"
  },
  {
    "id": "d07-443",
    "day": 7,
    "word": "insurance",
    "meaning": "n.保费"
  },
  {
    "id": "d07-444",
    "day": 7,
    "word": "policy",
    "meaning": "n.保险单；政策",
    "tip": "在保险场景中，大家经常听到的insurancepolicy意为“保险单”。"
  },
  {
    "id": "d07-445",
    "day": 7,
    "word": "claim",
    "meaning": "n.索赔v声称"
  },
  {
    "id": "d07-446",
    "day": 7,
    "word": "cover",
    "meaning": "v.覆盖n.封面"
  },
  {
    "id": "d07-447",
    "day": 7,
    "word": "smash",
    "meaning": "v.打碎",
    "tip": "《剑桥雅思真题集12》Test1Section2中考查过smashedplate。"
  },
  {
    "id": "d07-448",
    "day": 7,
    "word": "crack",
    "meaning": "v.破裂"
  },
  {
    "id": "d07-449",
    "day": 7,
    "word": "hole",
    "meaning": "n.洞"
  },
  {
    "id": "d07-450",
    "day": 7,
    "word": "split",
    "meaning": "v. 分裂"
  },
  {
    "id": "d07-451",
    "day": 7,
    "word": "documentation",
    "meaning": "n.记录"
  },
  {
    "id": "d07-452",
    "day": 7,
    "word": "document",
    "meaning": "n.文档"
  },
  {
    "id": "d07-453",
    "day": 7,
    "word": "documentary",
    "meaning": "n.纪录片"
  },
  {
    "id": "d07-454",
    "day": 7,
    "word": "item",
    "meaning": "n.物品；项目",
    "tip": "《剑桥雅思真题集9》Test3Section1有关旅行保险场景，考查过item这个单词的拼写。"
  },
  {
    "id": "d07-455",
    "day": 7,
    "word": "alteration",
    "meaning": "n.变更",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-456",
    "day": 7,
    "word": "alter",
    "meaning": "改变",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-457",
    "day": 7,
    "word": "brush",
    "meaning": "n.刷子",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-458",
    "day": 7,
    "word": "cable",
    "meaning": "n.电缆",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-459",
    "day": 7,
    "word": "check",
    "meaning": "v. 检查",
    "subtopic": "维修材料",
    "tip": "check可作名词，意为“支票”，这时也可拼写成cheque。"
  },
  {
    "id": "d07-460",
    "day": 7,
    "word": "decoration",
    "meaning": "n.装饰",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-461",
    "day": 7,
    "word": "decorate",
    "meaning": "装饰，装潢",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-462",
    "day": 7,
    "word": "insulation",
    "meaning": "n.绝缘",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-463",
    "day": 7,
    "word": "rebuild",
    "meaning": "v.重建",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-464",
    "day": 7,
    "word": "reconstruct",
    "meaning": "重建",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-465",
    "day": 7,
    "word": "recycle",
    "meaning": "v. 回收利用",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-466",
    "day": 7,
    "word": "repair",
    "meaning": "v./n.修理",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-467",
    "day": 7,
    "word": "maintenance",
    "meaning": "n.维修；保持",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-468",
    "day": 7,
    "word": "maintain",
    "meaning": "v. 维修；保留",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-469",
    "day": 7,
    "word": "replace",
    "meaning": "v. 替换",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-470",
    "day": 7,
    "word": "replacement",
    "meaning": "n.代替",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-471",
    "day": 7,
    "word": "paint",
    "meaning": "v. 涂色；绘画",
    "subtopic": "维修材料"
  },
  {
    "id": "d07-472",
    "day": 7,
    "word": "strip",
    "meaning": "v. 除去；剥去"
  },
  {
    "id": "d07-473",
    "day": 7,
    "word": "enhance",
    "meaning": "v.加强；提高"
  },
  {
    "id": "d07-474",
    "day": 7,
    "word": "enlarge",
    "meaning": "v.扩大"
  },
  {
    "id": "d07-475",
    "day": 7,
    "word": "refurbish",
    "meaning": "v. 翻新"
  },
  {
    "id": "d07-476",
    "day": 7,
    "word": "redecorate",
    "meaning": "重新装修"
  },
  {
    "id": "d07-477",
    "day": 7,
    "word": "renovate",
    "meaning": "翻新"
  },
  {
    "id": "d07-478",
    "day": 7,
    "word": "brick",
    "meaning": "n.砖头",
    "tip": "注意break（休息）brake（刹车）、brick（砖头）三个单词的发音非常类似，考试时可根据具体场景和搭配进行判断和区分。"
  },
  {
    "id": "d07-479",
    "day": 7,
    "word": "concrete",
    "meaning": "n.混凝士"
  },
  {
    "id": "d07-480",
    "day": 7,
    "word": "glass",
    "meaning": "n.玻璃"
  },
  {
    "id": "d07-481",
    "day": 7,
    "word": "glasses",
    "meaning": "n.(p/.）眼镜",
    "tip": "注意glass作“玻璃”之意时是不可数名词。安保措施"
  },
  {
    "id": "d07-482",
    "day": 7,
    "word": "safe",
    "meaning": "adj. 安全的n.保险箱"
  },
  {
    "id": "d07-483",
    "day": 7,
    "word": "safety",
    "meaning": "n.安全"
  },
  {
    "id": "d07-484",
    "day": 7,
    "word": "security",
    "meaning": "n.安全；担保"
  },
  {
    "id": "d07-485",
    "day": 7,
    "word": "guard",
    "meaning": "n.警卫；看守"
  },
  {
    "id": "d07-486",
    "day": 7,
    "word": "alarm",
    "meaning": "n.警报警告"
  },
  {
    "id": "d07-487",
    "day": 7,
    "word": "automatic",
    "meaning": "adj.自动的"
  },
  {
    "id": "d07-488",
    "day": 7,
    "word": "button",
    "meaning": "n.按钮"
  },
  {
    "id": "d07-489",
    "day": 7,
    "word": "fence",
    "meaning": "n.围墙；栅栏"
  },
  {
    "id": "d07-490",
    "day": 7,
    "word": "kit",
    "meaning": "n.装备；成套用品"
  },
  {
    "id": "d07-491",
    "day": 7,
    "word": "roof",
    "meaning": "n.屋顶，房顶"
  },
  {
    "id": "d07-492",
    "day": 7,
    "word": "window lock",
    "meaning": "窗锁"
  },
  {
    "id": "d07-493",
    "day": 7,
    "word": "self-locking",
    "meaning": "adj. 自动锁定的"
  },
  {
    "id": "d07-494",
    "day": 7,
    "word": "shelf",
    "meaning": "n.架子"
  },
  {
    "id": "d07-495",
    "day": 7,
    "word": "tool",
    "meaning": "n.工具",
    "tip": "Section1&Section2多次考查tool这个单词，但很多考生对于该词的发音并不熟悉。"
  },
  {
    "id": "d07-496",
    "day": 7,
    "word": "spare",
    "meaning": "adj. 多余的；备用的"
  },
  {
    "id": "d07-497",
    "day": 7,
    "word": "video recording",
    "meaning": "视频记录"
  },
  {
    "id": "d07-498",
    "day": 7,
    "word": "code",
    "meaning": "n.代码；密码"
  },
  {
    "id": "d08-499",
    "day": 8,
    "word": "absence",
    "meaning": "n.缺席",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-500",
    "day": 8,
    "word": "absent",
    "meaning": "adj. 缺席的",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-501",
    "day": 8,
    "word": "accident",
    "meaning": "n.事故",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-502",
    "day": 8,
    "word": "ambulance",
    "meaning": "n.救护车",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-503",
    "day": 8,
    "word": "appointment",
    "meaning": "n.预约",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-504",
    "day": 8,
    "word": "cause",
    "meaning": "n.原因",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-505",
    "day": 8,
    "word": "clinic",
    "meaning": "n.诊所",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-506",
    "day": 8,
    "word": "dentist",
    "meaning": "n.牙科医生",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-507",
    "day": 8,
    "word": "surgeon",
    "meaning": "n.外科医生",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-508",
    "day": 8,
    "word": "physician",
    "meaning": "n.内科医生",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-509",
    "day": 8,
    "word": "checkup",
    "meaning": "n.体检",
    "alt": "check-up",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-510",
    "day": 8,
    "word": "medical",
    "meaning": "healthcheck体检",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-511",
    "day": 8,
    "word": "doctor",
    "meaning": "n.医生",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-512",
    "day": 8,
    "word": "hospital",
    "meaning": "n.医院",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-513",
    "day": 8,
    "word": "hospitality",
    "meaning": "n.好客",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-514",
    "day": 8,
    "word": "nurse",
    "meaning": "n.护士",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-515",
    "day": 8,
    "word": "nursing",
    "meaning": "n.护理",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-516",
    "day": 8,
    "word": "nursery",
    "meaning": "n.托儿所",
    "subtopic": "医院诊所"
  },
  {
    "id": "d08-517",
    "day": 8,
    "word": "bacteria",
    "meaning": "）细菌",
    "alt": "baek'tiaria",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-518",
    "day": 8,
    "word": "germ",
    "meaning": "n.细菌",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-519",
    "day": 8,
    "word": "virus",
    "meaning": "n.病毒",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-520",
    "day": 8,
    "word": "barrier",
    "meaning": "n.障碍物；屏障",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-521",
    "day": 8,
    "word": "blood",
    "meaning": "n.血液",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-522",
    "day": 8,
    "word": "attack",
    "meaning": "n.（疾病）发作",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-523",
    "day": 8,
    "word": "cold",
    "meaning": "n.感冒",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-524",
    "day": 8,
    "word": "flu",
    "meaning": "n.流感（全称influenza）",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-525",
    "day": 8,
    "word": "digestion",
    "meaning": "n.消化",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-526",
    "day": 8,
    "word": "digestive",
    "meaning": "adj.助消化的",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-527",
    "day": 8,
    "word": "hearing",
    "meaning": "n.听力",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-528",
    "day": 8,
    "word": "injury",
    "meaning": "n.伤害",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-529",
    "day": 8,
    "word": "wound",
    "meaning": "n.伤口",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-530",
    "day": 8,
    "word": "fluid",
    "meaning": "n.流体，液体",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-531",
    "day": 8,
    "word": "liquid",
    "meaning": "n.液体",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-532",
    "day": 8,
    "word": "pain",
    "meaning": "n.疼痛",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-533",
    "day": 8,
    "word": "sprain",
    "meaning": "n.扭伤",
    "alt": "sprein",
    "subtopic": "病情描述"
  },
  {
    "id": "d08-534",
    "day": 8,
    "word": "back",
    "meaning": "n.背部",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-535",
    "day": 8,
    "word": "backache",
    "meaning": "n.背痛",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-536",
    "day": 8,
    "word": "bone",
    "meaning": "n.骨",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-537",
    "day": 8,
    "word": "skeleton",
    "meaning": "n.骨骼",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-538",
    "day": 8,
    "word": "spine",
    "meaning": "n.脊柱",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-539",
    "day": 8,
    "word": "brain",
    "meaning": "n.大脑",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-540",
    "day": 8,
    "word": "eye",
    "meaning": "n.眼睛",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-541",
    "day": 8,
    "word": "pupil",
    "meaning": "n.瞳孔",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-542",
    "day": 8,
    "word": "eyesight",
    "meaning": "n.视力",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-543",
    "day": 8,
    "word": "feet",
    "meaning": "n.(pl.）脚",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-544",
    "day": 8,
    "word": "ankle",
    "meaning": "n.脚踝",
    "subtopic": "器官部位",
    "tip": "ankle的读音与uncle（/Ankl/）非常相似，在健身或医疗场景中通常考查的是ankle。"
  },
  {
    "id": "d08-545",
    "day": 8,
    "word": "finger",
    "meaning": "n.手指",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-546",
    "day": 8,
    "word": "fingernail",
    "meaning": "n.指甲",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-547",
    "day": 8,
    "word": "head",
    "meaning": "n.头",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-548",
    "day": 8,
    "word": "headache",
    "meaning": "n.头痛",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-549",
    "day": 8,
    "word": "heart",
    "meaning": "n.心脏",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-550",
    "day": 8,
    "word": "kidney",
    "meaning": "n.肾",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-551",
    "day": 8,
    "word": "liver",
    "meaning": "n.肝",
    "subtopic": "器官部位"
  },
  {
    "id": "d08-552",
    "day": 8,
    "word": "lung",
    "meaning": "n.肺"
  },
  {
    "id": "d08-553",
    "day": 8,
    "word": "stomach",
    "meaning": "n.胃"
  },
  {
    "id": "d08-554",
    "day": 8,
    "word": "joint",
    "meaning": "n.关节"
  },
  {
    "id": "d08-555",
    "day": 8,
    "word": "knee",
    "meaning": "n.膝盖"
  },
  {
    "id": "d08-556",
    "day": 8,
    "word": "tooth",
    "meaning": "n.牙齿"
  },
  {
    "id": "d08-557",
    "day": 8,
    "word": "teeth",
    "meaning": "n.(pl.）牙齿"
  },
  {
    "id": "d08-558",
    "day": 8,
    "word": "toothache",
    "meaning": "n.牙痛"
  },
  {
    "id": "d08-559",
    "day": 8,
    "word": "toe",
    "meaning": "n.脚趾"
  },
  {
    "id": "d08-560",
    "day": 8,
    "word": "calm",
    "meaning": "adj. 平静的v使平静",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-561",
    "day": 8,
    "word": "first-aid",
    "meaning": "adj. 急救的",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-562",
    "day": 8,
    "word": "intake",
    "meaning": "n.摄取量",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-563",
    "day": 8,
    "word": "ice bag",
    "meaning": "冰袋",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-564",
    "day": 8,
    "word": "massage",
    "meaning": "n.按摩",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-565",
    "day": 8,
    "word": "painkiller",
    "meaning": "n.止痛药",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-566",
    "day": 8,
    "word": "antibiotic",
    "meaning": "n.抗生素",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-567",
    "day": 8,
    "word": "pill",
    "meaning": "n.药丸",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-568",
    "day": 8,
    "word": "rest",
    "meaning": "n.休息",
    "subtopic": "治疗措施"
  },
  {
    "id": "d08-569",
    "day": 8,
    "word": "side effect",
    "meaning": "副作用",
    "tip": "《剑桥雅思真题集12》Test5Section4中考查过sideeffect这个词组的拼写。"
  },
  {
    "id": "d08-570",
    "day": 8,
    "word": "drowsy",
    "meaning": "adj. 昏昏欲睡的，困倦的"
  },
  {
    "id": "d08-571",
    "day": 8,
    "word": "sleepy",
    "meaning": "adj.困倦的"
  },
  {
    "id": "d08-572",
    "day": 8,
    "word": "drowsiness",
    "meaning": "n.因倦"
  },
  {
    "id": "d08-573",
    "day": 8,
    "word": "therapy",
    "meaning": "n.治疗；疗法"
  },
  {
    "id": "d08-574",
    "day": 8,
    "word": "treatment",
    "meaning": "n.治疗"
  },
  {
    "id": "d08-575",
    "day": 8,
    "word": "X-ray",
    "meaning": "n.X光片"
  },
  {
    "id": "d09-576",
    "day": 9,
    "word": "activity",
    "meaning": "n.活动",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-577",
    "day": 9,
    "word": "actor",
    "meaning": "n.演员",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-578",
    "day": 9,
    "word": "actress",
    "meaning": "n.女演员",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-579",
    "day": 9,
    "word": "adult",
    "meaning": "n.成年人",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-580",
    "day": 9,
    "word": "child",
    "meaning": "n.小孩",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-581",
    "day": 9,
    "word": "minor",
    "meaning": "n.未成年人",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-582",
    "day": 9,
    "word": "adventure",
    "meaning": "n.冒险活动",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-583",
    "day": 9,
    "word": "arrangement",
    "meaning": "n.安排",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-584",
    "day": 9,
    "word": "art",
    "meaning": "n.艺术；美术",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-585",
    "day": 9,
    "word": "science",
    "meaning": "n.科学",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-586",
    "day": 9,
    "word": "band",
    "meaning": "n.乐队",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-587",
    "day": 9,
    "word": "ceremony",
    "meaning": "n.典礼",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-588",
    "day": 9,
    "word": "craft",
    "meaning": "n.手艺；工艺",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-589",
    "day": 9,
    "word": "handicraft",
    "meaning": "n.手工艺品",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-590",
    "day": 9,
    "word": "craftsman",
    "meaning": "n.工匠",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-591",
    "day": 9,
    "word": "DJ",
    "meaning": "n.流行音乐播音员",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-592",
    "day": 9,
    "word": "entertainment",
    "meaning": "n.娱乐",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-593",
    "day": 9,
    "word": "exhibition",
    "meaning": "n.展览",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-594",
    "day": 9,
    "word": "display",
    "meaning": "n.展览",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-595",
    "day": 9,
    "word": "show",
    "meaning": "n.展览",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-596",
    "day": 9,
    "word": "demonstration",
    "meaning": "n.展览；示范",
    "subtopic": "活动项目"
  },
  {
    "id": "d09-597",
    "day": 9,
    "word": "fair",
    "meaning": "n.展览会；市集"
  },
  {
    "id": "d09-598",
    "day": 9,
    "word": "film",
    "meaning": "n.影片；胶卷v拍电影"
  },
  {
    "id": "d09-599",
    "day": 9,
    "word": "helicopter",
    "meaning": "n.直升机"
  },
  {
    "id": "d09-600",
    "day": 9,
    "word": "live",
    "meaning": "lrv/居住；生存",
    "alt": "la rv"
  },
  {
    "id": "d09-601",
    "day": 9,
    "word": "lively",
    "meaning": "adj.充满活力的",
    "tip": "lives可能是动词live的第三人称单数形式（发音/livz/），也可能是名词life的复数形式（发音/larvz/）.需根据具体场景和搭配来判断。"
  },
  {
    "id": "d09-602",
    "day": 9,
    "word": "leisure",
    "meaning": "n.闲暇；空闲"
  },
  {
    "id": "d09-603",
    "day": 9,
    "word": "recreation",
    "meaning": "n.娱乐"
  },
  {
    "id": "d09-604",
    "day": 9,
    "word": "movie",
    "meaning": "n.电影；电影院"
  },
  {
    "id": "d09-605",
    "day": 9,
    "word": "opera",
    "meaning": "n.歌剧"
  },
  {
    "id": "d09-606",
    "day": 9,
    "word": "party",
    "meaning": "n.聚会，派对"
  },
  {
    "id": "d09-607",
    "day": 9,
    "word": "talk",
    "meaning": "n.演讲；谈话"
  },
  {
    "id": "d09-608",
    "day": 9,
    "word": "speech",
    "meaning": "n.演讲"
  },
  {
    "id": "d09-609",
    "day": 9,
    "word": "lecture",
    "meaning": "n.演讲"
  },
  {
    "id": "d09-610",
    "day": 9,
    "word": "art gallery",
    "meaning": "美术馆",
    "subtopic": "地点场所"
  },
  {
    "id": "d09-611",
    "day": 9,
    "word": "artist",
    "meaning": "n.艺术家",
    "subtopic": "地点场所"
  },
  {
    "id": "d09-612",
    "day": 9,
    "word": "artistic",
    "meaning": "adj. 艺术的",
    "subtopic": "地点场所"
  },
  {
    "id": "d09-613",
    "day": 9,
    "word": "crowded",
    "meaning": "ad拥挤的"
  },
  {
    "id": "d09-614",
    "day": 9,
    "word": "culture",
    "meaning": "n.文化"
  },
  {
    "id": "d09-615",
    "day": 9,
    "word": "cultural",
    "meaning": "adj. 文化的"
  },
  {
    "id": "d09-616",
    "day": 9,
    "word": "cultural centre",
    "meaning": "文化中心"
  },
  {
    "id": "d09-617",
    "day": 9,
    "word": "entrance",
    "meaning": "n.入口"
  },
  {
    "id": "d09-618",
    "day": 9,
    "word": "enter",
    "meaning": "进入"
  },
  {
    "id": "d09-619",
    "day": 9,
    "word": "entry",
    "meaning": "n.进入；入场",
    "tip": "《剑桥雅思真题集10》和《剑桥雅思真题集11》中都有考查entry这个单词，但大部分考生会误写成entrance，注意两词的区别。"
  },
  {
    "id": "d09-620",
    "day": 9,
    "word": "invitation",
    "meaning": "n.邀请"
  },
  {
    "id": "d09-621",
    "day": 9,
    "word": "market",
    "meaning": "n.集市；市场"
  },
  {
    "id": "d09-622",
    "day": 9,
    "word": "car-park",
    "meaning": "停车场",
    "alt": "carpark"
  },
  {
    "id": "d09-623",
    "day": 9,
    "word": "park",
    "meaning": "n.公园v停车"
  },
  {
    "id": "d09-624",
    "day": 9,
    "word": "square",
    "meaning": "n.广场；正方形"
  },
  {
    "id": "d09-625",
    "day": 9,
    "word": "stadium",
    "meaning": "n.体育场"
  },
  {
    "id": "d09-626",
    "day": 9,
    "word": "stage",
    "meaning": "n.舞台"
  },
  {
    "id": "d09-627",
    "day": 9,
    "word": "backstage",
    "meaning": "n.后台"
  },
  {
    "id": "d09-628",
    "day": 9,
    "word": "ticket",
    "meaning": "n.票；入场券"
  },
  {
    "id": "d09-629",
    "day": 9,
    "word": "visitor",
    "meaning": "n.参观者"
  },
  {
    "id": "d09-630",
    "day": 9,
    "word": "audience",
    "meaning": "n.观众"
  },
  {
    "id": "d09-631",
    "day": 9,
    "word": "viewer",
    "meaning": "n.观众"
  },
  {
    "id": "d09-632",
    "day": 9,
    "word": "showroom",
    "meaning": "n.陈列室"
  },
  {
    "id": "d09-633",
    "day": 9,
    "word": "calendar",
    "meaning": "n.日历",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-634",
    "day": 9,
    "word": "approximately",
    "meaning": "adv.大约",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-635",
    "day": 9,
    "word": "autumn",
    "meaning": "n.秋天",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-636",
    "day": 9,
    "word": "spring",
    "meaning": "n.春天",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-637",
    "day": 9,
    "word": "summer",
    "meaning": "n.夏天",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-638",
    "day": 9,
    "word": "winter",
    "meaning": "n.冬天",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-639",
    "day": 9,
    "word": "festival",
    "meaning": "n.节日",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-640",
    "day": 9,
    "word": "poster",
    "meaning": "n.海报",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-641",
    "day": 9,
    "word": "postage",
    "meaning": "n.邮费",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-642",
    "day": 9,
    "word": "scenery",
    "meaning": "n.风景",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-643",
    "day": 9,
    "word": "conference",
    "meaning": "n.会议",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-644",
    "day": 9,
    "word": "Christmas",
    "meaning": "n.圣诞节",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-645",
    "day": 9,
    "word": "Easter",
    "meaning": "n.复活节",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-646",
    "day": 9,
    "word": "Halloween",
    "meaning": "n.万圣节前",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-647",
    "day": 9,
    "word": "Spring Festival",
    "meaning": "春节",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-648",
    "day": 9,
    "word": "anniversary",
    "meaning": "n.周年纪念日",
    "subtopic": "时节信息"
  },
  {
    "id": "d09-649",
    "day": 9,
    "word": "annual",
    "meaning": "adj. 每年的",
    "subtopic": "时节信息"
  },
  {
    "id": "d10-650",
    "day": 10,
    "word": "restaurant",
    "meaning": "n.餐馆",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-651",
    "day": 10,
    "word": "cafe",
    "meaning": "n.咖啡馆",
    "subtopic": "餐厅用餐",
    "tip": "cafe一词源于法语，注意e的上标的方向，也可以不带上标，直接写成cafe。"
  },
  {
    "id": "d10-652",
    "day": 10,
    "word": "cafeteria",
    "meaning": "n.自助餐厅",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-653",
    "day": 10,
    "word": "buffet",
    "meaning": "n.自助餐",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-654",
    "day": 10,
    "word": "refectory",
    "meaning": "n.（学校等的）食堂",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-655",
    "day": 10,
    "word": "canteen",
    "meaning": "n.餐厅",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-656",
    "day": 10,
    "word": "cup",
    "meaning": "n.杯子",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-657",
    "day": 10,
    "word": "bottle",
    "meaning": "n.瓶子",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-658",
    "day": 10,
    "word": "cutlery",
    "meaning": "n.（刀、叉等）餐具",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-659",
    "day": 10,
    "word": "chopsticks",
    "meaning": "n.(p.）筷子",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-660",
    "day": 10,
    "word": "fork",
    "meaning": "n.餐叉",
    "subtopic": "餐厅用餐"
  },
  {
    "id": "d10-661",
    "day": 10,
    "word": "knife",
    "meaning": "n.刀，餐刀",
    "subtopic": "餐厅用餐",
    "tip": "注意knife的复数形式是knives。"
  },
  {
    "id": "d10-662",
    "day": 10,
    "word": "plate",
    "meaning": "n.盘，碟"
  },
  {
    "id": "d10-663",
    "day": 10,
    "word": "dish",
    "meaning": "n.盘子，碟子"
  },
  {
    "id": "d10-664",
    "day": 10,
    "word": "spoon",
    "meaning": "n.匙；勺子"
  },
  {
    "id": "d10-665",
    "day": 10,
    "word": "bowl",
    "meaning": "n.碗"
  },
  {
    "id": "d10-666",
    "day": 10,
    "word": "meal",
    "meaning": "n.一餐饭"
  },
  {
    "id": "d10-667",
    "day": 10,
    "word": "breakfast",
    "meaning": "n.早餐"
  },
  {
    "id": "d10-668",
    "day": 10,
    "word": "lunch",
    "meaning": "n.午餐"
  },
  {
    "id": "d10-669",
    "day": 10,
    "word": "brunch",
    "meaning": "n.早午餐"
  },
  {
    "id": "d10-670",
    "day": 10,
    "word": "dinner",
    "meaning": "n.晚餐"
  },
  {
    "id": "d10-671",
    "day": 10,
    "word": "supper",
    "meaning": "n.晚餐"
  },
  {
    "id": "d10-672",
    "day": 10,
    "word": "starter",
    "meaning": "n.（一顿饭的）第一道菜；开胃小吃"
  },
  {
    "id": "d10-673",
    "day": 10,
    "word": "appetizer",
    "meaning": "n.（餐前的）开胃小吃"
  },
  {
    "id": "d10-674",
    "day": 10,
    "word": "main course",
    "meaning": "主餐"
  },
  {
    "id": "d10-675",
    "day": 10,
    "word": "takeaway",
    "meaning": "n.外卖"
  },
  {
    "id": "d10-676",
    "day": 10,
    "word": "nutrition",
    "meaning": "n.营养",
    "subtopic": "营养口味"
  },
  {
    "id": "d10-677",
    "day": 10,
    "word": "nutritional",
    "meaning": "adj. 营养的",
    "subtopic": "营养口味"
  },
  {
    "id": "d10-678",
    "day": 10,
    "word": "nutrient",
    "meaning": "n.养分，营养物",
    "subtopic": "营养口味"
  },
  {
    "id": "d10-679",
    "day": 10,
    "word": "taste",
    "meaning": "n.味道；品味v品尝",
    "subtopic": "营养口味"
  },
  {
    "id": "d10-680",
    "day": 10,
    "word": "flavour",
    "meaning": "n.（食物或饮料的）味道",
    "subtopic": "营养口味"
  },
  {
    "id": "d10-681",
    "day": 10,
    "word": "appetite",
    "meaning": "n.胃口"
  },
  {
    "id": "d10-682",
    "day": 10,
    "word": "fresh",
    "meaning": "adj.新鲜的"
  },
  {
    "id": "d10-683",
    "day": 10,
    "word": "delicious",
    "meaning": "adj. 美味的"
  },
  {
    "id": "d10-684",
    "day": 10,
    "word": "ingredient",
    "meaning": "n.（烹饪用的）成分，食材"
  },
  {
    "id": "d10-685",
    "day": 10,
    "word": "protein",
    "meaning": "n.蛋白质"
  },
  {
    "id": "d10-686",
    "day": 10,
    "word": "sugar",
    "meaning": "n.糖"
  },
  {
    "id": "d10-687",
    "day": 10,
    "word": "vitamin",
    "meaning": "n.维生素"
  },
  {
    "id": "d10-688",
    "day": 10,
    "word": "mineral",
    "meaning": "n.矿物质"
  },
  {
    "id": "d10-689",
    "day": 10,
    "word": "spicy",
    "meaning": "adj. 辛辣的"
  },
  {
    "id": "d10-690",
    "day": 10,
    "word": "sweet",
    "meaning": "adj. 甜的"
  },
  {
    "id": "d10-691",
    "day": 10,
    "word": "sweetness",
    "meaning": "n.甜味"
  },
  {
    "id": "d10-692",
    "day": 10,
    "word": "sweetener",
    "meaning": "n.甜味剂"
  },
  {
    "id": "d10-693",
    "day": 10,
    "word": "sour",
    "meaning": "adj.酸的"
  },
  {
    "id": "d10-694",
    "day": 10,
    "word": "sourness",
    "meaning": "n.酸味"
  },
  {
    "id": "d10-695",
    "day": 10,
    "word": "bitterness",
    "meaning": "n.苦味"
  },
  {
    "id": "d10-696",
    "day": 10,
    "word": "salt",
    "meaning": "n.盐"
  },
  {
    "id": "d10-697",
    "day": 10,
    "word": "salty",
    "meaning": "adj.咸的，含盐的"
  },
  {
    "id": "d10-698",
    "day": 10,
    "word": "saltiness",
    "meaning": "n.咸味"
  },
  {
    "id": "d10-699",
    "day": 10,
    "word": "grilled",
    "meaning": "adj.烤的"
  },
  {
    "id": "d10-700",
    "day": 10,
    "word": "roasted",
    "meaning": "adj.烤的"
  },
  {
    "id": "d10-701",
    "day": 10,
    "word": "fried",
    "meaning": "adj.油炸的，油煎的"
  },
  {
    "id": "d10-702",
    "day": 10,
    "word": "refreshments",
    "meaning": "n.(pl.)茶点",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-703",
    "day": 10,
    "word": "meat",
    "meaning": "n.肉，肉类",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-704",
    "day": 10,
    "word": "chicken",
    "meaning": "n.鸡肉",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-705",
    "day": 10,
    "word": "egg",
    "meaning": "n.鸡蛋",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-706",
    "day": 10,
    "word": "tuna",
    "meaning": "n.金枪鱼",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-707",
    "day": 10,
    "word": "seaweed",
    "meaning": "n.海藻",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-708",
    "day": 10,
    "word": "weed",
    "meaning": "n.杂草",
    "subtopic": "食物饮品",
    "tip": "注意跟seed（/si：d/n.种子）进行区分。"
  },
  {
    "id": "d10-709",
    "day": 10,
    "word": "flour",
    "meaning": "n.面粉",
    "subtopic": "食物饮品",
    "tip": "注意flour和flower发音一样，需根据具体场景和搭配来判断填哪个词。"
  },
  {
    "id": "d10-710",
    "day": 10,
    "word": "rice",
    "meaning": "n.米饭",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-711",
    "day": 10,
    "word": "soup",
    "meaning": "n.汤",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-712",
    "day": 10,
    "word": "vegetable",
    "meaning": "n.蔬菜",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-713",
    "day": 10,
    "word": "potato",
    "meaning": "n.马铃薯，士豆",
    "subtopic": "食物饮品"
  },
  {
    "id": "d10-714",
    "day": 10,
    "word": "tomato",
    "meaning": "n.番茄，西红柿",
    "tip": "注意potato和tomato的复数形式分别为potatoes和tomatoes。"
  },
  {
    "id": "d10-715",
    "day": 10,
    "word": "corn",
    "meaning": "n.（美）玉米；（英）谷物"
  },
  {
    "id": "d10-716",
    "day": 10,
    "word": "maize",
    "meaning": "n.（英）玉米"
  },
  {
    "id": "d10-717",
    "day": 10,
    "word": "fruit",
    "meaning": "n.水果"
  },
  {
    "id": "d10-718",
    "day": 10,
    "word": "orange",
    "meaning": "n.橙子"
  },
  {
    "id": "d10-719",
    "day": 10,
    "word": "banana",
    "meaning": "n.香蕉"
  },
  {
    "id": "d10-720",
    "day": 10,
    "word": "coconut",
    "meaning": "n.椰子",
    "tip": "再次提醒要注意区分dessert与desert（/dezat/n.沙漠；/drz3:t/.抛弃）的发音和拼写。"
  },
  {
    "id": "d10-721",
    "day": 10,
    "word": "cheese",
    "meaning": "n.奶酪"
  },
  {
    "id": "d10-722",
    "day": 10,
    "word": "chocolate",
    "meaning": "n.I巧克力"
  },
  {
    "id": "d10-723",
    "day": 10,
    "word": "cake",
    "meaning": "n.蛋糕"
  },
  {
    "id": "d10-724",
    "day": 10,
    "word": "cream",
    "meaning": "n.奶油"
  },
  {
    "id": "d10-725",
    "day": 10,
    "word": "nut",
    "meaning": "n.坚果"
  },
  {
    "id": "d10-726",
    "day": 10,
    "word": "salad",
    "meaning": "n.沙拉"
  },
  {
    "id": "d10-727",
    "day": 10,
    "word": "sandwich",
    "meaning": "n.三明治"
  },
  {
    "id": "d10-728",
    "day": 10,
    "word": "burger",
    "meaning": "n.汉堡包"
  },
  {
    "id": "d10-729",
    "day": 10,
    "word": "hamburger",
    "meaning": "n.汉堡包"
  },
  {
    "id": "d10-730",
    "day": 10,
    "word": "pizza",
    "meaning": "n.比萨饼"
  },
  {
    "id": "d10-731",
    "day": 10,
    "word": "olive oil",
    "meaning": "橄榄油"
  },
  {
    "id": "d10-732",
    "day": 10,
    "word": "chewing gum",
    "meaning": "口香糖"
  },
  {
    "id": "d10-733",
    "day": 10,
    "word": "beverage",
    "meaning": "n.饮料"
  },
  {
    "id": "d10-734",
    "day": 10,
    "word": "drink",
    "meaning": "n.饮料"
  },
  {
    "id": "d10-735",
    "day": 10,
    "word": "tea",
    "meaning": "n.茶"
  },
  {
    "id": "d10-736",
    "day": 10,
    "word": "coffee",
    "meaning": "n.咖啡"
  },
  {
    "id": "d10-737",
    "day": 10,
    "word": "wine",
    "meaning": "n.葡萄酒"
  },
  {
    "id": "d10-738",
    "day": 10,
    "word": "beer",
    "meaning": "n.啤酒",
    "tip": "注意区分beer与bear（/bea/n.熊.忍受）的发音和拼写。"
  },
  {
    "id": "d10-739",
    "day": 10,
    "word": "alcohol",
    "meaning": "n.含酒精的饮品；酒"
  },
  {
    "id": "d10-740",
    "day": 10,
    "word": "milk",
    "meaning": "n.牛奶"
  },
  {
    "id": "d10-741",
    "day": 10,
    "word": "yogurt",
    "meaning": "jpgat/n.酸奶",
    "alt": "yoghurt"
  },
  {
    "id": "d10-742",
    "day": 10,
    "word": "juice",
    "meaning": "n.果汁"
  },
  {
    "id": "d11-743",
    "day": 11,
    "word": "shop",
    "meaning": "n.商店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-744",
    "day": 11,
    "word": "store",
    "meaning": "n.商店.储存",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-745",
    "day": 11,
    "word": "shopping",
    "meaning": "n.购物",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-746",
    "day": 11,
    "word": "bookshop",
    "meaning": "n.书店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-747",
    "day": 11,
    "word": "bookstore",
    "meaning": "n.书店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-748",
    "day": 11,
    "word": "bookshelf",
    "meaning": "书架",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-749",
    "day": 11,
    "word": "bakery",
    "meaning": "n.面包店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-750",
    "day": 11,
    "word": "bar",
    "meaning": "n.酒吧；条",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-751",
    "day": 11,
    "word": "barcode",
    "meaning": "条形码",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-752",
    "day": 11,
    "word": "barber",
    "meaning": "n.理发师",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-753",
    "day": 11,
    "word": "hairdresser",
    "meaning": "美发师",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-754",
    "day": 11,
    "word": "branch",
    "meaning": "n.分店；树枝",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-755",
    "day": 11,
    "word": "chain store",
    "meaning": "连锁店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-756",
    "day": 11,
    "word": "changing room",
    "meaning": "更衣室",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-757",
    "day": 11,
    "word": "cinema",
    "meaning": "n.（英）电影院；电影",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-758",
    "day": 11,
    "word": "theatre",
    "meaning": "n.（英/美）剧院",
    "alt": "theater",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-759",
    "day": 11,
    "word": "department store",
    "meaning": "百货商店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-760",
    "day": 11,
    "word": "grocery",
    "meaning": "n.食品杂货店",
    "subtopic": "消费地点"
  },
  {
    "id": "d11-761",
    "day": 11,
    "word": "supermarket",
    "meaning": "n.超级市场"
  },
  {
    "id": "d11-762",
    "day": 11,
    "word": "mall",
    "meaning": "n.购物商场"
  },
  {
    "id": "d11-763",
    "day": 11,
    "word": "shopping centre",
    "meaning": "购物中心"
  },
  {
    "id": "d11-764",
    "day": 11,
    "word": "salon",
    "meaning": "n.沙龙"
  },
  {
    "id": "d11-765",
    "day": 11,
    "word": "lounge",
    "meaning": "n.休息室"
  },
  {
    "id": "d11-766",
    "day": 11,
    "word": "goods",
    "meaning": "n.商品",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-767",
    "day": 11,
    "word": "bag",
    "meaning": "n.袋子",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-768",
    "day": 11,
    "word": "blanket",
    "meaning": "n.毛毯",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-769",
    "day": 11,
    "word": "bucket",
    "meaning": "n.水桶",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-770",
    "day": 11,
    "word": "basket",
    "meaning": "n.篮子",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-771",
    "day": 11,
    "word": "candle",
    "meaning": "n.蜡烛",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-772",
    "day": 11,
    "word": "cigar",
    "meaning": "n.雪茄",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-773",
    "day": 11,
    "word": "cigarette",
    "meaning": "n.香烟",
    "alt": "cigaret",
    "subtopic": "商品服饰",
    "tip": "《剑桥雅思真题集7》Test3Section3中出现过“shapelikeacigar”这个考点。"
  },
  {
    "id": "d11-774",
    "day": 11,
    "word": "cosmetic",
    "meaning": "n.化妆品",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-775",
    "day": 11,
    "word": "make-up",
    "meaning": "n.化妆品",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-776",
    "day": 11,
    "word": "DVD",
    "meaning": "n.数字化视频光盘",
    "subtopic": "商品服饰"
  },
  {
    "id": "d11-777",
    "day": 11,
    "word": "clothes",
    "meaning": "n.衣服"
  },
  {
    "id": "d11-778",
    "day": 11,
    "word": "clothing",
    "meaning": "n.服装"
  },
  {
    "id": "d11-779",
    "day": 11,
    "word": "boots",
    "meaning": "n.(pl.）靴子"
  },
  {
    "id": "d11-780",
    "day": 11,
    "word": "rain boots",
    "meaning": "n.（pl.）雨靴"
  },
  {
    "id": "d11-781",
    "day": 11,
    "word": "dressing",
    "meaning": "n.穿衣"
  },
  {
    "id": "d11-782",
    "day": 11,
    "word": "hat",
    "meaning": "n.帽子"
  },
  {
    "id": "d11-783",
    "day": 11,
    "word": "jacket",
    "meaning": "n.夹克"
  },
  {
    "id": "d11-784",
    "day": 11,
    "word": "shirt",
    "meaning": "n.衬衫"
  },
  {
    "id": "d11-785",
    "day": 11,
    "word": "trousers",
    "meaning": "n.裤子"
  },
  {
    "id": "d11-786",
    "day": 11,
    "word": "jewellery",
    "meaning": "n.（英/美）珠宝",
    "alt": "jewelry"
  },
  {
    "id": "d11-787",
    "day": 11,
    "word": "jewel",
    "meaning": "n.宝石"
  },
  {
    "id": "d11-788",
    "day": 11,
    "word": "crystal",
    "meaning": "n.水晶"
  },
  {
    "id": "d11-789",
    "day": 11,
    "word": "necklace",
    "meaning": "n.项链"
  },
  {
    "id": "d11-790",
    "day": 11,
    "word": "present",
    "meaning": "n.礼物"
  },
  {
    "id": "d11-791",
    "day": 11,
    "word": "gift",
    "meaning": "n.礼物"
  },
  {
    "id": "d11-792",
    "day": 11,
    "word": "souvenir",
    "meaning": "n.纪念品"
  },
  {
    "id": "d11-793",
    "day": 11,
    "word": "perfume",
    "meaning": "n.香水"
  },
  {
    "id": "d12-794",
    "day": 12,
    "word": "advertisement",
    "meaning": "n.广告",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-795",
    "day": 12,
    "word": "advertise",
    "meaning": "v. 做广告",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-796",
    "day": 12,
    "word": "commercial",
    "meaning": "adj. 商业的n.商业广告",
    "subtopic": "消费价格",
    "tip": "advertisement可缩写为ad或advert，该词与commercial为同义词。"
  },
  {
    "id": "d12-797",
    "day": 12,
    "word": "catalogue",
    "meaning": "n.（英/美）目录（商品）",
    "alt": "catalog",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-798",
    "day": 12,
    "word": "directory",
    "meaning": "n.（商品）目录",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-799",
    "day": 12,
    "word": "trader",
    "meaning": "n.商人",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-800",
    "day": 12,
    "word": "merchant",
    "meaning": "n.商人；店主",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-801",
    "day": 12,
    "word": "guest",
    "meaning": "n.（旅馆的）顾客；客人；特邀嘉宾",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-802",
    "day": 12,
    "word": "shopper",
    "meaning": "n.顾客",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-803",
    "day": 12,
    "word": "customer",
    "meaning": "n.顾客",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-804",
    "day": 12,
    "word": "shopping",
    "meaning": "n.购物",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-805",
    "day": 12,
    "word": "consumer",
    "meaning": "n.消费者",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-806",
    "day": 12,
    "word": "consume",
    "meaning": "消费",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-807",
    "day": 12,
    "word": "consumption",
    "meaning": "n.消费",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-808",
    "day": 12,
    "word": "spend",
    "meaning": "v. 花费；消磨（时光）",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-809",
    "day": 12,
    "word": "purchase",
    "meaning": "n./v.购买",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-810",
    "day": 12,
    "word": "buy",
    "meaning": "购买",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-811",
    "day": 12,
    "word": "choice",
    "meaning": "n.选择",
    "subtopic": "消费价格"
  },
  {
    "id": "d12-812",
    "day": 12,
    "word": "assistant",
    "meaning": "n.助理"
  },
  {
    "id": "d12-813",
    "day": 12,
    "word": "retail",
    "meaning": "n./v.零售"
  },
  {
    "id": "d12-814",
    "day": 12,
    "word": "fashion",
    "meaning": "n.时尚"
  },
  {
    "id": "d12-815",
    "day": 12,
    "word": "design",
    "meaning": "v.设计",
    "alt": "diz a in"
  },
  {
    "id": "d12-816",
    "day": 12,
    "word": "price",
    "meaning": "n.价格"
  },
  {
    "id": "d12-817",
    "day": 12,
    "word": "expense",
    "meaning": "n.花费；开支；损失"
  },
  {
    "id": "d12-818",
    "day": 12,
    "word": "expensive",
    "meaning": "adj. 昂贵的"
  },
  {
    "id": "d12-819",
    "day": 12,
    "word": "luxury",
    "meaning": "n.奢侈品adi奢侈的"
  },
  {
    "id": "d12-820",
    "day": 12,
    "word": "discount",
    "meaning": "n.折扣"
  },
  {
    "id": "d12-821",
    "day": 12,
    "word": "bargain",
    "meaning": "n.便宜货讨价还价"
  },
  {
    "id": "d12-822",
    "day": 12,
    "word": "cheap",
    "meaning": "adj. 便宜的"
  },
  {
    "id": "d12-823",
    "day": 12,
    "word": "economical",
    "meaning": "adj. 经济划算的"
  },
  {
    "id": "d12-824",
    "day": 12,
    "word": "economic",
    "meaning": "adj. 经济的"
  },
  {
    "id": "d12-825",
    "day": 12,
    "word": "economy",
    "meaning": "n.经济"
  },
  {
    "id": "d12-826",
    "day": 12,
    "word": "free",
    "meaning": "adj.免费的；自由的",
    "tip": "听力原文中经常会听到nocharge或noextracharge，该表达意为“免费”"
  },
  {
    "id": "d12-827",
    "day": 12,
    "word": "bank",
    "meaning": "n.银行；岸",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-828",
    "day": 12,
    "word": "account",
    "meaning": "n.账户",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-829",
    "day": 12,
    "word": "current",
    "meaning": "adj.流通的；现在的n.（水、气、电）流",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-830",
    "day": 12,
    "word": "withdraw",
    "meaning": "v.取款；撤回",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-831",
    "day": 12,
    "word": "refund",
    "meaning": "n./v.退款",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-832",
    "day": 12,
    "word": "deposit",
    "meaning": "n.存款；押金存钱",
    "subtopic": "银行服务",
    "tip": "在租房、旅游等场景中deposit一般意为“押金”，而在银行场景中该词一般意为“定期存款”或“存钱”。"
  },
  {
    "id": "d12-833",
    "day": 12,
    "word": "loan",
    "meaning": "n.贷款借给",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-834",
    "day": 12,
    "word": "interest",
    "meaning": "n.利息；兴趣",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-835",
    "day": 12,
    "word": "lender",
    "meaning": "n.贷方；出借人",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-836",
    "day": 12,
    "word": "lend",
    "meaning": "借出",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-837",
    "day": 12,
    "word": "budget",
    "meaning": "n.预算",
    "subtopic": "银行服务"
  },
  {
    "id": "d12-838",
    "day": 12,
    "word": "credit card",
    "meaning": "信用卡"
  },
  {
    "id": "d12-839",
    "day": 12,
    "word": "cash",
    "meaning": "n.现金"
  },
  {
    "id": "d12-840",
    "day": 12,
    "word": "check",
    "meaning": "n.（美）支票检查"
  },
  {
    "id": "d12-841",
    "day": 12,
    "word": "cheque",
    "meaning": "n.（英）支票"
  },
  {
    "id": "d12-842",
    "day": 12,
    "word": "coin",
    "meaning": "n.硬币"
  },
  {
    "id": "d12-843",
    "day": 12,
    "word": "bank statement",
    "meaning": "银行对账单",
    "tip": "《剑桥雅思真题集5》Test2Section1提到个人身份证明时，考查过bankstatement这个短语的拼写。"
  },
  {
    "id": "d12-844",
    "day": 12,
    "word": "finance",
    "meaning": "farnens;fanens/v负担经费",
    "alt": "fain a ens"
  },
  {
    "id": "d12-845",
    "day": 12,
    "word": "financial",
    "meaning": "adj. 金融的"
  },
  {
    "id": "d12-846",
    "day": 12,
    "word": "investment",
    "meaning": "n.投资"
  },
  {
    "id": "d12-847",
    "day": 12,
    "word": "invest",
    "meaning": "v. 投资"
  },
  {
    "id": "d12-848",
    "day": 12,
    "word": "funding",
    "meaning": "n.提供资金"
  },
  {
    "id": "d12-849",
    "day": 12,
    "word": "payment",
    "meaning": "n.付款"
  },
  {
    "id": "d13-850",
    "day": 13,
    "word": "orientation",
    "meaning": "n.新生入学介绍",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-851",
    "day": 13,
    "word": "orient",
    "meaning": "使适应；确定方位adj东方的",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-852",
    "day": 13,
    "word": "register",
    "meaning": "v. 注册",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-853",
    "day": 13,
    "word": "enrol",
    "meaning": "注册",
    "alt": "enroll",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-854",
    "day": 13,
    "word": "registration",
    "meaning": "n.登记",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-855",
    "day": 13,
    "word": "tuition",
    "meaning": "n.学费；教学",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-856",
    "day": 13,
    "word": "placement test",
    "meaning": "分级考试",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-857",
    "day": 13,
    "word": "public school",
    "meaning": "公立学校",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-858",
    "day": 13,
    "word": "private school",
    "meaning": "私立学校",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-859",
    "day": 13,
    "word": "primary",
    "meaning": "adj. 初级的",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-860",
    "day": 13,
    "word": "secondary school",
    "meaning": "中学",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-861",
    "day": 13,
    "word": "junior high school",
    "meaning": "初中",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-862",
    "day": 13,
    "word": "senior high school",
    "meaning": "高中",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-863",
    "day": 13,
    "word": "university",
    "meaning": "n.综合性大学",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-864",
    "day": 13,
    "word": "universal",
    "meaning": "adj. 普遍的",
    "subtopic": "学校教育"
  },
  {
    "id": "d13-865",
    "day": 13,
    "word": "college",
    "meaning": "n.学院",
    "subtopic": "学校教育",
    "tip": "很多考生会将college错误拼写成colledge，或与colleague（同事）混淆"
  },
  {
    "id": "d13-866",
    "day": 13,
    "word": "freshman",
    "meaning": "n.大-新生"
  },
  {
    "id": "d13-867",
    "day": 13,
    "word": "sophomore",
    "meaning": "n.大二学生"
  },
  {
    "id": "d13-868",
    "day": 13,
    "word": "junior",
    "meaning": "n.大三学生"
  },
  {
    "id": "d13-869",
    "day": 13,
    "word": "senior",
    "meaning": "n.大四学生；毕业班学生",
    "tip": "往往可以用作形容词，意为“年长的；高级的”，比如seniormanager（高级经理）。"
  },
  {
    "id": "d13-870",
    "day": 13,
    "word": "undergraduate",
    "meaning": "n.本科生"
  },
  {
    "id": "d13-871",
    "day": 13,
    "word": "bachelor",
    "meaning": "n.学士；单身汉"
  },
  {
    "id": "d13-872",
    "day": 13,
    "word": "postgraduate",
    "meaning": "n.研究生"
  },
  {
    "id": "d13-873",
    "day": 13,
    "word": "master",
    "meaning": "n.硕士"
  },
  {
    "id": "d13-874",
    "day": 13,
    "word": "doctor",
    "meaning": "n.博士",
    "tip": "博士学位通常称为PhD，即DoctorofPhilosophy（哲学博士学位）的缩略形式。"
  },
  {
    "id": "d13-875",
    "day": 13,
    "word": "term",
    "meaning": "n.（英）学期"
  },
  {
    "id": "d13-876",
    "day": 13,
    "word": "semester",
    "meaning": "n.（美）学期"
  },
  {
    "id": "d13-877",
    "day": 13,
    "word": "academic",
    "meaning": "adj.学术的"
  },
  {
    "id": "d13-878",
    "day": 13,
    "word": "staff",
    "meaning": "n.职员",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-879",
    "day": 13,
    "word": "employee",
    "meaning": "n.雇员",
    "subtopic": "教职员工",
    "tip": "staff和stuff（/stAf/n.东西，材料）读音非常相似，注意区分。"
  },
  {
    "id": "d13-880",
    "day": 13,
    "word": "faculty",
    "meaning": "n.院，系；全体教员",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-881",
    "day": 13,
    "word": "dean",
    "meaning": "n.院长；系主任",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-882",
    "day": 13,
    "word": "president",
    "meaning": "n.校长；总统",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-883",
    "day": 13,
    "word": "principal",
    "meaning": "n.（美）校长",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-884",
    "day": 13,
    "word": "headmaster",
    "meaning": "n.（中小学）校长",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-885",
    "day": 13,
    "word": "chancellor",
    "meaning": "n.名誉校长",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-886",
    "day": 13,
    "word": "professor",
    "meaning": "n.教授",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-887",
    "day": 13,
    "word": "tutorial",
    "meaning": "n.（大学里师生之间定期的）辅导班",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-888",
    "day": 13,
    "word": "instructor",
    "meaning": "n.导师",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-889",
    "day": 13,
    "word": "adviser",
    "meaning": "n.指导教师",
    "alt": "advisor",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-890",
    "day": 13,
    "word": "mentor",
    "meaning": "n.指导者",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-891",
    "day": 13,
    "word": "supervisor",
    "meaning": "n.监督人；指导人",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-892",
    "day": 13,
    "word": "instruct",
    "meaning": "指导",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-893",
    "day": 13,
    "word": "instruction",
    "meaning": "n.说明书",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-894",
    "day": 13,
    "word": "teacher",
    "meaning": "n.教师",
    "subtopic": "教职员工"
  },
  {
    "id": "d13-895",
    "day": 13,
    "word": "lecturer",
    "meaning": "n.讲师"
  },
  {
    "id": "d13-896",
    "day": 13,
    "word": "lecture",
    "meaning": "n.讲座"
  },
  {
    "id": "d13-897",
    "day": 13,
    "word": "teaching assistant",
    "meaning": "助教"
  },
  {
    "id": "d13-898",
    "day": 13,
    "word": "librarian",
    "meaning": "n.图书馆管理员"
  },
  {
    "id": "d13-899",
    "day": 13,
    "word": "consultant",
    "meaning": "n.顾问"
  },
  {
    "id": "d13-900",
    "day": 13,
    "word": "consult",
    "meaning": "商议"
  },
  {
    "id": "d13-901",
    "day": 13,
    "word": "counsellor",
    "meaning": "n.（英/美）辅导员；顾问",
    "alt": "counselor"
  },
  {
    "id": "d13-902",
    "day": 13,
    "word": "course convenor",
    "meaning": "课程主管"
  },
  {
    "id": "d13-903",
    "day": 13,
    "word": "campus",
    "meaning": "n.校园",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-904",
    "day": 13,
    "word": "venue",
    "meaning": "n.举办地点",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-905",
    "day": 13,
    "word": "canteen",
    "meaning": "n.食堂，餐厅",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-906",
    "day": 13,
    "word": "gym",
    "meaning": "n.体育馆；健身房",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-907",
    "day": 13,
    "word": "library",
    "meaning": "n.图书馆",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-908",
    "day": 13,
    "word": "auditorium",
    "meaning": "n.礼堂；观众席",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-909",
    "day": 13,
    "word": "laboratory",
    "meaning": "n.实验室（简写lab）",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-910",
    "day": 13,
    "word": "society",
    "meaning": "n.社团",
    "subtopic": "学校设施"
  },
  {
    "id": "d13-911",
    "day": 13,
    "word": "department",
    "meaning": "n.院系"
  },
  {
    "id": "d13-912",
    "day": 13,
    "word": "students' union",
    "meaning": "学生会"
  },
  {
    "id": "d13-913",
    "day": 13,
    "word": "college club",
    "meaning": "大学俱乐部"
  },
  {
    "id": "d13-914",
    "day": 13,
    "word": "health centre",
    "meaning": "健康中心",
    "alt": "center"
  },
  {
    "id": "d13-915",
    "day": 13,
    "word": "sports centre",
    "meaning": "运动中心",
    "alt": "center"
  },
  {
    "id": "d13-916",
    "day": 13,
    "word": "scholarship",
    "meaning": "n.奖学金"
  },
  {
    "id": "d13-917",
    "day": 13,
    "word": "grant",
    "meaning": "n.补助金v.准予"
  },
  {
    "id": "d14-918",
    "day": 14,
    "word": "discipline",
    "meaning": "n.学科；纪律",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-919",
    "day": 14,
    "word": "arts",
    "meaning": "n.文科",
    "subtopic": "学科专业",
    "tip": "注意art和arts意思上的区别，art表示“艺术”。"
  },
  {
    "id": "d14-920",
    "day": 14,
    "word": "science",
    "meaning": "n.科学；理科",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-921",
    "day": 14,
    "word": "accounting",
    "meaning": "n.会计学",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-922",
    "day": 14,
    "word": "account",
    "meaning": "n.账户",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-923",
    "day": 14,
    "word": "accountant",
    "meaning": "n.会计",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-924",
    "day": 14,
    "word": "agriculture",
    "meaning": "n.农业",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-925",
    "day": 14,
    "word": "agricultural",
    "meaning": "adj.农业l的",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-926",
    "day": 14,
    "word": "anthropology",
    "meaning": "n.人类学",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-927",
    "day": 14,
    "word": "archaeology",
    "meaning": "n.（英/美）考古学",
    "alt": "archeology",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-928",
    "day": 14,
    "word": "astronomy",
    "meaning": "n.天文学",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-929",
    "day": 14,
    "word": "astronaut",
    "meaning": "n.宇航员",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-930",
    "day": 14,
    "word": "biology",
    "meaning": "n.生物",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-931",
    "day": 14,
    "word": "business",
    "meaning": "n.商科",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-932",
    "day": 14,
    "word": "chemistry",
    "meaning": "n.化学",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-933",
    "day": 14,
    "word": "chemical",
    "meaning": "adj.化学的",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-934",
    "day": 14,
    "word": "computer science",
    "meaning": "计算机科学",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-935",
    "day": 14,
    "word": "drama",
    "meaning": "n.戏剧",
    "subtopic": "学科专业"
  },
  {
    "id": "d14-936",
    "day": 14,
    "word": "dramatic",
    "meaning": "adj. 戏剧的"
  },
  {
    "id": "d14-937",
    "day": 14,
    "word": "economics",
    "meaning": "n.经济学"
  },
  {
    "id": "d14-938",
    "day": 14,
    "word": "economical",
    "meaning": "adj.经济节约的"
  },
  {
    "id": "d14-939",
    "day": 14,
    "word": "ecology",
    "meaning": "n.生态学"
  },
  {
    "id": "d14-940",
    "day": 14,
    "word": "ecosystem",
    "meaning": "n.生态系统"
  },
  {
    "id": "d14-941",
    "day": 14,
    "word": "eco-friendly",
    "meaning": "adj. 生态友好的，环保的"
  },
  {
    "id": "d14-942",
    "day": 14,
    "word": "engineering",
    "meaning": "n.工程学"
  },
  {
    "id": "d14-943",
    "day": 14,
    "word": "engineer",
    "meaning": "n.工程师"
  },
  {
    "id": "d14-944",
    "day": 14,
    "word": "finance",
    "meaning": "fai'naens;fanens/v筹措资金",
    "alt": "fain a ens"
  },
  {
    "id": "d14-945",
    "day": 14,
    "word": "geography",
    "meaning": "n.地理"
  },
  {
    "id": "d14-946",
    "day": 14,
    "word": "geology",
    "meaning": "n.地质学"
  },
  {
    "id": "d14-947",
    "day": 14,
    "word": "genetics",
    "meaning": "n.遗传学"
  },
  {
    "id": "d14-948",
    "day": 14,
    "word": "gene",
    "meaning": "n.基因"
  },
  {
    "id": "d14-949",
    "day": 14,
    "word": "genetic",
    "meaning": "adj. 基因的；遗传的"
  },
  {
    "id": "d14-950",
    "day": 14,
    "word": "history",
    "meaning": "n.历史"
  },
  {
    "id": "d14-951",
    "day": 14,
    "word": "journalism",
    "meaning": "n.新闻学"
  },
  {
    "id": "d14-952",
    "day": 14,
    "word": "law",
    "meaning": "n.法律"
  },
  {
    "id": "d14-953",
    "day": 14,
    "word": "lawyer",
    "meaning": "n.律师"
  },
  {
    "id": "d14-954",
    "day": 14,
    "word": "literature",
    "meaning": "n.文学"
  },
  {
    "id": "d14-955",
    "day": 14,
    "word": "linguistics",
    "meaning": "n.语言学"
  },
  {
    "id": "d14-956",
    "day": 14,
    "word": "marketing",
    "meaning": "n.市场营销"
  },
  {
    "id": "d14-957",
    "day": 14,
    "word": "mathematics",
    "meaning": "n.数学（简写maths/math）",
    "tip": "注意在拼写mathematics时不要漏掉math后面的e。113"
  },
  {
    "id": "d14-958",
    "day": 14,
    "word": "the mass media",
    "meaning": "大众传媒"
  },
  {
    "id": "d14-959",
    "day": 14,
    "word": "medicine",
    "meaning": "n.医学"
  },
  {
    "id": "d14-960",
    "day": 14,
    "word": "nursing",
    "meaning": "n.护理"
  },
  {
    "id": "d14-961",
    "day": 14,
    "word": "philosophy",
    "meaning": "n.哲学"
  },
  {
    "id": "d14-962",
    "day": 14,
    "word": "photography",
    "meaning": "n.摄影"
  },
  {
    "id": "d14-963",
    "day": 14,
    "word": "physics",
    "meaning": "n.物理学"
  },
  {
    "id": "d14-964",
    "day": 14,
    "word": "politics",
    "meaning": "n.政治"
  },
  {
    "id": "d14-965",
    "day": 14,
    "word": "psychology",
    "meaning": "n.心理学"
  },
  {
    "id": "d14-966",
    "day": 14,
    "word": "sociology",
    "meaning": "n.社会学"
  },
  {
    "id": "d14-967",
    "day": 14,
    "word": "statistics",
    "meaning": "n.统计学"
  },
  {
    "id": "d14-968",
    "day": 14,
    "word": "zoology",
    "meaning": "n.动物学"
  },
  {
    "id": "d14-969",
    "day": 14,
    "word": "course",
    "meaning": "n.课程",
    "subtopic": "课程类型"
  },
  {
    "id": "d14-970",
    "day": 14,
    "word": "compulsory",
    "meaning": "adi必修的",
    "subtopic": "课程类型"
  },
  {
    "id": "d14-971",
    "day": 14,
    "word": "optional course",
    "meaning": "选修课",
    "subtopic": "课程类型"
  },
  {
    "id": "d14-972",
    "day": 14,
    "word": "subject",
    "meaning": "n.科目；主题"
  },
  {
    "id": "d14-973",
    "day": 14,
    "word": "curriculum",
    "meaning": "n.课程"
  },
  {
    "id": "d14-974",
    "day": 14,
    "word": "timetable",
    "meaning": "n.课程表；时间表"
  },
  {
    "id": "d14-975",
    "day": 14,
    "word": "schedule",
    "meaning": "n.时间表",
    "tip": "注意timetable是一个合成词。"
  },
  {
    "id": "d14-976",
    "day": 14,
    "word": "primary",
    "meaning": "adj. 初级的"
  },
  {
    "id": "d14-977",
    "day": 14,
    "word": "intermediate",
    "meaning": "adj. 中级的"
  },
  {
    "id": "d14-978",
    "day": 14,
    "word": "advanced",
    "meaning": "adj. 高级的"
  },
  {
    "id": "d14-979",
    "day": 14,
    "word": "lecture",
    "meaning": "n.讲座；演讲"
  },
  {
    "id": "d14-980",
    "day": 14,
    "word": "module",
    "meaning": "n.模块课程"
  },
  {
    "id": "d14-981",
    "day": 14,
    "word": "session",
    "meaning": "n.一节课"
  },
  {
    "id": "d14-982",
    "day": 14,
    "word": "tutorial",
    "meaning": "n.（大学里师生之间定期的）辅导班"
  },
  {
    "id": "d14-983",
    "day": 14,
    "word": "seminar",
    "meaning": "n.研讨会"
  },
  {
    "id": "d14-984",
    "day": 14,
    "word": "workshop",
    "meaning": "n.研讨会；车间",
    "tip": "注意workshop是一个合成词。"
  },
  {
    "id": "d14-985",
    "day": 14,
    "word": "teamwork",
    "meaning": "n.团队合作"
  },
  {
    "id": "d14-986",
    "day": 14,
    "word": "group discussion",
    "meaning": "小组讨论"
  },
  {
    "id": "d14-987",
    "day": 14,
    "word": "handout",
    "meaning": "n.讲义"
  },
  {
    "id": "d14-988",
    "day": 14,
    "word": "assessment",
    "meaning": "n.评定",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-989",
    "day": 14,
    "word": "evaluation",
    "meaning": "n.评价",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-990",
    "day": 14,
    "word": "self-evaluation",
    "meaning": "n.自我评价",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-991",
    "day": 14,
    "word": "assess",
    "meaning": "u.评定",
    "subtopic": "考核方式",
    "tip": "注意区分assess和access（/aekses/n.使用权；进入权z.使用：接近）的发音和意思，很多考生会混淆。"
  },
  {
    "id": "d14-992",
    "day": 14,
    "word": "homework",
    "meaning": "n.家庭作业",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-993",
    "day": 14,
    "word": "coursework",
    "meaning": "n.作业",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-994",
    "day": 14,
    "word": "assignment",
    "meaning": "n.任务；作业",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-995",
    "day": 14,
    "word": "presentation",
    "meaning": "n.课堂陈述",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-996",
    "day": 14,
    "word": "report",
    "meaning": "n.报告",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-997",
    "day": 14,
    "word": "project",
    "meaning": "n.项目；计划",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-998",
    "day": 14,
    "word": "essay",
    "meaning": "n.（课程）论文；散文",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-999",
    "day": 14,
    "word": "participation",
    "meaning": "n.参与",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-1000",
    "day": 14,
    "word": "participate",
    "meaning": "参与",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-1001",
    "day": 14,
    "word": "participant",
    "meaning": "n.参与者",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-1002",
    "day": 14,
    "word": "attendance",
    "meaning": "n.出勤",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-1003",
    "day": 14,
    "word": "demonstration",
    "meaning": "n.示范",
    "subtopic": "考核方式"
  },
  {
    "id": "d14-1004",
    "day": 14,
    "word": "Power Point",
    "meaning": "n.幻灯片（简写PPT）"
  },
  {
    "id": "d14-1005",
    "day": 14,
    "word": "slide",
    "meaning": "n.幻灯片v滑动"
  },
  {
    "id": "d14-1006",
    "day": 14,
    "word": "exercise",
    "meaning": "n.练习"
  },
  {
    "id": "d14-1007",
    "day": 14,
    "word": "examination",
    "meaning": "n.考试（简写exam）"
  },
  {
    "id": "d14-1008",
    "day": 14,
    "word": "deadline",
    "meaning": "n.截止期限"
  },
  {
    "id": "d14-1009",
    "day": 14,
    "word": "feedback",
    "meaning": "n.反馈"
  },
  {
    "id": "d14-1010",
    "day": 14,
    "word": "error",
    "meaning": "n.错误"
  },
  {
    "id": "d14-1011",
    "day": 14,
    "word": "mistake",
    "meaning": "n.错误"
  },
  {
    "id": "d14-1012",
    "day": 14,
    "word": "accurate",
    "meaning": "adj. 准确的"
  },
  {
    "id": "d14-1013",
    "day": 14,
    "word": "correct",
    "meaning": "adj. 正确的"
  },
  {
    "id": "d14-1014",
    "day": 14,
    "word": "accuracy",
    "meaning": "n.准确；准确性"
  },
  {
    "id": "d14-1015",
    "day": 14,
    "word": "inaccurate",
    "meaning": "adj. 不准确的"
  },
  {
    "id": "d14-1016",
    "day": 14,
    "word": "credit",
    "meaning": "n.学分",
    "tip": "在Section1或Section2中出现时，credit通常意为“信用”；而在Section3中出现时一般意为“学分”。"
  },
  {
    "id": "d14-1017",
    "day": 14,
    "word": "diploma",
    "meaning": "n.毕业证书"
  },
  {
    "id": "d14-1018",
    "day": 14,
    "word": "certificate",
    "meaning": "n.证书"
  },
  {
    "id": "d15-1019",
    "day": 15,
    "word": "library",
    "meaning": "n.图书馆",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1020",
    "day": 15,
    "word": "librarian",
    "meaning": "n.图书管理员",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1021",
    "day": 15,
    "word": "circulation",
    "meaning": "n.流通；循环",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1022",
    "day": 15,
    "word": "register",
    "meaning": "v. 登记；注册",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1023",
    "day": 15,
    "word": "enrol",
    "meaning": "注册",
    "alt": "enroll",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1024",
    "day": 15,
    "word": "registration",
    "meaning": "n.登记；注册",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1025",
    "day": 15,
    "word": "barcode",
    "meaning": "条形码",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1026",
    "day": 15,
    "word": "loan",
    "meaning": "v. 借出；贷款",
    "alt": "la un",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1027",
    "day": 15,
    "word": "lend",
    "meaning": "借出",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1028",
    "day": 15,
    "word": "borrow",
    "meaning": "借入",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1029",
    "day": 15,
    "word": "return",
    "meaning": "v. 归还",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1030",
    "day": 15,
    "word": "catalogue",
    "meaning": "n.（英/美）目录",
    "alt": "catalog",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1031",
    "day": 15,
    "word": "due",
    "meaning": "adj. 到期的",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1032",
    "day": 15,
    "word": "overdue",
    "meaning": "adj. 过期的",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1033",
    "day": 15,
    "word": "renew",
    "meaning": "v.续借；使更新",
    "subtopic": "借书还书"
  },
  {
    "id": "d15-1034",
    "day": 15,
    "word": "recall",
    "meaning": "v. 召回；回忆",
    "subtopic": "借书还书",
    "tip": "“recall过程”指的是图书馆可以召回已被借出的图书，这个过程一般需要七个工作日。"
  },
  {
    "id": "d15-1035",
    "day": 15,
    "word": "fine",
    "meaning": "n.罚款",
    "tip": "在归还过期的图书时，图书馆需要收取一定的罚款，数额一般根据超过的期限来决定。资源种类"
  },
  {
    "id": "d15-1036",
    "day": 15,
    "word": "category",
    "meaning": "n.种类"
  },
  {
    "id": "d15-1037",
    "day": 15,
    "word": "classification",
    "meaning": "n.分类",
    "tip": "注意区分catalogue和category的拼写和意思。"
  },
  {
    "id": "d15-1038",
    "day": 15,
    "word": "reference",
    "meaning": "n.参考；推荐信"
  },
  {
    "id": "d15-1039",
    "day": 15,
    "word": "publish",
    "meaning": "出版（书刊等）"
  },
  {
    "id": "d15-1040",
    "day": 15,
    "word": "publication",
    "meaning": "n.出版；出版物"
  },
  {
    "id": "d15-1041",
    "day": 15,
    "word": "publisher",
    "meaning": "出版者"
  },
  {
    "id": "d15-1042",
    "day": 15,
    "word": "press",
    "meaning": "n.新闻界压"
  },
  {
    "id": "d15-1043",
    "day": 15,
    "word": "author",
    "meaning": "n.作者"
  },
  {
    "id": "d15-1044",
    "day": 15,
    "word": "multimedia",
    "meaning": "n./adj.多媒体（的）"
  },
  {
    "id": "d15-1045",
    "day": 15,
    "word": "multimedia material",
    "meaning": "多媒体素材"
  },
  {
    "id": "d15-1046",
    "day": 15,
    "word": "audio",
    "meaning": "adj. 声音的"
  },
  {
    "id": "d15-1047",
    "day": 15,
    "word": "visual",
    "meaning": "adj.视觉的"
  },
  {
    "id": "d15-1048",
    "day": 15,
    "word": "video",
    "meaning": "n.录像"
  },
  {
    "id": "d15-1049",
    "day": 15,
    "word": "videotape",
    "meaning": "n.录像带"
  },
  {
    "id": "d15-1050",
    "day": 15,
    "word": "cassette",
    "meaning": "n.盒式磁带"
  },
  {
    "id": "d15-1051",
    "day": 15,
    "word": "index",
    "meaning": "n.索引l；指数v为.编索引"
  },
  {
    "id": "d15-1052",
    "day": 15,
    "word": "atlas",
    "meaning": "n.地图集"
  },
  {
    "id": "d15-1053",
    "day": 15,
    "word": "archive",
    "meaning": "n.档案；档案馆把..存档"
  },
  {
    "id": "d15-1054",
    "day": 15,
    "word": "journal",
    "meaning": "n.期刊；日记"
  },
  {
    "id": "d15-1055",
    "day": 15,
    "word": "periodical",
    "meaning": "n.期刊U"
  },
  {
    "id": "d15-1056",
    "day": 15,
    "word": "journalism",
    "meaning": "n.新闻业"
  },
  {
    "id": "d15-1057",
    "day": 15,
    "word": "journalist",
    "meaning": "n.新闻记者",
    "tip": "注意区分joumalist和reporter：reporter特指通信记者和外出采访的记者：journalist泛指新闻工作者，如报纸的编辑。"
  },
  {
    "id": "d15-1058",
    "day": 15,
    "word": "current issue",
    "meaning": "现刊"
  },
  {
    "id": "d15-1059",
    "day": 15,
    "word": "back issue",
    "meaning": "过刊"
  },
  {
    "id": "d15-1060",
    "day": 15,
    "word": "magazine",
    "meaning": "n.杂志"
  },
  {
    "id": "d15-1061",
    "day": 15,
    "word": "fiction",
    "meaning": "n.小说；虚构"
  },
  {
    "id": "d15-1062",
    "day": 15,
    "word": "non-fiction",
    "meaning": "n.非小说类文学作品"
  },
  {
    "id": "d15-1063",
    "day": 15,
    "word": "dictionary",
    "meaning": "n.词典"
  },
  {
    "id": "d15-1064",
    "day": 15,
    "word": "document",
    "meaning": "n.文件"
  },
  {
    "id": "d15-1065",
    "day": 15,
    "word": "documentary",
    "meaning": "n.纪录片"
  },
  {
    "id": "d15-1066",
    "day": 15,
    "word": "textbook",
    "meaning": "n.教科书，课本",
    "tip": "注意textbook是一个合成词。设备种类"
  },
  {
    "id": "d15-1067",
    "day": 15,
    "word": "database",
    "meaning": "n.数据库"
  },
  {
    "id": "d15-1068",
    "day": 15,
    "word": "digital",
    "meaning": "adj.数字的"
  },
  {
    "id": "d15-1069",
    "day": 15,
    "word": "electronic",
    "meaning": "adi电子的"
  },
  {
    "id": "d15-1070",
    "day": 15,
    "word": "laptop",
    "meaning": "n.笔记本电脑"
  },
  {
    "id": "d15-1071",
    "day": 15,
    "word": "computer",
    "meaning": "n.电脑"
  },
  {
    "id": "d15-1072",
    "day": 15,
    "word": "network",
    "meaning": "n.网络"
  },
  {
    "id": "d15-1073",
    "day": 15,
    "word": "access",
    "meaning": "n.进入；接近"
  },
  {
    "id": "d15-1074",
    "day": 15,
    "word": "keyboard",
    "meaning": "n.键盘"
  },
  {
    "id": "d15-1075",
    "day": 15,
    "word": "photocopier",
    "meaning": "n.复ED机"
  },
  {
    "id": "d15-1076",
    "day": 15,
    "word": "copier",
    "meaning": "n.复印机"
  },
  {
    "id": "d15-1077",
    "day": 15,
    "word": "printer",
    "meaning": "n.打E机"
  },
  {
    "id": "d15-1078",
    "day": 15,
    "word": "laser printer",
    "meaning": "激光打ED机"
  },
  {
    "id": "d15-1079",
    "day": 15,
    "word": "CD-ROM",
    "meaning": "n.只读光盘"
  },
  {
    "id": "d15-1080",
    "day": 15,
    "word": "microscope",
    "meaning": "n.显微镜"
  },
  {
    "id": "d15-1081",
    "day": 15,
    "word": "scope",
    "meaning": "n.范围"
  },
  {
    "id": "d15-1082",
    "day": 15,
    "word": "headphones",
    "meaning": "n.（p）双耳式耳机"
  },
  {
    "id": "d15-1083",
    "day": 15,
    "word": "hardware",
    "meaning": "n.硬件"
  },
  {
    "id": "d15-1084",
    "day": 15,
    "word": "software",
    "meaning": "n.软件"
  },
  {
    "id": "d16-1085",
    "day": 16,
    "word": "research",
    "meaning": "n./v.研究",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1086",
    "day": 16,
    "word": "study",
    "meaning": "v. 研究",
    "alt": "st di",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1087",
    "day": 16,
    "word": "investigation",
    "meaning": "n.调查",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1088",
    "day": 16,
    "word": "observation",
    "meaning": "n.观察",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1089",
    "day": 16,
    "word": "poll",
    "meaning": "n.民意调查",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1090",
    "day": 16,
    "word": "method",
    "meaning": "n.方法",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1091",
    "day": 16,
    "word": "methodology",
    "meaning": "n.方法论",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1092",
    "day": 16,
    "word": "approach",
    "meaning": "n.方法.接近",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1093",
    "day": 16,
    "word": "questionnaire",
    "meaning": "n.问卷调查",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1094",
    "day": 16,
    "word": "respondent",
    "meaning": "n.回答问题的人",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1095",
    "day": 16,
    "word": "interview",
    "meaning": "n./w.采访；面试",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1096",
    "day": 16,
    "word": "interviewer",
    "meaning": "n.采访者；面试官",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1097",
    "day": 16,
    "word": "interviewee",
    "meaning": "n.被采访者；被面试者",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1098",
    "day": 16,
    "word": "experiment",
    "meaning": "n.实验试验",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1099",
    "day": 16,
    "word": "laboratory",
    "meaning": "n.实验室（简写lab）",
    "subtopic": "调查研究"
  },
  {
    "id": "d16-1100",
    "day": 16,
    "word": "random",
    "meaning": "adj. 随机的"
  },
  {
    "id": "d16-1101",
    "day": 16,
    "word": "case study",
    "meaning": "个案研究"
  },
  {
    "id": "d16-1102",
    "day": 16,
    "word": "data analysis",
    "meaning": "数据分析"
  },
  {
    "id": "d16-1103",
    "day": 16,
    "word": "calculation",
    "meaning": "n.计算"
  },
  {
    "id": "d16-1104",
    "day": 16,
    "word": "calculator",
    "meaning": "n.计算器"
  },
  {
    "id": "d16-1105",
    "day": 16,
    "word": "academic",
    "meaning": "adj. 学术的",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1106",
    "day": 16,
    "word": "essay",
    "meaning": "n.（为某门课程所写的）短文；散文",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1107",
    "day": 16,
    "word": "paper",
    "meaning": "n.论文；纸",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1108",
    "day": 16,
    "word": "dissertation",
    "meaning": "n.专题论文（尤指大学学位论文）",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1109",
    "day": 16,
    "word": "thesis",
    "meaning": "n.毕业论文",
    "subtopic": "论文要求",
    "tip": "注意thesis的复数形式为theses（/Oi:si:z/）。"
  },
  {
    "id": "d16-1110",
    "day": 16,
    "word": "report",
    "meaning": "n.（对某-课题的）研究报告",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1111",
    "day": 16,
    "word": "proposal",
    "meaning": "n.提案",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1112",
    "day": 16,
    "word": "title",
    "meaning": "n.标题；书刊；头衔",
    "subtopic": "论文要求"
  },
  {
    "id": "d16-1113",
    "day": 16,
    "word": "heading",
    "meaning": "n.标题"
  },
  {
    "id": "d16-1114",
    "day": 16,
    "word": "subtitle",
    "meaning": "n.副标题"
  },
  {
    "id": "d16-1115",
    "day": 16,
    "word": "subheading",
    "meaning": "n.副标题"
  },
  {
    "id": "d16-1116",
    "day": 16,
    "word": "abstract",
    "meaning": "n.摘要adj抽象的"
  },
  {
    "id": "d16-1117",
    "day": 16,
    "word": "content",
    "meaning": "n.目录；内容"
  },
  {
    "id": "d16-1118",
    "day": 16,
    "word": "outline",
    "meaning": "n.纲要"
  },
  {
    "id": "d16-1119",
    "day": 16,
    "word": "chapter",
    "meaning": "n.章节"
  },
  {
    "id": "d16-1120",
    "day": 16,
    "word": "section",
    "meaning": "n.章，节"
  },
  {
    "id": "d16-1121",
    "day": 16,
    "word": "introduction",
    "meaning": "n.引|言；介绍"
  },
  {
    "id": "d16-1122",
    "day": 16,
    "word": "literature review",
    "meaning": "文献综述"
  },
  {
    "id": "d16-1123",
    "day": 16,
    "word": "theoretical",
    "meaning": "adj. 理论上的"
  },
  {
    "id": "d16-1124",
    "day": 16,
    "word": "theory",
    "meaning": "n.理论"
  },
  {
    "id": "d16-1125",
    "day": 16,
    "word": "summary",
    "meaning": "n.概要"
  },
  {
    "id": "d16-1126",
    "day": 16,
    "word": "summarise",
    "meaning": "概括",
    "alt": "summarize"
  },
  {
    "id": "d16-1127",
    "day": 16,
    "word": "conclusion",
    "meaning": "n.结论"
  },
  {
    "id": "d16-1128",
    "day": 16,
    "word": "conclude",
    "meaning": "u.作结论"
  },
  {
    "id": "d16-1129",
    "day": 16,
    "word": "bibliography",
    "meaning": "n.参考书目"
  },
  {
    "id": "d16-1130",
    "day": 16,
    "word": "reference",
    "meaning": "n.参考书目"
  },
  {
    "id": "d16-1131",
    "day": 16,
    "word": "source",
    "meaning": "n.来源；原始资料"
  },
  {
    "id": "d16-1132",
    "day": 16,
    "word": "resource",
    "meaning": "n.资源"
  },
  {
    "id": "d16-1133",
    "day": 16,
    "word": "appendix",
    "meaning": "n.附录",
    "tip": "注意appendix的复数拼写有两种形式：appendices和appendixes133"
  },
  {
    "id": "d16-1134",
    "day": 16,
    "word": "acknowledgement",
    "meaning": "n.感谢"
  },
  {
    "id": "d16-1135",
    "day": 16,
    "word": "draft",
    "meaning": "n.草稿起草"
  },
  {
    "id": "d16-1136",
    "day": 16,
    "word": "format",
    "meaning": "n.格式"
  },
  {
    "id": "d16-1137",
    "day": 16,
    "word": "convention",
    "meaning": "n.惯例；习俗；大会"
  },
  {
    "id": "d16-1138",
    "day": 16,
    "word": "length",
    "meaning": "n.长度"
  },
  {
    "id": "d16-1139",
    "day": 16,
    "word": "layout",
    "meaning": "n.排版；布局"
  },
  {
    "id": "d16-1140",
    "day": 16,
    "word": "numbering",
    "meaning": "n.编号"
  },
  {
    "id": "d16-1141",
    "day": 16,
    "word": "number",
    "meaning": "n.号码.编号"
  },
  {
    "id": "d16-1142",
    "day": 16,
    "word": "page number",
    "meaning": "页码"
  },
  {
    "id": "d16-1143",
    "day": 16,
    "word": "header",
    "meaning": "n.页眉"
  },
  {
    "id": "d16-1144",
    "day": 16,
    "word": "footer",
    "meaning": "n.页脚"
  },
  {
    "id": "d16-1145",
    "day": 16,
    "word": "bullet point",
    "meaning": "要点"
  },
  {
    "id": "d16-1146",
    "day": 16,
    "word": "bullet",
    "meaning": "n.子弹"
  },
  {
    "id": "d16-1147",
    "day": 16,
    "word": "italic",
    "meaning": "n.斜体字adj斜体的"
  },
  {
    "id": "d16-1148",
    "day": 16,
    "word": "label",
    "meaning": "v.标注n.标签"
  },
  {
    "id": "d16-1149",
    "day": 16,
    "word": "typo",
    "meaning": "n.打字错误"
  },
  {
    "id": "d16-1150",
    "day": 16,
    "word": "handwriting",
    "meaning": "n.字迹；书法"
  },
  {
    "id": "d16-1151",
    "day": 16,
    "word": "review",
    "meaning": "n./v.检查；评论"
  },
  {
    "id": "d16-1152",
    "day": 16,
    "word": "revise",
    "meaning": "修正；复习"
  },
  {
    "id": "d16-1153",
    "day": 16,
    "word": "revision",
    "meaning": "n.修改；复习"
  },
  {
    "id": "d16-1154",
    "day": 16,
    "word": "proofread",
    "meaning": "v.校对"
  },
  {
    "id": "d16-1155",
    "day": 16,
    "word": "deadline",
    "meaning": "n.截止日期"
  },
  {
    "id": "d16-1156",
    "day": 16,
    "word": "extension",
    "meaning": "n.延期"
  },
  {
    "id": "d16-1157",
    "day": 16,
    "word": "submit",
    "meaning": "v.提交"
  },
  {
    "id": "d16-1158",
    "day": 16,
    "word": "feedback",
    "meaning": "n.反馈"
  },
  {
    "id": "d17-1159",
    "day": 17,
    "word": "species",
    "meaning": "n.物种",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1160",
    "day": 17,
    "word": "subspecies",
    "meaning": "n.亚种",
    "subtopic": "动物保护",
    "tip": "注意species和subspecies各自的单复数同形。"
  },
  {
    "id": "d17-1161",
    "day": 17,
    "word": "gene",
    "meaning": "n.基因",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1162",
    "day": 17,
    "word": "genetic",
    "meaning": "adj.基因的",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1163",
    "day": 17,
    "word": "creature",
    "meaning": "n.生物",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1164",
    "day": 17,
    "word": "wildlife",
    "meaning": "n.野生动植物",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1165",
    "day": 17,
    "word": "rare animal",
    "meaning": "稀有动物",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1166",
    "day": 17,
    "word": "breed",
    "meaning": "n.品种v.繁殖",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1167",
    "day": 17,
    "word": "endangered",
    "meaning": "adj. 濒临灭绝的",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1168",
    "day": 17,
    "word": "threaten",
    "meaning": "v. 威胁",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1169",
    "day": 17,
    "word": "threat",
    "meaning": "n.威胁",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1170",
    "day": 17,
    "word": "extinction",
    "meaning": "n.灭绝",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1171",
    "day": 17,
    "word": "eradicate",
    "meaning": "v. 根除",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1172",
    "day": 17,
    "word": "infest",
    "meaning": "v.感染",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1173",
    "day": 17,
    "word": "preservation",
    "meaning": "n.保护；保存",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1174",
    "day": 17,
    "word": "protection",
    "meaning": "n.保护",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1175",
    "day": 17,
    "word": "conservation",
    "meaning": "n.保护",
    "subtopic": "动物保护"
  },
  {
    "id": "d17-1176",
    "day": 17,
    "word": "nature reserve",
    "meaning": "自然保护区"
  },
  {
    "id": "d17-1177",
    "day": 17,
    "word": "mammal",
    "meaning": "n.哺乳动物",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1178",
    "day": 17,
    "word": "marine",
    "meaning": "adj. 海洋的",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1179",
    "day": 17,
    "word": "amphibian",
    "meaning": "n.两栖动物",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1180",
    "day": 17,
    "word": "reptile",
    "meaning": "n.爬行动物",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1181",
    "day": 17,
    "word": "bird",
    "meaning": "n.鸟",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1182",
    "day": 17,
    "word": "chick",
    "meaning": "n.小鸡",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1183",
    "day": 17,
    "word": "horse",
    "meaning": "n.马",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1184",
    "day": 17,
    "word": "lion",
    "meaning": "n.狮子",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1185",
    "day": 17,
    "word": "bee",
    "meaning": "n.蜜蜂",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1186",
    "day": 17,
    "word": "honeybee",
    "meaning": "n.蜜蜂",
    "subtopic": "动物种类"
  },
  {
    "id": "d17-1187",
    "day": 17,
    "word": "snake",
    "meaning": "n.蛇",
    "subtopic": "动物种类",
    "tip": "注意区分snake和snack（/snaek/n.点心）的发音和拼写。"
  },
  {
    "id": "d17-1188",
    "day": 17,
    "word": "frog",
    "meaning": "n.青蛙",
    "subtopic": "动物种类",
    "tip": "注意sheep、lamb、goat的区别：lamb指小羔羊，sheep是绵羊，而goat是山羊。"
  },
  {
    "id": "d17-1189",
    "day": 17,
    "word": "camel",
    "meaning": "n.骆驼"
  },
  {
    "id": "d17-1190",
    "day": 17,
    "word": "elephant",
    "meaning": "n.大象"
  },
  {
    "id": "d17-1191",
    "day": 17,
    "word": "rabbit",
    "meaning": "n.兔子"
  },
  {
    "id": "d17-1192",
    "day": 17,
    "word": "monkey",
    "meaning": "n.猴子"
  },
  {
    "id": "d17-1193",
    "day": 17,
    "word": "bat",
    "meaning": "n.蝙蝠"
  },
  {
    "id": "d17-1194",
    "day": 17,
    "word": "rat",
    "meaning": "n.鼠"
  },
  {
    "id": "d17-1195",
    "day": 17,
    "word": "mouse",
    "meaning": "n.老鼠",
    "tip": "注意mouse的复数形式是mice。"
  },
  {
    "id": "d17-1196",
    "day": 17,
    "word": "whale",
    "meaning": "n.鲸",
    "tip": "注意区分whale和wheel（/wi:l/n.轮子）的发音和拼写。"
  },
  {
    "id": "d17-1197",
    "day": 17,
    "word": "dolphin",
    "meaning": "n.海豚"
  },
  {
    "id": "d17-1198",
    "day": 17,
    "word": "shark",
    "meaning": "n.鲨鱼"
  },
  {
    "id": "d17-1199",
    "day": 17,
    "word": "tuna",
    "meaning": "n.金枪鱼"
  },
  {
    "id": "d17-1200",
    "day": 17,
    "word": "crocodile",
    "meaning": "n.鳄鱼"
  },
  {
    "id": "d17-1201",
    "day": 17,
    "word": "insect",
    "meaning": "n.昆虫"
  },
  {
    "id": "d17-1202",
    "day": 17,
    "word": "worm",
    "meaning": "n.蠕虫"
  },
  {
    "id": "d17-1203",
    "day": 17,
    "word": "pest",
    "meaning": "n.害虫"
  },
  {
    "id": "d17-1204",
    "day": 17,
    "word": "pesticide",
    "meaning": "n.杀虫剂"
  },
  {
    "id": "d17-1205",
    "day": 17,
    "word": "parasite",
    "meaning": "n.寄生虫"
  },
  {
    "id": "d17-1206",
    "day": 17,
    "word": "mite",
    "meaning": "n.螨虫"
  },
  {
    "id": "d17-1207",
    "day": 17,
    "word": "earthworm",
    "meaning": "n.蚯l"
  },
  {
    "id": "d17-1208",
    "day": 17,
    "word": "ant",
    "meaning": "n.蚂蚁"
  },
  {
    "id": "d17-1209",
    "day": 17,
    "word": "spider",
    "meaning": "n.蜘蛛"
  },
  {
    "id": "d17-1210",
    "day": 17,
    "word": "lizard",
    "meaning": "n.蜥蜴"
  },
  {
    "id": "d17-1211",
    "day": 17,
    "word": "dinosaur",
    "meaning": "n.恐龙"
  },
  {
    "id": "d17-1212",
    "day": 17,
    "word": "penguin",
    "meaning": "n.企鹅"
  },
  {
    "id": "d17-1213",
    "day": 17,
    "word": "ape",
    "meaning": "n.猿"
  },
  {
    "id": "d17-1214",
    "day": 17,
    "word": "chimpanzee",
    "meaning": "n.黑猩猩"
  },
  {
    "id": "d17-1215",
    "day": 17,
    "word": "gorilla",
    "meaning": "n.大猩猩"
  },
  {
    "id": "d17-1216",
    "day": 17,
    "word": "habitat",
    "meaning": "n.栖息地",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1217",
    "day": 17,
    "word": "migration",
    "meaning": "n.迁徙；移居",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1218",
    "day": 17,
    "word": "behaviour",
    "meaning": "n.（英/美）行为",
    "alt": "be hab i or",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1219",
    "day": 17,
    "word": "feed",
    "meaning": "v. 喂养；进食",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1220",
    "day": 17,
    "word": "reproduce",
    "meaning": "v.繁殖",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1221",
    "day": 17,
    "word": "reproduction",
    "meaning": "n.繁殖",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1222",
    "day": 17,
    "word": "mature",
    "meaning": "adj.成熟的",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1223",
    "day": 17,
    "word": "maturity",
    "meaning": "n.成熟",
    "subtopic": "部位特征"
  },
  {
    "id": "d17-1224",
    "day": 17,
    "word": "feather",
    "meaning": "n.羽毛"
  },
  {
    "id": "d17-1225",
    "day": 17,
    "word": "leather",
    "meaning": "n.皮革"
  },
  {
    "id": "d17-1226",
    "day": 17,
    "word": "fur",
    "meaning": "n.毛皮"
  },
  {
    "id": "d17-1227",
    "day": 17,
    "word": "hair",
    "meaning": "n.毛发"
  },
  {
    "id": "d17-1228",
    "day": 17,
    "word": "wing",
    "meaning": "n.翅膀"
  },
  {
    "id": "d17-1229",
    "day": 17,
    "word": "brain",
    "meaning": "n.大脑"
  },
  {
    "id": "d17-1230",
    "day": 17,
    "word": "ear",
    "meaning": "n.耳朵"
  },
  {
    "id": "d17-1231",
    "day": 17,
    "word": "hearing",
    "meaning": "n.听力，听觉"
  },
  {
    "id": "d17-1232",
    "day": 17,
    "word": "eye",
    "meaning": "n.眼睛"
  },
  {
    "id": "d17-1233",
    "day": 17,
    "word": "eyesight",
    "meaning": "n.视力"
  },
  {
    "id": "d17-1234",
    "day": 17,
    "word": "vision",
    "meaning": "n.视力"
  },
  {
    "id": "d17-1235",
    "day": 17,
    "word": "smell",
    "meaning": "n.嗅觉"
  },
  {
    "id": "d17-1236",
    "day": 17,
    "word": "tail",
    "meaning": "n.尾巴"
  },
  {
    "id": "d17-1237",
    "day": 17,
    "word": "fin",
    "meaning": "n.鱼鳍"
  },
  {
    "id": "d17-1238",
    "day": 17,
    "word": "lung",
    "meaning": "n.肺"
  },
  {
    "id": "d17-1239",
    "day": 17,
    "word": "kidney",
    "meaning": "n.肾脏"
  },
  {
    "id": "d17-1240",
    "day": 17,
    "word": "bone",
    "meaning": "n.骨头"
  },
  {
    "id": "d17-1241",
    "day": 17,
    "word": "skeleton",
    "meaning": "n.骨骼"
  },
  {
    "id": "d17-1242",
    "day": 17,
    "word": "spine",
    "meaning": "n.脊柱"
  },
  {
    "id": "d17-1243",
    "day": 17,
    "word": "blood",
    "meaning": "n.血液"
  },
  {
    "id": "d18-1244",
    "day": 18,
    "word": "environment",
    "meaning": "n.环境"
  },
  {
    "id": "d18-1245",
    "day": 18,
    "word": "planet",
    "meaning": "n.行星，星球"
  },
  {
    "id": "d18-1246",
    "day": 18,
    "word": "star",
    "meaning": "恒星"
  },
  {
    "id": "d18-1247",
    "day": 18,
    "word": "satellite",
    "meaning": "n.卫星"
  },
  {
    "id": "d18-1248",
    "day": 18,
    "word": "global warming",
    "meaning": "全球变暖"
  },
  {
    "id": "d18-1249",
    "day": 18,
    "word": "the greenhouse effect",
    "meaning": "温室效应"
  },
  {
    "id": "d18-1250",
    "day": 18,
    "word": "tropical",
    "meaning": "adj.热带的"
  },
  {
    "id": "d18-1251",
    "day": 18,
    "word": "climate",
    "meaning": "n.气候"
  },
  {
    "id": "d18-1252",
    "day": 18,
    "word": "weather",
    "meaning": "n.天气；气象"
  },
  {
    "id": "d18-1253",
    "day": 18,
    "word": "temperature",
    "meaning": "n.温度"
  },
  {
    "id": "d18-1254",
    "day": 18,
    "word": "temperate",
    "meaning": "adj. 温和的",
    "tip": "temperature在考试中考查过多次，注意拼写。"
  },
  {
    "id": "d18-1255",
    "day": 18,
    "word": "windy",
    "meaning": "adi多风的；有风的"
  },
  {
    "id": "d18-1256",
    "day": 18,
    "word": "shady",
    "meaning": "adj. 阴凉的"
  },
  {
    "id": "d18-1257",
    "day": 18,
    "word": "shade",
    "meaning": "n.树荫；阴影"
  },
  {
    "id": "d18-1258",
    "day": 18,
    "word": "humid",
    "meaning": "adj.潮湿的"
  },
  {
    "id": "d18-1259",
    "day": 18,
    "word": "moist",
    "meaning": "adj.潮湿的"
  },
  {
    "id": "d18-1260",
    "day": 18,
    "word": "moisture",
    "meaning": "n.潮湿"
  },
  {
    "id": "d18-1261",
    "day": 18,
    "word": "humidity",
    "meaning": "n.湿度；潮湿"
  },
  {
    "id": "d18-1262",
    "day": 18,
    "word": "rainfall",
    "meaning": "n.降雨；降雨量"
  },
  {
    "id": "d18-1263",
    "day": 18,
    "word": "snowfall",
    "meaning": "n.降雪；降雪量"
  },
  {
    "id": "d18-1264",
    "day": 18,
    "word": "ocean current",
    "meaning": "洋流"
  },
  {
    "id": "d18-1265",
    "day": 18,
    "word": "currency",
    "meaning": "n.货币",
    "tip": "current是多义词，在考试中常用作形容词，意为“现在的”；在银行场景中提及的currentaccount意为“活期账户”；另外，作名词时意为“（电、水、气）流”。"
  },
  {
    "id": "d18-1266",
    "day": 18,
    "word": "sea level",
    "meaning": "海平面"
  },
  {
    "id": "d18-1267",
    "day": 18,
    "word": "flooding",
    "meaning": "n.洪水泛滥"
  },
  {
    "id": "d18-1268",
    "day": 18,
    "word": "flood",
    "meaning": "n.洪水"
  },
  {
    "id": "d18-1269",
    "day": 18,
    "word": "energy",
    "meaning": "n.能量；精力"
  },
  {
    "id": "d18-1270",
    "day": 18,
    "word": "energetic",
    "meaning": "adi精力充沛的"
  },
  {
    "id": "d18-1271",
    "day": 18,
    "word": "solar",
    "meaning": "adj.太阳的"
  },
  {
    "id": "d18-1272",
    "day": 18,
    "word": "nuclear",
    "meaning": "adj. 原子能的，核的"
  },
  {
    "id": "d18-1273",
    "day": 18,
    "word": "hothouse",
    "meaning": "n.温室"
  },
  {
    "id": "d18-1274",
    "day": 18,
    "word": "greenhouse",
    "meaning": "n.温室"
  },
  {
    "id": "d18-1275",
    "day": 18,
    "word": "fuel",
    "meaning": "n.燃料"
  },
  {
    "id": "d18-1276",
    "day": 18,
    "word": "biofuel",
    "meaning": "n.生物燃料"
  },
  {
    "id": "d18-1277",
    "day": 18,
    "word": "coal",
    "meaning": "n.煤"
  },
  {
    "id": "d18-1278",
    "day": 18,
    "word": "firewood",
    "meaning": "n.柴火"
  },
  {
    "id": "d18-1279",
    "day": 18,
    "word": "fertilise",
    "meaning": "v. （英/美）施肥",
    "alt": "fertilize"
  },
  {
    "id": "d18-1280",
    "day": 18,
    "word": "fertiliser",
    "meaning": "n.（英/美）肥料",
    "alt": "fertilizer"
  },
  {
    "id": "d18-1281",
    "day": 18,
    "word": "fertile",
    "meaning": "adj. 肥沃的"
  },
  {
    "id": "d18-1282",
    "day": 18,
    "word": "carbon dioxide",
    "meaning": "二氧化碳（简写CO2）"
  },
  {
    "id": "d18-1283",
    "day": 18,
    "word": "oxygen",
    "meaning": "n.氧气（简写O2）"
  },
  {
    "id": "d18-1284",
    "day": 18,
    "word": "nitrogen",
    "meaning": "n.氮气（简写N2）"
  },
  {
    "id": "d18-1285",
    "day": 18,
    "word": "soil",
    "meaning": "n.士壤"
  },
  {
    "id": "d18-1286",
    "day": 18,
    "word": "mud",
    "meaning": "n.泥"
  },
  {
    "id": "d18-1287",
    "day": 18,
    "word": "erosion",
    "meaning": "n.腐蚀，侵蚀",
    "tip": "注意erosion的动词形式是erode，而不是erose。"
  },
  {
    "id": "d18-1288",
    "day": 18,
    "word": "pollution",
    "meaning": "n.污染"
  },
  {
    "id": "d18-1289",
    "day": 18,
    "word": "contamination",
    "meaning": "n.污染"
  },
  {
    "id": "d18-1290",
    "day": 18,
    "word": "pollute",
    "meaning": "v. 污染"
  },
  {
    "id": "d18-1291",
    "day": 18,
    "word": "garbage",
    "meaning": "n.垃圾"
  },
  {
    "id": "d18-1292",
    "day": 18,
    "word": "trash",
    "meaning": "n.垃圾"
  },
  {
    "id": "d18-1293",
    "day": 18,
    "word": "rubbish",
    "meaning": "n.垃圾"
  },
  {
    "id": "d18-1294",
    "day": 18,
    "word": "litter",
    "meaning": "n.垃圾"
  },
  {
    "id": "d18-1295",
    "day": 18,
    "word": "waste",
    "meaning": "n.废弃物；浪费"
  },
  {
    "id": "d18-1296",
    "day": 18,
    "word": "incineration",
    "meaning": "n.焚烧"
  },
  {
    "id": "d18-1297",
    "day": 18,
    "word": "chewing gum",
    "meaning": "口香糖"
  },
  {
    "id": "d18-1298",
    "day": 18,
    "word": "plastic bag",
    "meaning": "塑料袋"
  },
  {
    "id": "d18-1299",
    "day": 18,
    "word": "dust",
    "meaning": "n.灰尘"
  },
  {
    "id": "d18-1300",
    "day": 18,
    "word": "dirt",
    "meaning": "n.灰尘"
  },
  {
    "id": "d18-1301",
    "day": 18,
    "word": "dusty",
    "meaning": "adj.布满灰尘的"
  },
  {
    "id": "d18-1302",
    "day": 18,
    "word": "dirty",
    "meaning": "adj.脏的"
  },
  {
    "id": "d18-1303",
    "day": 18,
    "word": "recycle",
    "meaning": "回收"
  },
  {
    "id": "d18-1304",
    "day": 18,
    "word": "recycling",
    "meaning": "n.回收"
  },
  {
    "id": "d18-1305",
    "day": 18,
    "word": "disposal",
    "meaning": "n.处理；支配"
  },
  {
    "id": "d18-1306",
    "day": 18,
    "word": "sustainable",
    "meaning": "ad可持续的"
  },
  {
    "id": "d18-1307",
    "day": 18,
    "word": "conservation",
    "meaning": "n.保护；保存"
  },
  {
    "id": "d18-1308",
    "day": 18,
    "word": "preservation",
    "meaning": "n.保护；保存"
  },
  {
    "id": "d18-1309",
    "day": 18,
    "word": "nature reserve",
    "meaning": "自然保护区"
  },
  {
    "id": "d18-1310",
    "day": 18,
    "word": "awareness",
    "meaning": "n.意识"
  },
  {
    "id": "d19-1311",
    "day": 19,
    "word": "economy",
    "meaning": "n.经济",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1312",
    "day": 19,
    "word": "economics",
    "meaning": "n.经济学",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1313",
    "day": 19,
    "word": "economic",
    "meaning": "adj.经济的",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1314",
    "day": 19,
    "word": "economical",
    "meaning": "adj. 节约的，节俭的",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1315",
    "day": 19,
    "word": "flourish",
    "meaning": "v. 繁荣；兴旺",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1316",
    "day": 19,
    "word": "flourishing",
    "meaning": "ad繁荣的",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1317",
    "day": 19,
    "word": "investment",
    "meaning": "n.投资",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1318",
    "day": 19,
    "word": "invest",
    "meaning": "投资",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1319",
    "day": 19,
    "word": "reinvest",
    "meaning": "再投资",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1320",
    "day": 19,
    "word": "finance",
    "meaning": "fainens;fancens/v为提供资金",
    "alt": "fain a ens",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1321",
    "day": 19,
    "word": "financial",
    "meaning": "adj. 财政的；金融的",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1322",
    "day": 19,
    "word": "sponsor",
    "meaning": "n.赞助商赞助",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1323",
    "day": 19,
    "word": "business",
    "meaning": "n.商业",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1324",
    "day": 19,
    "word": "commercial",
    "meaning": "adj. 商业l的n.广告",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1325",
    "day": 19,
    "word": "commerce",
    "meaning": "n.商务；商业",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1326",
    "day": 19,
    "word": "e-commerce",
    "meaning": "n.电子商务",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1327",
    "day": 19,
    "word": "stock",
    "meaning": "n.股票",
    "subtopic": "商业发展"
  },
  {
    "id": "d19-1328",
    "day": 19,
    "word": "share",
    "meaning": "n.股份；份额",
    "subtopic": "商业发展",
    "tip": "share作动词意为“分享”，作名词则意为“股票”"
  },
  {
    "id": "d19-1329",
    "day": 19,
    "word": "market",
    "meaning": "n.市场；集市"
  },
  {
    "id": "d19-1330",
    "day": 19,
    "word": "supermarket",
    "meaning": "n.超市"
  },
  {
    "id": "d19-1331",
    "day": 19,
    "word": "marketing",
    "meaning": "n.市场营销"
  },
  {
    "id": "d19-1332",
    "day": 19,
    "word": "retail",
    "meaning": "n./v.零售"
  },
  {
    "id": "d19-1333",
    "day": 19,
    "word": "retailer",
    "meaning": "n.零售商"
  },
  {
    "id": "d19-1334",
    "day": 19,
    "word": "wholesale",
    "meaning": "n.批发"
  },
  {
    "id": "d19-1335",
    "day": 19,
    "word": "chain",
    "meaning": "n.连锁店；链"
  },
  {
    "id": "d19-1336",
    "day": 19,
    "word": "distribute",
    "meaning": "v.分配"
  },
  {
    "id": "d19-1337",
    "day": 19,
    "word": "distribution",
    "meaning": "n.分配"
  },
  {
    "id": "d19-1338",
    "day": 19,
    "word": "sale",
    "meaning": "n.销售"
  },
  {
    "id": "d19-1339",
    "day": 19,
    "word": "salesperson",
    "meaning": "n.售货员"
  },
  {
    "id": "d19-1340",
    "day": 19,
    "word": "advertise",
    "meaning": "v.做广告；公布"
  },
  {
    "id": "d19-1341",
    "day": 19,
    "word": "advertisement",
    "meaning": "n.广告（简写ad/advert）"
  },
  {
    "id": "d19-1342",
    "day": 19,
    "word": "profit",
    "meaning": "n.利润；利益"
  },
  {
    "id": "d19-1343",
    "day": 19,
    "word": "profitable",
    "meaning": "adj.有利润的"
  },
  {
    "id": "d19-1344",
    "day": 19,
    "word": "manufacture",
    "meaning": "v.制造"
  },
  {
    "id": "d19-1345",
    "day": 19,
    "word": "manufacturer",
    "meaning": "n.制造商"
  },
  {
    "id": "d19-1346",
    "day": 19,
    "word": "warehouse",
    "meaning": "n.仓库"
  },
  {
    "id": "d19-1347",
    "day": 19,
    "word": "storehouse",
    "meaning": "n.仓库"
  },
  {
    "id": "d19-1348",
    "day": 19,
    "word": "stockroom",
    "meaning": "n.仓库"
  },
  {
    "id": "d19-1349",
    "day": 19,
    "word": "storage",
    "meaning": "n.存储"
  },
  {
    "id": "d19-1350",
    "day": 19,
    "word": "port",
    "meaning": "n.港口"
  },
  {
    "id": "d19-1351",
    "day": 19,
    "word": "factory",
    "meaning": "n.I厂"
  },
  {
    "id": "d19-1352",
    "day": 19,
    "word": "compete",
    "meaning": "v. 竞争；竞赛"
  },
  {
    "id": "d19-1353",
    "day": 19,
    "word": "competition",
    "meaning": "n.竞争；比赛"
  },
  {
    "id": "d19-1354",
    "day": 19,
    "word": "competitive",
    "meaning": "adj. 有竞争力的"
  },
  {
    "id": "d19-1355",
    "day": 19,
    "word": "cooperation",
    "meaning": "n.合作"
  },
  {
    "id": "d19-1356",
    "day": 19,
    "word": "cooperative",
    "meaning": "adj. 合作的"
  },
  {
    "id": "d19-1357",
    "day": 19,
    "word": "risk",
    "meaning": "n.风险"
  },
  {
    "id": "d19-1358",
    "day": 19,
    "word": "low-risk",
    "meaning": "adj. 低风险的"
  },
  {
    "id": "d19-1359",
    "day": 19,
    "word": "risky",
    "meaning": "adj.有风险的"
  },
  {
    "id": "d19-1360",
    "day": 19,
    "word": "rival",
    "meaning": "n.竞争对手"
  },
  {
    "id": "d19-1361",
    "day": 19,
    "word": "competitor",
    "meaning": "n.竞争对手"
  },
  {
    "id": "d19-1362",
    "day": 19,
    "word": "interest",
    "meaning": "n.利息；利益",
    "tip": "interest是多义词，大家比较熟悉的含义是“兴趣爱好”，但在经济类话题中则通常意为“利息或利益”。"
  },
  {
    "id": "d19-1363",
    "day": 19,
    "word": "innovation",
    "meaning": "n.改革，创新"
  },
  {
    "id": "d19-1364",
    "day": 19,
    "word": "innovative",
    "meaning": "adi创新的"
  },
  {
    "id": "d19-1365",
    "day": 19,
    "word": "machine",
    "meaning": "n.机械"
  },
  {
    "id": "d19-1366",
    "day": 19,
    "word": "machinery",
    "meaning": "n.（总称）机器"
  },
  {
    "id": "d19-1367",
    "day": 19,
    "word": "organisation",
    "meaning": "n.（英/美）组织；机构",
    "alt": "organization",
    "subtopic": "企业管理"
  },
  {
    "id": "d19-1368",
    "day": 19,
    "word": "company",
    "meaning": "n.公司"
  },
  {
    "id": "d19-1369",
    "day": 19,
    "word": "corporation",
    "meaning": "n.公司"
  },
  {
    "id": "d19-1370",
    "day": 19,
    "word": "employment",
    "meaning": "n.就业；受雇"
  },
  {
    "id": "d19-1371",
    "day": 19,
    "word": "unemployment",
    "meaning": "n.失业"
  },
  {
    "id": "d19-1372",
    "day": 19,
    "word": "labour",
    "meaning": "n.（英/美）劳动力，人工",
    "alt": "labor"
  },
  {
    "id": "d19-1373",
    "day": 19,
    "word": "workforce",
    "meaning": "n.劳动力"
  },
  {
    "id": "d19-1374",
    "day": 19,
    "word": "slave",
    "meaning": "n.奴隶"
  },
  {
    "id": "d19-1375",
    "day": 19,
    "word": "slavery",
    "meaning": "n.奴隶制"
  },
  {
    "id": "d19-1376",
    "day": 19,
    "word": "leadership",
    "meaning": "n.领导能力"
  },
  {
    "id": "d19-1377",
    "day": 19,
    "word": "dismiss",
    "meaning": "v. 解雇"
  },
  {
    "id": "d19-1378",
    "day": 19,
    "word": "recruit",
    "meaning": "n.招聘",
    "alt": "ri'krut"
  },
  {
    "id": "d19-1379",
    "day": 19,
    "word": "tax",
    "meaning": "n.税"
  },
  {
    "id": "d19-1380",
    "day": 19,
    "word": "taxation",
    "meaning": "n.税，税收"
  },
  {
    "id": "d19-1381",
    "day": 19,
    "word": "revenue",
    "meaning": "n.（政府的）税收；收入"
  },
  {
    "id": "d19-1382",
    "day": 19,
    "word": "cost-effective",
    "meaning": "adj. 有成本效益的；划算的"
  },
  {
    "id": "d19-1383",
    "day": 19,
    "word": "strategy",
    "meaning": "n.策略"
  },
  {
    "id": "d19-1384",
    "day": 19,
    "word": "tactic",
    "meaning": "n.策略"
  },
  {
    "id": "d19-1385",
    "day": 19,
    "word": "promotion",
    "meaning": "n.宣传；促销"
  },
  {
    "id": "d19-1386",
    "day": 19,
    "word": "outcome",
    "meaning": "n.结果"
  },
  {
    "id": "d19-1387",
    "day": 19,
    "word": "budget",
    "meaning": "n.预算"
  },
  {
    "id": "d19-1388",
    "day": 19,
    "word": "crisis",
    "meaning": "n.危机"
  },
  {
    "id": "d19-1389",
    "day": 19,
    "word": "crime",
    "meaning": "n.罪行"
  },
  {
    "id": "d19-1390",
    "day": 19,
    "word": "criminal",
    "meaning": "n.罪犯"
  },
  {
    "id": "d19-1391",
    "day": 19,
    "word": "trade",
    "meaning": "n.贸易，交易"
  },
  {
    "id": "d19-1392",
    "day": 19,
    "word": "bargain",
    "meaning": "n.交易；减价品讨价还价"
  },
  {
    "id": "d20-1393",
    "day": 20,
    "word": "industry",
    "meaning": "n.工业；行业",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1394",
    "day": 20,
    "word": "industrial",
    "meaning": "adjI业的",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1395",
    "day": 20,
    "word": "revolution",
    "meaning": "n.革命",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1396",
    "day": 20,
    "word": "manufacture",
    "meaning": "v.制造",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1397",
    "day": 20,
    "word": "mass-produce",
    "meaning": "u.大批量生产",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1398",
    "day": 20,
    "word": "manufacturer",
    "meaning": "n.制造商",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1399",
    "day": 20,
    "word": "manufacturing",
    "meaning": "n.制造业",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1400",
    "day": 20,
    "word": "technology",
    "meaning": "n.科技；工艺",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1401",
    "day": 20,
    "word": "technical",
    "meaning": "adj.技术的",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1402",
    "day": 20,
    "word": "technician",
    "meaning": "n.技术人员",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1403",
    "day": 20,
    "word": "function",
    "meaning": "n.功能，作用",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1404",
    "day": 20,
    "word": "management",
    "meaning": "n.管理",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1405",
    "day": 20,
    "word": "craftsman",
    "meaning": "n.工匠；手工艺者",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1406",
    "day": 20,
    "word": "craftsperson",
    "meaning": "n.I匠",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1407",
    "day": 20,
    "word": "craft",
    "meaning": "n.工艺；手艺",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1408",
    "day": 20,
    "word": "textile",
    "meaning": "n.纺织品",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1409",
    "day": 20,
    "word": "workforce",
    "meaning": "n.劳动力；全体员工",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1410",
    "day": 20,
    "word": "workload",
    "meaning": "n.工作量",
    "subtopic": "传统工业"
  },
  {
    "id": "d20-1411",
    "day": 20,
    "word": "workplace",
    "meaning": "n.工作场所"
  },
  {
    "id": "d20-1412",
    "day": 20,
    "word": "workshop",
    "meaning": "n.车间；研讨会",
    "tip": "注意workforce、workload、workplace、workshop都是合成词。信息科技"
  },
  {
    "id": "d20-1413",
    "day": 20,
    "word": "innovation",
    "meaning": "n.创新"
  },
  {
    "id": "d20-1414",
    "day": 20,
    "word": "innovative",
    "meaning": "adj.创新的；新颖的"
  },
  {
    "id": "d20-1415",
    "day": 20,
    "word": "creativity",
    "meaning": "n.创造力"
  },
  {
    "id": "d20-1416",
    "day": 20,
    "word": "robot",
    "meaning": "n.机器人"
  },
  {
    "id": "d20-1417",
    "day": 20,
    "word": "automatic",
    "meaning": "adj.自动的"
  },
  {
    "id": "d20-1418",
    "day": 20,
    "word": "automation",
    "meaning": "n.自动化"
  },
  {
    "id": "d20-1419",
    "day": 20,
    "word": "manual",
    "meaning": "adj. 手工的；体力的n.手册"
  },
  {
    "id": "d20-1420",
    "day": 20,
    "word": "satellite",
    "meaning": "n.人造卫星"
  },
  {
    "id": "d20-1421",
    "day": 20,
    "word": "electronic",
    "meaning": "adj. 电子的",
    "tip": "注意区分electronic和electric（/rlektrik/adj.电的）的发音和拼写。"
  },
  {
    "id": "d20-1422",
    "day": 20,
    "word": "software",
    "meaning": "n.软件"
  },
  {
    "id": "d20-1423",
    "day": 20,
    "word": "hardware",
    "meaning": "n.硬件"
  },
  {
    "id": "d20-1424",
    "day": 20,
    "word": "microchip",
    "meaning": "n.微芯片"
  },
  {
    "id": "d20-1425",
    "day": 20,
    "word": "microfilm",
    "meaning": "n.微缩胶卷；微缩拍摄"
  },
  {
    "id": "d20-1426",
    "day": 20,
    "word": "microscope",
    "meaning": "n.显微镜"
  },
  {
    "id": "d20-1427",
    "day": 20,
    "word": "virus",
    "meaning": "n.病毒"
  },
  {
    "id": "d20-1428",
    "day": 20,
    "word": "programme",
    "meaning": "n.（英/美）程序",
    "alt": "program"
  },
  {
    "id": "d20-1429",
    "day": 20,
    "word": "programmer",
    "meaning": "程序员"
  },
  {
    "id": "d20-1430",
    "day": 20,
    "word": "programming",
    "meaning": "n.编程"
  },
  {
    "id": "d20-1431",
    "day": 20,
    "word": "process",
    "meaning": "n.过程v加工；处理"
  },
  {
    "id": "d20-1432",
    "day": 20,
    "word": "procedure",
    "meaning": "n.程序，步骤"
  },
  {
    "id": "d20-1433",
    "day": 20,
    "word": "monitor",
    "meaning": "n.显示器；监视器监控"
  },
  {
    "id": "d20-1434",
    "day": 20,
    "word": "quality",
    "meaning": "n.质量"
  },
  {
    "id": "d20-1435",
    "day": 20,
    "word": "quantity",
    "meaning": "数量"
  },
  {
    "id": "d20-1436",
    "day": 20,
    "word": "speed",
    "meaning": "n.速度加速"
  },
  {
    "id": "d20-1437",
    "day": 20,
    "word": "elastic",
    "meaning": "adj. 有弹性的；灵活的"
  },
  {
    "id": "d20-1438",
    "day": 20,
    "word": "flexible",
    "meaning": "adj. 灵活的"
  },
  {
    "id": "d20-1439",
    "day": 20,
    "word": "flexibility",
    "meaning": "n.灵活性"
  },
  {
    "id": "d20-1440",
    "day": 20,
    "word": "smooth",
    "meaning": "adj. 光滑的；顺利的"
  },
  {
    "id": "d20-1441",
    "day": 20,
    "word": "rough",
    "meaning": "adj.粗糙的"
  },
  {
    "id": "d20-1442",
    "day": 20,
    "word": "effective",
    "meaning": "adj. 有效的"
  },
  {
    "id": "d20-1443",
    "day": 20,
    "word": "ineffective",
    "meaning": "adj.无效的"
  },
  {
    "id": "d20-1444",
    "day": 20,
    "word": "effectiveness",
    "meaning": "n.效力"
  },
  {
    "id": "d20-1445",
    "day": 20,
    "word": "cost-effective",
    "meaning": "adj. 划算的"
  },
  {
    "id": "d20-1446",
    "day": 20,
    "word": "inefficient",
    "meaning": "adj.效率低的"
  },
  {
    "id": "d20-1447",
    "day": 20,
    "word": "efficiency",
    "meaning": "n.效率"
  },
  {
    "id": "d21-1448",
    "day": 21,
    "word": "health",
    "meaning": "n.健康"
  },
  {
    "id": "d21-1449",
    "day": 21,
    "word": "healthy",
    "meaning": "adj. 健康的"
  },
  {
    "id": "d21-1450",
    "day": 21,
    "word": "healthcare",
    "meaning": "医疗保健"
  },
  {
    "id": "d21-1451",
    "day": 21,
    "word": "lifespan",
    "meaning": "n.寿命"
  },
  {
    "id": "d21-1452",
    "day": 21,
    "word": "lifetime",
    "meaning": "n.寿命"
  },
  {
    "id": "d21-1453",
    "day": 21,
    "word": "lifestyle",
    "meaning": "n.生活方式"
  },
  {
    "id": "d21-1454",
    "day": 21,
    "word": "pressure",
    "meaning": "n.压力"
  },
  {
    "id": "d21-1455",
    "day": 21,
    "word": "stress",
    "meaning": "压力"
  },
  {
    "id": "d21-1456",
    "day": 21,
    "word": "mental",
    "meaning": "adj.精神的"
  },
  {
    "id": "d21-1457",
    "day": 21,
    "word": "physical",
    "meaning": "adj.身体上的",
    "tip": "注意区分mental和metal（/metl/n.金属）的发音和拼写。"
  },
  {
    "id": "d21-1458",
    "day": 21,
    "word": "emotion",
    "meaning": "n.情绪"
  },
  {
    "id": "d21-1459",
    "day": 21,
    "word": "emotional",
    "meaning": "adj.情绪上的"
  },
  {
    "id": "d21-1460",
    "day": 21,
    "word": "mood",
    "meaning": "n.心情"
  },
  {
    "id": "d21-1461",
    "day": 21,
    "word": "memory",
    "meaning": "n.记忆；记忆力"
  },
  {
    "id": "d21-1462",
    "day": 21,
    "word": "medical",
    "meaning": "adj. 医学的"
  },
  {
    "id": "d21-1463",
    "day": 21,
    "word": "medicine",
    "meaning": "n.药；医学"
  },
  {
    "id": "d21-1464",
    "day": 21,
    "word": "medication",
    "meaning": "n.药物"
  },
  {
    "id": "d21-1465",
    "day": 21,
    "word": "ageing",
    "meaning": "n.老化",
    "alt": "aging"
  },
  {
    "id": "d21-1466",
    "day": 21,
    "word": "generation",
    "meaning": "n.-代人"
  },
  {
    "id": "d21-1467",
    "day": 21,
    "word": "citizen",
    "meaning": "n.公民；市民"
  },
  {
    "id": "d21-1468",
    "day": 21,
    "word": "citizenship",
    "meaning": "n.公民身份，国籍"
  },
  {
    "id": "d21-1469",
    "day": 21,
    "word": "retire",
    "meaning": "v.退休"
  },
  {
    "id": "d21-1470",
    "day": 21,
    "word": "retirement",
    "meaning": "n.退休",
    "tip": "注意区分retire和retail（/riteil/n./.零售）的发音和拼写。"
  },
  {
    "id": "d21-1471",
    "day": 21,
    "word": "companionship",
    "meaning": "n.陪伴；友谊"
  },
  {
    "id": "d21-1472",
    "day": 21,
    "word": "allergy",
    "meaning": "n.（对食物、花粉、虫咬等的）过敏症"
  },
  {
    "id": "d21-1473",
    "day": 21,
    "word": "allergic",
    "meaning": "adj. 对...过敏"
  },
  {
    "id": "d21-1474",
    "day": 21,
    "word": "breathe",
    "meaning": "呼吸"
  },
  {
    "id": "d21-1475",
    "day": 21,
    "word": "breath",
    "meaning": "n.呼吸"
  },
  {
    "id": "d21-1476",
    "day": 21,
    "word": "digestion",
    "meaning": "n.消化"
  },
  {
    "id": "d21-1477",
    "day": 21,
    "word": "indigestion",
    "meaning": "n.消化不良"
  },
  {
    "id": "d21-1478",
    "day": 21,
    "word": "disabled",
    "meaning": "adj. 残疾的"
  },
  {
    "id": "d21-1479",
    "day": 21,
    "word": "handicapped",
    "meaning": "adj. 残疾的"
  },
  {
    "id": "d21-1480",
    "day": 21,
    "word": "physically",
    "meaning": "弱智的"
  },
  {
    "id": "d21-1481",
    "day": 21,
    "word": "disease",
    "meaning": "n.疾病"
  },
  {
    "id": "d21-1482",
    "day": 21,
    "word": "illness",
    "meaning": "n.疾病"
  },
  {
    "id": "d21-1483",
    "day": 21,
    "word": "sickness",
    "meaning": "n.疾病"
  },
  {
    "id": "d21-1484",
    "day": 21,
    "word": "emergency",
    "meaning": "n.紧急情况"
  },
  {
    "id": "d21-1485",
    "day": 21,
    "word": "first aid",
    "meaning": "急救"
  },
  {
    "id": "d21-1486",
    "day": 21,
    "word": "freedom",
    "meaning": "n.自由"
  },
  {
    "id": "d21-1487",
    "day": 21,
    "word": "immune",
    "meaning": "adji免疫的"
  },
  {
    "id": "d21-1488",
    "day": 21,
    "word": "nutrition",
    "meaning": "n.营养；营养学"
  },
  {
    "id": "d21-1489",
    "day": 21,
    "word": "intake",
    "meaning": "n.摄入量"
  },
  {
    "id": "d21-1490",
    "day": 21,
    "word": "awareness",
    "meaning": "n.意识"
  },
  {
    "id": "d21-1491",
    "day": 21,
    "word": "improvement",
    "meaning": "n.改善"
  }
];
