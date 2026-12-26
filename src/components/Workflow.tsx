import { useEffect, useRef, useState, type CSSProperties } from "react";
import { steps } from "../data/site";

export default function Workflow() {
  const section = useRef<HTMLElement | null>(null);
  const track = useRef<HTMLDivElement | null>(null);
  const bar = useRef<HTMLSpanElement | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = section.current;
      const trackNode = track.current;
      if (!node || !trackNode) return;

      if (window.innerWidth <= 900) {
        trackNode.style.transform = "";
        if (bar.current) bar.current.style.transform = "scaleX(0)";
        return;
      }

      const travel = node.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -node.getBoundingClientRect().top / travel));
      const max = Math.max(0, trackNode.scrollWidth - window.innerWidth + 100);
      trackNode.style.transform = `translate3d(${-progress * max}px, 0, 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;

      const next = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="process"
      ref={section}
      className="chapter process"
      style={{ "--steps": steps.length } as CSSProperties}
    >
      <div className="process__sticky">
        <div className="container process__head">
          <div className="chapter__meta">
            <span>04</span>
            <span>PROCESS</span>
            <span>TEN MOVES / ONE SCENE</span>
          </div>
          <div className="process__head-row">
            <h2>
              十步，
              <br />
              把一句话推到画面上。
            </h2>
            <p>小改动只走相关步骤。每一步都留下可以检查的输出，而不是把“完成”当成一个形容词。</p>
            <div className="process__counter" aria-live="polite">
              <strong>{steps[active].index}</strong>
              <span>/ 10</span>
            </div>
          </div>
        </div>

        <div className="process__viewport">
          <div className="process__track" ref={track}>
            {steps.map((step, index) => (
              <article
                key={step.index}
                className={`process__step ${index === active ? "is-active" : ""}`}
              >
                <div className="process__step-top">
                  <span>{step.index}</span>
                  <span>{step.en}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="process__output">
                  <span>OUTPUT</span>
                  <strong>{step.output}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="container process__foot">
          <div className="process__bar">
            <span ref={bar} />
          </div>
          <div className="process__ticks" aria-hidden="true">
            {steps.map((step) => (
              <i key={step.index} className={step.index === steps[active].index ? "is-on" : ""} />
            ))}
          </div>
          <span className="process__hint">SCROLL TO ADVANCE</span>
        </div>
      </div>
    </section>
  );
}
