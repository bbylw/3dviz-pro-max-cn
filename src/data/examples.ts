export type ExampleChapterId = "crafted" | "anatomy" | "physics" | "math" | "lighting";

export type ExampleChapterMeta = {
  id: ExampleChapterId;
  label: string;
  en: string;
  subtitle: string;
  attribution?: string;
};

export type ExampleStudy = {
  id: string;
  chapter: ExampleChapterId;
  titleZh: string;
  titleEn: string;
  blurb: string;
  image: string;
  liveUrl: string;
  embedUrl: string;
  docUrl: string;
  bodyParts3d?: boolean;
  directionId: string;
};

const UPSTREAM_SITE = "https://3dviz.dev";
const UPSTREAM_EXAMPLES = "https://github.com/viettranx/3dviz-pro-max/blob/main/examples";
const examplesMedia = `${import.meta.env.BASE_URL}media/examples/`;

export const exampleChapters: ExampleChapterMeta[] = [
  {
    id: "crafted",
    label: "手工世界与道具",
    en: "Crafted Worlds & Props",
    subtitle: "全部采用程序化几何构建，无第三方模型资产。",
  },
  {
    id: "anatomy",
    label: "解剖与生理",
    en: "Anatomy & Physiology",
    subtitle: "配准解剖网格来自 BodyParts3D（托管于 R2），保留来源与模拟边界声明。",
    attribution:
      "BodyParts3D © The Database Center for Life Science，以 CC BY-SA 2.1 Japan 署名，经由 Kevin Moerman STL 镜像。",
  },
  {
    id: "physics",
    label: "物理与机械",
    en: "Physics & Mechanisms",
    subtitle: "约束、射线或求解器驱动的真实状态行为，而非装饰性动画。",
  },
  {
    id: "math",
    label: "数学",
    en: "Mathematics",
    subtitle: "可以在手中旋转的几何构造，读数与变换共享同一组数值。",
  },
  {
    id: "lighting",
    label: "灯光研究",
    en: "Lighting Studies",
    subtitle: "夜间实光、受光面与阴影关系的隔离验证。",
  },
];

function makeStudy(
  id: string,
  chapter: ExampleChapterId,
  titleZh: string,
  titleEn: string,
  blurb: string,
  directionId: string,
  bodyParts3d = false,
): ExampleStudy {
  return {
    id,
    chapter,
    titleZh,
    titleEn,
    blurb,
    image: `${examplesMedia}${id}.jpg`,
    liveUrl: `${UPSTREAM_SITE}/examples/${id}/`,
    embedUrl: `${UPSTREAM_SITE}/examples/${id}/?embed=1`,
    docUrl: `${UPSTREAM_EXAMPLES}/${id}/README.md`,
    bodyParts3d: bodyParts3d || undefined,
    directionId,
  };
}

