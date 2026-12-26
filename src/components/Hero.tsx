import { heroSpecs } from "../data/site";
import { useReducedMotion } from "../hooks/useMotion";
import type { IslandLook, RenderPass } from "../three/island";
import HeroScene from "./HeroScene";

type HeroProps = {
  pass: RenderPass;
  onPassChange: (pass: RenderPass) => void;
  look: IslandLook;
  onLookChange: (look: IslandLook) => void;
};

export default function Hero({ pass, onPassChange, look, onLookChange }: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="hero" data-look={look} data-pass={pass}>
      <span className="vp-reticle vp-reticle--tl" aria-hidden="true" />
      <span className="vp-reticle vp-reticle--tr" aria-hidden="true" />
      <span className="vp-reticle vp-reticle--bl" aria-hidden="true" />
      <span className="vp-reticle vp-reticle--br" aria-hidden="true" />

      <div className="hero__stage">
        <HeroScene
          reducedMotion={reducedMotion}
          pass={pass}
          onPassChange={onPassChange}
          look={look}
          onLookChange={onLookChange}
        />
      </div>

      <div className="container hero__inner">
        <div className="hero__top">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            RENDER-PASS VIEWPORT · AGENT SKILL
          </p>
          <span className="hero__edition">v0.1.0 · MIT</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__line">
            <span>一句话，</span>
          </span>
          <span className="hero__line hero__line--two">
            <span>造一个</span>
          </span>
          <span className="hero__line hero__line--three">
            <span>
              世界<span className="hero__dot">。</span>
            </span>
          </span>
        </h1>

        <div className="hero__bottom">
          <p className="hero__lede">
            给 Claude Code 与 Codex 的创意 3D 可视化技能。
            <br />
            切换右上角渲染通道，像在 DCC 视口里一样审视结构、素模与拓扑。
          </p>
          <div className="hero__actions">
            <a className="button button--solid" href="#studies">
              探索研究画廊
            </a>
            <a className="button button--ghost" href="#deploy">
              安装技能
            </a>
          </div>
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__specs">
          {heroSpecs.map((item) => (
            <div key={item.en}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <a className="hero__scroll" href="#manifesto">
          <span>向下探索</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
