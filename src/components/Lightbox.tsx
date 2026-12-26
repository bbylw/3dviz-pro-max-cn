import { useEffect, useRef } from "react";
import type { Study } from "../data/site";

type LightboxProps = {
  study: Study | null;
  onClose: () => void;
};

export default function Lightbox({ study, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (study && !dialog.open) {
      dialog.showModal();
      document.body.classList.add("has-dialog");
    }
    if (!study && dialog.open) {
      dialog.close();
      document.body.classList.remove("has-dialog");
    }
  }, [study]);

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

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={study ? `${study.title}大图` : "关闭大图"}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      {study ? (
        <div className="lightbox__panel">
          <button type="button" className="lightbox__close" onClick={() => ref.current?.close()}>
            关闭
          </button>
          <div className="lightbox__media">
            <img
              src={study.src}
              alt={`${study.title}：${study.caption}`}
              width={1600}
              height={900}
            />
          </div>
          <div className="lightbox__meta">
            <span className="lightbox__index">{study.meta}</span>
            <div>
              <h3>{study.title}</h3>
              <p className="lightbox__en">{study.en}</p>
            </div>
            <p className="lightbox__caption">{study.caption}</p>
            <p className="lightbox__source">真实 GPU 运行捕获 · 1920×1080 · 无裁剪、无修饰</p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
