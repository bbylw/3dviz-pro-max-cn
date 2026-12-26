export const UPSTREAM_REPO = "https://github.com/viettranx/3dviz-pro-max";
export const UPSTREAM_SITE = "https://3dviz.dev";
export const UPSTREAM_BLOB = `${UPSTREAM_REPO}/blob/main/`;
export const UPSTREAM_TREE = `${UPSTREAM_REPO}/tree/main/`;

export const upstreamFile = (path: string) => `${UPSTREAM_BLOB}${path}`;
export const upstreamDir = (path: string) => `${UPSTREAM_TREE}${path}`;

export type DirectionCluster = "worlds" | "life" | "math" | "physics" | "systems";

export type Direction = {
  id: string;
  index: string;
  zh: string;
  en: string;
  summary: string;
  count: number;
  subjects: string[];
  cluster: DirectionCluster;
  kind: "创意" | "事实" | "混合";
  invariant: string;
  studyIds: string[];
};

export type StepPhase = "decide" | "route" | "loop" | "report";

export type Step = {
  index: string;
  title: string;
  en: string;
  phase: StepPhase;
  body: string;
  output: string;
  command?: string;
  docRef?: string;
};

export type ShowcaseCategory = "village" | "harness" | "breadth";

export type ShowcaseFrame = {
  id: string;
  src: string;
  title: string;
  en: string;
  caption: string;
  meta: string;
  category: ShowcaseCategory;
  sourceLabel: string;
  lookOrRecipe: string;
  tier: string;
  note?: string;
};

export type PromptCategory = "scene" | "look" | "combine";

export type PromptPreset = {
  id: string;
  category: PromptCategory;
  kicker: string;
  title: string;
  promptZh: string;
  promptEn: string;
  records: string[];
  decisions: { label: string; value: string }[];
  note: string;
};

export type CapabilityTab = {
  id: "recipes" | "knowledge" | "kits" | "styles";
  label: string;
  en: string;
  count: number;
  unit: string;
  blurb: string;
  browseHref: string;
  samples?: { title: string; meta: string; note: string }[];
};

export type KnowledgeKind = {
  id: string;
  label: string;
  count: number;
  summary: string;
};

export type KitBlueprint = {
  id: string;
  label: string;
  group: "buildings" | "props" | "nature" | "creatures" | "gltf";
  tier: "T2" | "T3";
  status: "proved" | "not-proved";
};

export type NamedStyle = {
  id: string;
  label: string;
  en: string;
  toneMapping: string;
  exposure: string;
  fov: string;
  fog: string;
  post: string;
  note: string;
  swatch: string[];
};

export type CompatibilityRow = {
  surface: string;
  status: "EVALUATED" | "OBSERVED" | "UNTESTED" | "UNVERIFIED" | "OPTIONAL";
  statusLabel: string;
  statement: string;
};

export type EvalRun = {
  id: string;
  label: string;
  score: number;
  max: number;
  drawCalls?: number;
  note: string;
  baseline?: boolean;
};

const showcaseBase = `${import.meta.env.BASE_URL}media/showcase/`;
export const showcaseUrl = (file: string) => `${showcaseBase}${file}`;

export const heroSpecs = [
  { value: "223", label: "配方", en: "RECIPES" },
  { value: "440", label: "知识", en: "KNOWLEDGE" },
  { value: "22", label: "套件", en: "BLUEPRINTS" },
  { value: "37", label: "研究", en: "STUDIES" },
];

export const evidenceLedger = [
  {
    value: "451 / 3,599",
    label: "来源与证据事件",
    note: "公开可溯源的证据档案",
    href: upstreamFile("evidence/README.md"),
  },
  {
    value: "69",
    label: "带 defaults 知识记录",
    note: "色板、灯光、曝光、相机与后期起始值",
    href: upstreamFile("skills/3dviz-pro-max/data/catalog-summary.json"),
  },
  {
    value: "249",
    label: "检索回归用例",
    note: "作者编写的已知意图检索基准",
    href: upstreamDir("skills/3dviz-pro-max"),
  },
  {
    value: "21",
    label: "真实 GPU 展示帧",
    note: "Headless Chromium 1920×1080 无裁切捕获",
    href: upstreamFile("docs/demos/README.md"),
  },
];

export const capabilityTabs: CapabilityTab[] = [
  {
    id: "recipes",
    label: "配方",
    en: "RECIPES",
    count: 223,
    unit: "条",
    blurb:
      "覆盖 24 个创作方向，每个方向至少 6 条配方；其中 21 条带有数值默认值与可核算的期望值。每条配方都携带对象清单、状态契约、验证不变量与来源。",
    browseHref: upstreamDir("skills/3dviz-pro-max/data/recipes"),
    samples: [
      {
        title: "心脏剖面 · recipe.heart-cutaway",
        meta: "解剖结构 · 事实型",
        note: "配准解剖、前侧可逆切面、心动周期回放与明确的模拟边界。",
      },
      {
        title: "傅里叶相量雕塑 · recipe.fourier-epicycles",
        meta: "微积分与场 · 事实型",
        note: "1–15 个奇次谐波，相量端点、轨迹、公式与读数共用一套权威状态。",
      },
      {
        title: "耦合齿轮 · recipe.coupled-gears",
        meta: "刚体力学 · 事实型",
        note: "24/16 齿，模数 10mm，传动比 3:2；中心距、接触与转速同步核算。",
      },
      {
        title: "服务图与轨迹检查 · recipe.service-trace-graph",
        meta: "抽象系统 · 事实型",
        note: "同步调用与异步跨度分开表达，未覆盖链路显式暴露。",
      },
    ],
  },
  {
    id: "knowledge",
    label: "知识",
    en: "KNOWLEDGE",
    count: 440,
    unit: "条",
    blurb:
      "18 个有内容的知识族（总计精确 440 条），其中 69 条带有作者编写的 defaults 数值默认值。它们是来源核对过的设计指导索引，不是运行时观察证明。",
    browseHref: upstreamDir("skills/3dviz-pro-max/data/knowledge"),
  },
  {
    id: "kits",
    label: "套件",
    en: "BLUEPRINTS",
    count: 22,
    unit: "套",
    blurb:
      "22 套可复用蓝图：建筑 6、道具 8、自然 4、生物 2、Blender 导出 glTF 2。模块、参数与四张真实捕获互相校验。T0–T4 只描述现有管线证明状态，不封顶艺术创作。",
    browseHref: upstreamDir("skills/3dviz-pro-max/data/knowledge/blueprint"),
  },
  {
    id: "styles",
    label: "风格",
    en: "STYLES",
    count: 37,
    unit: "种",
    blurb:
      "37 条风格档案（33 条带数值默认值），涵盖 5 个命名风格与技术插画、单色研究等方向。每条都写明色调映射、曝光、相机、雾效取舍与适用边界。",
    browseHref: upstreamDir("skills/3dviz-pro-max/data/knowledge/style-profile"),
  },
];

