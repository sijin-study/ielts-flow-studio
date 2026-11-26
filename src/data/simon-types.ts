export type SentenceRole = "topic" | "logic" | "example" | "overview" | "contrast";

export interface GoldPhrase {
  phrase: string;
  zh: string;
  tip: string;
}

export interface EssaySegment {
  text: string;
  role: SentenceRole;
}

export interface SimonEssayItem {
  id: string;
  sourceLabel: string;
  taskType: "Task 2" | "Task 1";
  category:
    | "职场与经济"
    | "科技与生活"
    | "教育与个人"
    | "社会与政策"
    | "环境与城市"
    | "动态图表"
    | "静态对比"
    | "地图与流程";
  titleZh: string;
  promptEn: string;
  paragraphs: {
    heading: string;
    segments: EssaySegment[];
  }[];
  goldPhrases: GoldPhrase[];
  microPrompt: string;
  argumentSparks: string[];
}
