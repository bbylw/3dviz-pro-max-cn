import { useEffect, useRef, useState } from "react";
import { exampleChapters, type ExampleStudy } from "../data/examples";

type StudyModalProps = {
  study: ExampleStudy | null;
  onClose: () => void;
};

export default function StudyModal({ study, onClose }: StudyModalProps) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const [mountLive, setMountLive] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setMountLive(false);
    setIframeLoaded(false);
  }, [study?.id]);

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

  const chapterMeta = study ? exampleChapters.find((c) => c.id === study.chapter) : null;

  return (
    <dialog
      ref={ref}
      className="study-modal"
      aria-labelledby="study-modal-title"
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      {study ? (
        <div className="study-modal__panel">
          <div className="study-modal__bar">
            <div className="study-modal__heading">
              <span className="study-modal__id">{study.id}</span>
              <h3 id="study-modal-title">{study.titleZh}</h3>
              <span className="study-modal__en">{study.titleEn}</span>
            </div>

            <div className="study-modal__bar-actions">
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="study-modal__link"
              >
                在 3dviz.dev 打开 ↗
              </a>
              <button
                type="button"
                className="lightbox__close-btn"
                onClick={() => ref.current?.close()}
              >
                关闭
              </button>
            </div>
          </div>

          <div className="study-modal__stage">
            {mountLive ? (
              <>
                <iframe
                  src={study.embedUrl}
                  title={`${study.titleZh} — 在线交互 3D 研究`}
                  onLoad={() => setIframeLoaded(true)}
                  className="study-modal__iframe"
                />
                {!iframeLoaded ? (
                  <p className="study-modal__loading" role="status">
                    正在从 3dviz.dev 加载交互式 3D 场景…
                  </p>
                ) : null}
              </>
            ) : (
              <div className="study-modal__preview">
                <img
                  src={study.image}
                  alt={`${study.titleZh}（${study.titleEn}）`}
                  width={1280}
                  height={720}
                />
                <div className="study-modal__overlay">
                  <button
                    type="button"
                    className="button button--solid"
                    onClick={() => setMountLive(true)}
                  >
                    在此加载在线 3D 场景
                  </button>
                  <p>
                    {study.bodyParts3d
                      ? "按需加载提示：解剖研究将从 assets.3dviz.dev 拉取多 MB 的 STL 网格。"
                      : "按需加载：点击后才嵌入 3dviz.dev 实时 Three.js 页面，避免拖慢首屏。"}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="study-modal__meta">
            <div>
              <span className="study-modal__kicker">
                {chapterMeta?.label} / {chapterMeta?.en}
              </span>
              <p className="study-modal__blurb">{study.blurb}</p>
              {study.bodyParts3d ? (
                <p className="study-modal__attr">
                  几何署名：BodyParts3D © The Database Center for Life Science（CC BY-SA 2.1
                  Japan），经由 Kevin Moerman STL 镜像。动态演示不等于临床压力/血流模拟。
                </p>
              ) : null}
            </div>
            <div className="study-modal__links">
              {mountLive ? (
                <button
                  type="button"
                  className="study-modal__ghost"
                  onClick={() => {
                    setMountLive(false);
                    setIframeLoaded(false);
                  }}
                >
                  切回静帧预览
                </button>
              ) : null}
              <a
                href={study.docUrl}
                target="_blank"
                rel="noreferrer"
                className="study-modal__ghost"
              >
                查看生成提示词与限制 (GitHub) ↗
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
