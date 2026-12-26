import { useState } from "react";
import { showcaseUrl } from "../data/site";

type LookFrame = {
  id: string;
  label: string;
  record: string;
  file: string;
  toneMapping: string;
  fov: string;
  fog: string;
  shadow: string;
  note: string;
};

const PILOT_LOOKS: LookFrame[] = [
  {
    id: "dusk",
    label: "黄昏金光",
    record: "style-lantern-festival-riverside",
    file: "village-dusk-golden-hour.webp",
    toneMapping: "ACESFilmic · 曝光 1.02",
    fov: "31°",
    fog: "暖灰薄雾 / 远景衰减",
    shadow: "开启主光阴影",
    note: "暖金斜光拉开屋面层次，灯笼仅作局部点缀。",
  },
  {
    id: "night",
    label: "灯笼夜河",
    record: "lighting-mood-night-lantern",
    file: "village-night-lantern-river.jpg",
    toneMapping: "ACESFilmic · 曝光 0.96",
    fov: "31°",
    fog: "靛青夜雾 / 冷暖对照",
    shadow: "关闭直射阴影",
    note: "主光压暗至 0.06，三盏点光成为主要视觉锚点。",
  },
  {
    id: "overcast",
    label: "阴天柔光",
    record: "lighting-mood-overcast-soft",
    file: "village-overcast-morning.webp",
    toneMapping: "ACESFilmic · 曝光 1.04",
    fov: "31°",
    fog: "浅雾漫射 / 低对比",
    shadow: "关闭硬阴影",
    note: "半球光主导均匀照明，最适合检查几何接缝与比例。",
  },
  {
    id: "tilt",
    label: "移轴微缩",
    record: "style-tilt-shift-diorama",
    file: "village-tilt-shift-diorama.webp",
    toneMapping: "ACESFilmic · 曝光 1.08",
    fov: "22° (长焦压缩)",
    fog: "无雾（主动关闭）",
    shadow: "开启高仰角阴影",
    note: "收窄视场角并抬高机位，形成沙盘微缩景深错觉。",
  },
];

export default function LookComparator() {
  const [leftId, setLeftId] = useState("dusk");
  const [rightId, setRightId] = useState("night");
  const [split, setSplit] = useState(50);

  const left = PILOT_LOOKS.find((l) => l.id === leftId) ?? PILOT_LOOKS[0];
  const right = PILOT_LOOKS.find((l) => l.id === rightId) ?? PILOT_LOOKS[1];

  return (
    <div className="look-comp" aria-label="同场景光影光学对比台">
      <div className="look-comp__head">
        <div>
          <span className="look-comp__kicker">OPTICAL WIPE · SAME GEOMETRY</span>
          <h3>同一组村庄几何，切换两套光影 Defaults</h3>
        </div>
        <div className="look-comp__selectors">
          <label>
            <span>左侧 A</span>
            <select value={leftId} onChange={(e) => setLeftId(e.target.value)}>
              {PILOT_LOOKS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <span className="look-comp__vs" aria-hidden="true">
            /
          </span>
          <label>
            <span>右侧 B</span>
            <select value={rightId} onChange={(e) => setRightId(e.target.value)}>
              {PILOT_LOOKS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="look-comp__stage">
        <img
          src={showcaseUrl(right.file)}
          alt={`右侧光影：${right.label}`}
          width={1600}
          height={900}
          draggable={false}
        />
        <div
          className="look-comp__overlay"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          aria-hidden="true"
        >
          <img
            src={showcaseUrl(left.file)}
            alt={`左侧光影：${left.label}`}
            width={1600}
            height={900}
            draggable={false}
          />
        </div>

        <span className="look-comp__tag look-comp__tag--left">A · {left.label}</span>
        <span className="look-comp__tag look-comp__tag--right">B · {right.label}</span>

        <input
          type="range"
          min={5}
          max={95}
          value={Math.round(split)}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="look-comp__range"
          aria-label="拖动分割线比较左右两组光影帧"
        />

        <div className="look-comp__divider" style={{ left: `${split}%` }} aria-hidden="true">
          <span className="look-comp__handle">↔</span>
        </div>
      </div>

      <div className="look-comp__diff">
        <div className="look-comp__col">
          <div className="look-comp__col-head">
            <strong>A · {left.label}</strong>
            <code>{left.record}</code>
          </div>
          <dl>
            <div>
              <dt>色调映射</dt>
              <dd>{left.toneMapping}</dd>
            </div>
            <div>
              <dt>视场 FOV</dt>
              <dd>{left.fov}</dd>
            </div>
            <div>
              <dt>雾效策略</dt>
              <dd>{left.fog}</dd>
            </div>
            <div>
              <dt>阴影</dt>
              <dd>{left.shadow}</dd>
            </div>
          </dl>
          <p>{left.note}</p>
        </div>

        <div className="look-comp__col">
          <div className="look-comp__col-head">
            <strong>B · {right.label}</strong>
            <code>{right.record}</code>
          </div>
          <dl>
            <div>
              <dt>色调映射</dt>
              <dd>{right.toneMapping}</dd>
            </div>
            <div>
              <dt>视场 FOV</dt>
              <dd>{right.fov}</dd>
            </div>
            <div>
              <dt>雾效策略</dt>
              <dd>{right.fog}</dd>
            </div>
            <div>
              <dt>阴影</dt>
              <dd>{right.shadow}</dd>
            </div>
          </dl>
          <p>{right.note}</p>
        </div>
      </div>
    </div>
  );
}
