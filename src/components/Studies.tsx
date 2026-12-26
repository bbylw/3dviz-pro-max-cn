import { useState } from "react";
import { looks, studies, type Study } from "../data/site";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

type StudiesProps = {
  onOpen: (study: Study, opener: HTMLButtonElement) => void;
};

export default function Studies({ onOpen }: StudiesProps) {
  const [activeLook, setActiveLook] = useState(looks[0].id);
  const look = looks.find((item) => item.id === activeLook) ?? looks[0];

  return (
    <section id="studies" className="section studies">
      <div className="container">
        <SectionHeader
          index="05"
          label="STUDIES / 真实帧"
          aside="VISUAL INSPIRATION, NOT A BENCHMARK"
          title={
            <>
              先看真实运行的帧，
              <br />
              再谈它像不像。
            </>
          }
          intro="每张画面都由 Headless Chromium 在真实 GPU 上捕获，1920×1080，无裁剪、无修饰。它们展示能力，也保留边界。"
        />

        <Reveal className="look-study">
          <div className="look-study__copy">
            <span className="look-study__eyebrow">SAME ISLAND / THREE LOOKS</span>
            <h3>
              同一座岛，
              <br />
              三种看世界的方法。
            </h3>
            <p>
              换一套光，不是换一个滤镜。黄昏、阴天与移轴改变的是主光、遮蔽、镜头和观看距离；
              岛屿本身没有被重做。
            </p>
            <div className="look-tabs" role="tablist" aria-label="同一场景的三种观看方式">
              {looks.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeLook === item.id}
                  aria-controls="look-frame"
                  tabIndex={activeLook === item.id ? 0 : -1}
                  className={`look-tab ${activeLook === item.id ? "is-active" : ""}`}
                  onClick={() => setActiveLook(item.id)}
                >
                  <span className="look-tab__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="look-tab__label">{item.label}</span>
                  <span className="look-tab__en">{item.en}</span>
                </button>
              ))}
            </div>
          </div>

          <figure className="look-frame" id="look-frame" role="tabpanel">
            <div className="look-frame__media">
              {looks.map((item) => (
                <img
                  key={item.id}
                  src={item.src}
                  alt={`${item.label}光线下的幻想村庄：${item.caption}`}
                  className={activeLook === item.id ? "is-active" : ""}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={900}
                />
              ))}
              <span className="frame-corner frame-corner--tl" aria-hidden="true" />
              <span className="frame-corner frame-corner--tr" aria-hidden="true" />
              <span className="frame-corner frame-corner--bl" aria-hidden="true" />
              <span className="frame-corner frame-corner--br" aria-hidden="true" />
              <span className="look-frame__badge">
                LIVE CAPTURE / 05—
                {String(looks.findIndex((item) => item.id === activeLook) + 1).padStart(2, "0")}
              </span>
            </div>
            <figcaption className="look-frame__caption" aria-live="polite">
              <div>
                <span>{look.label}</span>
                <strong>{look.note}</strong>
              </div>
              <p>{look.caption}</p>
            </figcaption>
          </figure>
        </Reveal>

        <div className="gallery-head">
          <div>
            <span className="gallery-head__eyebrow">CONTACT SHEET / 10 OF 21</span>
            <h3>把渲染结果摊在桌上。</h3>
          </div>
          <p>
            木构、石桥、齿轮、解剖式标注与数学对象被放进同一张联系表。每一帧都有自己的观看距离。
          </p>
        </div>

        <div className="gallery-grid">
          {studies.map((study, index) => (
            <button
              key={study.id}
              type="button"
              className={`study-card study-card--${study.span}`}
              onClick={(event) => onOpen(study, event.currentTarget)}
              aria-label={`查看${study.title}大图`}
            >
              <span className="study-card__media">
                <img
                  src={study.src}
                  alt={`${study.title}：${study.caption}`}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={900}
                />
                <span className="study-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="study-card__open">查看大图</span>
              </span>
              <span className="study-card__body">
                <span className="study-card__titles">
                  <span className="study-card__title">{study.title}</span>
                  <span className="study-card__en">{study.en}</span>
                </span>
                <span className="study-card__caption">{study.caption}</span>
                <span className="study-card__meta">{study.meta}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="studies__note">
          这 21
          帧是视觉灵感，不是基准测试。部分村庄画面来自技能成形之前的旧试点版本，保留原始光线与界面痕迹；
          不把历史素材包装成当前运行时的证明。
        </p>
      </div>
    </section>
  );
}
