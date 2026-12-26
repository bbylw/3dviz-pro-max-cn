import { useState } from "react";
import { installTabs } from "../data/site";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Install() {
  const [active, setActive] = useState(installTabs[0].id);
  const current = installTabs.find((tab) => tab.id === active) ?? installTabs[0];

  return (
    <section id="install" className="section install">
      <div className="container">
        <SectionHeader
          index="07"
          label="INSTALL / 安装"
          aside="COPY THE FOLDER, NOT THE FILE"
          title={
            <>
              把它放进
              <br />
              你的工作台。
            </>
          }
          intro="完整的技能目录才是安装单位。SKILL.md 只是入口；数据、模板、脚本和参考必须一起移动。"
        />

        <div className="install__layout">
          <Reveal className="install__aside">
            <span className="install__eyebrow">CANONICAL FOLDER</span>
            <p className="install__path">
              skills/
              <br />
              3dviz-pro-max/
            </p>
            <p>
              目录里有十步工作流、223 条配方、440 条知识、22 套蓝图、模板、rig 与捕获脚本。
              只复制入口文件，agent 会找不到这些东西。
            </p>
            <div className="install__warning">
              <span aria-hidden="true">!</span>
              <p>不要只复制 SKILL.md。也不要同时安装个人目录与项目目录的两份副本。</p>
            </div>
          </Reveal>

          <Reveal className="install__panel">
            <div className="install-tabs" role="tablist" aria-label="安装方式">
              {installTabs.map((tab, index) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active === tab.id}
                  aria-controls="install-content"
                  tabIndex={active === tab.id ? 0 : -1}
                  className={`install-tab ${active === tab.id ? "is-active" : ""}`}
                  onClick={() => setActive(tab.id)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{tab.label}</strong>
                  <small>{tab.en}</small>
                </button>
              ))}
            </div>

            <div key={current.id} id="install-content" role="tabpanel" className="install-steps">
              {current.steps.map((step, index) => (
                <div className="install-step" key={step.title}>
                  <div className="install-step__head">
                    <span className="install-step__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </div>
                  <div className="code-block">
                    <div className="code-block__bar">
                      <span>TERMINAL</span>
                      <CopyButton value={step.code} label="复制" copiedLabel="已复制" />
                    </div>
                    <pre>
                      <code>{step.code}</code>
                    </pre>
                  </div>
                </div>
              ))}
              <p className="install__note">{current.note}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="install__optional">
          <div>
            <span>OPTIONAL / 02</span>
            <h3>捕获与烘焙，不是门槛。</h3>
          </div>
          <p>
            Playwright 让捕获脚本能检查真实帧；Blender 4.2 LTS 或更新版本让套件可以烘焙到 T3。
            两者缺失都不会阻止其余脚本运行，也不会把缺失的证明伪装成已完成。
          </p>
          <a
            className="text-link"
            href="https://github.com/viettranx/3dviz-pro-max/blob/main/docs/installation.md"
            target="_blank"
            rel="noreferrer"
          >
            阅读完整安装说明
          </a>
        </Reveal>
      </div>
    </section>
  );
}