// All 18 knowledge families from catalog-summary.json (sum = 440)
export const knowledgeKinds: KnowledgeKind[] = [
  {
    id: "reasoning-rule",
    label: "推理规则",
    count: 99,
    summary: "规划与精修时的决策规则：何时烘焙、追踪、重取景或更换建造方法。",
  },
  {
    id: "domain-validation",
    label: "领域验证",
    count: 75,
    summary: "各学科专属事实校验：解剖注册、齿轮传动比、单位与符号约定。",
  },
  {
    id: "style-profile",
    label: "风格档案",
    count: 37,
    summary: "艺术方向默认参数：色板、天空、雾效、色调映射、后期与相机取舍。",
  },
  {
    id: "tool-adapter",
    label: "工具适配",
    count: 28,
    summary: "Blender 烘焙导出、Three.js 色彩传递、捕获与探测脚本能力边界。",
  },
  {
    id: "blueprint",
    label: "套件蓝图",
    count: 22,
    summary: "参数化建筑、道具、自然物与生物蓝图，带模块接口与等级证明。",
  },
  {
    id: "lighting-profile",
    label: "灯光剖面",
    count: 22,
    summary: "太阳、夜间实光、阴天柔光与棚拍三点布光的参数及受光验证。",
  },
  {
    id: "material-profile",
    label: "材质剖面",
    count: 20,
    summary: "表面家族的色值、粗糙度、金属度与磨损尺度，服务观看距离。",
  },
  {
    id: "object-archetype",
    label: "对象原型",
    count: 19,
    summary: "开模板前先决定某类对象的部件、比例、传力路径与标志性轮廓。",
  },
  {
    id: "physical-behavior",
    label: "物理行为",
    count: 19,
    summary: "真正建模的行为：步态落足、浮力、弯曲与断裂阈值及其限制。",
  },
  {
    id: "theme-profile",
    label: "主题剖面",
    count: 18,
    summary: "世界观叙事线索、虚构与参考的边界，以及避免复制的变异策略。",
  },
  {
    id: "geometry-profile",
    label: "几何剖面",
    count: 12,
    summary: "轮廓倒角、厚度、接缝连续性与程序化/网格建构方法选择。",
  },
  {
    id: "motion-profile",
    label: "运动剖面",
    count: 12,
    summary: "动作分层、关节枢轴、蒙皮变形归属与剪辑事件同步。",
  },
  {
    id: "output-profile",
    label: "输出剖面",
    count: 12,
    summary: "可复现捕获包、嵌入式宿主、流式舞台与资产交换格式。",
  },
  {
    id: "inspection-pattern",
    label: "检查模式",
    count: 11,
    summary: "总览、关键近景、极端姿态与光源隔离观察的检查路径。",
  },
  {
    id: "interaction-profile",
    label: "交互剖面",
    count: 11,
    summary: "轨道镜头、状态控件、重置语义与键盘无障碍操作。",
  },
  {
    id: "composition-profile",
    label: "构图剖面",
    count: 8,
    summary: "前景/中景/远景层次、视觉焦点、负空间与阅读顺序。",
  },
  {
    id: "presentation-profile",
    label: "呈现剖面",
    count: 8,
    summary: "分层显隐、命名视角、关系图与渐进式信息披露。",
  },
  {
    id: "validation-profile",
    label: "验证剖面",
    count: 7,
    summary: "色值、法线、glTF 往返一致性、身份标注与无障碍校验。",
  },
];

export const kitGroupLabels: Record<KitBlueprint["group"], string> = {
  buildings: "建筑 · 6",
  props: "道具 · 8",
  nature: "自然 · 4",
  creatures: "生物 · 2",
  gltf: "Blender glTF · 2",
};

export const kitBlueprints: KitBlueprint[] = [
  // buildings (6)
  { id: "timber-cottage", label: "木构小屋", group: "buildings", tier: "T3", status: "proved" },
  { id: "watermill", label: "转轮水磨坊", group: "buildings", tier: "T3", status: "proved" },
  { id: "long-hall", label: "五开间长厅", group: "buildings", tier: "T2", status: "proved" },
  { id: "round-tower", label: "收分圆塔", group: "buildings", tier: "T2", status: "proved" },
  { id: "market-stall", label: "市集摊", group: "buildings", tier: "T2", status: "proved" },
  { id: "stone-bridge", label: "分段拱石桥", group: "buildings", tier: "T2", status: "proved" },
  // props (8)
  { id: "barrel", label: "箍铁橡木桶", group: "props", tier: "T2", status: "proved" },
  { id: "crate", label: "钉板木箱", group: "props", tier: "T2", status: "proved" },
  { id: "lantern-post", label: "熟铁灯笼柱", group: "props", tier: "T2", status: "proved" },
  { id: "fence-run", label: "围场木栅栏", group: "props", tier: "T2", status: "proved" },
  { id: "cart", label: "双轮农车", group: "props", tier: "T2", status: "proved" },
  { id: "well", label: "方石水井", group: "props", tier: "T2", status: "proved" },
  { id: "clothesline", label: "晾衣绳架", group: "props", tier: "T2", status: "proved" },
  { id: "signboard", label: "悬挂招牌", group: "props", tier: "T2", status: "proved" },
  // nature (4)
  { id: "tree-round", label: "圆冠阔叶树", group: "nature", tier: "T2", status: "proved" },
  {
    id: "tree-conifer",
    label: "针叶松树",
    group: "nature",
    tier: "T2",
    status: "not-proved",
  },
  { id: "rock-cluster", label: "冰川石簇", group: "nature", tier: "T2", status: "proved" },
  { id: "reeds", label: "水边芦苇", group: "nature", tier: "T2", status: "proved" },
  // creatures (2)
  { id: "biped-walker", label: "双足行者", group: "creatures", tier: "T2", status: "proved" },
  {
    id: "quadruped-walker",
    label: "四足行者",
    group: "creatures",
    tier: "T2",
    status: "proved",
  },
  // gltf (2)
  { id: "stone-guildhall", label: "石砌公会堂 GLB", group: "gltf", tier: "T2", status: "proved" },
  { id: "iron-lantern", label: "铸铁柱灯 GLB", group: "gltf", tier: "T2", status: "proved" },
];

export const tierLadder = [
  {
    tier: "T0–T1",
    label: "体块 / 实例化远景",
    detail: "用于比例验证与远景群体实例化绘制。",
    status: "可用",
  },
  {
    tier: "T2",
    label: "程序化纹理 + 顶点 AO",
    detail:
      "浏览器端免 Blender 运行；README 记载 18/22 已证（单个记录 json 中仅 conifer 标 not-proved，四足行者展示说明注明不声称已证）。",
    status: "主流",
  },
  {
    tier: "T3",
    label: "Blender 烘焙主视觉",
    detail: "随附 2 个烘焙 GLB：timber-cottage-t3.glb 与 watermill-t3.glb，含倒角与 2048px 图集。",
    status: "2 项",
  },
  {
    tier: "T4",
    label: "全手工高精雕刻资产",
    detail: "当前仓库随附 0 项。hero-tier.py 会报告工具缺失，绝不伪造等级。",
    status: "0 项",
  },
];

