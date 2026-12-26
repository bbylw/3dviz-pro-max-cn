import { useMemo, useState } from "react";
import { promptCategories, promptPresets, upstreamFile, type PromptCategory } from "../data/site";
import CopyButton from "./CopyButton";

export default function PromptLab() {
  const [category, setCategory] = useState<"all" | PromptCategory>("all");
  const [activeId, setActiveId] = useState(promptPresets[0].id);
  const [lang, setLang] = useState<"zh" | "en">("zh");

  const filtered = useMemo(() => {
    if (category === "all") return promptPresets;
    return promptPresets.filter((p) => p.category === category);
  }, [category]);

  const preset = filtered.find((p) => p.id === activeId) ?? filtered[0] ?? promptPresets[0];
  const promptText = lang === "zh" ? preset.promptZh : preset.promptEn;

  return (
    <section id="briefs" className="chapter briefs chamber--stone">
      <div className="container">
        <div className="chapter__meta">
          <span>06</span>
          <span>BRIEFS</span>
          <span>INTENT BECOMES A SCENE</span>
        </div>

        <div className="briefs__head">
          <h2>
            一句话，
            <br />
            先拆成可检查的决定。
          </h2>
          <p className="briefs__intro">
            精选 8 组来自上游 prompt-gallery.md
            的提示词。支持中文与英文原文切换，并列出预期命中的目录记录 ID。
          </p>
        </div>

        <div className="studies-toolbar">
          <div className="filter-pills" role="group" aria-label="提示词分类">
            {promptCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${category === cat.id ? "is-active" : ""}`}
                aria-pressed={category === cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  const first = promptPresets.find(
                    (p) => cat.id === "all" || p.category === cat.id,
                  );
                  if (first) setActiveId(first.id);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <a
            className="studies-ext-link"
            href={upstreamFile("docs/prompt-gallery.md")}
            target="_blank"
            rel="noreferrer"
          >
            上游 prompt-gallery.md ↗
          </a>
        </div>

        <div className="briefs__grid">
          <div className="briefs__tabs" role="tablist" aria-label="提示词示例">
            {filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={preset.id === item.id}
                aria-controls="brief-output"
                className={`brief-tab ${preset.id === item.id ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <small>{item.kicker}</small>
                  <strong>{item.title}</strong>
                </span>
              </button>
            ))}
          </div>

          <div key={preset.id} id="brief-output" role="tabpanel" className="brief">
            <div className="brief__top">
              <span>{preset.kicker}</span>
              <div className="brief__actions">
                <div className="brief__lang" role="group" aria-label="提示词语言">
                  <button
                    type="button"
                    className={lang === "zh" ? "is-active" : ""}
                    aria-pressed={lang === "zh"}
                    onClick={() => setLang("zh")}
                  >
                    中文
                  </button>
                  <button
                    type="button"
                    className={lang === "en" ? "is-active" : ""}
                    aria-pressed={lang === "en"}
                    onClick={() => setLang("en")}
                  >
                    English
                  </button>
                </div>
                <CopyButton value={promptText} label="复制提示" copiedLabel="已复制" />
              </div>
            </div>

            <blockquote className={lang === "en" ? "is-en" : ""}>{promptText}</blockquote>

            <div className="brief__records">
              <span className="brief__records-label">命中记录 · RECORDS</span>
              <div>
                {preset.records.map((rec) => (
                  <code key={rec}>{rec}</code>
                ))}
              </div>
            </div>

            <div className="brief__decisions">
              {preset.decisions.map((decision) => (
                <div key={decision.label}>
                  <span>{decision.label}</span>
                  <strong>{decision.value}</strong>
                </div>
              ))}
            </div>

            <p className="brief__note">
              <span aria-hidden="true">注</span>
              {preset.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
