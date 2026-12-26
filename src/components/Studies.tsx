import { useMemo, useRef, useState, type PointerEvent } from "react";
import {
  exampleChapters,
  exampleStudies,
  type ExampleChapterId,
  type ExampleStudy,
} from "../data/examples";
import {
  showcaseCategories,
  showcaseFrames,
  upstreamFile,
  type ShowcaseCategory,
  type ShowcaseFrame,
} from "../data/site";

type StudiesProps = {
  onOpenStudy: (study: ExampleStudy, opener: HTMLButtonElement) => void;
  onOpenFrame: (frames: ShowcaseFrame[], index: number, opener: HTMLButtonElement) => void;
};

// Curated 12 studies spanning all 5 chapters when viewing "All" (user can expand all 37 in one click)
const CURATED_IDS = [
  "village",
  "heart",
  "gears",
  "svd",
  "bloch",
  "night-bridge",
  "stag",
  "chaos",
  "optics",
  "cottage",
  "cavern",
  "brain",
];

export default function Studies({ onOpenStudy, onOpenFrame }: StudiesProps) {
  const [mode, setMode] = useState<"examples" | "showcase">("examples");
  const [chapterFilter, setChapterFilter] = useState<"all" | ExampleChapterId>("all");
  const [showAll, setShowAll] = useState(false);
  const [showcaseFilter, setShowcaseFilter] = useState<"all" | ShowcaseCategory>("all");
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [loupe, setLoupe] = useState(false);
  const lens = useRef<HTMLSpanElement | null>(null);

  const visibleExamples = useMemo(() => {
    if (chapterFilter !== "all") {
      return exampleStudies.filter((item) => item.chapter === chapterFilter);
    }
    if (showAll) return exampleStudies;
    const curated = CURATED_IDS.map((id) => exampleStudies.find((s) => s.id === id)).filter(
      (s): s is ExampleStudy => Boolean(s),
    );
    return curated;
  }, [chapterFilter, showAll]);

  const activeChapterMeta = useMemo(
    () => exampleChapters.find((c) => c.id === chapterFilter) ?? null,
    [chapterFilter],
  );

  const visibleFrames = useMemo(() => {
    if (showcaseFilter === "all") return showcaseFrames;
    return showcaseFrames.filter((f) => f.category === showcaseFilter);
  }, [showcaseFilter]);

  const safeIdx = Math.min(activeFrameIdx, Math.max(0, visibleFrames.length - 1));
  const currentFrame = visibleFrames[safeIdx] ?? showcaseFrames[0];

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const node = lens.current;
    if (!node) return;
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    node.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
  }

  return (
    <section id="studies" className="chapter specimens chamber--gallery">
      <div className="container">
        <div className="chapter__meta">
          <span>05</span>
          <span>STUDIES</span>
          <span>37 LIVE STUDIES · 21 GPU FRAMES</span>
        </div>

        <div className="specimens__head">
          <h2>
            把渲染结果，
            <br />
            摊在桌上。
          </h2>
          <p>
            白昼展厅陈列 37 个可运行 Three.js 研究；切换至 21
            帧展示画廊即可进入暗房观片台，无文字遮挡地检视每一帧真实 GPU 输出。
          </p>
        </div>

        <div className="studies-mode" role="tablist" aria-label="研究与展示视图切换">
          <button
            type="button"
            role="tab"
            id="studies-tab-examples"
            aria-selected={mode === "examples"}
            aria-controls="studies-panel-examples"
            className={`studies-mode__tab ${mode === "examples" ? "is-active" : ""}`}
            onClick={() => setMode("examples")}
          >
            <strong>37</strong>
            <span>
              可运行 3D 研究
              <small>LIVE STUDIES</small>
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="studies-tab-showcase"
            aria-selected={mode === "showcase"}
            aria-controls="studies-panel-showcase"
            className={`studies-mode__tab ${mode === "showcase" ? "is-active" : ""}`}
            onClick={() => setMode("showcase")}
          >
            <strong>21</strong>
            <span>
              暗房真实 GPU 帧<small>DARKROOM FRAMES</small>
            </span>
          </button>
        </div>

        {mode === "examples" ? (
          <div id="studies-panel-examples" role="tabpanel" aria-labelledby="studies-tab-examples">
            <div className="studies-toolbar">
              <div className="filter-pills" role="group" aria-label="按研究章节筛选">
                <button
                  type="button"
                  className={`filter-pill ${chapterFilter === "all" ? "is-active" : ""}`}
                  aria-pressed={chapterFilter === "all"}
                  onClick={() => setChapterFilter("all")}
                >
                  全部 37
                </button>
                {exampleChapters.map((ch) => {
                  const count = exampleStudies.filter((s) => s.chapter === ch.id).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`filter-pill ${chapterFilter === ch.id ? "is-active" : ""}`}
                      aria-pressed={chapterFilter === ch.id}
                      onClick={() => setChapterFilter(ch.id)}
                    >
                      {ch.label} · {count}
                    </button>
                  );
                })}
              </div>

              <a
                className="studies-ext-link"
                href={upstreamFile("examples/README.md")}
                target="_blank"
                rel="noreferrer"
              >
                阅读全部提示词 ↗
              </a>
            </div>

            {activeChapterMeta ? (
              <div className="chapter-banner">
                <strong>{activeChapterMeta.label}</strong>
                <span>{activeChapterMeta.subtitle}</span>
                {activeChapterMeta.attribution ? (
                  <p className="chapter-banner__attr">{activeChapterMeta.attribution}</p>
                ) : null}
              </div>
            ) : (
              <div className="chapter-banner">
                <span>
                  {showAll ? "已展开全部 37 个可运行研究。" : "默认精选 12 个跨章节代表作。"}
                  解剖与生理类 7 项采用 BodyParts3D（CC BY-SA 2.1 Japan）托管几何，点击卡片按需加载
                  3D 场景。
                </span>
              </div>
            )}

            <div className="study-grid">
              {visibleExamples.map((study, index) => {
                const isFeatured = chapterFilter === "all" && !showAll && index === 0;
                return (
                  <article
                    key={study.id}
                    className={`study-card ${isFeatured ? "study-card--featured" : ""}`}
                  >
                    <button
                      type="button"
                      className="study-card__media"
                      onClick={(event) => onOpenStudy(study, event.currentTarget)}
                      aria-label={`打开研究：${study.titleZh}`}
                    >
                      <img
                        src={study.image}
                        alt={`${study.titleZh}（${study.titleEn}）`}
                        width={640}
                        height={360}
                        loading="lazy"
                      />
                      <span className="study-card__pill" aria-hidden="true">
                        打开 3D ↗
                      </span>
                      {study.bodyParts3d ? (
                        <span className="study-card__license">BodyParts3D</span>
                      ) : null}
                    </button>

                    <div className="study-card__body">
                      <div className="study-card__titles">
                        <h3>{study.titleZh}</h3>
                        <span className="study-card__id">{study.id}</span>
                      </div>
                      <small>{study.titleEn}</small>
                      <p>{study.blurb}</p>
                      <div className="study-card__actions">
                        <button
                          type="button"
                          className="study-card__open"
                          onClick={(event) => onOpenStudy(study, event.currentTarget)}
                        >
                          查看研究
                        </button>
                        <a href={study.docUrl} target="_blank" rel="noreferrer">
                          提示词与限制 ↗
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {chapterFilter === "all" ? (
              <div className="study-expand">
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll
                    ? "收起至精选 12 项 ↑"
                    : `展开全部 37 个研究（还有 ${exampleStudies.length - CURATED_IDS.length} 个）↓`}
                </button>
              </div>
            ) : null}
          </div>
        ) : (
          <div id="studies-panel-showcase" role="tabpanel" aria-labelledby="studies-tab-showcase">
            <div className="studies-toolbar">
              <div className="filter-pills" role="group" aria-label="按来源筛选展示帧">
                {showcaseCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-pill ${showcaseFilter === cat.id ? "is-active" : ""}`}
                    aria-pressed={showcaseFilter === cat.id}
                    onClick={() => {
                      setShowcaseFilter(cat.id);
                      setActiveFrameIdx(0);
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <a
                className="studies-ext-link"
                href={upstreamFile("docs/demos/showcase/showcase-log.json")}
                target="_blank"
                rel="noreferrer"
              >
                捕获日志与 SHA-256 ↗
              </a>
            </div>

            {/* Embedded darkroom optical viewer — zero text obscuring the artwork */}
            <div className="darkroom-viewer">
              <button
                type="button"
                className="specimen__main"
                onClick={(event) => onOpenFrame(visibleFrames, safeIdx, event.currentTarget)}
                onPointerMove={onPointerMove}
                onPointerEnter={() => setLoupe(true)}
                onPointerLeave={() => setLoupe(false)}
                aria-label={`放大查看 ${currentFrame.title}`}
              >
                <img
                  src={currentFrame.src}
                  alt={`${currentFrame.title}：${currentFrame.caption}`}
                  width={1600}
                  height={900}
                />
                <span
                  className={`specimen__lens ${loupe ? "is-on" : ""}`}
                  ref={lens}
                  style={{ backgroundImage: `url(${currentFrame.src})` }}
                  aria-hidden="true"
                />
                <span className="specimen__index-tag">
                  {String(safeIdx + 1).padStart(2, "0")} /{" "}
                  {String(visibleFrames.length).padStart(2, "0")}
                </span>
              </button>

              <div className="specimen__placard">
                <div className="specimen__placard-title">
                  <strong>{currentFrame.title}</strong>
                  <span>{currentFrame.en}</span>
                </div>
                <p className="specimen__placard-caption">{currentFrame.caption}</p>
                <div className="specimen__placard-meta">
                  <span>{currentFrame.sourceLabel}</span>
                  <code>{currentFrame.lookOrRecipe}</code>
                  <span>{currentFrame.tier}</span>
                  <button
                    type="button"
                    className="specimen__open-btn"
                    onClick={(event) => onOpenFrame(visibleFrames, safeIdx, event.currentTarget)}
                  >
                    全屏检视 ↗
                  </button>
                </div>
                {currentFrame.note ? (
                  <p className="specimen__caveat">说明：{currentFrame.note}</p>
                ) : null}
              </div>

              <div className="specimen__rail" role="tablist" aria-label="21 帧真实 GPU 接触表">
                {visibleFrames.map((frame, index) => (
                  <button
                    key={frame.id}
                    type="button"
                    role="tab"
                    aria-selected={index === safeIdx}
                    aria-label={`${frame.title}，第 ${index + 1} 帧`}
                    className={index === safeIdx ? "is-active" : ""}
                    onClick={() => setActiveFrameIdx(index)}
                  >
                    <img src={frame.src} alt="" width={320} height={180} loading="lazy" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="specimens__note">
              全部 21 帧均于 Apple M4 Max / ANGLE Metal 下由 Headless Chromium 在 1920×1080
              捕获，无裁剪或修饰。部分村庄画面来自技能成形前的旧试点版本，已按实标明来源与等级。
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