export const namedStyles: NamedStyle[] = [
  {
    id: "style-lantern-festival-riverside",
    label: "灯笼节河畔",
    en: "LANTERN FESTIVAL RIVERSIDE",
    toneMapping: "ACESFilmic",
    exposure: "0.9",
    fov: "42°",
    fog: "FogExp2 #3a3560 · 0.045",
    post: "Bloom 1.0 / 0.35 · 暗角 0.25",
    note: "无太阳主光，实光灯笼（40–80 cd，decay 2）主导 10% 画面高光，其余压入低亮度带。",
    swatch: ["#ff9f43", "#f2d08a", "#5a4b7a", "#3a3560"],
  },
  {
    id: "style-tilt-shift-diorama",
    label: "移轴微缩",
    en: "TILT-SHIFT DIORAMA",
    toneMapping: "ACESFilmic",
    exposure: "1.0",
    fov: "22°",
    fog: "禁用（刻意移除雾效）",
    post: "DOF 60m f/1.4 · 20% 锐利带",
    note: "保持真实物理尺寸不变，仅凭长焦 22°、高俯角与浅景深带把场景压成桌面模型。",
    swatch: ["#d94f3d", "#fff6e2", "#cfe0ee", "#6c8c68"],
  },
  {
    id: "style-neon-noir-rain",
    label: "霓虹雨夜",
    en: "NEON NOIR RAIN",
    toneMapping: "AgX",
    exposure: "0.95",
    fov: "50°",
    fog: "FogExp2 #1b2036 · 0.055",
    post: "Bloom 1.0 / 0.75 · 颗粒 0.06",
    note: "采用 AgX 色调映射而非 ACESFilmic；霓虹强发光与低饱和湿沥青形成色相对抗。",
    swatch: ["#ff3b6b", "#20d9d2", "#1b2036", "#0d101c"],
  },
  {
    id: "style-bioluminescent-deep-sea",
    label: "深海生物发光",
    en: "BIOLUMINESCENT DEEP SEA",
    toneMapping: "AgX",
    exposure: "1.15",
    fov: "55°",
    fog: "FogExp2 #04121c · 0.09",
    post: "Bloom 1.0 / 0.90 · 暗角 0.45",
    note: "同样使用 AgX；非发光表面线性亮度低于 0.35，让发光体在 1.0 阈值上自然剥离。",
    swatch: ["#34f5c5", "#4ea8ff", "#0a2a3f", "#04121c"],
  },
  {
    id: "style-ghibli-painterly-pastoral",
    label: "绘本牧歌",
    en: "PAINTERLY PASTORAL",
    toneMapping: "ACESFilmic",
    exposure: "1.05",
    fov: "35°",
    fog: "FogExp2 #cfe3ef · 0.012",
    post: "Bloom 1.1 / 0.15 · 无景深",
    note: "以明暗值分组和低密度远景雾保护天空与草坡，抑制碎杂高频纹理。",
    swatch: ["#7fae63", "#f0dfb6", "#8ec5e8", "#cfe3ef"],
  },
];

export const directionClusters: { id: "all" | DirectionCluster; label: string }[] = [
  { id: "all", label: "全部 24" },
  { id: "worlds", label: "世界与空间" },
  { id: "life", label: "生命与材料" },
  { id: "math", label: "数学与拓扑" },
  { id: "physics", label: "物理与工程" },
  { id: "systems", label: "计算与益智" },
];

