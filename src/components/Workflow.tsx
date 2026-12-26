import { useState } from "react";
import { constructionRoutes, probeLanes, reportColumns, steps, upstreamFile } from "../data/site";
import CopyButton from "./CopyButton";

type CaptureMode = "gpu" | "sw" | "none";

export default function Workflow() {
  const [activeIndex, setActiveIndex] = useState(4);
  const [hasBlender, setHasBlender] = useState(true);
  const [captureMode, setCaptureMode] = useState<CaptureMode>("gpu");
  const current = steps[activeIndex] ?? steps[0];

  const decideSteps = steps.filter((s) => s.phase === "decide");
  const loopSteps = steps.filter((s) => s.phase === "loop");

  function selectByNumber(indexStr: string) {
    const idx = steps.findIndex((s) => s.index === indexStr);
    if (idx >= 0) setActiveIndex(idx);
  }

  function isBranchActive(laneIdx: number, branchIdx: number): boolean {
    if (laneIdx === 0) {
      return hasBlender ? branchIdx === 0 : branchIdx === 1;
    }
    if (captureMode === "gpu") return branchIdx === 0;
    if (captureMode === "sw") return branchIdx === 1;
    return branchIdx === 2;
  }

  const simulatedJson = JSON.stringify(
    {
      blender: hasBlender ? "ok (≥ 4.2)" : "missing → T2 fallback",
      hero_tier_py: hasBlender ? "available" : "unavailable",
      capture:
        captureMode === "gpu"
          ? "chromium-gpu"
          : captureMode === "sw"
            ? "swiftshader-soft (disclose)"
            : "missing → exit 3 (unobserved)",
    },
    null,
    0,
  );

  return (
    <section id="process" className="chapter process-arch chamber--paper">
      <div className="container">
        <div className="chapter__meta">
          <span>04</span>
          <span>PROCESS</span>
          <span>TEN MOVES · ONE LOOP</span>
        </div>

        <div className="process-arch__head">
          <h2>
            十步，
            <br />
            把一句话推到画面上。
          </h2>
          <p>
            像建筑施工图而非死板流水线：先定对象与表征，再按对象分流建造、探测本机能力，最后通过实帧闭环精修。点击任意一步查看说明与命令。
          </p>
        </div>

        <div className="arch-flow">
          {/* Phase A: Decide (01-03) */}
          <div className="arch-section">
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

          {/* Phase B: Route (04) + Interactive Probe Simulator (05) */}
          <div className="arch-split">
            <div
              className={`arch-route-card ${steps[activeIndex].index === "04" ? "is-active" : ""}`}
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
              className={`arch-probe-inset ${steps[activeIndex].index === "05" ? "is-active" : ""}`}
              onClick={() => selectByNumber("05")}
            >
              <div className="probe-sim__head">
                <p className="arch-kicker arch-kicker--dark">STEP 05 · host-probe.py 探测模拟器</p>
                <span className="probe-sim__hint">切换本机环境</span>
              </div>

              <div className="probe-sim__controls" role="group" aria-label="模拟本机渲染与捕获环境">
                <div className="probe-sim__group">
                  <span>Blender</span>
                  <div className="probe-sim__btns">
                    <button
                      type="button"
                      className={hasBlender ? "is-active" : ""}
                      aria-pressed={hasBlender}
                      onClick={(e) => {
                        e.stopPropagation();
                        setHasBlender(true);
                        selectByNumber("05");
                      }}
                    >
                      ≥ 4.2
                    </button>
                    <button
                      type="button"
                      className={!hasBlender ? "is-active" : ""}
                      aria-pressed={!hasBlender}
                      onClick={(e) => {
                        e.stopPropagation();
                        setHasBlender(false);
                        selectByNumber("05");
                      }}
                    >
                      无
                    </button>
                  </div>
                </div>

                <div className="probe-sim__group">
                  <span>捕获路径</span>
                  <div className="probe-sim__btns">
                    <button
                      type="button"
                      className={captureMode === "gpu" ? "is-active" : ""}
                      aria-pressed={captureMode === "gpu"}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaptureMode("gpu");
                        selectByNumber("05");
                      }}
                    >
                      GPU
                    </button>
                    <button
                      type="button"
                      className={captureMode === "sw" ? "is-active" : ""}
                      aria-pressed={captureMode === "sw"}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaptureMode("sw");
                        selectByNumber("05");
                      }}
                    >
                      无 GPU
                    </button>
                    <button
                      type="button"
                      className={captureMode === "none" ? "is-active" : ""}
                      aria-pressed={captureMode === "none"}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaptureMode("none");
                        selectByNumber("05");
                      }}
                    >
                      无 Playwright
                    </button>
                  </div>
                </div>
              </div>

              <div className="probe-lanes">
                {probeLanes.map((lane, laneIdx) => (
                  <div key={lane.lane} className="probe-lane">
                    <span className="probe-lane__title">{lane.lane}</span>
                    {lane.branches.map((branch, branchIdx) => {
                      const lit = isBranchActive(laneIdx, branchIdx);
                      const isWarn =
                        lit &&
                        ((laneIdx === 0 && !hasBlender) ||
                          (laneIdx === 1 && captureMode !== "gpu"));
                      return (
                        <div
                          key={branch.tool}
                          className={`probe-branch ${lit ? "is-lit" : "is-dim"} ${isWarn ? "is-warn" : ""}`}
                        >
                          <code>{branch.tool}</code>
                          <span className="probe-branch__arrow" aria-hidden="true">
                            →
                          </span>
                          <span className="probe-branch__out">{branch.outcome}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="probe-sim__verdict" aria-live="polite">
                <span>host.json（模拟输出）</span>
                <code>{simulatedJson}</code>
              </div>
            </div>
          </div>

          <div className="arch-connector" aria-hidden="true" />

          {/* Phase C: Build / Look / Refine Loop (06-09) */}
          <div className="arch-loop">
            <span className="arch-loop__badge">↺ 实帧闭环 · 直至画面成立</span>
            <div className="arch-row arch-row--4">
              {loopSteps.map((step) => (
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

          {/* Phase D: Report (10) */}
          <div
            className={`arch-report-bar ${steps[activeIndex].index === "10" ? "is-active" : ""}`}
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
                STEP {current.index} · {current.en.toUpperCase()}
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
