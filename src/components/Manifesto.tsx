import { useState } from "react";
import { evidenceLedger } from "../data/site";

type DissectLayer = "structure" | "behavior" | "camera";

const principles: {
  id: DissectLayer;
  index: string;
  title: string;
  en: string;
  layerTag: string;
  body: string;
}[] = [
  {
    id: "structure",
    index: "01",
    title: "结构先于表面",
    en: "STRUCTURE BEFORE SURFACE",
    layerTag: "LAYER A · TOPOLOGY & MEASURE",
    body: "轮廓、比例、部件与连接先成立，材质才有东西可以附着。",
  },
  {
    id: "behavior",
    index: "02",
    title: "行为属于模型",
    en: "BEHAVIOUR BELONGS TO THE MODEL",
    layerTag: "LAYER B · PIVOT & KINEMATICS",
    body: "关节、接触、转速与读数绑定到同一套权威状态。",
  },
  {
    id: "camera",
    index: "03",
    title: "观察先于断言",
    en: "OBSERVATION BEFORE CLAIM",
    layerTag: "LAYER C · FRUSTUM & CAPTURE",
    body: "看总览、看近景、看交互，再把已观察与仍受限的部分分开。",
  },
];

function SpatialDissection({
  active,
  onSelect,
}: {
  active: DissectLayer;
  onSelect: (layer: DissectLayer) => void;
}) {
  const activeMeta = principles.find((p) => p.id === active) ?? principles[0];

  return (
    <div className="dissect-wrap">
      <div className="dissect-tabs" role="tablist" aria-label="空间拆解图层">
        {principles.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            className={`dissect-tab ${active === p.id ? "is-active" : ""}`}
            onClick={() => onSelect(p.id)}
          >
            <span>{p.index}</span>
            {p.id === "structure" ? "骨架" : p.id === "behavior" ? "运动" : "视锥"}
          </button>
        ))}
      </div>

      <svg
        className={`dissect-svg dissect-svg--${active}`}
        viewBox="0 0 360 320"
        fill="none"
        role="img"
        aria-label={`对象三层空间拆解示意图，当前高亮：${activeMeta.title}`}
      >
        {/* Datum grid ticks */}
        <circle
          cx="180"
          cy="166"
          r="118"
          stroke="currentColor"
          strokeOpacity=".12"
          strokeDasharray="3 5"
        />
        <path d="M180 28v272M34 166h292" stroke="currentColor" strokeOpacity=".08" />

        {/* Layer A: Geometry skeleton & dimension lines */}
        <g className={`dissect-layer ${active === "structure" ? "is-lit" : ""}`}>
          <path
            d="M180 184 266 134 180 84 94 134 180 184Zm0 0v82m86-132v82l-86 50-86-50v-82"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M180 84 180 184M137 109l86 50M223 109l-86 50"
            stroke="currentColor"
            strokeOpacity=".45"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
          {/* Dimension line */}
          <path d="M84 232l96 56m-96-56v-12m96 68v-12" stroke="var(--cobalt)" strokeWidth="1.2" />
          <text x="108" y="272" fill="var(--cobalt)" fontSize="10" fontFamily="monospace">
            W = 2.40m
          </text>
          <path d="M282 134v82m-5-82h10m-10 82h10" stroke="var(--cobalt)" strokeWidth="1.2" />
          <text x="292" y="179" fill="var(--cobalt)" fontSize="10" fontFamily="monospace">
            H
          </text>
        </g>

        {/* Layer B: Joint pivot & motion vector arcs */}
        <g className={`dissect-layer ${active === "behavior" ? "is-lit" : ""}`}>
          <ellipse
            cx="180"
            cy="150"
            rx="62"
            ry="24"
            stroke="var(--emerald)"
            strokeWidth="1.6"
            strokeDasharray="6 4"
            transform="rotate(-14 180 150)"
          />
          <path
            d="M234 128l11 6-8 10"
            stroke="var(--emerald)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M180 150 226 116"
            stroke="var(--emerald)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="180"
            cy="150"
            r="6"
            fill="var(--surface)"
            stroke="var(--emerald)"
            strokeWidth="2"
          />
          <circle cx="226" cy="116" r="4" fill="var(--emerald)" />
          <text x="234" y="114" fill="var(--emerald)" fontSize="10" fontFamily="monospace">
            ω(t)
          </text>
          <text x="106" y="168" fill="var(--emerald)" fontSize="9.5" fontFamily="monospace">
            pivot[0]
          </text>
        </g>

        {/* Layer C: Camera frustum rays & capture frame */}
        <g className={`dissect-layer ${active === "camera" ? "is-lit" : ""}`}>
          <path
            d="M52 62 180 134M52 62 180 232M52 62 246 164M52 62 114 166"
            stroke="var(--signal)"
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
          {/* Capture plane */}
          <rect
            x="92"
            y="96"
            width="176"
            height="128"
            stroke="var(--signal)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M92 110v-14h14M254 96h14v14M92 210v14h14M254 224h14v-14"
            stroke="var(--signal)"
            strokeWidth="2.4"
          />
          <circle cx="52" cy="62" r="5" fill="var(--signal)" />
          <text x="36" y="48" fill="var(--signal)" fontSize="10" fontFamily="monospace">
            CAM · 42°
          </text>
          <text x="202" y="242" fill="var(--signal)" fontSize="9.5" fontFamily="monospace">
            FRAME 1600×900
          </text>
        </g>

        {/* Axis legend */}
        <text
          x="184"
          y="24"
          fill="currentColor"
          fillOpacity=".5"
          fontSize="10"
          fontFamily="monospace"
        >
          +Y
        </text>
        <text
          x="330"
          y="170"
          fill="currentColor"
          fillOpacity=".5"
          fontSize="10"
          fontFamily="monospace"
        >
          +X
        </text>
        <text
          x="184"
          y="310"
          fill="currentColor"
          fillOpacity=".5"
          fontSize="10"
          fontFamily="monospace"
        >
          +Z
        </text>
      </svg>

      <p className="dissect-caption">
        <span>{activeMeta.layerTag}</span>
      </p>
    </div>
  );
}