export const directions: Direction[] = [
  {
    id: "environments-dioramas",
    index: "01",
    zh: "环境与微缩世界",
    en: "Environments & Dioramas",
    summary: "世界、微缩景观与遗产场景。空间要连通，尺度要一致，远处和近处都得站得住。",
    count: 16,
    subjects: ["幻想村庄", "地形岛", "分层历史证据"],
    cluster: "worlds",
    kind: "创意",
    invariant: "道路必须连通入口，建筑须随坡度落位，禁止浮空或穿模。",
    studyIds: ["village", "cavern", "tree", "blue-hour", "night-river", "night-mill"],
  },
  {
    id: "characters-motion-art",
    index: "02",
    zh: "角色与动态艺术",
    en: "Characters & Motion Art",
    summary: "角色、生物与表情。层级、枢轴和连续运动会暴露一个模型是否真的成立。",
    count: 12,
    subjects: ["木偶表演", "生物巡游", "飘带雕塑"],
    cluster: "worlds",
    kind: "创意",
    invariant: "步态相位绑定真实位移，落足不打滑，关节极限姿态无撕裂。",
    studyIds: ["stag"],
  },
  {
    id: "products-assemblies",
    index: "03",
    zh: "产品与装配",
    en: "Products & Assemblies",
    summary: "产品、拆解与装配。每个零件的身份、变换和装配顺序都需要被保留。",
    count: 9,
    subjects: ["音箱部件", "折叠灯", "相机支架"],
    cluster: "worlds",
    kind: "混合",
    invariant: "每个零件有独立身份与支撑关系，爆炸视图与组装视图可逆对应。",
    studyIds: ["market", "lantern", "well"],
  },
  {
    id: "architecture-interiors",
    index: "04",
    zh: "建筑与室内",
    en: "Architecture & Interiors",
    summary: "住宅、室内与建筑视图。尺寸、构件和光线共同决定空间是否可信。",
    count: 18,
    subjects: ["房屋剖面", "家具布局", "日光与遮蔽"],
    cluster: "worlds",
    kind: "混合",
    invariant: "门窗需真正内嵌留出壁厚，光源与受光面/遮挡体归属明确。",
    studyIds: ["cottage", "hall", "guildhall", "tower", "night-bridge", "night-doorway"],
  },
  {
    id: "operations-logistics",
    index: "05",
    zh: "运营与物流",
    en: "Operations & Logistics",
    summary: "离散运营。队列、资源与事件按时间推进，画面只是状态的一层皮。",
    count: 13,
    subjects: ["包裹分拣", "拣货路径", "月台调度"],
    cluster: "systems",
    kind: "事实",
    invariant: "资源守恒与队列顺序由离散事件状态驱动，不可靠动画速度伪造。",
    studyIds: [],
  },
  {
    id: "anatomy-structures",
    index: "06",
    zh: "解剖结构",
    en: "Anatomy",
    summary: "结构解剖。层级、名称与来源必须一起出现，切面不能凭空补全。",
    count: 11,
    subjects: ["心脏剖面", "膝关节层", "骨骼层级"],
    cluster: "life",
    kind: "事实",
    invariant: "必须保留 BodyParts3D 配准坐标与署名，开放剖面边界须显式说明。",
    studyIds: ["heart", "muscle-atlas", "brain", "knee"],
  },
  {
    id: "physiology-biomechanics",
    index: "07",
    zh: "生理与生物力学",
    en: "Physiology & Biomechanics",
    summary: "生理功能。相位、运动学与证据边界要被同时说明，动画不等于生理模拟。",
    count: 8,
    subjects: ["肌节滑动", "呼吸相位", "心脏瓣膜"],
    cluster: "life",
    kind: "事实",
    invariant: "说明性循环动画不得宣称为血压、血流或患者个体力学求解。",
    studyIds: ["sarcomere", "arm", "neuron", "breathing"],
  },
  {
    id: "molecules-materials",
    index: "08",
    zh: "分子与材料",
    en: "Molecules & Materials",
    summary: "分子与材料。键图、晶格与表面表征要能对应到真实的层级和尺度。",
    count: 12,
    subjects: ["分子几何", "晶胞", "蛋白质二级结构"],
    cluster: "life",
    kind: "事实",
    invariant: "键角、晶格周期与比例单位必须严格一致，禁止为美感随意抖动。",
    studyIds: [],
  },
  {
    id: "solid-geometry",
    index: "09",
    zh: "立体几何",
    en: "Solid Geometry",
    summary: "空间几何。作图、折叠与退化情形同样重要，漂亮不能替代构造。",
    count: 6,
    subjects: ["圆锥曲线", "折叠展开图", "旋转体"],
    cluster: "math",
    kind: "事实",
    invariant: "折叠铰链与截交线严格遵循几何解析关系，包含退化边界。",
    studyIds: [],
  },
  {
    id: "linear-algebra",
    index: "10",
    zh: "线性代数",
    en: "Linear Algebra",
    summary: "向量与矩阵。形状和数字共享同一种变换，读数必须和几何同步。",
    count: 18,
    subjects: ["基变换", "行列式体积", "奇异值分解"],
    cluster: "math",
    kind: "事实",
    invariant: "矩阵约定、基底箭头与画面读数来自同一次求值，奇异退化不隐藏。",
    studyIds: ["svd", "bloch"],
  },
  {
    id: "calculus-fields",
    index: "11",
    zh: "微积分与场",
    en: "Calculus & Fields",
    summary: "函数、场与积分。定义域、误差和有限近似都要留在画面里。",
    count: 18,
    subjects: ["方向导数", "通量", "旋度与环流"],
    cluster: "math",
    kind: "事实",
    invariant: "截断阶数（如谐波数）、采样分辨率与定义域必须与公式读数一致。",
    studyIds: ["fourier", "complex"],
  },
  {
    id: "probability-statistics",
    index: "12",
    zh: "概率与统计",
    en: "Probability & Statistics",
    summary: "分布与样本。密度、概率与单位不能被视觉体积悄悄替代。",
    count: 6,
    subjects: ["二项试验", "正态密度", "协方差椭球"],
    cluster: "math",
    kind: "事实",
    invariant: "样本须可复现（固定种子），等密度壳层与轴刻度语义透明。",
    studyIds: ["probability"],
  },
  {
    id: "topology-symmetry",
    index: "13",
    zh: "拓扑与对称",
    en: "Topology & Symmetry",
    summary: "拓扑与对称结构。画面可以提示关系，但不能从画面推断证明。",
    count: 8,
    subjects: ["莫比乌斯带", "环面剖分", "三叶结"],
    cluster: "math",
    kind: "事实",
    invariant: "参数化闭曲面接缝与法线翻转须显式处理，不把演示当形式证明。",
    studyIds: ["topology"],
  },
  {
    id: "logic-circuits",
    index: "14",
    zh: "逻辑与电路",
    en: "Logic & Circuits",
    summary: "布尔、时钟与约束。结果由求值器决定，而不是由灯亮不亮决定。",
    count: 10,
    subjects: ["全加器", "有限状态机", "关键路径"],
    cluster: "systems",
    kind: "事实",
    invariant: "输出电平由真实布尔/时钟求值器计算，指示灯只是状态的镜像。",
    studyIds: [],
  },
  {
    id: "algorithms-data-structures",
    index: "15",
    zh: "算法与数据结构",
    en: "Algorithms & Data Structures",
    summary: "算法。状态轨迹与不变量必须可见，动画速度不能遮住错误。",
    count: 9,
    subjects: ["广度优先搜索", "稳定归并排序", "并查集与最小生成树"],
    cluster: "systems",
    kind: "事实",
    invariant: "每步回放绑定真实数据结构快照，支持暂停、单步与不变量核对。",
    studyIds: [],
  },
  {
    id: "twisty-puzzles",
    index: "16",
    zh: "魔方与扭转",
    en: "Twisty Puzzles",
    summary: "排列与朝向。合法转动、逆操作和状态回退要形成闭环。",
    count: 10,
    subjects: ["面转", "交换子", "宽层转动"],
    cluster: "systems",
    kind: "事实",
    invariant: "任意操作接逆操作必须复原；未实现求解器时绝不虚标求解能力。",
    studyIds: [],
  },
  {
    id: "spatial-puzzles",
    index: "17",
    zh: "空间益智",
    en: "Spatial Puzzles",
    summary: "空间契合与离散规则。装配顺序和间隙比最终摆拍更重要。",
    count: 7,
    subjects: ["体素装箱", "滑动方块", "分层迷宫"],
    cluster: "systems",
    kind: "混合",
    invariant: "离散网格占位互斥与移动合法性须同步验证。",
    studyIds: [],
  },
  {
    id: "rigid-mechanics",
    index: "18",
    zh: "刚体力学",
    en: "Rigid Mechanics",
    summary: "刚体力学与运动学。力、约束和接触要显式存在，不能靠关键帧假装。",
    count: 10,
    subjects: ["双摆", "齿轮运动", "陀螺进动"],
    cluster: "physics",
    kind: "事实",
    invariant: "齿轮齿数、模数、中心距与角速度比必须精确同步；理想运动学不等同接触动力学。",
    studyIds: ["gears", "differential", "chaos"],
  },
  {
    id: "soft-fluid-thermal",
    index: "19",
    zh: "软体、流体与热",
    en: "Soft, Fluid & Thermal",
    summary: "连续介质与场。求解器、近似和边界条件要一起说明。",
    count: 7,
    subjects: ["热扩散", "布料", "浮力平衡"],
    cluster: "physics",
    kind: "事实",
    invariant: "明确写明求解器类型、时间步长与边界条件，不把波纹贴图称作流体求解。",
    studyIds: [],
  },
  {
    id: "waves-optics-fields",
    index: "20",
    zh: "波、光学与场",
    en: "Waves, Optics & Fields",
    summary: "波、光学与电磁。射线或波模型、单位和接收面都必须明确。",
    count: 19,
    subjects: ["驻波", "折射", "偏振与干涉"],
    cluster: "physics",
    kind: "事实",
    invariant: "光线必须在不透明障碍处终止，折射与全内反射角度严格由定律算出。",
    studyIds: ["optics", "resonance", "magnetic"],
  },
  {
    id: "robotics-control",
    index: "21",
    zh: "机器人与控制",
    en: "Robotics & Control",
    summary: "机器人与控制。坐标系、关节限制和误差要在同一套状态里。",
    count: 8,
    subjects: ["正运动学", "逆运动学", "关节 PID"],
    cluster: "physics",
    kind: "事实",
    invariant: "明确右手/Z-up 或 Y-up 坐标系，限位与末端误差读数实时同步。",
    studyIds: [],
  },
  {
    id: "earth-environment",
    index: "22",
    zh: "地球与环境",
    en: "Earth & Environment",
    summary: "地形与地球。坐标、数据与尺度决定一张图是否诚实。",
    count: 14,
    subjects: ["等高线", "流域汇流", "季风预报回放"],
    cluster: "physics",
    kind: "事实",
    invariant: "高程夸张倍率、投影基准与来源时间必须与画面同时呈现。",
    studyIds: [],
  },
  {
    id: "astronomy-space",
    index: "23",
    zh: "天文与太空",
    en: "Astronomy & Space",
    summary: "太空。参考系、时间与尺度必须先对齐，再谈浪漫。",
    count: 7,
    subjects: ["开普勒轨道", "月相", "食影锥"],
    cluster: "physics",
    kind: "事实",
    invariant: "显式标注距离与星体半径的压缩比例，轨道扫掠由真实开普勒方程驱动。",
    studyIds: ["orrery"],
  },
  {
    id: "abstract-systems-data",
    index: "24",
    zh: "抽象系统与数据",
    en: "Abstract Systems & Data",
    summary: "抽象系统。映射要有意义，状态要独立于画面存在。",
    count: 24,
    subjects: ["服务图", "复制日志", "RAG 溯源"],
    cluster: "systems",
    kind: "混合",
    invariant: "同步/异步与已观测/未观测路径必须视觉区分，状态独立于渲染图。",
    studyIds: [],
  },
];

