export type Chapter = {
  id: string;
  index: string;
  label: string;
  en: string;
};

export const chapters: Chapter[] = [
  { id: "manifesto", index: "01", label: "宣言", en: "MANIFESTO" },
  { id: "instruments", index: "02", label: "仪器", en: "INSTRUMENTS" },
  { id: "atlas", index: "03", label: "图集", en: "ATLAS" },
  { id: "process", index: "04", label: "工序", en: "PROCESS" },
  { id: "specimens", index: "05", label: "标本", en: "SPECIMENS" },
  { id: "briefs", index: "06", label: "简报", en: "BRIEFS" },
  { id: "deploy", index: "07", label: "部署", en: "DEPLOY" },
  { id: "limits", index: "08", label: "边界", en: "LIMITS" },
];