export const exampleStudies: ExampleStudy[] = [
  // Anatomy & physiology (8)
  makeStudy(
    "heart",
    "anatomy",
    "跳动的心脏",
    "The Living Heart",
    "配准心脏解剖、前侧可逆剖面、冠状动脉与瓣膜隔离，带说明性心动周期回放。",
    "anatomy-structures",
    true,
  ),
  makeStudy(
    "muscle-atlas",
    "anatomy",
    "上身肌群图谱",
    "Upper-body Muscle Atlas",
    "精选上身浅深层肌肉与骨骼参考上下文，可逐层显隐。",
    "anatomy-structures",
    true,
  ),
  makeStudy(
    "brain",
    "anatomy",
    "大脑内部结构",
    "Inside the Brain",
    "配准的大脑皮层与深部脑核团结构，支持层级观察与剖面检查。",
    "anatomy-structures",
    true,
  ),
  makeStudy(
    "sarcomere",
    "anatomy",
    "肌节微缩结构",
    "Inside a Sarcomere",
    "粗细肌丝滑动重叠对比，直观呈现收缩相位变化。",
    "physiology-biomechanics",
    true,
  ),
  makeStudy(
    "arm",
    "anatomy",
    "运动中的手臂",
    "Arm in Motion",
    "肘部骨骼与拮抗肌群形态随屈伸相位联动。",
    "physiology-biomechanics",
    true,
  ),
  makeStudy(
    "neuron",
    "anatomy",
    "神经信号传导",
    "The Neural Signal",
    "自建神经元形态与有向动作电位信号线索（示意表征）。",
    "physiology-biomechanics",
    false,
  ),
  makeStudy(
    "breathing",
    "anatomy",
    "一呼一吸",
    "Breath by Breath",
    "配准肺叶网格配合示意图式呼吸力学相位回放。",
    "physiology-biomechanics",
    true,
  ),
  makeStudy(
    "knee",
    "anatomy",
    "活动膝关节",
    "The Moving Knee",
    "静息位、爆炸拆解视图与说明性铰链屈曲视图。",
    "anatomy-structures",
    true,
  ),

  // Mathematics (6)
  makeStudy(
    "svd",
    "math",
    "重写空间：SVD",
    "Space, Rewritten",
    "几何化的奇异值分解，把旋转、缩放与再旋转拆开同步演示。",
    "linear-algebra",
  ),
  makeStudy(
    "fourier",
    "math",
    "傅里叶相量雕塑",
    "Fourier Sculpture",
    "奇次谐波相量合成雕塑，端点、轨迹与公式共用同一状态。",
    "calculus-fields",
  ),
  makeStudy(
    "topology",
    "math",
    "拓扑工坊",
    "The Topology Atelier",
    "莫比乌斯带、环面与三叶结上的连续路径遍历。",
    "topology-symmetry",
  ),
  makeStudy(
    "complex",
    "math",
    "复数天文台",
    "Complex Observatory",
    "黎曼球面映射与复平面倒数反演关系。",
    "calculus-fields",
  ),
  makeStudy(
    "probability",
    "math",
    "玻璃中的概率",
    "Probability in Glass",
    "可复现种子的高斯样本点云与协方差椭球壳。",
    "probability-statistics",
  ),
  makeStudy(
    "bloch",
    "math",
    "量子比特罗盘",
    "The Qubit Compass",
    "可交互单比特纯态布洛赫球，态矢量、角度与测量结果实时同步。",
    "linear-algebra",
  ),

  // Physics & mechanisms (7)
  makeStudy(
    "chaos",
    "physics",
    "混沌书桌",
    "The Chaos Desk",
    "成对双摆初值敏感性实验，直观比较轨迹分岔。",
    "rigid-mechanics",
  ),
  makeStudy(
    "optics",
    "physics",
    "穿透介质的光",
    "Light Through Matter",
    "斯涅尔折射与全内反射光线追踪实验。",
    "waves-optics-fields",
  ),
  makeStudy(
    "resonance",
    "physics",
    "圆膜共振模态",
    "Membrane Modes",
    "圆形振动膜的简正驻波模态与节线分布。",
    "waves-optics-fields",
  ),
  makeStudy(
    "magnetic",
    "physics",
    "磁场工坊",
    "Magnetic Atelier",
    "载流圆环磁场线与轴向磁感应强度探针。",
    "waves-optics-fields",
  ),
  makeStudy(
    "differential",
    "physics",
    "差速器机构",
    "The Differential",
    "等大半轴齿轮差速器运动学联动与转速分配。",
    "rigid-mechanics",
  ),
  makeStudy(
    "orrery",
    "physics",
    "轨道钟表",
    "Orbital Clockwork",
    "开普勒椭圆轨道与等时间扫掠面积演示。",
    "astronomy-space",
  ),
  makeStudy(
    "gears",
    "physics",
    "耦合齿轮",
    "Coupled Gears",
    "24/16 齿正齿轮对，模数 10mm，传动比 3:2，啮合与角速度绑定同一状态。",
    "rigid-mechanics",
  ),

  // Crafted worlds, characters, architecture, and props (11)
  makeStudy(
    "cavern",
    "crafted",
    "水晶温室洞窟",
    "Crystal Conservatory",
    "虚构地下晶簇花园，检验自发光色彩节制与空间纵深。",
    "environments-dioramas",
  ),
  makeStudy(
    "stag",
    "crafted",
    "月林雄鹿",
    "The Moonwood Stag",
    "林间精魄角色研究，检验四足站姿、轮廓与材质层次。",
    "characters-motion-art",
  ),
  makeStudy(
    "cottage",
    "crafted",
    "铜叶小屋",
    "The Copperleaf Cottage",
    "木构小屋微缩研究，注重屋檐、窗凹陷与近景构件比例。",
    "architecture-interiors",
  ),
  makeStudy(
    "hall",
    "crafted",
    "木匠长厅",
    "The Carpenters' Long Hall",
    "五开间木构长厅，双砖烟囱、门廊与悬挂木牌。",
    "architecture-interiors",
  ),
  makeStudy(
    "guildhall",
    "crafted",
    "石工公会堂",
    "The Stonewright Guild",
    "方石 plinth、腰线与十二道瓦垄的石砌公会建筑。",
    "architecture-interiors",
  ),
  makeStudy(
    "tower",
    "crafted",
    "望月石塔",
    "The Moonwatch Tower",
    "收分圆塔、悬挑垛口、螺旋箭孔与外部木梯。",
    "architecture-interiors",
  ),
  makeStudy(
    "market",
    "crafted",
    "丰收市集摊",
    "The Harvest Counter",
    "近读距离道具研究：条纹编织棚布、木箱、麻袋与果蔬。",
    "products-assemblies",
  ),
  makeStudy(
    "lantern",
    "crafted",
    "点灯人提灯",
    "The Lamplighter's Lantern",
    "八角形金属玻璃提灯研究，分离灯罩与发光体响应。",
    "products-assemblies",
  ),
  makeStudy(
    "well",
    "crafted",
    "许愿石井",
    "The Wishing Well",
    "带支撑木架、瓦顶、绞盘绳索与吊桶的完整井口装配。",
    "products-assemblies",
  ),
  makeStudy(
    "tree",
    "crafted",
    "风写之树",
    "The Windwritten Tree",
    "开放式枝干与层次树冠，兼顾剪影透气感与轻量化。",
    "environments-dioramas",
  ),
  makeStudy(
    "village",
    "crafted",
    "铜叶幽谷村庄",
    "Copperleaf Hollow",
    "整合村庄微缩世界：道路、地形、建筑与河畔关系。",
    "environments-dioramas",
  ),

  // Lighting studies (5)
  makeStudy(
    "blue-hour",
    "lighting",
    "最后一缕光",
    "The Last Light",
    "低角度暖主光叠加冷调蓝调时刻补光的对比研究。",
    "environments-dioramas",
  ),
  makeStudy(
    "night-river",
    "lighting",
    "河畔灯火",
    "Lanterns by the River",
    "以实光灯笼主导的夜间河岸构图与衰减范围。",
    "environments-dioramas",
  ),
  makeStudy(
    "night-bridge",
    "lighting",
    "灯影石桥",
    "Across the Lantern Bridge",
    "夜间桥体受光面、桥洞与投影边界观察。",
    "architecture-interiors",
  ),
  makeStudy(
    "night-doorway",
    "lighting",
    "门扉一盏灯",
    "A Light at the Door",
    "门廊轮廓逆光与门厅实光溢出平衡研究。",
    "architecture-interiors",
  ),
  makeStudy(
    "night-mill",
    "lighting",
    "暗夜水磨坊",
    "The Mill After Dark",
    "水磨坊夜间光源与受光建筑体量平衡。",
    "environments-dioramas",
  ),
];

export const exampleStudyById = new Map<string, ExampleStudy>(
  exampleStudies.map((study) => [study.id, study]),
);
