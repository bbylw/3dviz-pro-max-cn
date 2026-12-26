import { useState, type KeyboardEvent } from "react";
import {
  capabilityTabs,
  kitBlueprints,
  kitGroupLabels,
  knowledgeKinds,
  namedStyles,
  showcaseUrl,
  tierLadder,
  type KitBlueprint,
} from "../data/site";

const plates: Record<string, { src: string; frame: string; caption: string }> = {
  recipes: {
    src: showcaseUrl("coupled-gears-studio.webp"),
    frame: "PLATE 01 / 04",
    caption: "COUPLED GEARS / RECIPE.COUPLED-GEARS",
  },
  knowledge: {
    src: showcaseUrl("bloch-ball-linear-algebra.webp"),
    frame: "PLATE 02 / 04",
    caption: "TECHNICAL ILLUSTRATION / 440 RECORDS",
  },
  kits: {
    src: showcaseUrl("timber-cottage-t3-closeup.webp"),
    frame: "PLATE 03 / 04",
    caption: "T3 TIMBER COTTAGE / BLENDER BAKE",
  },
  styles: {
    src: showcaseUrl("village-night-lantern-river.jpg"),
    frame: "PLATE 04 / 04",
    caption: "NIGHT LANTERN / STYLE DEFAULTS",
  },
};

const KIT_GROUPS: KitBlueprint["group"][] = ["buildings", "props", "nature", "creatures", "gltf"];

export default function CapabilityLedger() {
  const [active, setActive] = useState<(typeof capabilityTabs)[number]["id"]>("recipes");
  const [selectedKind, setSelectedKind] = useState<string>(knowledgeKinds[0].id);
  const current = capabilityTabs.find((tab) => tab.id === active) ?? capabilityTabs[0];
  const plate = plates[current.id];
  const activeKind = knowledgeKinds.find((k) => k.id === selectedKind) ?? knowledgeKinds[0];

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + capabilityTabs.length) % capabilityTabs.length;
    const next = capabilityTabs[nextIndex];
    setActive(next.id);
    document.getElementById(`instrument-tab-${next.id}`)?.focus();
  }

  return (
    <section id="instruments" className="chapter instruments">
      <div className="container">
        <div className="chapter__meta">
          <span>02</span>
          <span>CATALOG</span>
          <span>SEARCHABLE, NOT PRESET</span>
        </div>

        <div className="instruments__head">
          <h2>
            不是一组预设，
            <br />
            是一套可检索的判断。
          </h2>
          <p>
            配方、知识、套件与风格全部来自上游
            catalog-summary.json。它们可以被搜索、改写与质疑——加速决策，但不替代视觉判断。
          </p>
        </div>

        <div className="instruments__tabs" role="tablist" aria-label="能力分类">
          {capabilityTabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`instrument-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`instrument-panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              className={`instrument-tab ${active === tab.id ? "is-active" : ""}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              <span className="instrument-tab__index">{String(index + 1).padStart(2, "0")}</span>
              <strong>{tab.count}</strong>
              <span className="instrument-tab__label">
                {tab.label}
                <small>{tab.en}</small>
              </span>
            </button>
          ))}
        </div>

        <div
          key={current.id}
          id={`instrument-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`instrument-tab-${current.id}`}
          className="instrument"
        >
          <div className="instrument__left">
            <figure className="instrument__plate">
              <img src={plate.src} alt={plate.caption} width={1600} height={900} />
              <span className="instrument__frame">{plate.frame}</span>
              <span className="instrument__caption">{plate.caption}</span>
              <span className="instrument__corner instrument__corner--tl" aria-hidden="true" />
              <span className="instrument__corner instrument__corner--br" aria-hidden="true" />
            </figure>

            <a
              className="instrument__browse"
              href={current.browseHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>浏览上游 {current.label} 原始目录</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="instrument__info">
            <span className="instrument__unit">
              {current.count} {current.unit} / {current.en}
            </span>
            <h3>{current.label}</h3>
            <p className="instrument__blurb">{current.blurb}</p>

            {current.id === "recipes" && current.samples ? (
              <ol className="instrument__samples">
                {current.samples.map((sample, index) => (
                  <li key={sample.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4>{sample.title}</h4>
                      <small>{sample.meta}</small>
                      <p>{sample.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            {current.id === "knowledge" ? (
              <div className="knowledge-panel">
                <div className="knowledge-grid" aria-label="18 个知识族分布（合计 440 条）">
                  {knowledgeKinds.map((kind) => (
                    <button
                      key={kind.id}
                      type="button"
                      className={`knowledge-bar ${selectedKind === kind.id ? "is-active" : ""}`}
                      onMouseEnter={() => setSelectedKind(kind.id)}
                      onFocus={() => setSelectedKind(kind.id)}
                      onClick={() => setSelectedKind(kind.id)}
                    >
                      <span className="knowledge-bar__top">
                        <span className="knowledge-bar__name">{kind.label}</span>
                        <em>{kind.count}</em>
                      </span>
                      <i aria-hidden="true">
                        <b style={{ width: `${(kind.count / 99) * 100}%` }} />
                      </i>
                    </button>
                  ))}
                </div>
                <div className="knowledge-detail" aria-live="polite">
                  <span className="knowledge-detail__id">{activeKind.id}</span>
                  <p>
                    <strong>
                      {activeKind.label}（{activeKind.count} 条）：
                    </strong>
                    {activeKind.summary}
                  </p>
                </div>
              </div>
            ) : null}

            {current.id === "kits" ? (
              <div className="kits-panel">
                <div className="tier-ladder" aria-label="T0 至 T4 套件质量阶梯">
                  {tierLadder.map((row) => (
                    <div key={row.tier} className="tier-row">
                      <span className="tier-row__code">{row.tier}</span>
                      <div>
                        <strong>{row.label}</strong>
                        <p>{row.detail}</p>
                      </div>
                      <em className={`tier-row__badge ${row.tier === "T4" ? "is-empty" : ""}`}>
                        {row.status}
                      </em>
                    </div>
                  ))}
                </div>

                <div className="kit-groups">
                  {KIT_GROUPS.map((group) => (
                    <div key={group} className="kit-group">
                      <h4>{kitGroupLabels[group]}</h4>
                      <ul>
                        {kitBlueprints
                          .filter((item) => item.group === group)
                          .map((item) => (
                            <li
                              key={item.id}
                              className={item.status === "not-proved" ? "is-unproved" : ""}
                              title={`knowledge.blueprint-${item.id}`}
                            >
                              <span>{item.label}</span>
                              <small>
                                {item.tier}
                                {item.status === "not-proved" ? " · 未证" : ""}
                              </small>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {current.id === "styles" ? (
              <div className="styles-panel">
                {namedStyles.map((style) => (
                  <article key={style.id} className="style-card">
                    <div className="style-card__head">
                      <div>
                        <h4>{style.label}</h4>
                        <small>{style.id}</small>
                      </div>
                      <div className="style-card__swatches" aria-hidden="true">
                        {style.swatch.map((hex) => (
                          <i key={hex} style={{ background: hex }} />
                        ))}
                      </div>
                    </div>
                    <div className="style-card__specs">
                      <span>
                        {style.toneMapping} · 曝光 {style.exposure}
                      </span>
                      <span>FOV {style.fov}</span>
                      <span>雾效：{style.fog}</span>
                      <span>{style.post}</span>
                    </div>
                    <p>{style.note}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <p className="instruments__note">
          这些记录是可改写的候选，不是强制命令。知识记录经过来源核对与编辑审阅，但不代表每一条都已在浏览器渲染验证。
        </p>
      </div>
    </section>
  );
}
