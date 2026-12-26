import { useEffect, useRef, useState } from "react";
import type { IslandHandle, IslandLook, IslandMetrics, IslandView } from "../three/island";

type HeroSceneProps = {
  reducedMotion: boolean;
};

const LOOK_OPTIONS: { id: IslandLook; label: string }[] = [
  { id: "dusk", label: "黄昏" },
  { id: "night", label: "夜河" },
  { id: "overcast", label: "阴天" },
  { id: "tilt", label: "移轴" },
];

const VIEW_OPTIONS: { id: IslandView; label: string }[] = [
  { id: "overview", label: "总览" },
  { id: "bridge", label: "石桥" },
  { id: "mill", label: "磨坊" },
];

export default function HeroScene({ reducedMotion }: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<IslandHandle | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [look, setLook] = useState<IslandLook>("dusk");
  const [view, setView] = useState<IslandView>("overview");
  const [paused, setPaused] = useState(reducedMotion);
  const [metrics, setMetrics] = useState<IslandMetrics>({
    look: "dusk",
    lookRecord: "style-lantern-festival-riverside",
    fov: 31,
    calls: 0,
    triangles: 0,
    paused: reducedMotion,
  });

  useEffect(() => {
    setPaused(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    let cancelled = false;
    let handle: IslandHandle | null = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    import("../three/island")
      .then(({ mountIsland }) => {
        if (cancelled || !canvas) return;
        handle = mountIsland(canvas, {
          reducedMotion,
          onMetrics: (next) => {
            if (!cancelled) setMetrics(next);
          },
        });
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

  function selectLook(next: IslandLook) {
    setLook(next);
    handleRef.current?.setLook(next);
  }

  function selectView(next: IslandView) {
    setView(next);
    handleRef.current?.setView(next);
  }

  function togglePause() {
    const next = !paused;
    setPaused(next);
    handleRef.current?.setPaused(next);
  }

  function handleReset() {
    setView("overview");
    handleRef.current?.reset();
  }

  return (
    <div className={`hero-stage ${failed ? "has-failed" : ""}`}>
      <canvas
        ref={canvasRef}
        className={`hero-canvas ${ready ? "is-ready" : ""}`}
        aria-hidden="true"
        tabIndex={-1}
      />

      {ready && !failed ? (
        <div className="hero-telemetry" aria-live="polite">
          <span className="hero-telemetry__record">{metrics.lookRecord}</span>
          <span className="hero-telemetry__stats">
            FOV {metrics.fov}° · {metrics.calls} CALLS · {(metrics.triangles / 1000).toFixed(1)}K
            TRIS
          </span>
        </div>
      ) : null}

      {failed ? (
        <div className="hero-stage__fallback" role="status">
          <p>当前浏览器没有启用 WebGL，实时三维岛屿无法显示。</p>
          <p>页面其余内容、37 个研究与安装说明不受影响。</p>
        </div>
      ) : null}

      <div className="hero-stage__controls">
        <div className="hero-toolbar" role="group" aria-label="光影预设">
          {LOOK_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`hero-chip ${look === item.id ? "is-active" : ""}`}
              aria-pressed={look === item.id}
              onClick={() => selectLook(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hero-toolbar" role="group" aria-label="命名视角">
          {VIEW_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`hero-chip ${view === item.id ? "is-active" : ""}`}
              aria-pressed={view === item.id}
              onClick={() => selectView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hero-toolbar hero-toolbar--actions">
          <button
            type="button"
            className={`hero-chip ${paused ? "is-active" : ""}`}
            aria-pressed={paused}
            onClick={togglePause}
          >
            {paused ? "继续" : "暂停"}
          </button>
          <button type="button" className="scene-reset" onClick={handleReset}>
            重置
          </button>
        </div>
      </div>
    </div>
  );
}
