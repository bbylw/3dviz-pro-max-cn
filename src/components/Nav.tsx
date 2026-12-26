import { useEffect, useRef, useState } from "react";
import { chapters } from "../data/chapters";
import { UPSTREAM_REPO, UPSTREAM_SITE } from "../data/site";
import type { IslandLook, RenderPass } from "../three/island";
import Mark from "./Mark";

type NavProps = {
  pass: RenderPass;
  onPassChange: (pass: RenderPass) => void;
  heroLook: IslandLook;
};

const PASS_SWITCHES: { id: RenderPass; label: string; en: string }[] = [
  { id: "studio", label: "影棚", en: "STUDIO" },
  { id: "clay", label: "素模", en: "CLAY" },
  { id: "wire", label: "拓扑", en: "WIRE" },
];

const DARK_CHAPTERS = new Set(["atlas", "limits"]);

export default function Nav({ pass, onPassChange, heroLook }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  const firstLink = useRef<HTMLAnchorElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 36);
      if (window.scrollY < window.innerHeight * 0.45) {
        setActive("top");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const ids = ["top", ...chapters.map((chapter) => chapter.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const main = document.getElementById("main");
    const footer = document.querySelector<HTMLElement>(".footer");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const focusTimer = window.setTimeout(() => {
      const target =
        firstLink.current ??
        document.querySelector<HTMLAnchorElement>("#site-index .index__list a");
      target?.focus();
    }, 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previous;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open && wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const isDark =
    open ||
    pass === "wire" ||
    DARK_CHAPTERS.has(active) ||
    (active === "top" && pass === "studio" && heroLook === "night");
  const activeChapter = chapters.find((chapter) => chapter.id === active) ?? chapters[0];

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${isDark ? "is-dark" : ""}`}>
        <span className="nav__progress" style={{ transform: `scaleX(${progress})` }} />
        <a className="nav__brand" href="#top" aria-label="3Dviz Pro Max 首页">
          <Mark className="nav__mark" />
          <span>
            <strong>3DVIZ</strong>
            <small>PRO MAX</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="章节">
          {chapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={chapter.id === active ? "is-active" : ""}
              aria-current={chapter.id === active ? "true" : undefined}
            >
              <span>{chapter.index}</span>
              {chapter.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <div className="pass-switcher" role="group" aria-label="全局渲染通道">
            {PASS_SWITCHES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`pass-switcher__btn ${pass === item.id ? "is-active" : ""}`}
                aria-pressed={pass === item.id}
                title={`${item.label} (${item.en})`}
                onClick={() => onPassChange(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="nav__active">
            {active === "top" ? "00 / VIEWPORT" : `${activeChapter.index} / ${activeChapter.en}`}
          </span>

          <button
            ref={toggleRef}
            type="button"
            className={`nav__toggle ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="site-index"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav__toggle-label">{open ? "关闭" : "索引"}</span>
            <span className="nav__toggle-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        id="site-index"
        className={`index ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="index__top">
          <span>3DVIZ · VIEWPORT INDEX</span>
          <span>PASS: {pass.toUpperCase()}</span>
        </div>
        <div className="index__body">
          <nav className="index__list" aria-label="全站索引">
            {chapters.map((chapter, i) => (
              <a
                key={chapter.id}
                ref={i === 0 ? firstLink : undefined}
                href={`#${chapter.id}`}
                onClick={() => setOpen(false)}
                className={chapter.id === active ? "is-active" : ""}
              >
                <span className="index__num">{chapter.index}</span>
                <span className="index__zh">{chapter.label}</span>
                <span className="index__en">{chapter.en}</span>
                <span className="index__dot" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <aside className="index__aside">
            <p className="index__statement">
              不是画面先成立。
              <br />
              是对象、结构、证据
              <br />
              先成立。
            </p>
            <dl className="index__stats">
              <div>
                <dt>DIRECTIONS</dt>
                <dd>24</dd>
              </div>
              <div>
                <dt>RECIPES</dt>
                <dd>223</dd>
              </div>
              <div>
                <dt>KNOWLEDGE</dt>
                <dd>440</dd>
              </div>
              <div>
                <dt>STUDIES</dt>
                <dd>37</dd>
              </div>
            </dl>
            <div className="index__links">
              <a className="index__source" href={UPSTREAM_REPO} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
              <a className="index__source" href={UPSTREAM_SITE} target="_blank" rel="noreferrer">
                3DVIZ.DEV ↗
              </a>
            </div>
          </aside>
        </div>
        <div className="index__bottom">
          <span>STUDIO · CLAY · WIRE</span>
          <span>3DVIZ PRO MAX · MIT</span>
        </div>
      </div>
    </>
  );
}