export default function Manifesto() {
  const [activeLayer, setActiveLayer] = useState<DissectLayer>("structure");

  return (
    <section id="manifesto" className="chapter manifesto chamber--paper">
      <div className="container">
        <div className="chapter__meta">
          <span>01</span>
          <span>MANIFESTO</span>
          <span>OBJECT → RIG → EVIDENCE</span>
        </div>

        <div className="manifesto__grid">
          <div className="manifesto__type">
            <p className="manifesto__muted">
              大多数 3D 生成
              <br />
              从画面开始。
            </p>
            <p className="manifesto__strong">
              我们
              <br />
              从一个<span>对象</span>开始。
            </p>
          </div>

          <aside className="manifesto__aside">
            <SpatialDissection active={activeLayer} onSelect={setActiveLayer} />
            <p className="manifesto__lede">
              先问这个对象由什么构成、怎样连接、什么在驱动它，再决定用套件、改写，还是从零建模。
              画面是结果，不是起点。
            </p>
          </aside>
        </div>

        <div className="manifesto__principles" role="group" aria-label="核心原则与图层联动">
          {principles.map((principle) => {
            const isActive = activeLayer === principle.id;
            return (
              <button
                key={principle.index}
                type="button"
                className={`manifesto__principle ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setActiveLayer(principle.id)}
                onFocus={() => setActiveLayer(principle.id)}
                onClick={() => setActiveLayer(principle.id)}
              >
                <span className="manifesto__pnum">{principle.index}</span>
                <div>
                  <span className="manifesto__pen">{principle.en}</span>
                  <h3>{principle.title}</h3>
                </div>
                <p>{principle.body}</p>
              </button>
            );
          })}
        </div>

        <div className="evidence-ledger" aria-label="可核对证据账本">
          {evidenceLedger.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              <strong>{item.value}</strong>
              <span className="evidence-ledger__label">{item.label} ↗</span>
              <span className="evidence-ledger__note">{item.note}</span>
            </a>
          ))}
        </div>

        <div className="manifesto__colophon" aria-hidden="true">
          <span>OBJECT</span>
          <i />
          <span>REPRESENTATION</span>
          <i />
          <span>CONSTRUCTION</span>
          <i />
          <span>EVIDENCE</span>
        </div>
      </div>
    </section>
  );
}
