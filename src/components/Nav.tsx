import { useEffect, useState } from "react";
import { navItems } from "../data/site";
import Mark from "./Mark";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="site-nav__inner">
          <a className="brand" href="#top" aria-label="回到顶部" onClick={() => setOpen(false)}>
            <Mark className="brand__mark" />
            <span className="brand__type">
              <b>3DVIZ</b>
              <span>PRO MAX</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="主要导航">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "is-active" : ""}
                aria-current={active === item.id ? "true" : undefined}
              >
                <span className="nav-links__index">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-meta">
            <span className="status-dot" aria-hidden="true" />
            <span>v0.1.0</span>
            <span className="nav-meta__sep">/</span>
            <span>MIT</span>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__label">{open ? "关闭" : "目录"}</span>
            <span className="menu-toggle__lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-visible" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu__inner">
          <p className="mobile-menu__eyebrow">INDEX / 2026</p>
          <nav aria-label="移动端导航">
            {navItems.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <p>一句话，造一个世界。</p>
            <a href="#install" onClick={() => setOpen(false)}>
              安装技能
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
