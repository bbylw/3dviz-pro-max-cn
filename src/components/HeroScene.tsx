import { useEffect, useRef, useState } from "react";
import type {
  AxisView,
  IslandHandle,
  IslandLook,
  IslandMetrics,
  RenderPass,
} from "../three/island";

type HeroSceneProps = {
  reducedMotion: boolean;
  pass: RenderPass;
  onPassChange: (pass: RenderPass) => void;
  look: IslandLook;
  onLookChange: (look: IslandLook) => void;
};

const PASS_OPTIONS: { id: RenderPass; label: string; code: string }[] = [
  { id: "studio", label: "影棚", code: "BEAUTY" },
  { id: "clay", label: "素模", code: "CLAY" },
  { id: "wire", label: "拓扑", code: "WIRE" },
];

const LOOK_OPTIONS: { id: IslandLook; label: string }[] = [
  { id: "dusk", label: "黄昏" },
  { id: "night", label: "夜河" },
  { id: "overcast", label: "阴天" },
  { id: "tilt", label: "移轴" },
];

const VIEW_OPTIONS: { id: AxisView; label: string }[] = [
  { id: "overview", label: "总览" },
  { id: "top", label: "俯视" },
  { id: "bridge", label: "石桥" },
  { id: "mill", label: "磨坊" },
];

const PASS_LABEL: Record<RenderPass, string> = {
  studio: "BEAUTY",
  clay: "CLAY · AO",
  wire: "WIRE · TOPO",
};