export const steps: Step[] = [
  {
    index: "01",
    title: "意图与视觉方向",
    en: "Intent",
    phase: "decide",
    body: "先决定观众应该看到、感受、理解或做什么。选择明确的视觉方向、观看距离与时段，让形状、材质、光线、镜头和运动共同工作。",
    output: "一份可执行的视觉方向",
    docRef: "references/design-synthesis.md",
  },
  {
    index: "02",
    title: "推理重要对象",
    en: "Objects",
    phase: "decide",
    body: "在打开任何模板之前，先想清楚关键对象的轮廓、比例、部件、连接、表面身份与行为。最先解决最难、最有辨识度的主对象。",
    output: "对象拆解与优先级",
    docRef: "references/object-reasoning.md",
  },
  {
    index: "03",
    title: "落定表征",
    en: "Representation",
    phase: "decide",
    body: "在插画、离散状态、模拟与回放之间选择表征。学术与技术断言先查原文；装饰网格或物理引擎不会自动证明科学结论。",
    output: "表征边界与权威状态",
    docRef: "references/research-and-truth.md",
  },
  {
    index: "04",
    title: "为每个对象选建造路径",
    en: "Construction",
    phase: "route",
    body: "同一场景可同时混用五种路线：复用套件、改写套件、自建、引入有来源的外部资产，或组合使用。按对象决定，而不是按整个项目一刀切。",
    output: "每个对象的建造路线",
    docRef: "templates/kits/README.md",
  },
  {
    index: "05",
    title: "设定质量目标与探测工具",
    en: "Targets & Probe",
    phase: "route",
    body: "明确总览、检查与近景的承受标准，再用 host-probe.py 探测本机工具。T0–T4 是现有套件证明标签，不封顶自定义几何与艺术质量。",
    output: "质量目标与 host.json",
    command:
      'python3 scripts/host-probe.py --out host.json\npython3 scripts/design-context.py "<objective>" --blueprints --host host.json',
    docRef: "scripts/host-probe.py",
  },
  {
    index: "06",
    title: "建立可信的第一眼",
    en: "First View",
    phase: "loop",
    body: "沿用项目现有技术栈，复用脚手架、色彩管理、色调映射与骨架。大场景先检查一个最有代表性的对象，再推广到全局。",
    output: "可运行的首帧",
    docRef: "templates/scaffold-vite-threejs/",
  },
  {
    index: "07",
    title: "让行为属于模型",
    en: "Behaviour",
    phase: "loop",
    body: "把变换、关节、接触、读数与控制绑定到权威状态。检查周围环境：支架有支撑，光线遇不透明障碍停止，生物有真实间隙。",
    output: "绑定真实状态的行为",
    docRef: "references/subject-clarity-and-motion.md",
  },
  {
    index: "08",
    title: "运行并检查真实输出",
    en: "Inspect",
    phase: "loop",
    body: "用项目命令构建，在真实浏览器或 capture.py 中检查总览、近景与关键交互。没有看到帧，就绝不描述未观察的画面。",
    output: "真实帧与 capture-log.json",
    command:
      "pnpm build\npython3 scripts/capture.py --dir dist --all-views --expect-usable --out captures",
    docRef: "templates/checklists/inspection-per-frame.md",
  },
  {
    index: "09",
    title: "按主题与证据精修",
    en: "Refine",
    phase: "loop",
    body: "先修事实错误、失效控件与误导关系，再处理最影响观感的弱点。形状失败可能需要更换建造方法，而不是继续叠加纹理。",
    output: "有依据的下一轮修改",
    docRef: "templates/checklists/visual-anti-slop.md",
  },
  {
    index: "10",
    title: "诚实报告",
    en: "Report",
    phase: "report",
    body: "用四栏分别列出：已建造、实际观察、数值核对、仍然受限。绝不把构建成功等同为艺术通过，也不把技能链接等同为数据检索证据。",
    output: "四栏诚实交付说明",
    docRef: "templates/docs/validation-report.md",
  },
];

export const constructionRoutes = [
  { label: "复用套件", en: "Reuse a kit", tone: "sage" },
  { label: "改写套件", en: "Adapt a kit", tone: "sage" },
  { label: "自定义建模", en: "Author custom", tone: "copper" },
  { label: "外部资产", en: "External asset", tone: "bone" },
  { label: "组合混用", en: "Combine", tone: "olive" },
] as const;

export const probeLanes = [
  {
    lane: "渲染与烘焙轨",
    branches: [
      { tool: "Blender ≥ 4.2", outcome: "可烘焙 T3 主视觉 GLB" },
      { tool: "无 Blender", outcome: "回落 T2 程序化表面（不伪造 T3）" },
    ],
  },
  {
    lane: "捕获与检查轨",
    branches: [
      { tool: "Chromium + GPU", outcome: "真实 GPU 截图检查" },
      { tool: "无 GPU 路径", outcome: "SwiftShader 软渲染（须明示）" },
      { tool: "无 Playwright", outcome: "退出码 3（未观察帧）" },
    ],
  },
] as const;

export const reportColumns = [
  { label: "已建造", en: "Built", tone: "sage" },
  { label: "实际观察", en: "Observed", tone: "sage" },
  { label: "数值核对", en: "Numerically checked", tone: "copper" },
  { label: "仍然受限", en: "Still limited", tone: "warn" },
] as const;

export const showcaseCategories: { id: "all" | ShowcaseCategory; label: string }[] = [
  { id: "all", label: "全部 21 帧" },
  { id: "village", label: "旧试点村庄 · 9" },
  { id: "harness", label: "蓝图验证台 · 10" },
  { id: "breadth", label: "广度配方 · 2" },
];

