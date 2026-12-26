import { useState, type KeyboardEvent } from "react";
import { steps } from "../data/site";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Workflow() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  function onRailKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight" ? Math.min(steps.length - 1, active + 1) : Math.max(0, active - 1);
    setActive(next);
    document.getElementById(`step-${next}`)?.focus();
  }

  return (
    <section id="workflow" className="section section--dark workflow">
      <div className="container">
        <SectionHeader
          index="04"
          label="WORKFLOW / 十步"
          tone="dark"
          aside="A WORKFLOW, NOT A LECTURE"
          title={
            <>
              十步，
              <br />
              把一句话推到画面上。
            </>
          }
          intro="不是每次都要从第一步走完。新场景走完整条路径；已有场景只处理受影响的步骤。"
        />

        <Reveal className="workflow__rail-wrap">
          <div className="workflow__progress" aria-hidden="true">
            <span style={{ width: `${(active / (steps.length - 1)) * 100}%` }} />
          </div>
          <div
            className="workflow__rail"
            role="tablist"
            aria-label="十步工作流"
            onKeyDown={onRailKey}
          >
            {steps.map((item, index) => (
              <button
                key={item.index}
                id={`step-${index}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls="workflow-detail"
                tabIndex={active === index ? 0 : -1}
                className={`workflow-step ${active === index ? "is-active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span className="workflow-step__index">{item.index}</span>
                <span className="workflow-step__title">{item.title}</span>
                <span className="workflow-step__en">{item.en}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div
          key={step.index}
          id="workflow-detail"
          role="tabpanel"
          aria-labelledby={`step-${active}`}
          className="workflow__detail"
        >
          <div className="workflow__number" aria-hidden="true">
            <span>{step.index}</span>
            <small>STEP</small>
          </div>
          <div className="workflow__copy">
            <span className="workflow__en">{step.en}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
          <div className="workflow__output">
            <span>这一步留下</span>
            <strong>{step.output}</strong>
            <div className="workflow__controls">
              <button
                type="button"
                onClick={() => setActive(Math.max(0, active - 1))}
                disabled={active === 0}
              >
                上一步
              </button>
              <button
                type="button"
                onClick={() => setActive(Math.min(steps.length - 1, active + 1))}
                disabled={active === steps.length - 1}
              >
                下一步
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