export default function HeroScene({
  reducedMotion,
  pass,
  onPassChange,
  look,
  onLookChange,
}: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<IslandHandle | null>(null);
  const gimbalRef = useRef<HTMLDivElement | null>(null);
  const orbitReadoutRef = useRef<HTMLSpanElement | null>(null);
  const initialPassRef = useRef<RenderPass>(pass);

  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<AxisView>("overview");
  const [paused, setPaused] = useState(reducedMotion);
  const [metrics, setMetrics] = useState<IslandMetrics>({
    pass,
    look,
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
          initialPass: initialPassRef.current,
          onMetrics: (next) => {
            if (!cancelled) setMetrics(next);
          },
          onOrbitFrame: (theta, phi, radius) => {
            const degTheta = ((theta * 180) / Math.PI) % 360;
            const normTheta = degTheta < 0 ? degTheta + 360 : degTheta;
            const degPhi = (phi * 180) / Math.PI;
            if (gimbalRef.current) {
              // Convert camera spherical angles (theta around Y, phi from +Y) to CSS 3D view rotation
              const rotX = degPhi - 90;
              const rotY = -degTheta;
              gimbalRef.current.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
            }
            if (orbitReadoutRef.current) {
              orbitReadoutRef.current.textContent = `θ ${Math.round(normTheta)}° · φ ${Math.round(degPhi)}° · r ${radius.toFixed(1)}`;
            }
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

  useEffect(() => {
    handleRef.current?.setPass(pass);
  }, [pass]);

  useEffect(() => {
    handleRef.current?.setLook(look);
  }, [look]);

  function selectLook(next: IslandLook) {
    if (pass !== "studio") onPassChange("studio");
    onLookChange(next);
  }

  function selectView(next: AxisView) {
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
    <div
      className={`hero-stage ${failed ? "has-failed" : ""} ${look === "tilt" && pass === "studio" ? "is-tilt" : ""}`}
    >
      <canvas
        ref={canvasRef}
        className={`hero-canvas ${ready ? "is-ready" : ""}`}
        aria-hidden="true"
        tabIndex={-1}
      />

      {look === "tilt" && pass === "studio" ? (
        <>
          <div className="hero-tilt-band hero-tilt-band--top" aria-hidden="true" />
          <div className="hero-tilt-band hero-tilt-band--bottom" aria-hidden="true" />
        </>
      ) : null}

      {ready && !failed ? (
        <div className="hero-viewport-hud">
          <div className="hero-lens-caption" aria-live="polite">
            <span className="hero-lens-caption__pass">{PASS_LABEL[pass]}</span>
            <i aria-hidden="true">·</i>
            <span>{pass === "studio" ? metrics.lookRecord : "override material"}</span>
            <i aria-hidden="true">·</i>
            <span>FOV {metrics.fov}°</span>
            <i aria-hidden="true">·</i>
            <span>{(metrics.triangles / 1000).toFixed(1)}k tris</span>
            <i aria-hidden="true">·</i>
            <span ref={orbitReadoutRef} className="hero-lens-caption__orbit">
              θ 36° · φ 62° · r 9.0
            </span>
          </div>

          <div className="xyz-gizmo" role="group" aria-label="三维正交轴视角切换">
            <div className="xyz-gizmo__stage" aria-hidden="true">
              <div ref={gimbalRef} className="xyz-gizmo__axes">
                <span className="xyz-axis xyz-axis--x">
                  <i />
                  <b>X</b>
                </span>
                <span className="xyz-axis xyz-axis--y">
                  <i />
                  <b>Y</b>
                </span>
                <span className="xyz-axis xyz-axis--z">
                  <i />
                  <b>Z</b>
                </span>
                <span className="xyz-axis__origin" />
              </div>
            </div>
            <div className="xyz-gizmo__btns">
              <button
                type="button"
                className={`xyz-btn xyz-btn--x ${view === "side" ? "is-active" : ""}`}
                onClick={() => selectView("side")}
                title="侧视 (X 轴)"
                aria-label="切换到侧视图（X 轴）"
              >
                X
              </button>
              <button
                type="button"
                className={`xyz-btn xyz-btn--y ${view === "top" ? "is-active" : ""}`}
                onClick={() => selectView("top")}
                title="俯视 (Y 轴)"
                aria-label="切换到俯视图（Y 轴）"
              >
                Y
              </button>
              <button
                type="button"
                className={`xyz-btn xyz-btn--z ${view === "front" ? "is-active" : ""}`}
                onClick={() => selectView("front")}
                title="正视 (Z 轴)"
                aria-label="切换到正视图（Z 轴）"
              >
                Z
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {failed ? (
        <div className="hero-stage__fallback" role="status">
          <p>当前浏览器未启用 WebGL，实时三维岛屿无法显示。</p>
          <p>页面其余内容、37 个研究与安装说明不受影响。</p>
        </div>
      ) : null}

      <div className="viewport-console" role="region" aria-label="视口控制台">
        <div className="viewport-console__group" role="group" aria-label="渲染通道">
          {PASS_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`console-btn ${pass === item.id ? "is-active" : ""}`}
              aria-pressed={pass === item.id}
              onClick={() => onPassChange(item.id)}
              title={item.code}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="viewport-console__sep" aria-hidden="true" />

        <div className="viewport-console__group" role="group" aria-label="光影预设">
          {LOOK_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`console-btn ${pass === "studio" && look === item.id ? "is-active" : ""}`}
              aria-pressed={pass === "studio" && look === item.id}
              onClick={() => selectLook(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="viewport-console__sep" aria-hidden="true" />

        <div className="viewport-console__group" role="group" aria-label="命名视角">
          {VIEW_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`console-btn ${view === item.id ? "is-active" : ""}`}
              aria-pressed={view === item.id}
              onClick={() => selectView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="viewport-console__sep" aria-hidden="true" />

        <div className="viewport-console__group">
          <button
            type="button"
            className={`console-btn ${paused ? "is-active" : ""}`}
            aria-pressed={paused}
            onClick={togglePause}
          >
            {paused ? "继续" : "暂停"}
          </button>
          <button type="button" className="console-btn" onClick={handleReset}>
            重置
          </button>
        </div>
      </div>
    </div>
  );
}
