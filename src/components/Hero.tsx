import { heroSpecs } from "../data/site";
import { useReducedMotion } from "../hooks/useMotion";
import HeroScene from "./HeroScene";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="hero">
      <div className="hero__stage">
        <div className="hero__orbit" aria-hidden="true" />
        <div className="hero__crosshair hero__crosshair--a" aria-hidden="true" />
        <div className="hero__crosshair hero__crosshair--b" aria-hidden="true" />
        <HeroScene reducedMotion={reducedMotion} />
        <div className="hero__stage-label">
          <span>SPECIMEN 001</span>
          <span>DRAG ORBIT · CTRL+WHEEL ZOOM</span>
        </div>
        <span className="hero__vertical" aria-hidden="true">
          TERRAIN · MASS · LIGHT · EVIDENCE
        </span>
      </div>

      <div className="container hero__inner">
        <div className="hero__top">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            SPATIAL INTELLIGENCE / AGENT SKILL
          </p>
          <span className="hero__edition">v0.1.0 / MIT</span>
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
            先推理对象，再选择表征；让结构、行为与真实帧对得上。
          </p>
          <div className="hero__actions">
            <a className="button button--solid" href="#studies">
              探索 37 个研究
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
          <span>SCROLL TO ENTER</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
