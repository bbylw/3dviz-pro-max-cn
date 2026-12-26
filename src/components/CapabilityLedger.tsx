import { useState, type KeyboardEvent } from "react";
import { capabilityTabs } from "../data/site";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function CapabilityLedger() {
  const [active, setActive] = useState(capabilityTabs[0].id);
  const current = capabilityTabs.find((tab) => tab.id === active) ?? capabilityTabs[0];

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + capabilityTabs.length) % capabilityTabs.length;
    const next = capabilityTabs[nextIndex];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <section id="capability" className="section capability">
      <div className="container">
        <SectionHeader
          index="02"
          label="CAPABILITY / 能力台账"
          aside="SEARCHABLE, NOT PRESET"
          title={
            <>
              不是一组预设，
              <br />
              是一套可检索的判断。
            </>
          }
          intro="配方、知识、套件与风格被组织成可以搜索、可以改写、也可以被质疑的索引。它们加速决策，但不替代视觉判断。"
        />

        <Reveal className="capability__tabs" role="tablist" aria-label="能力分类">
          {capabilityTabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              className={`capability-tab ${active === tab.id ? "is-active" : ""}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              <span className="capability-tab__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="capability-tab__label">{tab.label}</span>
              <span className="capability-tab__en">{tab.en}</span>
              <span className="capability-tab__count">{tab.count}</span>
            </button>
          ))}
        </Reveal>

        <div
          key={current.id}
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="capability-panel"
        >
          <div className="capability-panel__summary">
            <span className="capability-panel__en">{current.en}</span>
            <div className="capability-panel__number">
              <span>{current.count}</span>
              <small>{current.unit}</small>
            </div>
            <h3>{current.label}</h3>
            <p>{current.blurb}</p>
            <div className="capability-panel__rule" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="capability-panel__detail">
            {current.bars ? (
              <div className="knowledge-bars" aria-label="知识条目分布">
                {current.bars.map((bar) => (
                  <div className="knowledge-bar" key={bar.label}>
                    <div className="knowledge-bar__meta">
                      <span>{bar.label}</span>
                      <span>{bar.value}</span>
                    </div>
                    <div className="knowledge-bar__track">
                      <span style={{ width: `${(bar.value / 99) * 100}%` }} />
                    </div>
                  </div>
                ))}
                <p className="knowledge-bars__note">
                  18 个知识族中的前六项。完整分布保存在目录数据里。
                </p>
              </div>
            ) : (
              <div className="sample-list">
                {current.samples.map((sample, index) => (
                  <div className="sample-row" key={sample.title}>
                    <span className="sample-row__index">{String(index + 1).padStart(2, "0")}</span>
                    <div className="sample-row__body">
                      <div className="sample-row__head">
                        <h4>{sample.title}</h4>
                        <span>{sample.meta}</span>
                      </div>
                      <p>{sample.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <p className="capability__note">
          这些记录是候选，不是命令。重要的不是“命中一条”，而是知道为什么这条适合眼前的物体。
        </p>
      </div>
    </section>
  );
}
