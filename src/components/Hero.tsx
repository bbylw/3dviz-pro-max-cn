import { useReducedMotion } from "../hooks/useMotion";
import HeroScene from "./HeroScene";
import { microStats } from "../data/site";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="hero">
      <div className="hero__bgtype" aria-hidden="true">
        3D
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            SPATIAL INTELLIGENCE / AGENT SKILL
          </p>
          <h1>
            一句话，
            <br />
            造一个世界<span className="accent-dot">。</span>
          </h1>
          <p className="hero__latin">A world worth entering.</p>
          <p className="hero__lede">
            给 Claude Code 与 Codex 的空间智能。先推理对象，再选择表征；
            让场景的结构、行为与证据对得上。
          </p>
          <div className="hero__actions">
            <a className="button button--solid" href="#method">
              看它如何工作
            </a>
            <a className="button button--ghost" href="#install">
              安装技能
            </a>
          </div>
          <p className="hero__edition">
            <span>v0.1.0</span>
            <span>MIT</span>
            <span>THREE.JS 0.188</span>
          </p>
        </div>

        <HeroScene reducedMotion={reducedMotion} />
      </div>

      <div className="container hero__foot">
        <div className="hero__stats">
          {microStats.slice(0, 3).map((item) => (
            <div key={item.label} className="hero__stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <a href="#method" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          向下阅读
          <span className="scroll-cue__en">SCROLL</span>
        </a>
      </div>
    </section>
  );
}