// All 21 verified real-GPU showcase frames from docs/demos/showcase/showcase.json
export const showcaseFrames: ShowcaseFrame[] = [
  // Village pilot (9)
  {
    id: "village-dusk-golden-hour",
    src: showcaseUrl("village-dusk-golden-hour.webp"),
    title: "村庄黄昏金光",
    en: "Village · Golden Hour",
    caption: "整座岛从默认视角展开。灯笼、山墙与水面共享同一套低角度暖光。",
    meta: "VILLAGE PILOT · DUSK",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "HERO T3 / MID T2 / BG T1",
  },
  {
    id: "village-night-lantern-river",
    src: showcaseUrl("village-night-lantern-river.jpg"),
    title: "灯笼夜河",
    en: "Village · Night Lantern",
    caption: "无太阳主光，灯笼实光成为唯一主光源，光池之间留出蓝靛暗夜。",
    meta: "VILLAGE PILOT · NIGHT",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.lighting-mood-night-lantern",
    tier: "HERO T3 / MID T2 / BG T1",
  },
  {
    id: "village-tilt-shift-diorama",
    src: showcaseUrl("village-tilt-shift-diorama.webp"),
    title: "移轴微缩岛屿",
    en: "Village · Tilt-Shift",
    caption: "22° 长焦镜头与窄景深带（刻意禁用雾效），把同一座岛压成桌面模型。",
    meta: "VILLAGE PILOT · 22° DOF",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-tilt-shift-diorama",
    tier: "HERO T3 / MID T2 / BG T1",
  },
  {
    id: "village-overcast-morning",
    src: showcaseUrl("village-overcast-morning.webp"),
    title: "阴天柔光晨桥",
    en: "Village · Overcast Morning",
    caption: "无投影且低饱和。物体靠烘焙遮蔽、材质层次和石桥轮廓本身落地。",
    meta: "VILLAGE PILOT · OVERCAST",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.lighting-mood-overcast-soft",
    tier: "HERO T3 / MID T2 / BG T1",
  },
  {
    id: "watermill-wheel-turning",
    src: showcaseUrl("watermill-wheel-turning.webp"),
    title: "转轮水磨坊",
    en: "Watermill · Turning Wheel",
    caption: "水轮停在半转。9.5 米内的 T2 表面之后，是 Blender 烘焙的 T3 主视觉。",
    meta: "VILLAGE PILOT · HERO T3",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "HERO T3",
  },
  {
    id: "stone-bridge-over-water",
    src: showcaseUrl("stone-bridge-over-water.webp"),
    title: "水面上的石桥",
    en: "Stone Bridge Over Water",
    caption: "磨坊、温室、市集摊与灯笼柱置于同一帧，检验多建筑尺度协调。",
    meta: "VILLAGE PILOT · MID T2",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "MID T2",
  },
  {
    id: "village-layout-overview",
    src: showcaseUrl("village-layout-overview.jpg"),
    title: "村庄总平面俯视",
    en: "Village · Layout Overview",
    caption: "从正上方检查岛屿道路、地块与河流布局，核实入口是否真正连通。",
    meta: "VILLAGE PILOT · TOP-DOWN",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "HERO T3 / MID T2 / BG T1",
  },
  {
    id: "village-lantern-riverside-pond",
    src: showcaseUrl("village-lantern-riverside-pond.jpg"),
    title: "灯畔池塘与灵狐",
    en: "Village · Riverside Pond",
    caption: "石砌池沿、睡莲、芦苇与路旁巡游的狐狸，近距离检查环境层次。",
    meta: "VILLAGE PILOT · POND",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "MID T2 / BG T1",
  },
  {
    id: "village-inn-doorway",
    src: showcaseUrl("village-inn-doorway.jpg"),
    title: "旅店门廊与白牛",
    en: "Village · Inn Doorway",
    caption: "T2 表面反平庸近景测试：检验木构门框、凹陷窗台、石井与门前白牛。",
    meta: "VILLAGE PILOT · CLOSE-UP",
    category: "village",
    sourceLabel: "旧试点村庄",
    lookOrRecipe: "knowledge.style-lantern-festival-riverside",
    tier: "MID T2",
  },

  // Blueprint proof harness (10)
  {
    id: "timber-cottage-t3-closeup",
    src: showcaseUrl("timber-cottage-t3-closeup.webp"),
    title: "木构小屋，T3",
    en: "Timber Cottage (T3)",
    caption: "Blender 烘焙主视觉：倒角、檐下遮蔽与单张 2048px 图集，近景可读。",
    meta: "HARNESS · HERO T3",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-timber-cottage@T3",
    tier: "HERO T3",
  },
  {
    id: "stone-guildhall-closeup",
    src: showcaseUrl("stone-guildhall-closeup.webp"),
    title: "石砌公会堂 GLB",
    en: "Stone Guildhall",
    caption: "Blender 导出 GLB（661 KB）：方石与瓦垄材质附着于真实壁厚与凹窗。",
    meta: "HARNESS · HERO T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-stone-guildhall@T2",
    tier: "HERO T2 · GLTF",
  },
  {
    id: "long-hall-porch-chimneys",
    src: showcaseUrl("long-hall-porch-chimneys.webp"),
    title: "五开间长厅",
    en: "Long Hall",
    caption: "瓦屋面、双砖烟囱、门廊与悬挂木牌，重复构件保持自然变化。",
    meta: "HARNESS · MID T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-long-hall@T2",
    tier: "MID T2",
  },
  {
    id: "round-tower-elevation",
    src: showcaseUrl("round-tower-elevation.jpg"),
    title: "收分圆塔立面",
    en: "Round Tower",
    caption: "带石腰线、螺旋箭孔、外部木梯与圆锥屋顶的收分塔身。",
    meta: "HARNESS · MID T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-round-tower@T2",
    tier: "MID T2",
  },
  {
    id: "market-stall-canopy",
    src: showcaseUrl("market-stall-canopy.webp"),
    title: "市集摊",
    en: "Market Stall",
    caption: "下垂编织条纹棚布、木箱、麻袋与果蔬。单套件验证台拍摄。",
    meta: "HARNESS · MID T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-market-stall@T2",
    tier: "MID T2",
    note: "验证台每次仅构建单一套件，不包含原规划搭配的木桶与招牌。",
  },
  {
    id: "iron-lantern-gltf-detail",
    src: showcaseUrl("iron-lantern-gltf-detail.jpg"),
    title: "铸铁柱灯 GLB",
    en: "Iron Lantern",
    caption: "第二个 Blender 导出 GLB（136 KB）：锻铁灯罩、黄铜箍环与发光玻璃。",
    meta: "HARNESS · PROP T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-iron-lantern@T2",
    tier: "PROP T2 · GLTF",
    note: "验证台仅单独构建灯头构件，不含搭配的灯柱。",
  },
  {
    id: "well-stone-collar",
    src: showcaseUrl("well-stone-collar.webp"),
    title: "石井",
    en: "Stone Well",
    caption: "UV 修复后的 T2 石井：方石鼓身、瓦顶、绞盘绳与吊桶。",
    meta: "HARNESS · PROP T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-well@T2",
    tier: "PROP T2",
  },
  {
    id: "tree-round-canopy",
    src: showcaseUrl("tree-round-canopy.webp"),
    title: "圆冠树",
    en: "Round Tree",
    caption: "树皮保留纹理，树冠刻意保持平面色块，不抢夺主视觉焦点。",
    meta: "HARNESS · BG T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-tree-round@T2",
    tier: "BACKGROUND T2",
  },
  {
    id: "quadruped-walker-stance",
    src: showcaseUrl("quadruped-walker-stance.jpg"),
    title: "四足行者站姿",
    en: "Quadruped Walker",
    caption: "带毛发纹理家族的四足生物模型，使用程序化对角步态骨架。",
    meta: "HARNESS · HERO T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-quadruped-walker@T2",
    tier: "HERO T2",
    note: "验证台冻结了动画，此帧为静态站姿；上游 showcase.json 注明此帧不声称已证 T2。",
  },
  {
    id: "biped-walker-stance",
    src: showcaseUrl("biped-walker-stance.jpg"),
    title: "双足行者站姿",
    en: "Biped Walker",
    caption: "针织上衣、斜纹裤与两关节腿臂比例检查，源自同一骨架状态。",
    meta: "HARNESS · HERO T2",
    category: "harness",
    sourceLabel: "蓝图验证台 · 中性棚拍",
    lookOrRecipe: "knowledge.blueprint-biped-walker@T2",
    tier: "HERO T2",
    note: "验证台冻结了 animate(dt)，因此展示的是静息站姿而非行进帧。",
  },

  // Breadth bench (2)
  {
    id: "bloch-ball-linear-algebra",
    src: showcaseUrl("bloch-ball-linear-algebra.webp"),
    title: "布洛赫球",
    en: "Bloch Sphere",
    caption: "单比特纯态（θ=55°, φ=35°），无光照白底技术插画，双强调色与单一标注。",
    meta: "BREADTH · RECIPE",
    category: "breadth",
    sourceLabel: "跨领域广度工作台",
    lookOrRecipe: "recipe.single-qubit-bloch-ball · style-technical-illustration",
    tier: "RECIPE · NO KIT",
  },
  {
    id: "coupled-gears-studio",
    src: showcaseUrl("coupled-gears-studio.webp"),
    title: "耦合齿轮",
    en: "Coupled Gears",
    caption: "24/16 齿正齿轮对，模数 10mm，传动比 3:2，暗色三面板棚拍 800ms 捕获。",
    meta: "BREADTH · RECIPE",
    category: "breadth",
    sourceLabel: "跨领域广度工作台",
    lookOrRecipe: "recipe.coupled-gears · style-stylized-realism",
    tier: "RECIPE · NO KIT",
  },
];

export const promptCategories: { id: "all" | PromptCategory; label: string }[] = [
  { id: "all", label: "全部 8" },
  { id: "scene", label: "完整场景 · 4" },
  { id: "look", label: "指定风格 · 3" },
  { id: "combine", label: "跨界组合 · 1" },
];

