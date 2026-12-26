import { useEffect, useRef } from "react";
import { upstreamFile, type ShowcaseFrame } from "../data/site";

type LightboxProps = {
  frames: ShowcaseFrame[];
  index: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
};

export default function Lightbox({ frames, index, onChangeIndex, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const frame = index !== null ? (frames[index] ?? null) : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (frame && !dialog.open) {
      dialog.showModal();
      document.body.classList.add("has-dialog");
    }
    if (!frame && dialog.open) {
      dialog.close();
      document.body.classList.remove("has-dialog");
    }
  }, [frame]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onNativeClose = () => {
      document.body.classList.remove("has-dialog");
      onClose();
    };
    dialog.addEventListener("close", onNativeClose);
    return () => dialog.removeEventListener("close", onNativeClose);
  }, [onClose]);

  useEffect(() => {
    if (index === null || frames.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onChangeIndex((index - 1 + frames.length) % frames.length);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onChangeIndex((index + 1) % frames.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, frames.length, onChangeIndex]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={frame ? `${frame.title}大图` : "关闭大图"}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      {frame && index !== null ? (
        <div className="lightbox__panel">
          <div className="lightbox__bar">
            <span>
              {frame.sourceLabel} · {String(index + 1).padStart(2, "0")} /{" "}
              {String(frames.length).padStart(2, "0")}
            </span>
            <div className="lightbox__controls">
              <button
                type="button"
                onClick={() => onChangeIndex((index - 1 + frames.length) % frames.length)}
                aria-label="上一帧"
              >
                ← 上一帧
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % frames.length)}
                aria-label="下一帧"
              >
                下一帧 →
              </button>
              <button
                type="button"
                className="lightbox__close-btn"
                onClick={() => ref.current?.close()}
              >
                关闭
              </button>
            </div>
          </div>

          <div className="lightbox__media">
            <img
              src={frame.src}
              alt={`${frame.title}：${frame.caption}`}
              width={1600}
              height={900}
            />
          </div>

          <div className="lightbox__meta">
            <div className="lightbox__index">
              <span>{frame.tier}</span>
              <code>{frame.lookOrRecipe}</code>
            </div>
            <div>
              <h3>{frame.title}</h3>
              <p className="lightbox__en">{frame.en}</p>
            </div>
            <div>
              <p className="lightbox__caption">{frame.caption}</p>
              {frame.note ? <p className="lightbox__note">备注：{frame.note}</p> : null}
            </div>
            <p className="lightbox__source">
              Apple M4 Max · ANGLE Metal · 1920×1080 · 无裁剪修饰 ·{" "}
              <a
                href={upstreamFile("docs/demos/showcase/showcase-log.json")}
                target="_blank"
                rel="noreferrer"
              >
                查阅 showcase-log.json ↗
              </a>
            </p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
