import { useState, type KeyboardEvent } from "react";
import { capabilityTabs, mediaUrl } from "../data/site";

const plates: Record<string, { src: string; frame: string; caption: string; light?: boolean }> = {
  recipes: {
    src: mediaUrl("timber-cottage-t3-closeup.webp"),
    frame: "PLATE 01 / 04",
    caption: "T3 TIMBER COTTAGE / RECIPE OUTPUT",
  },
  knowledge: {
    src: mediaUrl("coupled-gears-studio.webp"),
    frame: "PLATE 02 / 04",
    caption: "COUPLED GEARS / MECHANISM NOTES",
  },
  kits: {
    src: mediaUrl("stone-bridge-over-water.webp"),
    frame: "PLATE 03 / 04",
    caption: "SEGMENTAL BRIDGE / KIT BLUEPRINT",
  },
  styles: {
    src: mediaUrl("village-dusk-golden-hour.webp"),
    frame: "PLATE 04 / 04",
    caption: "GOLDEN HOUR / STYLE PROFILE",
  },
};

export default function CapabilityLedger() {
  const [active, setActive] = useState(capabilityTabs[0].id);
  const current = capabilityTabs.find((tab) => tab.id === active) ?? capabilityTabs[0];
  const plate = plates[current.id];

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
          <span>INSTRUMENTS</span>
          <span>SEARCHABLE, NOT PRESET</span>
        </div>

        <div className="instruments__head">
          <h2>
            不是一组预设，
            <br />
            是一套可检索的判断。
          </h2>
          <p>
            配方、知识、套件与风格被组织成可以搜索、可以改写、也可以被质疑的索引。
            它们加速决策，但不替代视觉判断。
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
          <figure className={`instrument__plate ${plate.light ? "is-light" : ""}`}>
            <img src={plate.src} alt={plate.caption} width={1600} height={900} />
            <span className="instrument__frame">{plate.frame}</span>
            <span className="instrument__caption">{plate.caption}</span>
            <span className="instrument__scan" aria-hidden="true" />
            <span className="instrument__corner instrument__corner--tl" aria-hidden="true" />
            <span className="instrument__corner instrument__corner--br" aria-hidden="true" />
          </figure>

          <div className="instrument__info">
            <span className="instrument__unit">
              {current.unit} / {current.en}
            </span>
            <h3>{current.label}</h3>
            <p className="instrument__blurb">{current.blurb}</p>

            {current.bars ? (
              <div className="instrument__bars" aria-label="知识条目分布">
                {current.bars.map((bar) => (
                  <div key={bar.label}>
                    <span>{bar.label}</span>
                    <i aria-hidden="true">
                      <b style={{ width: `${(bar.value / 99) * 100}%` }} />
                    </i>
                    <em>{bar.value}</em>
                  </div>
                ))}
              </div>
            ) : (
              <ol className="instrument__samples">
                {current.samples.map((sample, index) => (
                  <li key={sample.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h4>{sample.title}</h4>
                      <small>{sample.meta}</small>
                    </div>
                    <p>{sample.note}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        <p className="instruments__note">
          这些记录是候选，不是命令。重要的不是“命中一条”，而是知道为什么这条适合眼前的物体。
        </p>
      </div>
    </section>
  );
}
