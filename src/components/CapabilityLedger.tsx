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
import LookComparator from "./LookComparator";

const plates: Record<string, { src: string; frame: string; caption: string }> = {
  recipes: {
    src: showcaseUrl("coupled-gears-studio.webp"),
    frame: "01 / 04",
    caption: "耦合齿轮 · recipe.coupled-gears",
  },
  knowledge: {
    src: showcaseUrl("bloch-ball-linear-algebra.webp"),
    frame: "02 / 04",
    caption: "技术插画 · 440 条编辑审阅知识",
  },
  kits: {
    src: showcaseUrl("timber-cottage-t3-closeup.webp"),
    frame: "03 / 04",
    caption: "T3 木构小屋 · Blender 烘焙主视觉",
  },
  styles: {
    src: showcaseUrl("village-night-lantern-river.jpg"),
    frame: "04 / 04",
    caption: "灯笼夜河 · 命名风格数值默认",
  },
};

const KIT_GROUPS: KitBlueprint["group"][] = ["buildings", "props", "nature", "creatures", "gltf"];

export default function CapabilityLedger() {
  const [active, setActive] = useState<(typeof capabilityTabs)[number]["id"]>("styles");
  const [openStyle, setOpenStyle] = useState<string>(namedStyles[0].id);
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
    <section id="instruments" className="chapter instruments chamber--stone">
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
            配方、知识、套件与风格全部对齐上游
            catalog-summary.json。它们像建筑工作室的材质样板柜——供挑选、改写与质疑。
          </p>
        </div>

        <LookComparator />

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
              <figcaption>
                <span>{plate.frame}</span>
                <span>{plate.caption}</span>
              </figcaption>
            </figure>

            <a
              className="instrument__browse"
              href={current.browseHref}
              target="_blank"
              rel="noreferrer"
            >
              浏览上游 {current.label} 原始目录 ↗
            </a>
          </div>

          <div className="instrument__info">
            <span className="instrument__unit">
              {current.count} {current.unit} · {current.en}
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
                {namedStyles.map((style, index) => {
                  const open = openStyle === style.id;
                  return (
                    <article key={style.id} className={`style-row ${open ? "is-open" : ""}`}>
                      <button
                        type="button"
                        className="style-row__head"
                        aria-expanded={open}
                        onClick={() => setOpenStyle(style.id)}
                      >
                        <span className="style-row__no">{String(index + 1).padStart(2, "0")}</span>
                        <span className="style-row__name">
                          <strong>{style.label}</strong>
                          <small>{style.en}</small>
                        </span>
                        <span className="style-row__chips" aria-hidden="true">
                          {style.swatch.map((hex) => (
                            <i key={hex} style={{ background: hex }} />
                          ))}
                        </span>
                      </button>
                      {open ? (
                        <div className="style-row__body">
                          <p>{style.note}</p>
                          <dl>
                            <div>
                              <dt>色调</dt>
                              <dd>{style.toneMapping}</dd>
                            </div>
                            <div>
                              <dt>曝光</dt>
                              <dd>{style.exposure}</dd>
                            </div>
                            <div>
                              <dt>FOV</dt>
                              <dd>{style.fov}</dd>
                            </div>
                            <div className="is-wide">
                              <dt>雾</dt>
                              <dd>{style.fog}</dd>
                            </div>
                            <div className="is-wide">
                              <dt>后期</dt>
                              <dd>{style.post}</dd>
                            </div>
                          </dl>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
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
