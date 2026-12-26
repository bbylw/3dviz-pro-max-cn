import { useEffect, useRef, useState } from "react";
import type { IslandHandle } from "../three/island";

type HeroSceneProps = {
  reducedMotion: boolean;
};

export default function HeroScene({ reducedMotion }: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<IslandHandle | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let handle: IslandHandle | null = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    import("../three/island")
      .then(({ mountIsland }) => {
        if (cancelled || !canvas) return;
        handle = mountIsland(canvas, { reducedMotion });
        handleRef.current = handle;
        setReady(true);
      })
      .catch((error: unknown) => {
        console.error("Unable to mount the island scene", error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      handle?.dispose();
      handleRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <div className={`hero-stage ${failed ? "has-failed" : ""}`}>
      <div className="hero-stage__grid" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className={`hero-canvas ${ready ? "is-ready" : ""}`}
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className="hero-stage__top">
        <span>SPECIMEN 001</span>
        <span>FLOATING FIELD / 2026</span>
      </div>

      <span className="hero-stage__vertical" aria-hidden="true">
        TERRAIN · MASS · LIGHT · EVIDENCE
      </span>

      {failed ? (
        <div className="hero-stage__fallback" role="status">
          <p>当前浏览器没有启用 WebGL，三维岛屿无法显示。</p>
          <p>页面其余内容与安装说明不受影响。</p>
        </div>
      ) : null}

      <div className="hero-stage__bottom">
        <div className="scene-hint">
          <span className="scene-hint__line" aria-hidden="true" />
          <span>拖动环绕</span>
          <span className="scene-hint__muted">Ctrl + 滚轮缩放</span>
        </div>
        <button type="button" className="scene-reset" onClick={() => handleRef.current?.reset()}>
          重置视角
        </button>
      </div>

      <div className="hero-stage__caption">
        <span>01</span>
        <p>程序化岛屿 / 实时渲染 / 可交互</p>
      </div>
    </div>
  );
}
