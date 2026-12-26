# 3Dviz Pro Max

**把一句话，变成一个值得走进去的 3D 场景。**

一个面向创意 3D 可视化的独立 agent skill：塑造世界、建立它的规则、让它可交互，并检查屏幕上真正出现了什么。它带有一套十步工作流、可检索的配方与知识目录、可运行的 Three.js 模板与套件，以及一个捕获工具，让 agent 检查自己渲染出的真实帧，而不是只描述想象中的画面。

从一句话开始：

> Use 3dviz-pro-max to build a small fantasy village I can explore. Choose a distinctive art direction, add a few moving creatures, and inspect the result.

你不需要先选渲染器或填写规格表。agent 会沿用项目现有的技术栈，选择合适的表征，并从观察到的结果继续修改。

![黄昏中的幻想村庄](./public/media/showcase/village-dusk-golden-hour.webp)

<p><sub><b>视觉灵感，不是基准测试。</b>部分村庄画面来自技能成形之前的旧试点版本，保留当时的界面与光线痕迹。它们展示能力，也保留边界。</sub></p>

## 它今天画出的东西

以下画面来自技能自身的套件、骨架与配方，在真实 GPU 上运行捕获。全部 21 帧的主机、套件等级与哈希记录在 [showcase gallery](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/demos/README.md#skill-showcase-2026-09)。

| | | |
| --- | --- | --- |
| ![T3 木构小屋](./public/media/showcase/timber-cottage-t3-closeup.webp)<br><sub>T3 木构小屋，Blender 烘焙的主视觉。</sub> | ![水面上的石桥](./public/media/showcase/stone-bridge-over-water.webp)<br><sub>石桥跨过流动的水面。</sub> | ![耦合齿轮](./public/media/showcase/coupled-gears-studio.webp)<br><sub>24/16 齿正齿轮对，模数 10mm，传动比 3:2。</sub> |

村庄画面来自已退役的试点版本，混合了不同套件等级；套件画面使用蓝图验证工具，并标注实际达到的等级。画面没有裁剪或修饰，也没有一张帧声称自己达到了记录中缺失的等级。

## 交付内容

截至 2026-09-10，依据 [`catalog-summary.json`](https://github.com/viettranx/3dviz-pro-max/blob/main/skills/3dviz-pro-max/data/catalog-summary.json) 与项目文档：

| | 数量 | 说明 |
| --- | ---: | --- |
| 配方 | **223** | 覆盖 24 个已注册方向，每个方向至少六条 |
| 知识记录 | **440** | 18 个有内容的族；69 条带有作者编写的数值默认值 |
| 套件蓝图 | **22** | 记录、模块与四张真实捕获互相校验，重新以 SHA-256 核对 |
| 风格档案 | **37** | 33 条带数值默认值，其中包含五个命名风格 |
| 方向 | **24** | 见下方主题表 |
| 来源 / 证据事件 | **451** / **3,599** | 公开的[证据档案](https://github.com/viettranx/3dviz-pro-max/blob/main/evidence/README.md) |
| 示例研究 | **37** | 五个章节，每个都可直接运行（[examples](https://github.com/viettranx/3dviz-pro-max/blob/main/examples/README.md)） |
| 展示帧 | **21** | Headless Chromium、真实 GPU、1920×1080（[gallery](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/demos/README.md)） |
| 检索用例 | **249** | 作者编写的已知意图用例 |

这些数字与项目当前公开数据保持一致；逐项核对可查阅 [`catalog-summary.json`](https://github.com/viettranx/3dviz-pro-max/blob/main/skills/3dviz-pro-max/data/catalog-summary.json) 与各目录下的记录。

## 24 个方向

一条配方可以出现在多个方向下，因此方向计数之和大于 223。

| 方向 | English | 配方 | 主题示例 |
| --- | --- | ---: | --- |
| 环境与微缩世界 | Environments & Dioramas | 16 | 幻想村庄, 地形岛, 分层历史证据 |
| 角色与动态艺术 | Characters & Motion Art | 12 | 木偶表演, 生物巡游, 飘带雕塑 |
| 产品与装配 | Products & Assemblies | 9 | 音箱部件, 折叠灯, 相机支架 |
| 建筑与室内 | Architecture & Interiors | 18 | 房屋剖面, 家具布局, 日光与遮蔽 |
| 运营与物流 | Operations & Logistics | 13 | 包裹分拣, 拣货路径, 月台调度 |
| 解剖结构 | Anatomy | 11 | 心脏剖面, 膝关节层, 骨骼层级 |
| 生理与生物力学 | Physiology & Biomechanics | 8 | 肌节滑动, 呼吸相位, 心脏瓣膜 |
| 分子与材料 | Molecules & Materials | 12 | 分子几何, 晶胞, 蛋白质二级结构 |
| 立体几何 | Solid Geometry | 6 | 圆锥曲线, 折叠展开图, 旋转体 |
| 线性代数 | Linear Algebra | 18 | 基变换, 行列式体积, 奇异值分解 |
| 微积分与场 | Calculus & Fields | 18 | 方向导数, 通量, 旋度与环流 |
| 概率与统计 | Probability & Statistics | 6 | 二项试验, 正态密度, 协方差椭球 |
| 拓扑与对称 | Topology & Symmetry | 8 | 莫比乌斯带, 环面剖分, 三叶结 |
| 逻辑与电路 | Logic & Circuits | 10 | 全加器, 有限状态机, 关键路径 |
| 算法与数据结构 | Algorithms & Data Structures | 9 | 广度优先搜索, 稳定归并排序, 并查集与最小生成树 |
| 魔方与扭转 | Twisty Puzzles | 10 | 面转, 交换子, 宽层转动 |
| 空间益智 | Spatial Puzzles | 7 | 体素装箱, 滑动方块, 分层迷宫 |
| 刚体力学 | Rigid Mechanics | 10 | 双摆, 齿轮运动, 陀螺进动 |
| 软体、流体与热 | Soft, Fluid & Thermal | 7 | 热扩散, 布料, 浮力平衡 |
| 波、光学与场 | Waves, Optics & Fields | 19 | 驻波, 折射, 偏振与干涉 |
| 机器人与控制 | Robotics & Control | 8 | 正运动学, 逆运动学, 关节 PID |
| 地球与环境 | Earth & Environment | 14 | 等高线, 流域汇流, 季风预报回放 |
| 天文与太空 | Astronomy & Space | 7 | 开普勒轨道, 月相, 食影锥 |
| 抽象系统与数据 | Abstract Systems & Data | 24 | 服务图, 复制日志, RAG 溯源 |

覆盖缺口记录在[手册对照](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/handbook-coverage.md)、[覆盖核算](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/dataset-coverage.md)与[路线图](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/roadmap.md)。

## 它如何工作

```mermaid
graph LR
  A[意图与视觉方向] --> B[推理对象]
  B --> C[选择路径：复用套件 / 改写 / 自建 / 引入素材]
  C --> D[建立第一眼]
  D --> E[运行并捕获真实帧]
  E --> F[按主题与证据精修]
  F --> G[报告已建造与已观察]
  F -.-> C
```

- **是工作流，不是讲座。** [`SKILL.md`](https://github.com/viettranx/3dviz-pro-max/blob/main/skills/3dviz-pro-max/SKILL.md) 中的十步依次是：意图、对象推理、表征落地、建造路径、质量目标与工具发现、第一眼、有意义的行为、运行并检查、精修、诚实报告。小改动只走相关步骤。
- **先定创作方向，再选模板。** 轮廓、比例、部件、连接与行为先被决定；套件加速适合的工作，T0 至 T4 的管线标签既不封顶艺术质量，也不封顶事实保真。
- **有具体的起始值。** 69 条知识记录带有作者编写的 `defaults`，包括风格档案、氛围灯光、套件蓝图、主视觉细节阶梯、相机与时段记录；每条都说明色板、天空、雾、灯光组、色调映射、曝光、相机、材质、运动与后期。21 条配方带有数值默认值与可核算的期望值。它们是可改写的候选，不是强制设定。
- **有可运行的起点。** [`templates/`](https://github.com/viettranx/3dviz-pro-max/blob/main/skills/3dviz-pro-max/templates/README.md) 提供 Vite 与 Three.js 脚手架，包含色彩管理、色调映射与查看器契约；五套骨架（轨道相机、太阳、夜间灯笼、棚拍、后期栈）；三种产物流文档模板；两份检查清单；以及 22 个经过验证的套件蓝图。
- **看帧，不听保证。** `scripts/capture.py` 让已经构建的场景走过命名视角与点击，写出 PNG 与控制台日志。行为绑定到权威状态；事实性断言先查资料，再与渲染结果交叉核对。

技能提供指导、整理好的数据与起始文件；你的 agent 提供创建、运行与检查产物的工具。Python 辅助脚本只负责检索目录与驱动已构建的场景，它们不渲染、也不替画面做审美判断；捕获需要可选的 Playwright。

## 安装

完整的技能目录是 [`skills/3dviz-pro-max/`](https://github.com/viettranx/3dviz-pro-max/tree/main/skills/3dviz-pro-max)，必须整体复制，不要只复制 `SKILL.md`。

**Claude Code** 有两种加载方式，任选一种，避免它读到旧副本。

```sh
# 技能目录（个人或项目），也可以指向正在修改的检出目录
ln -s "$(pwd)/skills/3dviz-pro-max" ~/.claude/skills/3dviz-pro-max

# 或者把项目根目录作为插件加载，支持检出目录或打包 ZIP
claude --plugin-dir /path/to/3dviz-pro-max
claude --plugin-dir 3dviz-pro-max-0.1.0-plugin.zip
```

插件技能带命名空间，菜单入口显示为 `/3dviz-pro-max:3dviz-pro-max`；目录方式以 `/3dviz-pro-max` 调用。市场清单指向项目本身：

```text
/plugin marketplace add viettranx/3dviz-pro-max
/plugin install 3dviz-pro-max@3dviz-pro-max
```

这条路径要求项目已经发布，并且会克隆整个项目，包括证据与展示媒体；它尚未经过测试。

**Codex** 是首要评估目标：把同一个目录放进你所用 Codex 版本支持的技能位置，确认它出现在会话的可用技能中，并在第一条提示里明确点名。

<details>
<summary><b>手动放置技能目录的步骤</b></summary>

1. 克隆项目：`git clone https://github.com/viettranx/3dviz-pro-max.git`，检出你想尝试的版本。
2. 找到 agent 文档中规定的技能目录。项目级目录只对当前项目生效，`~/.claude/skills/` 对整台机器生效。
3. 把整个 `3dviz-pro-max` 文件夹复制进去。不要只复制 `SKILL.md`。
4. 刷新技能发现，或开始一个新会话。
5. 用识别提示确认入口：

> Find the installed 3dviz-pro-max skill. Tell me which local entrypoint you loaded and which pilot recipe fits a fantasy village. Do not generate the scene yet.

期望的目录结构：

```text
<your-agent-skill-directory>/
└── 3dviz-pro-max/
    ├── SKILL.md
    └── ... 随附的数据与参考
```

截图是可选能力，不随技能打包：先 `pip install playwright`，再 `playwright install chromium`。没有它，`capture.py` 会以退出码 3 结束，agent 必须报告没有观察到帧。Blender 4.2 LTS 或更新版本是推荐项，不是必需项：没有 Blender，所有脚本仍会运行，套件最高停在 T2。完整说明、更新、卸载与排障见 [installation](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/installation.md)。

</details>

**如实记录：** 2026-09-09 在 macOS 的 Claude Code 2.1.265 上，`claude plugin validate --strict` 对两份清单均通过；无头会话从检出目录与打包 ZIP 的 `--plugin-dir` 成功加载技能。市场安装、更新、移除，个人目录方式，Codex 应用安装与 Claude 应用上传路径尚未测试，也没有声称已上架任何公开市场。这些都不证明渲染能力，请运行一条场景提示并检查真实帧。完整状态见 [compatibility](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/compatibility.md)。

## 运行示例

[`examples/`](https://github.com/viettranx/3dviz-pro-max/blob/main/examples/README.md) 包含 37 个可直接访问的英文研究，分为五章：解剖与生理、数学、物理与机械、手工世界与道具、灯光研究。每个目录都带有生成提示、实际生效的技能规则、来源、控制方式与边界。

```sh
cd examples
pnpm install
pnpm dev        # 打开 /<id>/，例如 http://localhost:4180/heart/
```

## 诚实边界

- 配方说明如何建模与验证一个主题，**不代表每条配方都已经渲染过**。解剖仍需要经过核对的几何；理想运动学也不等于接触动力学。
- 知识记录经过来源核对与编辑审阅，是写作指导，**不是运行时观察**。Blender 与 Three.js 的知识批次没有运行 Blender 导出、解码器、求解器、浏览器或渲染器。
- 22 个套件蓝图中，T2（程序化纹理与顶点烘焙遮蔽）在 18 个上得到证明，另外四个说明了原因；T3 是两个 Blender 烘焙（`timber-cottage-t3.glb`、`watermill-t3.glb`）；**T4 没有随附任何内容**。`hero-tier.py` 会报告 Blender 缺失，而不是伪造等级。
- 受控的[前后对照运行](https://github.com/viettranx/3dviz-pro-max/blob/main/evals/skill-behavior/before-after-2026-09/README.md)把四轮使用技能的得分记为 19、23、23、25（满分 30），基线为 21。方向真实，差距很薄；每种条件只有一次运行，不能证明技能一定产出更好的场景。
- [提示画廊](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/prompt-gallery.md)中的建议不是认证输出。失败或跳过的检查是有用信息，必须保持可见。

## 开发这个页面

页面使用 React 19、Three.js 0.188、vite-plus 1.12 与 pnpm 12.31 构建，要求 Node 26 或更新版本（开发兼容 Node 22.18+）。页面包含带 4 套光影预设（含移轴 22° 长焦）与动态水磨坊/瞭望塔/巡游生物的实时 3D 岛屿、18 个知识族与 22 套蓝图档案、可搜索筛选的 24 方向图集、四阶段可交互十步工作流架构图、37 个可运行研究与 21 帧真实 GPU 展示画廊双模式视图、双语提示实验台、真实兼容性矩阵与受控评测面板。

```sh
pnpm install
pnpm dev        # 本地开发
pnpm build      # 类型检查并构建到 dist/
pnpm preview    # 预览构建结果
```

页面部署在 GitHub Pages，通过自定义域名 `https://3dviz.ndjp.net/` 访问，构建基址为 `/`。

## 许可与素材

项目自身的代码、数据与作者创作的媒体以 [MIT 许可](LICENSE) 发布，版权归 2026 Viettranx 所有。第三方素材保留各自条款，不在这项授权范围内：

- **BodyParts3D 解剖网格**（解剖研究使用的 STL 几何）来自 [BodyParts3D](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D)，以 [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/) 署名。来源登记与署名必须保留。
- **随附字体**（Outfit、JetBrains Mono）使用 SIL Open Font License 1.1。
- **Harness Village 录像**（`docs/demos/harness-village.gif` 及其转码副本）由作者提供，来自技能出现之前完成的项目；再分发权利仍待确认。它的存在不构成对画面中资产的通用授权。详见[媒体来源](https://github.com/viettranx/3dviz-pro-max/blob/main/docs/demos/README.md)。