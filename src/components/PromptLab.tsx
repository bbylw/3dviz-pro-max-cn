import { useState } from "react";
import { promptPresets } from "../data/site";
import CopyButton from "./CopyButton";

export default function PromptLab() {
  const [active, setActive] = useState(promptPresets[0].id);
  const preset = promptPresets.find((item) => item.id === active) ?? promptPresets[0];

  return (
    <section id="briefs" className="chapter briefs">
      <div className="container">
        <div className="chapter__meta">
          <span>06</span>
          <span>BRIEFS</span>
          <span>INTENT BECOMES A SCENE</span>
        </div>

        <div className="briefs__grid">
          <div className="briefs__left">
            <h2>
              一句话，
              <br />
              先拆成
              <br />
              可检查的决定。
            </h2>
            <p className="briefs__intro">
              你不需要先选渲染器或填规格表。技能会沿用项目现有技术栈，选择表征，再从观察到的结果里继续修改。
            </p>

            <div className="briefs__tabs" role="tablist" aria-label="提示词示例">
              {promptPresets.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active === item.id}
                  aria-controls="brief-output"
                  tabIndex={active === item.id ? 0 : -1}
                  className={`brief-tab ${active === item.id ? "is-active" : ""}`}
                  onClick={() => setActive(item.id)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <small>{item.kicker}</small>
                    <strong>{item.title}</strong>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div key={preset.id} id="brief-output" role="tabpanel" className="brief">
            <div className="brief__top">
              <span>SCENE BRIEF / {preset.kicker}</span>
              <CopyButton value={preset.prompt} label="复制提示" copiedLabel="提示已复制" />
            </div>
            <blockquote>{preset.prompt}</blockquote>
            <div className="brief__decisions">
              {preset.decisions.map((decision) => (
                <div key={decision.label}>
                  <span>{decision.label}</span>
                  <strong>{decision.value}</strong>
                </div>
              ))}
            </div>
            <p className="brief__note">
              <span aria-hidden="true">NOTE</span>
              {preset.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