export const promptPresets: PromptPreset[] = [
  {
    id: "village",
    category: "scene",
    kicker: "环境 / 微缩世界",
    title: "一座可以走进去的村庄",
    promptZh:
      "用 3dviz-pro-max 建造一座可以探索的幻想村庄。选择明确的艺术方向，错落地形与建筑，加入少量会移动的生物，并支持点选建筑和重置视角。构建可运行产物并检查真实结果。",
    promptEn:
      "Use 3dviz-pro-max to build a small fantasy village I can explore. Choose a distinctive art direction, vary the terrain and buildings, and add a few moving creatures. Let me select buildings and reset the camera. Build a runnable artifact and inspect the result.",
    records: [
      "knowledge.style-lantern-festival-riverside",
      "knowledge.blueprint-timber-cottage",
      "knowledge.blueprint-stone-bridge",
    ],
    decisions: [
      { label: "对象", value: "岛屿、村落、桥、巡游生物" },
      { label: "表征", value: "可探索环境" },
      { label: "行为", value: "点选、导航、重置视角" },
      { label: "检查", value: "总览、近景、真实帧" },
    ],
    note: "生物运动可以是装饰性的，未建模求解前不可描述为生物或物理模拟。",
  },
  {
    id: "linear-transform",
    category: "scene",
    kicker: "数学 / 线性代数",
    title: "可编辑矩阵的 3D 变换",
    promptZh:
      "用 3dviz-pro-max 帮我理解 3D 线性变换。让我编辑矩阵并对比原始基向量、变换后基向量和简单几何体。核对定义、注明矩阵约定、验证计算结果，并提供重置与清晰说明。",
    promptEn:
      "Use 3dviz-pro-max to help me understand linear transformations in 3D. Let me edit a matrix and compare the original and transformed basis vectors and a simple shape. Research the definitions, state the matrix convention, verify the calculations, and include reset and a clear explanation.",
    records: ["direction:linear-algebra", "knowledge.style-technical-illustration"],
    decisions: [
      { label: "对象", value: "基向量、单位体、读数面板" },
      { label: "表征", value: "解析几何 + 实时求值" },
      { label: "行为", value: "矩阵编辑、对比、重置" },
      { label: "检查", value: "单位阵、缩放、奇异退化" },
    ],
    note: "可见几何必须严格匹配矩阵结果；平滑插值过渡应标注为视觉示意。",
  },
  {
    id: "qubit",
    category: "scene",
    kicker: "数学 / 量子态",
    title: "把纯态放到一个球上",
    promptZh:
      "做一个可交互的布洛赫球，让我改变纯态并看到态矢量、角度标注和测量结果保持同步。说明哪些是数学关系，哪些只是视觉辅助。",
    promptEn:
      "Use 3dviz-pro-max to build an interactive Bloch sphere so I can vary a pure state and keep the state vector, angle labels, and measurement probabilities in sync. State clearly which parts are mathematical and which are visual aids.",
    records: ["recipe.single-qubit-bloch-ball", "knowledge.style-technical-illustration"],
    decisions: [
      { label: "对象", value: "球面、态矢量、坐标轴" },
      { label: "表征", value: "技术插画 + 离散状态" },
      { label: "行为", value: "改变纯态、同步读数" },
      { label: "检查", value: "极区、正交态、标注" },
    ],
    note: "角度与态矢量必须由同一组数值驱动；不要用动画掩盖符号错误。",
  },
  {
    id: "gears",
    category: "scene",
    kicker: "机械 / 传动",
    title: "一对必须咬合的齿轮",
    promptZh:
      "做一对 24/16 齿正齿轮，模数 10mm，传动比 3:2。让转速、接触点与读数来自同一个状态，并给出可检查的传动关系。",
    promptEn:
      "Use 3dviz-pro-max to build a 24/16-tooth spur gear pair with module 10 mm and ratio 3:2. Keep angular speed, contact point, and readouts driven by one authoritative state and expose verifiable checks.",
    records: ["recipe.coupled-gears", "knowledge.style-stylized-realism"],
    decisions: [
      { label: "对象", value: "齿圈、轮辐、轴" },
      { label: "表征", value: "运动学 + 读数" },
      { label: "行为", value: "啮合、转速、暂停" },
      { label: "检查", value: "齿数、中心距、接触" },
    ],
    note: "齿形可以风格化，传动比不能。先算中心距，再谈棚拍光线。",
  },
  {
    id: "look-lantern",
    category: "look",
    kicker: "指定风格 / 实光夜景",
    title: "黄昏灯笼节河畔",
    promptZh:
      "用 3dviz-pro-max 建造一座黄昏时可穿行的河畔灯笼节：暗水上漂浮纸灯笼、暖色倒影、等身小船。让灯笼成为画面中最亮的部分，其余自然退入阴影。",
    promptEn:
      "Use 3dviz-pro-max to build a riverside lantern festival I can walk the camera through at dusk: paper lanterns over dark water, warm reflections, people-sized boats. Make the lanterns the brightest thing in frame and let the rest fall away.",
    records: [
      "knowledge.style-lantern-festival-riverside",
      "knowledge.lighting-mood-night-lantern",
    ],
    decisions: [
      { label: "色调映射", value: "ACESFilmic · 曝光 0.9" },
      { label: "主光源", value: "无太阳 · 实光 40–80 cd" },
      { label: "雾效", value: "FogExp2 #3a3560 · 0.045" },
      { label: "检查", value: "关闭发光体仍能读清体量" },
    ],
    note: "需验证真正是实光在照亮画面，而非全局环境光代劳。",
  },
  {
    id: "look-tilt",
    category: "look",
    kicker: "指定风格 / 移轴摄影",
    title: "像桌面模型一样的街区",
    promptZh:
      "用 3dviz-pro-max 让我的城市街区看起来像桌面微缩模型——俯瞰视角、中段锐利、上下虚化、玩具般的明快色彩，刻意不要空气雾效。",
    promptEn:
      "Use 3dviz-pro-max to make my city block look like a tabletop model — miniature, sharply focused in the middle, soft at both ends, bright toy colours seen from above.",
    records: ["knowledge.style-tilt-shift-diorama"],
    decisions: [
      { label: "镜头", value: "FOV 22° 长焦 · 高俯角" },
      { label: "雾效", value: "刻意禁用（防止破坏微缩感）" },
      { label: "景深", value: "60m f/1.4 · 20% 锐利带" },
      { label: "检查", value: "关掉景深后须回到真实航拍感" },
    ],
    note: "不能通过缩小模型来伪造微缩感；真实尺寸 + 光学景深才是配方。",
  },
  {
    id: "look-neon",
    category: "look",
    kicker: "指定风格 / AgX 夜景",
    title: "霓虹雨夜街角",
    promptZh:
      "用 3dviz-pro-max 建造雨夜霓虹街角：湿滑沥青、高饱和招牌色、一名逆光剪影人物，其余一切沉入阴影。",
    promptEn:
      "Use 3dviz-pro-max to build a neon-noir street corner in the rain: wet asphalt, hard signage colours, one figure lit from behind, everything else in shadow.",
    records: ["knowledge.style-neon-noir-rain", "knowledge.lighting-mood-noir-hard-key"],
    decisions: [
      { label: "色调映射", value: "AgX · 曝光 0.95（非 ACES）" },
      { label: "材质控制", value: "非发光底色饱和度 ≤ 15%" },
      { label: "雾效", value: "FogExp2 #1b2036 · 0.055" },
      { label: "后期", value: "Bloom 1.0 / 0.75 · 颗粒 0.06" },
    ],
    note: "该档案明确指定 AgX，应覆盖项目默认的 ACESFilmic。",
  },
  {
    id: "combine-workshop",
    category: "combine",
    kicker: "跨界组合 / 虚构 × 事实",
    title: "幻想工坊里的矩阵机器",
    promptZh:
      "建造一座幻想工坊，里面有一台演示线性变换的机器。用村庄作创意包装，但保持矩阵、基向量和几何计算严格准确。明确区分虚构布景与数学说明。",
    promptEn:
      "Build a fantasy workshop where a selected machine demonstrates a linear transformation. Use the village as creative framing, but keep the matrix, basis vectors, and calculated geometry accurate. Clearly distinguish the fictional setting from the mathematical explanation.",
    records: ["direction:linear-algebra", "direction:environments-dioramas"],
    decisions: [
      { label: "创意层", value: "工坊、灯笼、木梁布景" },
      { label: "事实层", value: "矩阵、基底向量、精确变换" },
      { label: "边界", value: "明确隔离布景与数学断言" },
      { label: "检查", value: "控件易找且变换结果可核算" },
    ],
    note: "目录没有精确匹配时同样欢迎自由组合，关键是守住事实层边界。",
  },
];

