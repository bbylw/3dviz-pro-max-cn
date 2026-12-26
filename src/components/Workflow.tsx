import { useState } from "react";
import { constructionRoutes, probeLanes, reportColumns, steps, upstreamFile } from "../data/site";
import CopyButton from "./CopyButton";

export default function Workflow() {
  const [activeIndex, setActiveIndex] = useState(4); // Default highlight STEP 05 (host-probe)
  const current = steps[activeIndex] ?? steps[0];

  const decideSteps = steps.filter((s) => s.phase === "decide");
  const loopSteps = steps.filter((s) => s.phase === "loop");

  function selectByNumber(indexStr: string) {
    const idx = steps.findIndex((s) => s.index === indexStr);
    if (idx >= 0) setActiveIndex(idx);
  }

  return (
    <section id="process" className="chapter process-arch">
      <div className="container">
        <div className="chapter__meta">
          <span>04</span>
          <span>PROCESS</span>
          <span>TEN MOVES / ONE LOOP</span>
        </div>

        <div className="process-arch__head">
          <h2>
            十步，
            <br />
            把一句话推到画面上。
          </h2>
          <p>
            并非机械流水线：小改动直接走相关步骤，大场景则先决定对象与表征，按对象分流建造，再通过真实帧闭环反复精修。点击任意一步查看细节与命令。
          </p>
        </div>

        <div className="arch-flow">
          {/* Phase A: Decide (01-03) */}
          <div className="arch-card">
            <p className="arch-kicker">STEPS 01–03 · 先定对象与表征</p>
            <div className="arch-row arch-row--3">
              {decideSteps.map((step) => (
                <button
                  key={step.index}
                  type="button"
                  className={`arch-step ${steps[activeIndex].index === step.index ? "is-active" : ""}`}
                  onClick={() => selectByNumber(step.index)}
                >
                  <span className="arch-step__num">{step.index}</span>
                  <strong>{step.title}</strong>
                  <small>{step.en}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="arch-connector" aria-hidden="true" />

          {/* Phase B: Route (04) + Probe (05) */}
          <div className="arch-split">
            <div
              className={`arch-card arch-card--interactive ${steps[activeIndex].index === "04" ? "is-active" : ""}`}
              onClick={() => selectByNumber("04")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectByNumber("04");
                }
              }}
            >
              <p className="arch-kicker">STEP 04 · 按对象选择建造路由</p>
              <p className="arch-card__lede">
                同一场景可同时混用五种路线——按单个对象决策，而不是整个项目一刀切。
              </p>
              <ul className="arch-chips">
                {constructionRoutes.map((chip) => (
                  <li key={chip.en} className={`arch-chip arch-chip--${chip.tone}`}>
                    {chip.label}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`arch-card arch-card--dark arch-card--interactive ${steps[activeIndex].index === "05" ? "is-active" : ""}`}
              onClick={() => selectByNumber("05")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectByNumber("05");
                }
              }}
            >
              <p className="arch-kicker">STEP 05 · host-probe.py 探测本机能力</p>
              <div className="probe-lanes">
                {probeLanes.map((lane) => (
                  <div key={lane.lane} className="probe-lane">
                    <span className="probe-lane__title">{lane.lane}</span>
                    {lane.branches.map((branch) => (
                      <div key={branch.tool} className="probe-branch">
                        <code>{branch.tool}</code>
                        <span className="probe-branch__arrow" aria-hidden="true">
                          →
                        </span>
                        <span className="probe-branch__out">{branch.outcome}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="arch-connector" aria-hidden="true" />

          {/* Phase C: Build / Look / Refine Loop (06-09) */}
          <div className="arch-loop">
            <span className="arch-loop__badge">↺ LOOP UNTIL IT HOLDS UP · 实帧闭环精修</span>
            <div className="arch-row arch-row--4">
              {loopSteps.map((step) => (
                <button
                  key={step.index}
                  type="button"
                  className={`arch-step arch-step--loop ${steps[activeIndex].index === step.index ? "is-active" : ""}`}
                  onClick={() => selectByNumber(step.index)}
                >
                  <span className="arch-step__num">{step.index}</span>
                  <strong>{step.title}</strong>
                  <small>{step.en}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="arch-connector" aria-hidden="true" />

          {/* Phase D: Report (10) */}
          <div
            className={`arch-card arch-card--report arch-card--interactive ${steps[activeIndex].index === "10" ? "is-active" : ""}`}
            onClick={() => selectByNumber("10")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selectByNumber("10");
              }
            }}
          >
            <div>
              <p className="arch-kicker">STEP 10 · 诚实报告</p>
              <p className="arch-card__lede">四栏独立呈现，绝不合并成一句模糊的“已完成”。</p>
            </div>
            <ul className="arch-chips">
              {reportColumns.map((col) => (
                <li key={col.en} className={`arch-chip arch-chip--${col.tone}`}>
                  {col.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Active Step Inspector */}
        <div className="step-inspector" aria-live="polite">
          <div className="step-inspector__head">
            <div>
              <span className="step-inspector__num">
                STEP {current.index} / {current.en.toUpperCase()}
              </span>
              <h3>{current.title}</h3>
            </div>
            <div className="step-inspector__nav">
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i - 1 + steps.length) % steps.length)}
              >
                ← 上一步
              </button>
              <button type="button" onClick={() => setActiveIndex((i) => (i + 1) % steps.length)}>
                下一步 →
              </button>
            </div>
          </div>

          <p className="step-inspector__body">{current.body}</p>

          {current.command ? (
            <div className="step-inspector__code">
              <pre>{current.command}</pre>
              <CopyButton value={current.command} label="复制命令" copiedLabel="已复制" />
            </div>
          ) : null}

          <div className="step-inspector__foot">
            <span>
              交付输出：<strong>{current.output}</strong>
            </span>
            {current.docRef ? (
              <a
                href={upstreamFile(`skills/3dviz-pro-max/${current.docRef}`)}
                target="_blank"
                rel="noreferrer"
              >
                {current.docRef} ↗
              </a>
            ) : null}
          </div>
        </div>

        <p className="process-arch__note">
          小改动直达模式：文本、配色或局部几何微调只需检查并修改对应行为，无需重走完整十步流程。
        </p>
      </div>
    </section>
  );
}
