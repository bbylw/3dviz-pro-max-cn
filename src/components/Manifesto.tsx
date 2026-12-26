import { evidenceLedger } from "../data/site";

const principles = [
  {
    index: "01",
    title: "结构先于表面",
    en: "STRUCTURE BEFORE SURFACE",
    body: "轮廓、比例、部件与连接先成立，材质才有东西可以附着。",
  },
  {
    index: "02",
    title: "行为属于模型",
    en: "BEHAVIOUR BELONGS TO THE MODEL",
    body: "关节、接触、转速与读数绑定到同一套权威状态。",
  },
  {
    index: "03",
    title: "观察先于断言",
    en: "OBSERVATION BEFORE CLAIM",
    body: "看总览、看近景、看交互，再把已观察与仍受限的部分分开。",
  },
];

function ObjectAxes() {
  return (
    <svg className="manifesto__axes" viewBox="0 0 320 320" fill="none" aria-hidden="true">
      <circle cx="160" cy="160" r="118" stroke="currentColor" strokeOpacity=".18" />
      <circle cx="160" cy="160" r="74" stroke="currentColor" strokeOpacity=".12" />
      <path d="M160 24v272M24 160h272" stroke="currentColor" strokeOpacity=".14" />
      <path
        d="M160 160 246 92 160 44 74 92l86 68Zm0 0v94m86-162v94l-86 68-86-68V92"
        stroke="currentColor"
        strokeOpacity=".55"
      />
      <path
        d="M160 160 74 92m86 68 86-68M74 186l86 68 86-68"
        stroke="var(--copper)"
        strokeOpacity=".75"
      />
      <path d="M160 24v18M160 278v18M24 160h18M278 160h18" stroke="currentColor" />
      <text x="168" y="22" fill="currentColor" fontSize="11" fontFamily="monospace">
        Y
      </text>
      <text x="286" y="164" fill="currentColor" fontSize="11" fontFamily="monospace">
        X
      </text>
      <text x="168" y="306" fill="currentColor" fontSize="11" fontFamily="monospace">
        Z
      </text>
      <circle cx="160" cy="160" r="4" fill="var(--copper)" />
    </svg>
  );
}

export default function Manifesto() {
  return (
    <section id="manifesto" className="chapter manifesto">
      <div className="container">
        <div className="chapter__meta">
          <span>01</span>
          <span>MANIFESTO</span>
          <span>A SCENE IS AN ARGUMENT</span>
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
            <ObjectAxes />
            <p className="manifesto__lede">
              先问这个对象由什么构成、怎样连接、什么在驱动它，再决定用套件、改写，还是从零建模。
              画面是结果，不是起点。
            </p>
          </aside>
        </div>

        <div className="manifesto__principles">
          {principles.map((principle) => (
            <article key={principle.index}>
              <span className="manifesto__pnum">{principle.index}</span>
              <div>
                <span className="manifesto__pen">{principle.en}</span>
                <h3>{principle.title}</h3>
              </div>
              <p>{principle.body}</p>
            </article>
          ))}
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
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span>STRUCTURE BEFORE SURFACE</span>
          <i />
          <span>BEHAVIOUR BELONGS TO THE MODEL</span>
          <i />
          <span>OBSERVATION BEFORE CLAIM</span>
          <i />
          <span>STRUCTURE BEFORE SURFACE</span>
          <i />
          <span>BEHAVIOUR BELONGS TO THE MODEL</span>
          <i />
          <span>OBSERVATION BEFORE CLAIM</span>
          <i />
        </div>
      </div>
    </section>
  );
}
