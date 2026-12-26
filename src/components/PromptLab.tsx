import { useState } from "react";
import { promptPresets } from "../data/site";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function PromptLab() {
  const [active, setActive] = useState(promptPresets[0].id);
  const preset = promptPresets.find((item) => item.id === active) ?? promptPresets[0];

  return (
    <section id="prompts" className="section prompt-lab">
      <div className="container">
        <SectionHeader
          index="06"
          label="PROMPT LAB / 一句话"
          aside="INTENT BECOMES A SCENE BRIEF"
          title={
            <>
              一句自然语言，
              <br />
              先被拆成可以检查的决定。
            </>
          }
          intro="你不需要先选渲染器或填规格表。技能会沿用项目现有技术栈，选择表征，再从观察到的结果里继续修改。"
        />

        <div className="prompt-lab__layout">
          <Reveal className="prompt-presets" role="tablist" aria-label="提示词示例">
            <span className="prompt-presets__label">SELECT A BRIEF</span>
            {promptPresets.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active === item.id}
                aria-controls="prompt-output"
                tabIndex={active === item.id ? 0 : -1}
                className={`prompt-preset ${active === item.id ? "is-active" : ""}`}
                onClick={() => setActive(item.id)}
              >
                <span className="prompt-preset__index">{String(index + 1).padStart(2, "0")}</span>
                <span className="prompt-preset__body">
                  <span>{item.kicker}</span>
                  <strong>{item.title}</strong>
                </span>
                <span className="prompt-preset__dot" aria-hidden="true" />
              </button>
            ))}
            <p className="prompt-presets__note">
              提示词不是咒语。它描述观众要看到什么、什么必须保持同步，以及哪些边界不能被动画遮住。
            </p>
          </Reveal>

          <div key={preset.id} id="prompt-output" role="tabpanel" className="prompt-card">
            <div className="prompt-card__top">
              <span>SCENE BRIEF / {preset.kicker}</span>
              <CopyButton value={preset.prompt} label="复制提示" copiedLabel="提示已复制" />
            </div>
            <span className="prompt-card__mark" aria-hidden="true">
              “
            </span>
            <blockquote>{preset.prompt}</blockquote>
            <div className="prompt-card__grid">
              {preset.decisions.map((decision) => (
                <div className="prompt-decision" key={decision.label}>
                  <span>{decision.label}</span>
                  <strong>{decision.value}</strong>
                </div>
              ))}
            </div>
            <div className="prompt-card__foot">
              <span className="prompt-card__rule" aria-hidden="true" />
              <p>{preset.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
