import { chapters } from "../data/chapters";
import { UPSTREAM_REPO, UPSTREAM_SITE, upstreamFile } from "../data/site";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__statement">
            <Mark className="footer__mark" />
            <p>
              一句话，
              <br />
              造一个世界。
            </p>
          </div>

          <div className="footer__columns">
            <div>
              <h4>INDEX</h4>
              {chapters.map((chapter) => (
                <a key={chapter.id} href={`#${chapter.id}`}>
                  <span>{chapter.index}</span>
                  {chapter.label}
                </a>
              ))}
            </div>
            <div>
              <h4>UPSTREAM</h4>
              <a href={UPSTREAM_REPO} target="_blank" rel="noreferrer">
                GitHub 仓库 ↗
              </a>
              <a href={UPSTREAM_SITE} target="_blank" rel="noreferrer">
                3dviz.dev 英文原站 ↗
              </a>
              <a href={upstreamFile("examples/README.md")} target="_blank" rel="noreferrer">
                37 个可运行研究 ↗
              </a>
              <a href={upstreamFile("docs/demos/README.md")} target="_blank" rel="noreferrer">
                21 帧真实 GPU 捕获 ↗
              </a>
              <a
                href={upstreamFile("evals/skill-behavior/before-after-2026-09/README.md")}
                target="_blank"
                rel="noreferrer"
              >
                前后对照评测 ↗
              </a>
              <a href={upstreamFile("docs/installation.md")} target="_blank" rel="noreferrer">
                安装与排障 ↗
              </a>
              <a href={upstreamFile("docs/compatibility.md")} target="_blank" rel="noreferrer">
                兼容性矩阵 ↗
              </a>
              <a href={upstreamFile("LICENSE")} target="_blank" rel="noreferrer">
                MIT 许可 ↗
              </a>
            </div>
            <div>
              <h4>ATTRIBUTION</h4>
              <span>代码与自建媒体：MIT © 2026 Viettranx</span>
              <span>
                解剖网格：BodyParts3D © DBCLS（CC BY-SA 2.1 Japan），经由 Kevin Moerman STL 镜像
              </span>
              <span>随附字体：Instrument / JetBrains Mono / Noto Serif SC（SIL OFL 1.1）</span>
              <span>Harness Village 录像：再分发权待确认，未在本页播放</span>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          <span>3DVIZ</span>
          <em>PRO MAX</em>
        </div>

        <div className="footer__bottom">
          <p>© 2026 3DVIZ PRO MAX · 中文导览站</p>
          <p>vite-plus 1.12 · React 19.3 · Three.js 0.188</p>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
