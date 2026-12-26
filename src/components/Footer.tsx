import { chapters } from "../data/chapters";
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
              <h4>SOURCE</h4>
              <a href="https://github.com/viettranx/3dviz-pro-max" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                href="https://github.com/viettranx/3dviz-pro-max/blob/main/docs/installation.md"
                target="_blank"
                rel="noreferrer"
              >
                安装说明
              </a>
              <a
                href="https://github.com/viettranx/3dviz-pro-max/blob/main/docs/demos/README.md"
                target="_blank"
                rel="noreferrer"
              >
                全部真实帧
              </a>
              <a
                href="https://github.com/viettranx/3dviz-pro-max/blob/main/LICENSE"
                target="_blank"
                rel="noreferrer"
              >
                MIT 许可
              </a>
            </div>
            <div>
              <h4>STACK</h4>
              <span>vite-plus 1.12</span>
              <span>React 19.3</span>
              <span>Three.js 0.188</span>
              <span>pnpm 12.31</span>
            </div>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          <span>3DVIZ</span>
          <em>PRO MAX</em>
        </div>

        <div className="footer__bottom">
          <p>© 2026 3DVIZ PRO MAX / MIT</p>
          <p>真实 GPU 捕获 / 第三方素材保留各自条款</p>
          <a href="#top">TOP</a>
        </div>
      </div>
    </footer>
  );
}
