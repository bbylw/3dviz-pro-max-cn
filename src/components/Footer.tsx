import { navItems } from "../data/site";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Mark className="site-footer__mark" />
            <p>
              一句话，
              <br />
              造一个世界。
            </p>
          </div>

          <div className="site-footer__columns">
            <div>
              <h4>浏览</h4>
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
            <div>
              <h4>资源</h4>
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
              <h4>技术</h4>
              <span>vite-plus 1.12</span>
              <span>React 19.3</span>
              <span>Three.js 0.188</span>
              <span>pnpm 12.31</span>
            </div>
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <span>3DVIZ</span>
          <span>PRO MAX</span>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 3Dviz Pro Max · MIT</p>
          <p>场景帧为真实 GPU 捕获；第三方素材保留各自条款。</p>
          <a href="#top">回到顶部</a>
        </div>
      </div>
    </footer>
  );
}
