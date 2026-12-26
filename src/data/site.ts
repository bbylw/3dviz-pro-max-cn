export type Direction = {
  id: string;
  index: string;
  zh: string;
  en: string;
  summary: string;
  count: number;
  subjects: string[];
};

export type Step = {
  index: string;
  title: string;
  en: string;
  body: string;
  output: string;
};

export type Study = {
  id: string;
  src: string;
  title: string;
  en: string;
  caption: string;
  meta: string;
  span: "wide" | "standard" | "third";
};

export type Look = {
  id: string;
  label: string;
  en: string;
  src: string;
  caption: string;
  note: string;
};

export type PromptPreset = {
  id: string;
  kicker: string;
  title: string;
  prompt: string;
  decisions: { label: string; value: string }[];
  note: string;
};

export type CapabilityTab = {
  id: string;
  label: string;
  en: string;
  count: number;
  unit: string;
  blurb: string;
  samples: { title: string; meta: string; note: string }[];
  bars?: { label: string; value: number }[];
};

const media = `${import.meta.env.BASE_URL}media/showcase/`;

export const mediaUrl = (file: string) => `${media}${file}`;

export const stats = [
  { value: 223, label: "可检索配方", en: "RECIPES" },
  { value: 440, label: "知识条目", en: "KNOWLEDGE RECORDS" },
  { value: 22, label: "套件蓝图", en: "KIT BLUEPRINTS" },
  { value: 37, label: "可运行研究", en: "RUNNABLE STUDIES" },
];