export const installTabs = [
  {
    id: "claude-dir",
    label: "Claude Code 目录",
    en: "SKILL FOLDER",
    steps: [
      {
        title: "取得完整技能目录（或软链接）",
        body: "把整个 skills/3dviz-pro-max 目录复制或软链接到 ~/.claude/skills/，不要只复制 SKILL.md。",
        code: 'git clone https://github.com/viettranx/3dviz-pro-max.git\nln -s "$(pwd)/3dviz-pro-max/skills/3dviz-pro-max" ~/.claude/skills/3dviz-pro-max',
      },
      {
        title: "新开会话并运行识别提示",
        body: "目录方式以 /3dviz-pro-max 调用。先用一句识别提示确认加载了哪一份本地入口。",
        code: "Find the installed 3dviz-pro-max skill. Tell me which local entrypoint you loaded and which pilot recipe fits a fantasy village. Do not generate the scene yet.",
      },
    ],
    note: "目录方式与插件方式请二选一，避免 agent 混读旧副本。",
  },
  {
    id: "claude-plugin",
    label: "Claude 插件与市场",
    en: "PLUGIN & MARKETPLACE",
    steps: [
      {
        title: "直接以插件目录或 ZIP 加载",
        body: "仓库根目录同时包含 .claude-plugin/ 与 .codex-plugin/ 清单，可免安装直接加载（命名空间为 /3dviz-pro-max:3dviz-pro-max）。",
        code: "claude --plugin-dir /path/to/3dviz-pro-max\n# 或加载打包后的 ZIP\nclaude --plugin-dir 3dviz-pro-max-0.1.0-plugin.zip",
      },
      {
        title: "市场清单命令（尚未实测）",
        body: "清单指向仓库本身，会克隆整个仓库（含证据与展示媒体）。如实注明：该路径目前未经测试。",
        code: "/plugin marketplace add viettranx/3dviz-pro-max\n/plugin install 3dviz-pro-max@3dviz-pro-max",
      },
    ],
    note: "2026-09-09 在 macOS Claude Code 2.1.265 上：claude plugin validate --strict 与无头 --plugin-dir 加载已观察通过；市场安装、更新与卸载未测试。",
  },
  {
    id: "codex",
    label: "Codex",
    en: "EVALUATION TARGET",
    steps: [
      {
        title: "放入 Codex 支持的技能目录",
        body: "把完整的 3dviz-pro-max 文件夹放入你所用 Codex 版本识别的技能路径，并确认出现在会话可用列表中。",
        code: "git clone https://github.com/viettranx/3dviz-pro-max.git\ncp -R 3dviz-pro-max/skills/3dviz-pro-max <your-skill-directory>/",
      },
      {
        title: "在首条提示中明确点名",
        body: "Codex 是首要评估目标。第一次使用时请直接写出技能名与目标任务。",
        code: "Use 3dviz-pro-max to build a small fantasy village I can explore. Choose a distinctive art direction, add a few moving creatures, and inspect the result.",
      },
    ],
    note: "当前尚无已发布的公共市场条目，也未在 Codex 桌面应用内完成安装/更新/卸载认证。",
  },
  {
    id: "examples",
    label: "本地示例与可选工具",
    en: "EXAMPLES & OPTIONAL TOOLS",
    steps: [
      {
        title: "在本地运行全部 37 个研究",
        body: "解剖类研究需要的 108 个 STL 文件（168.6 MiB）托管在 Cloudflare R2，运行 fetch-assets 可按 sha256 校验拉取。",
        code: "cd examples\npnpm install\npnpm fetch-assets   # 仅解剖类研究需要，其它为纯程序化\npnpm dev            # 打开 http://localhost:4180/heart/",
      },
      {
        title: "可选：启用真实截图捕获",
        body: "未安装 Playwright 时，capture.py 会以退出码 3 结束并明确报告“没有观察到帧”。",
        code: "pip install playwright\nplaywright install chromium",
      },
    ],
    note: "capture.py 退出码速查：3 = 缺少 Playwright；4 = 页面未设置 window.__sceneReady；5 = 期望运动但两帧完全一致；6 = 视角可用性检查失败（如全黑或墙面挡屏）。Blender ≥ 4.2 可选，缺失时套件停在 T2。",
  },
];

export const compatibilityRows: CompatibilityRow[] = [
  {
    surface: "Codex",
    status: "EVALUATED",
    statusLabel: "首要评估目标",
    statement: "核心评估对象，但具体桌面应用版本的安装、调用与更新仍需实测记录。",
  },
  {
    surface: "Claude Code 插件 (--plugin-dir)",
    status: "OBSERVED",
    statusLabel: "已观察加载",
    statement: "2026-09-09 macOS 2.1.265：--strict 校验与检出目录/ZIP 无头加载通过。",
  },
  {
    surface: "Claude Code 市场与个人目录",
    status: "UNTESTED",
    statusLabel: "未测试",
    statement: "清单合法且指向仓库本身；市场安装、更新与移除尚未实际执行。",
  },
  {
    surface: "Claude app 上传路径",
    status: "UNVERIFIED",
    statusLabel: "未验证",
    statement: "独立运行时，体积限制与脚本执行能力尚未核实。",
  },
  {
    surface: "Playwright / Blender ≥ 4.2",
    status: "OPTIONAL",
    statusLabel: "可选增强",
    statement: "无 Playwright 时 capture.py 退出 3；无 Blender 时脚本正常运行且套件最高 T2。",
  },
];

export const evalRuns: EvalRun[] = [
  {
    id: "baseline",
    label: "基线（无技能）",
    score: 21,
    max: 30,
    note: "唯一在全部四轮都自行写了测试。",
    baseline: true,
  },
  {
    id: "r1",
    label: "Round 1 · 初版",
    score: 19,
    max: 30,
    note: "暴露出脚手架按需循环首帧 dt=0 冻结缺陷（已于 09-08 修复）。",
  },
  {
    id: "r2",
    label: "Round 2 · 修复后",
    score: 23,
    max: 30,
    drawCalls: 687,
    note: "修正循环与捕获存活检测后提升。",
  },
  {
    id: "r3",
    label: "Round 3 · 接入套件",
    score: 23,
    max: 30,
    drawCalls: 4773,
    note: "建模细节提升，但 Draw Calls 暴涨至 4,773。",
  },
  {
    id: "r4",
    label: "Round 4 · 质量阶梯",
    score: 25,
    max: 30,
    drawCalls: 7242,
    note: "新增 T3 表面评分项，Draw Calls 升至 7,242；且 3/7 视角被可用性检查标记。",
  },
];

export const evalCaveats = [
  "每种条件仅 n=1 次运行，方向真实但差距很薄，不能证明使用技能一定产出更好的场景。",
  "由同一模型家族自评（尚缺独立第三方评分者）；且第 17 项 T3 评分细则与 T3 功能同期编写。",
  "性能成本在接入套件与阶梯后持续上升（Draw Calls 687 → 4,773 → 7,242），从未买到免费帧率。",
];
