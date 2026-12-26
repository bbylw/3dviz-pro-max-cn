import { useState } from "react";
import { directions } from "../data/site";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

function DirectionDial({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="direction-dial" aria-hidden="true">
      <svg viewBox="0 0 260 260">
        <circle cx="130" cy="130" r="88" className="direction-dial__circle" />
        <circle
          cx="130"
          cy="130"
          r="70"
          className="direction-dial__circle direction-dial__circle--inner"
        />
        {directions.map((direction, index) => {
          const angle = (index / directions.length) * 360 - 90;
          const isActive = index === activeIndex;
          return (
            <g key={direction.id} transform={`rotate(${angle} 130 130)`}>
              <line
                x1="130"
                y1={isActive ? 20 : 24}
                x2="130"
                y2="34"
                className={`direction-dial__tick ${isActive ? "is-active" : ""}`}
              />
            </g>
          );
        })}
        <text x="130" y="128" textAnchor="middle" className="direction-dial__number">
          {directions[activeIndex].index}
        </text>
        <text x="130" y="150" textAnchor="middle" className="direction-dial__of">
          OF 24
        </text>
      </svg>
    </div>
  );
}

export default function DirectionIndex() {
  const [activeId, setActiveId] = useState(directions[0].id);
  const activeIndex = directions.findIndex((direction) => direction.id === activeId);
  const active = directions[activeIndex] ?? directions[0];

  return (
    <section id="atlas" className="section atlas">
      <div className="container">
        <SectionHeader
          index="03"
          label="ATLAS / 创作领域"
          aside="TWENTY-FOUR DIRECTIONS"
          title={
            <>
              二十四个方向，
              <br />
              一张可以漫游的地图。
            </>
          }
          intro="从幻想村庄到布洛赫球，从心脏剖面到服务图。每个方向都有自己的对象逻辑、证据标准和常见失败方式。"
        />

        <div className="atlas__layout">
          <Reveal className="atlas__list">
            {directions.map((direction) => {
              const isActive = direction.id === activeId;
              return (
                <button
                  key={direction.id}
                  type="button"
                  className={`direction-row ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveId(direction.id)}
                  onFocus={() => setActiveId(direction.id)}
                  onClick={() => setActiveId(direction.id)}
                  aria-expanded={isActive}
                >
                  <span className="direction-row__index">{direction.index}</span>
                  <span className="direction-row__names">
                    <span className="direction-row__zh">{direction.zh}</span>
                    <span className="direction-row__en">{direction.en}</span>
                  </span>
                  <span className="direction-row__count">{direction.count}</span>
                  <span className="direction-row__mark" aria-hidden="true" />
                  <span className="direction-row__mobile">
                    <span>{direction.summary}</span>
                    <span className="direction-row__subjects">
                      {direction.subjects.join(" / ")}
                    </span>
                  </span>
                </button>
              );
            })}
          </Reveal>

          <aside className="direction-panel" aria-live="polite">
            <div className="direction-panel__top">
              <span>DIRECTION</span>
              <span>{active.index} / 24</span>
            </div>
            <DirectionDial activeIndex={activeIndex} />
            <div className="direction-panel__body">
              <h3>{active.zh}</h3>
              <p className="direction-panel__en">{active.en}</p>
              <p className="direction-panel__summary">{active.summary}</p>
              <div className="direction-panel__subjects">
                {active.subjects.map((subject) => (
                  <span key={subject}>{subject}</span>
                ))}
              </div>
            </div>
            <div className="direction-panel__foot">
              <span>{active.count} 条配方</span>
              <span>SUBJECT-SPECIFIC</span>
            </div>
          </aside>
        </div>

        <p className="atlas__note">
          一个配方可以出现在多个方向。覆盖缺口会被记录，而不是被藏起来；没有条目，不等于没有技法。
        </p>
      </div>
    </section>
  );
}
