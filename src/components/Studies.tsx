import { useRef, useState, type PointerEvent } from "react";
import { looks, studies, type Study } from "../data/site";

const frames: Study[] = [
  ...studies,
  ...looks.map((look) => ({
    id: `look-${look.id}`,
    src: look.src,
    title: look.label,
    en: look.en,
    caption: look.caption,
    meta: `LOOK / ${look.note}`,
    span: "wide" as const,
  })),
];

type StudiesProps = {
  onOpen: (study: Study, opener: HTMLButtonElement) => void;
};

export default function Studies({ onOpen }: StudiesProps) {
  const [active, setActive] = useState(0);
  const [loupe, setLoupe] = useState(false);
  const lens = useRef<HTMLSpanElement | null>(null);
  const current = frames[active];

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
    <section id="specimens" className="chapter specimens">
      <div className="container">
        <div className="chapter__meta">
          <span>05</span>
          <span>SPECIMENS</span>
          <span>REAL FRAMES / NO RETOUCH</span>
        </div>

        <div className="specimens__head">
          <h2>
            把渲染结果，
            <br />
            摊在桌上。
          </h2>
          <p>
            3 种观看方式，10 张研究帧。由 Headless Chromium 在真实 GPU 上捕获，
            1920×1080，无裁剪、无修饰。
          </p>
        </div>

        <div className="specimen">
          <button
            type="button"
            className="specimen__main"
            onClick={(event) => onOpen(current, event.currentTarget)}
            onPointerMove={onPointerMove}
            onPointerEnter={() => setLoupe(true)}
            onPointerLeave={() => setLoupe(false)}
            aria-label={`查看${current.title}大图`}
          >
            <img
              src={current.src}
              alt={`${current.title}：${current.caption}`}
              width={1600}
              height={900}
            />
            <span
              className={`specimen__lens ${loupe ? "is-on" : ""}`}
              ref={lens}
              style={{ backgroundImage: `url(${current.src})` }}
              aria-hidden="true"
            />
            <span className="specimen__top">
              <span>
                PLATE {String(active + 1).padStart(2, "0")} /{" "}
                {String(frames.length).padStart(2, "0")}
              </span>
              <span>{current.meta}</span>
            </span>
            <span className="specimen__bottom">
              <span>
                <strong>{current.title}</strong>
                <small>{current.en}</small>
              </span>
              <span>{current.caption}</span>
              <em>OPEN FRAME</em>
            </span>
          </button>

          <div className="specimen__rail" role="tablist" aria-label="研究帧">
            {frames.map((frame, index) => (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`${frame.title}，第 ${index + 1} 帧`}
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
              >
                <img src={frame.src} alt="" width={1600} height={900} loading="lazy" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="specimens__note">
          这些帧是视觉灵感，不是基准测试。部分村庄画面来自技能成形之前的旧试点版本；不把历史素材包装成当前运行时的证明。
        </p>
      </div>
    </section>
  );
}
