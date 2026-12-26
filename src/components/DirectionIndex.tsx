import { useMemo, useState, type KeyboardEvent } from "react";
import { exampleStudyById } from "../data/examples";
import { directionClusters, directions, type DirectionCluster } from "../data/site";

type DirectionIndexProps = {
  onOpenStudy: (studyId: string) => void;
};

export default function DirectionIndex({ onOpenStudy }: DirectionIndexProps) {
  const [activeId, setActiveId] = useState(directions[0].id);
  const [cluster, setCluster] = useState<"all" | DirectionCluster>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directions.filter((item) => {
      if (cluster !== "all" && item.cluster !== cluster) return false;
      if (!q) return true;
      return (
        item.zh.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.invariant.toLowerCase().includes(q) ||
        item.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [cluster, query]);

  const current = filtered.find((d) => d.id === activeId) ?? filtered[0] ?? directions[0];
  const currentIndex = directions.findIndex((d) => d.id === current.id);
  const angle = currentIndex * 15;

  function stepDirection(delta: number) {
    const pool = filtered.length > 0 ? filtered : directions;
    const pos = Math.max(
      0,
      pool.findIndex((d) => d.id === current.id),
    );
    const next = pool[(pos + delta + pool.length) % pool.length];
    setActiveId(next.id);
  }

  function onKey(event: KeyboardEvent<HTMLElement>) {
    if ((event.target as HTMLElement).tagName === "INPUT") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepDirection(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepDirection(-1);
    }
  }

  const linkedStudies = current.studyIds
    .map((id) => exampleStudyById.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section id="atlas" className="chapter atlas chamber--night" onKeyDown={onKey}>
      <div className="container">
        <div className="chapter__meta">
          <span>03</span>
          <span>ATLAS</span>
          <span>DARKROOM COMPASS · 24 DIRECTIONS</span>
        </div>

        <div className="atlas__head">
          <h2>
            二十四个方向，
            <br />
            一张可检索的地图。
          </h2>
          <p>
            暗室星盘按 24
            个创作方向刻度展开。筛选大类、检索关键词或直接拨动刻度，即可查看校验红线与关联的可运行研究。
          </p>
        </div>

        <div className="atlas__filters">
          <div className="filter-pills filter-pills--dark" role="tablist" aria-label="方向大类筛选">
            {directionClusters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={cluster === item.id}
                className={`filter-pill ${cluster === item.id ? "is-active" : ""}`}
                onClick={() => {
                  setCluster(item.id);
                  const first = directions.find((d) => item.id === "all" || d.cluster === item.id);
                  if (first) setActiveId(first.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="atlas__search">
            <span className="sr-only">搜索方向或主题</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="检索方向或主题，如：齿轮、心脏…"
            />
          </label>
        </div>

        <div className="atlas__stage">
          <div className="atlas__content" key={current.id}>
            <div className="atlas__meta-line">
              <span className="atlas__en">{current.en}</span>
              <span className="atlas__kind">{current.kind}型</span>
            </div>
            <h3>{current.zh}</h3>
            <p className="atlas__summary">{current.summary}</p>

            <div className="atlas__invariant">
              <span>检验红线 · INVARIANT</span>
              <p>{current.invariant}</p>
            </div>

            <ul className="atlas__subjects">
              {current.subjects.map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>

            {linkedStudies.length > 0 ? (
              <div className="atlas__linked">
                <span>关联研究</span>
                <div>
                  {linkedStudies.map((study) => (
                    <button
                      key={study.id}
                      type="button"
                      className="atlas__study-chip"
                      onClick={() => onOpenStudy(study.id)}
                    >
                      {study.titleZh} ↗
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="atlas__empty-link">当前仓库尚未附带该方向的独立运行示例。</p>
            )}

            <div className="atlas__stat">
              <strong>{current.count}</strong>
              <span>条配方 · {current.index} / 24</span>
            </div>
          </div>

          <div className="atlas__instrument">
            <span className="atlas__big-index" aria-hidden="true">
              {current.index}
            </span>
            <svg className="atlas__sigil" viewBox="0 0 640 640" fill="none">
              <circle cx="320" cy="320" r="286" stroke="currentColor" strokeOpacity=".1" />
              <circle
                cx="320"
                cy="320"
                r="246"
                stroke="currentColor"
                strokeOpacity=".06"
                strokeDasharray="2 6"
              />
              <circle cx="320" cy="320" r="214" stroke="currentColor" strokeOpacity=".22" />
              <circle cx="320" cy="320" r="144" stroke="currentColor" strokeOpacity=".12" />
              <circle
                cx="320"
                cy="320"
                r="214"
                stroke="var(--copper)"
                strokeWidth="1.8"
                pathLength="100"
                strokeDasharray={`${((currentIndex + 1) / 24) * 100} 100`}
                transform="rotate(-90 320 320)"
              />
              {directions.map((dir, tick) => {
                const isActive = tick === currentIndex;
                const matches = filtered.some((f) => f.id === dir.id);
                return (
                  <g
                    key={dir.id}
                    className="atlas__tick"
                    role="button"
                    tabIndex={0}
                    aria-label={`${dir.index} ${dir.zh}`}
                    onClick={() => setActiveId(dir.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(dir.id);
                      }
                    }}
                  >
                    <line
                      x1="320"
                      y1="48"
                      x2="320"
                      y2={isActive ? "94" : "80"}
                      stroke={isActive ? "var(--copper)" : "currentColor"}
                      strokeOpacity={isActive ? 1 : matches ? 0.52 : 0.14}
                      strokeWidth={isActive ? 3 : 1.4}
                      transform={`rotate(${tick * 15} 320 320)`}
                    />
                    <line
                      x1="320"
                      y1="38"
                      x2="320"
                      y2="104"
                      stroke="transparent"
                      strokeWidth="18"
                      transform={`rotate(${tick * 15} 320 320)`}
                    />
                  </g>
                );
              })}
              <g
                className="atlas__needle"
                style={{ transform: `rotate(${angle}deg)`, transformOrigin: "320px 320px" }}
              >
                <path
                  d="M320 320 320 104"
                  stroke="var(--copper)"
                  strokeOpacity=".88"
                  strokeWidth="1.6"
                />
                <circle cx="320" cy="104" r="5" fill="var(--copper)" />
                <circle cx="320" cy="104" r="14" stroke="var(--copper)" strokeOpacity=".42" />
              </g>
              <circle cx="320" cy="320" r="4" fill="currentColor" />
              <text
                x="330"
                y="28"
                fill="currentColor"
                fontSize="11"
                fontFamily="monospace"
                opacity=".6"
              >
                N
              </text>
              <text
                x="602"
                y="324"
                fill="currentColor"
                fontSize="11"
                fontFamily="monospace"
                opacity=".6"
              >
                E
              </text>
            </svg>
          </div>
        </div>

        <div className="atlas__controls">
          <button type="button" onClick={() => stepDirection(-1)} aria-label="上一个方向">
            ← 上一个
          </button>
          <span>
            匹配 {filtered.length} / 24 · 当前 {current.index}
          </span>
          <button type="button" onClick={() => stepDirection(1)} aria-label="下一个方向">
            下一个 →
          </button>
        </div>

        <div className="atlas__grid" role="tablist" aria-label="24 个方向快速索引">
          {filtered.length > 0 ? (
            filtered.map((dir) => (
              <button
                key={dir.id}
                type="button"
                role="tab"
                aria-selected={dir.id === current.id}
                className={`atlas__tile ${dir.id === current.id ? "is-active" : ""}`}
                onClick={() => setActiveId(dir.id)}
              >
                <span className="atlas__tile-num">{dir.index}</span>
                <span className="atlas__tile-name">{dir.zh}</span>
                <em className="atlas__tile-count">{dir.count}</em>
              </button>
            ))
          ) : (
            <p className="atlas__no-match">没有匹配的方向，试试“齿轮”、“心脏”或清空搜索。</p>
          )}
        </div>
      </div>
    </section>
  );
}
