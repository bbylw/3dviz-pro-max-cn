import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  aside?: ReactNode;
};

export default function SectionHeader({
  index,
  label,
  title,
  intro,
  tone = "light",
  aside,
}: SectionHeaderProps) {
  return (
    <Reveal className={`section-header section-header--${tone}`}>
      <div className="section-header__meta">
        <span className="section-header__index">{index}</span>
        <span className="section-header__label">{label}</span>
        {aside ? <span className="section-header__aside">{aside}</span> : null}
      </div>
      <div className="section-header__main">
        <h2>{title}</h2>
        {intro ? <p className="section-header__intro">{intro}</p> : null}
      </div>
    </Reveal>
  );
}