export const microStats = [
  { value: "24", label: "创作方向" },
  { value: "37", label: "风格档案" },
  { value: "21", label: "真实运行帧" },
  { value: "249", label: "检索用例" },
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
  },
  {
    id: "characters-motion-art",
    index: "02",
    zh: "角色与动态艺术",
    en: "Characters & Motion Art",
    summary: "角色、生物与表情。层级、枢轴和连续运动会暴露一个模型是否真的成立。",
    count: 12,
    subjects: ["木偶表演", "生物巡游", "飘带雕塑"],
  },
  {
    id: "products-assemblies",
    index: "03",
    zh: "产品与装配",
    en: "Products & Assemblies",
    summary: "产品、拆解与装配。每个零件的身份、变换和装配顺序都需要被保留。",
    count: 9,
    subjects: ["音箱部件", "折叠灯", "相机支架"],
  },
  {
    id: "architecture-interiors",
    index: "04",
    zh: "建筑与室内",
    en: "Architecture & Interiors",
    summary: "住宅、室内与建筑视图。尺寸、构件和光线共同决定空间是否可信。",
    count: 18,
    subjects: ["房屋剖面", "家具布局", "日光与遮蔽"],
  },
  {
    id: "operations-logistics",
    index: "05",
    zh: "运营与物流",
    en: "Operations & Logistics",
    summary: "离散运营。队列、资源与事件按时间推进，画面只是状态的一层皮。",
    count: 13,
    subjects: ["包裹分拣", "拣货路径", "月台调度"],
  },
  {
    id: "anatomy-structures",
    index: "06",
    zh: "解剖结构",
    en: "Anatomy",
    summary: "结构解剖。层级、名称与来源必须一起出现，切面不能凭空补全。",
    count: 11,
    subjects: ["心脏剖面", "膝关节层", "骨骼层级"],
  },
  {
    id: "physiology-biomechanics",
    index: "07",
    zh: "生理与生物力学",
    en: "Physiology & Biomechanics",
    summary: "生理功能。相位、运动学与证据边界要被同时说明，动画不等于生理模拟。",
    count: 8,
    subjects: ["肌节滑动", "呼吸相位", "心脏瓣膜"],
  },
  {
    id: "molecules-materials",
    index: "08",
    zh: "分子与材料",
    en: "Molecules & Materials",
    summary: "分子与材料。键图、晶格与表面表征要能对应到真实的层级和尺度。",
    count: 12,
    subjects: ["分子几何", "晶胞", "蛋白质二级结构"],
  },
  {
    id: "solid-geometry",
    index: "09",
    zh: "立体几何",
    en: "Solid Geometry",
    summary: "空间几何。作图、折叠与退化情形同样重要，漂亮不能替代构造。",
    count: 6,
    subjects: ["圆锥曲线", "折叠展开图", "旋转体"],
  },
  {
    id: "linear-algebra",
    index: "10",
    zh: "线性代数",
    en: "Linear Algebra",
    summary: "向量与矩阵。形状和数字共享同一种变换，读数必须和几何同步。",
    count: 18,
    subjects: ["基变换", "行列式体积", "奇异值分解"],
  },
  {
    id: "calculus-fields",
    index: "11",
    zh: "微积分与场",
    en: "Calculus & Fields",
    summary: "函数、场与积分。定义域、误差和有限近似都要留在画面里。",
    count: 18,
    subjects: ["方向导数", "通量", "旋度与环流"],
  },
  {
    id: "probability-statistics",
    index: "12",
    zh: "概率与统计",
    en: "Probability & Statistics",
    summary: "分布与样本。密度、概率与单位不能被视觉体积悄悄替代。",
    count: 6,
    subjects: ["二项试验", "正态密度", "协方差椭球"],
  },
  {
    id: "topology-symmetry",
    index: "13",
    zh: "拓扑与对称",
    en: "Topology & Symmetry",
    summary: "拓扑与对称结构。画面可以提示关系，但不能从画面推断证明。",
    count: 8,
    subjects: ["莫比乌斯带", "环面剖分", "三叶结"],
  },
  {
    id: "logic-circuits",
    index: "14",
    zh: "逻辑与电路",
    en: "Logic & Circuits",
    summary: "布尔、时钟与约束。结果由求值器决定，而不是由灯亮不亮决定。",
    count: 10,
    subjects: ["全加器", "有限状态机", "关键路径"],
  },
  {
    id: "algorithms-data-structures",
    index: "15",
    zh: "算法与数据结构",
    en: "Algorithms & Data Structures",
    summary: "算法。状态轨迹与不变量必须可见，动画速度不能遮住错误。",
    count: 9,
    subjects: ["广度优先搜索", "稳定归并排序", "并查集与最小生成树"],
  },
  {
    id: "twisty-puzzles",
    index: "16",
    zh: "魔方与扭转",
    en: "Twisty Puzzles",
    summary: "排列与朝向。合法转动、逆操作和状态回退要形成闭环。",
    count: 10,
    subjects: ["面转", "交换子", "宽层转动"],
  },
  {
    id: "spatial-puzzles",
    index: "17",
    zh: "空间益智",
    en: "Spatial Puzzles",
    summary: "空间契合与离散规则。装配顺序和间隙比最终摆拍更重要。",
    count: 7,
    subjects: ["体素装箱", "滑动方块", "分层迷宫"],
  },
  {
    id: "rigid-mechanics",
    index: "18",
    zh: "刚体力学",
    en: "Rigid Mechanics",
    summary: "刚体力学与运动学。力、约束和接触要显式存在，不能靠关键帧假装。",
    count: 10,
    subjects: ["双摆", "齿轮运动", "陀螺进动"],
  },
  {
    id: "soft-fluid-thermal",
    index: "19",
    zh: "软体、流体与热",
    en: "Soft, Fluid & Thermal",
    summary: "连续介质与场。求解器、近似和边界条件要一起说明。",
    count: 7,
    subjects: ["热扩散", "布料", "浮力平衡"],
  },
  {
    id: "waves-optics-fields",
    index: "20",
    zh: "波、光学与场",
    en: "Waves, Optics & Fields",
    summary: "波、光学与电磁。射线或波模型、单位和接收面都必须明确。",
    count: 19,
    subjects: ["驻波", "折射", "偏振与干涉"],
  },
  {
    id: "robotics-control",
    index: "21",
    zh: "机器人与控制",
    en: "Robotics & Control",
    summary: "机器人与控制。坐标系、关节限制和误差要在同一套状态里。",
    count: 8,
    subjects: ["正运动学", "逆运动学", "关节 PID"],
  },
  {
    id: "earth-environment",
    index: "22",
    zh: "地球与环境",
    en: "Earth & Environment",
    summary: "地形与地球。坐标、数据与尺度决定一张图是否诚实。",
    count: 14,
    subjects: ["等高线", "流域汇流", "季风预报回放"],
  },
  {
    id: "astronomy-space",
    index: "23",
    zh: "天文与太空",
    en: "Astronomy & Space",
    summary: "太空。参考系、时间与尺度必须先对齐，再谈浪漫。",
    count: 7,
    subjects: ["开普勒轨道", "月相", "食影锥"],
  },
  {
    id: "abstract-systems-data",
    index: "24",
    zh: "抽象系统与数据",
    en: "Abstract Systems & Data",
    summary: "抽象系统。映射要有意义，状态要独立于画面存在。",
    count: 24,
    subjects: ["服务图", "复制日志", "RAG 溯源"],
  },
];

