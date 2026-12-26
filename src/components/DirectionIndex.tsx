import { useState, type KeyboardEvent } from "react";
import { directions } from "../data/site";

const ticks = Array.from({ length: 24 }, (_, index) => index);

export default function DirectionIndex() {
  const [active, setActive] = useState(0);
  const current = directions[active];
  const angle = active * 15;

  function go(direction: number) {
    setActive((value) => (value + direction + directions.length) % directions.length);
  }

  function onKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  return (
    <section id="atlas" className="chapter atlas" onKeyDown={onKey}>
      <div className="container">
        <div className="chapter__meta">
          <span>03</span>
          <span>ATLAS</span>
          <span>24 DIRECTIONS / ONE FIELD</span>
        </div>

        <div className="atlas__head">
          <h2>
            二十四个方向，
            <br />
            一张可漫游的地图。
          </h2>
          <p>
            从幻想村庄到布洛赫球，从心脏剖面到服务图。每个方向都有自己的对象逻辑、证据标准和常见失败方式。
          </p>
        </div>

        <div className="atlas__stage">
          <div className="atlas__content" key={current.id}>
            <span className="atlas__en">{current.en}</span>
            <h3>{current.zh}</h3>
            <p className="atlas__summary">{current.summary}</p>
            <ul className="atlas__subjects">
              {current.subjects.map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>
            <div className="atlas__stat">
              <strong>{current.count}</strong>
              <span>条配方 / {current.index} OF 24</span>
            </div>
          </div>

          <div className="atlas__instrument" aria-hidden="true">
            <span className="atlas__big-index">{current.index}</span>
            <svg className="atlas__sigil" viewBox="0 0 640 640" fill="none">
              <circle cx="320" cy="320" r="286" stroke="currentColor" strokeOpacity=".12" />
              <circle cx="320" cy="320" r="214" stroke="currentColor" strokeOpacity=".22" />
              <circle cx="320" cy="320" r="144" stroke="currentColor" strokeOpacity=".12" />
              <circle
                cx="320"
                cy="320"
                r="214"
                stroke="var(--copper)"
                strokeWidth="1.5"
                pathLength="100"
                strokeDasharray={`${((active + 1) / 24) * 100} 100`}
                transform="rotate(-90 320 320)"
              />
              {ticks.map((tick) => (
                <line
                  key={tick}
                  x1="320"
                  y1="58"
                  x2="320"
                  y2={tick === active ? "88" : "76"}
                  stroke={tick === active ? "var(--copper)" : "currentColor"}
                  strokeOpacity={tick === active ? 1 : 0.39}
                  strokeWidth={tick === active ? 2 : 1}
                  transform={`rotate(${tick * 15} 320 320)`}
                />
              ))}
              <g
                className="atlas__needle"
                style={{ transform: `rotate(${angle}deg)`, transformOrigin: "320px 320px" }}
              >
                <path d="M320 320 320 104" stroke="var(--copper)" strokeOpacity=".72" />
                <circle cx="320" cy="104" r="5" fill="var(--copper)" />
                <circle cx="320" cy="104" r="12" stroke="var(--copper)" strokeOpacity=".4" />
              </g>
              <circle cx="320" cy="320" r="4" fill="currentColor" />
              <path d="M320 30v26M320 584v26M30 320h26M584 320h26" stroke="currentColor" />
              <text x="330" y="30" fill="currentColor" fontSize="10" fontFamily="monospace">
                N
              </text>
              <text x="602" y="324" fill="currentColor" fontSize="10" fontFamily="monospace">
                E
              </text>
            </svg>
          </div>
        </div>

        <div className="atlas__controls">
          <button type="button" onClick={() => go(-1)} aria-label="上一个方向">
            PREV
          </button>
          <span>{String(active + 1).padStart(2, "0")} / 24</span>
          <button type="button" onClick={() => go(1)} aria-label="下一个方向">
            NEXT
          </button>
        </div>

        <div className="atlas__rail" role="tablist" aria-label="方向索引">
          {directions.map((direction, index) => (
            <button
              key={direction.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`${direction.index} ${direction.zh}`}
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              {direction.index}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
