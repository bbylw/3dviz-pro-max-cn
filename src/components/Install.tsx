import { useState, type KeyboardEvent } from "react";
import { installTabs } from "../data/site";
import CopyButton from "./CopyButton";

export default function Install() {
  const [active, setActive] = useState(installTabs[0].id);
  const current = installTabs.find((tab) => tab.id === active) ?? installTabs[0];

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + installTabs.length) % installTabs.length;
    const next = installTabs[nextIndex];
    setActive(next.id);
    document.getElementById(`install-tab-${next.id}`)?.focus();
  }

  return (
    <section id="deploy" className="chapter deploy">
      <div className="container">
        <div className="chapter__meta">
          <span>07</span>
          <span>DEPLOY</span>
          <span>LOCAL SKILL / NO HOSTED RUNTIME</span>
        </div>

        <div className="deploy__head">
          <h2>
            把技能，
            <br />
            放进你的工作台。
          </h2>
          <p>
            复制完整的技能目录，不要只复制
            SKILL.md。安装成功只证明文件夹可读，不证明场景一定能渲染。
          </p>
        </div>

        <div className="terminal">
          <div className="terminal__bar">
            <span className="terminal__lights" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="terminal__tabs" role="tablist" aria-label="安装方式">
              {installTabs.map((tab, index) => (
                <button
                  key={tab.id}
                  id={`install-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active === tab.id}
                  aria-controls={`install-panel-${tab.id}`}
                  tabIndex={active === tab.id ? 0 : -1}
                  className={active === tab.id ? "is-active" : ""}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(event) => onTabKey(event, index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="terminal__status">
              <i aria-hidden="true" />
              READY
            </span>
          </div>

          <div
            key={current.id}
            id={`install-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`install-tab-${current.id}`}
            className="terminal__body"
          >
            {current.steps.map((step, index) => (
              <div className="terminal__step" key={step.title}>
                <div className="terminal__step-head">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </div>
                <div className="terminal__code">
                  <span className="terminal__prompt" aria-hidden="true">
                    $
                  </span>
                  <pre>{step.code}</pre>
                  <CopyButton value={step.code} label="复制" copiedLabel="已复制" />
                </div>
              </div>
            ))}
            <p className="terminal__note">{current.note}</p>
          </div>

          <div className="terminal__foot">
            <span>3DVIZ / INSTALL / {current.en}</span>
            <span>CLAUDE CODE / CODEX</span>
          </div>
        </div>
      </div>
    </section>
  );
}