export const steps: Step[] = [
  {
    index: "01",
    title: "意图与视觉方向",
    en: "Intent",
    body: "先决定观众应该看到、感受、理解或做什么。选择明确的视觉方向与观看距离，让形状、材质、光线、镜头和运动共同工作。",
    output: "一份可执行的视觉方向",
  },
  {
    index: "02",
    title: "推理重要对象",
    en: "Objects",
    body: "在挑模板之前，先想清楚关键对象的轮廓、比例、部件、连接、表面身份与行为。最先解决最难、最有辨识度的对象。",
    output: "对象拆解与优先级",
  },
  {
    index: "03",
    title: "落定表征",
    en: "Representation",
    body: "在插画、离散状态、模拟与回放之间选择表征。学术与技术断言要先核对原文；装饰网格或物理引擎不会自动证明一个科学结论。",
    output: "表征边界与权威状态",
  },
  {
    index: "04",
    title: "为每个对象选建造路径",
    en: "Construction",
    body: "直接复用套件、改写套件、完全自建，或引入有来源的外部资产。重要接缝要决定连续蒙皮、分层覆盖还是独立关节。",
    output: "每个对象的建造路线",
  },
  {
    index: "05",
    title: "设定质量目标与工具",
    en: "Targets",
    body: "说明对象在总览、检查与近景下必须承受什么。发现宿主工具，但不把工具可用性当成艺术质量；套件等级不封顶创作。",
    output: "质量目标与工具清单",
  },
  {
    index: "06",
    title: "建立可信的第一眼",
    en: "First view",
    body: "沿用项目现有技术栈，先建立一个可信的第一眼。大场景先检查一个最有代表性的对象，再复制方法；不要让套件原型悄悄变成最终主视觉。",
    output: "可运行的首帧",
  },
  {
    index: "07",
    title: "让行为属于模型",
    en: "Behaviour",
    body: "把变换、关节、接触与控制绑定到权威状态。检查对象周围：支架需要支撑，光线要在不透明障碍处停止，生物需要真实间隙。",
    output: "属于模型的行为",
  },
  {
    index: "08",
    title: "运行并检查真实输出",
    en: "Inspect",
    body: "用项目现有命令构建，在真实浏览器里检查总览、关键近景与重要交互。自动捕获只是观察工具，不能替你做审美判断。",
    output: "真实帧与控制台记录",
  },
  {
    index: "09",
    title: "按主题与证据精修",
    en: "Refine",
    body: "先修正事实错误、失效控件与误导关系，再处理最影响观感的弱点。形状失败可能需要换建造方法，而不是继续加纹理。",
    output: "有依据的下一轮修改",
  },
  {
    index: "10",
    title: "诚实报告",
    en: "Report",
    body: "区分已经建造、实际观察、数值核对与仍然受限的部分。构建成功不等于艺术通过；技能链接也不等于数据被真正使用。",
    output: "诚实的交付说明",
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
      "从主题到可执行场景的路线，不只是一句灵感。每条配方都带有对象、状态契约、不变量与检查点。",
    samples: [
      {
        title: "心脏剖面",
        meta: "解剖结构 · 事实型",
        note: "注册解剖、可逆切面、相位回放与明确的模拟边界。",
      },
      {
        title: "傅里叶相量雕塑",
        meta: "微积分与场 · 事实型",
        note: "1–15 个奇次谐波，相量端点、轨迹、公式与读数共用一套状态。",
      },
      {
        title: "耦合齿轮",
        meta: "刚体力学 · 事实型",
        note: "24/16 齿，模数 10mm，传动比 3:2；接触与转速同步。",
      },
      {
        title: "服务图与轨迹检查",
        meta: "抽象系统 · 事实型",
        note: "同步调用与异步跨度分开表达，未覆盖部分显式暴露。",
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
      "18 个族的知识记录，从推理规则、领域验证到灯光、材质、运动与交付剖面。不是提示词堆，而是设计决策的索引。",
    samples: [],
    bars: [
      { label: "推理规则", value: 99 },
      { label: "领域验证", value: 75 },
      { label: "风格档案", value: 37 },
      { label: "工具适配", value: 28 },
      { label: "套件蓝图", value: 22 },
      { label: "灯光剖面", value: 22 },
    ],
  },
  {
    id: "kits",
    label: "套件",
    en: "BLUEPRINTS",
    count: 22,
    unit: "套",
    blurb: "可复用的真实蓝图与模板：记录、模块与四张运行捕获互相校验。套件是加速器，不是艺术上限。",
    samples: [
      {
        title: "木构小屋",
        meta: "T2 / T3 · 烘焙主视觉",
        note: "倒角、檐下遮蔽与 2048px 图集，让近景仍然成立。",
      },
      {
        title: "分段石桥",
        meta: "T2 · 程序化",
        note: "拱圈、桥面与水面关系清楚，可跨接不同地形。",
      },
      {
        title: "转轮水磨坊",
        meta: "T3 · Blender 烘焙",
        note: "水轮、渠道与建筑体量共用同一套尺度。",
      },
      {
        title: "双足行者",
        meta: "T2 · 角色",
        note: "针织上衣、斜纹裤与跨步姿态，来自同一个骨架状态。",
      },
    ],
  },
  {
    id: "styles",
    label: "风格",
    en: "STYLES",
    count: 37,
    unit: "种",
    blurb: "从灯笼节河畔到技术插画，每种风格都带数值默认值和适用边界，供改写而不是照抄。",
    samples: [
      {
        title: "灯笼节河畔",
        meta: "37 种风格之一",
        note: "暖色实光、低饱和环境、湿润石材与深色木构。",
      },
      {
        title: "移轴模型",
        meta: "镜头与景深",
        note: "22° 镜头、窄景深带，把完整世界压成桌面模型。",
      },
      {
        title: "技术插画",
        meta: "清晰优先",
        note: "高对比轮廓、可读标注与受控材质响应。",
      },
      {
        title: "单色研究",
        meta: "形式研究",
        note: "去掉颜色干扰，只检查体量、接缝与光影。",
      },
    ],
  },
];

export const looks: Look[] = [
  {
    id: "dusk",
    label: "黄昏",
    en: "GOLDEN HOUR",
    src: mediaUrl("village-dusk-golden-hour.webp"),
    caption: "整座岛从家视角展开。灯笼、山墙与水面共享同一套暖光。",
    note: "暖主光 · 低角度 · 长阴影",
  },
  {
    id: "overcast",
    label: "阴天",
    en: "OVERCAST",
    src: mediaUrl("village-overcast-morning.webp"),
    caption: "没有投影。轮廓靠烘焙遮蔽、材质层次和石桥本身站住。",
    note: "柔光 · 低饱和 · 无投影",
  },
  {
    id: "tilt",
    label: "移轴",
    en: "TILT-SHIFT",
    src: mediaUrl("village-tilt-shift-diorama.webp"),
    caption: "22° 镜头与窄景深带，把同一座岛压成桌面上的模型。",
    note: "22° 镜头 · 景深带 · 模型感",
  },
];

export const studies: Study[] = [
  {
    id: "timber",
    src: mediaUrl("timber-cottage-t3-closeup.webp"),
    title: "木构小屋，T3",
    en: "Timber Cottage",
    caption: "倒角、檐下遮蔽与单张 2048px 图集。近景里，接缝没有消失。",
    meta: "HERO T3 · 2048 PX ATLAS",
    span: "wide",
  },
  {
    id: "gears",
    src: mediaUrl("coupled-gears-studio.webp"),
    title: "耦合齿轮",
    en: "Coupled Gears",
    caption: "24/16 齿，模数 10mm，传动比 3:2。转速与接触点来自同一个状态。",
    meta: "RECIPE · NO KIT",
    span: "standard",
  },
  {
    id: "bridge",
    src: mediaUrl("stone-bridge-over-water.webp"),
    title: "水面上的石桥",
    en: "Stone Bridge",
    caption: "磨坊、玻璃房、市集摊与灯笼柱被放进同一帧，尺度没有打架。",
    meta: "MID T2 · 1920×1080",
    span: "standard",
  },
  {
    id: "hall",
    src: mediaUrl("long-hall-porch-chimneys.webp"),
    title: "五开间长厅",
    en: "Long Hall",
    caption: "瓦屋面、双砖烟囱与门廊。重复的构件没有变成重复的质感。",
    meta: "MID T2 · PROOF HARNESS",
    span: "wide",
  },
  {
    id: "market",
    src: mediaUrl("market-stall-canopy.webp"),
    title: "市集摊",
    en: "Market Stall",
    caption: "编织棚布的条纹、木箱与果实。近读距离下的道具，需要真的可读。",
    meta: "MID T2 · PROP",
    span: "third",
  },
  {
    id: "watermill",
    src: mediaUrl("watermill-wheel-turning.webp"),
    title: "转轮水磨坊",
    en: "Watermill",
    caption: "水轮停在半转。9.5 米内的 T2 表面之后，是烘焙过的 T3 主视觉。",
    meta: "HERO T3 · BLENDER BAKE",
    span: "third",
  },
  {
    id: "guildhall",
    src: mediaUrl("stone-guildhall-closeup.webp"),
    title: "石砌公会堂",
    en: "Stone Guildhall",
    caption: "方石与瓦垄被应用到加载的 GLB 上。材质跟着体量走，而不是贴上去。",
    meta: "HERO T2 · GLTF",
    span: "third",
  },
  {
    id: "well",
    src: mediaUrl("well-stone-collar.webp"),
    title: "石井",
    en: "Stone Well",
    caption: "方石鼓身、瓦顶、绳与桶。小物件也要有自己的构造逻辑。",
    meta: "PROP T2 · UV FIX",
    span: "third",
  },
  {
    id: "tree",
    src: mediaUrl("tree-round-canopy.webp"),
    title: "圆冠树",
    en: "Round Tree",
    caption: "树皮有纹理，树冠刻意保持平面。背景物件不该抢走主视觉。",
    meta: "BACKGROUND T2 · FLAT FOLIAGE",
    span: "third",
  },
  {
    id: "bloch",
    src: mediaUrl("bloch-ball-linear-algebra.webp"),
    title: "布洛赫球",
    en: "Bloch Sphere",
    caption: "态矢量、坐标轴与角度标注。数学对象不需要假装成物理实体。",
    meta: "RECIPE · TECHNICAL ILLUSTRATION",
    span: "third",
  },
];

export const promptPresets: PromptPreset[] = [
  {
    id: "village",
    kicker: "环境 / 微缩世界",
    title: "一座可以走进去的村庄",
    prompt:
      "用 3dviz-pro-max 做一座可以探索的幻想村庄。选择一种明确的艺术方向，加入少量会移动的生物，并检查真实渲染结果。",
    decisions: [
      { label: "对象", value: "岛屿、村落、桥、生物" },
      { label: "表征", value: "可探索环境" },
      { label: "行为", value: "相机导航、生物巡游" },
      { label: "检查", value: "总览、近景、真实帧" },
    ],
    note: "先解决主屋与桥的轮廓，再把方法复制到其他建筑。",
  },
  {
    id: "qubit",
    kicker: "数学 / 量子态",
    title: "把纯态放到一个球上",
    prompt:
      "做一个可交互的布洛赫球，让我改变纯态并看到态矢量、角度标注和测量结果保持同步。说明哪些是数学关系，哪些只是视觉辅助。",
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
    kicker: "机械 / 传动",
    title: "一对必须咬合的齿轮",
    prompt:
      "做一对 24/16 齿正齿轮，模数 10mm，传动比 3:2。让转速、接触点与读数来自同一个状态，并给出可检查的传动关系。",
    decisions: [
      { label: "对象", value: "齿圈、轮辐、轴" },
      { label: "表征", value: "运动学 + 读数" },
      { label: "行为", value: "啮合、转速、暂停" },
      { label: "检查", value: "齿数、中心距、接触" },
    ],
    note: "齿形可以风格化，传动比不能。先算中心距，再谈棚拍光线。",
  },
];

export const installTabs = [
  {
    id: "claude",
    label: "Claude Code",
    en: "SKILL FOLDER",
    steps: [
      {
        title: "取得完整技能目录",
        body: "克隆项目后，把整个 skills/3dviz-pro-max 目录复制到 Claude Code 的技能位置。不要只复制 SKILL.md。",
        code: "git clone https://github.com/viettranx/3dviz-pro-max.git\nmkdir -p ~/.claude/skills\ncp -R 3dviz-pro-max/skills/3dviz-pro-max ~/.claude/skills/",
      },
      {
        title: "开始新会话并点名",
        body: "技能会以 /3dviz-pro-max 出现；当提示词匹配描述时也会自动加载。先用一句识别提示确认入口。",
        code: "Find the installed 3dviz-pro-max skill. Tell me which local entrypoint you loaded and which pilot recipe fits a fantasy village. Do not generate the scene yet.",
      },
    ],
    note: "个人技能目录对所有项目生效；项目级目录只对当前项目生效。两种方式择一，避免加载旧副本。",
  },
  {
    id: "codex",
    label: "Codex",
    en: "SKILL FOLDER",
    steps: [
      {
        title: "放进 Codex 识别的目录",
        body: "把完整的 3dviz-pro-max 文件夹放进你所用 Codex 版本支持的 skill 目录，确认它出现在会话的可用技能里。",
        code: "git clone https://github.com/viettranx/3dviz-pro-max.git\ncp -R 3dviz-pro-max/skills/3dviz-pro-max <your-skill-directory>/",
      },
      {
        title: "在第一条提示里明确命名",
        body: "Codex 是首要评估目标。第一次使用时，直接写出技能名和你想要的空间任务，不要让它猜。",
        code: "Use 3dviz-pro-max to build a small fantasy village I can explore. Choose a distinctive art direction, add a few moving creatures, and inspect the result.",
      },
    ],
    note: "宿主版本的技能发现机制不同；以你的 Codex 版本文档为准。安装成功只证明文件夹可读，不证明场景一定能渲染。",
  },
  {
    id: "verify",
    label: "首次验证",
    en: "FIRST RUN",
    steps: [
      {
        title: "先验证发现，再验证渲染",
        body: "识别提示只检查文件是否被读到；接下来用一条真实场景提示，让 agent 构建并在浏览器里检查。",
        code: "Use 3dviz-pro-max to build a small fantasy village I can explore. Choose a distinctive art direction, add a few moving creatures, and inspect the result.",
      },
      {
        title: "可选：让捕获工具工作",
        body: "截图是可选能力。没有 Playwright 时，捕获脚本会退出 3，agent 必须报告“没有观察到帧”，而不是描述未看见的画面。",
        code: "pip install playwright\nplaywright install chromium",
      },
    ],
    note: "Blender 4.2 LTS 或更新版本是推荐项，不是必需项。没有 Blender，套件最高停在 T2；脚本仍会运行，也不会伪造 T3。",
  },
];

export const navItems = [
  { id: "method", label: "方法" },
  { id: "atlas", label: "领域" },
  { id: "studies", label: "研究" },
  { id: "prompts", label: "提示" },
  { id: "install", label: "安装" },
];
