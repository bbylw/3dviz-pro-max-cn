import { evalCaveats, evalRuns, upstreamFile } from "../data/site";

const MAX_CALLS = 7242;

const limits = [
  {
    index: "01",
    title: "不把动画当模拟",
    en: "MOTION IS NOT SIMULATION",
    body: "齿轮会转、心脏会搏动，并不自动意味着传动比、压力或血流被计算过。解剖研究明确声明非临床力学模拟。",
  },
  {
    index: "02",
    title: "不把套件等级当上限",
    en: "A KIT TIER IS NOT A CEILING",
    body: "22 套蓝图中，README 记载 T2 在 18 套已证，T3 随附 2 项 Blender 烘焙 GLB，T4 随附 0 项。缺某一级不代表不能自建。",
  },
  {
    index: "03",
    title: "不把没看过的帧写成已观察",
    en: "NEVER DESCRIBE AN UNSEEN FRAME",
    body: "构建成功不等于艺术通过。缺少 Playwright 时 capture.py 退出 3，必须如实写明未观察到真实画面。",
  },
  {
    index: "04",
    title: "不隐藏覆盖缺口",
    en: "GAPS STAY VISIBLE",
    body: "知识记录是编辑审阅后的写作指导，不是运行时证明。缺什么、为什么缺、下一步补什么，都要留在档案里。",
  },
];

export default function Limits() {
  return (
    <section id="limits" className="chapter limits chamber--night">
      <div className="container">
        <div className="chapter__meta">
          <span>08</span>
          <span>LIMITS</span>
          <span>WHAT IT DOES NOT CLAIM</span>
        </div>

        <div className="limits__grid">
          <div className="limits__word" aria-hidden="true">
            <span>边</span>
            <span>界</span>
          </div>

          <div className="limits__body">
            <h2>
              它不声称的事，
              <br />
              和能做的事一样重要。
            </h2>
            <p className="limits__intro">
              空间智能的可信度，不来自更厚的滤镜，而来自知道哪些部分已经被检查、哪些仍然只是近似。
            </p>

            <div className="limits__list">
              {limits.map((item) => (
                <article key={item.index}>
                  <span>{item.index}</span>
                  <div>
                    <small>{item.en}</small>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="eval-board">
          <div className="eval-board__head">
            <div>
              <span>EVAL · BEFORE-AFTER-2026-09</span>
              <h3>受控前后对照：得分 × Draw Calls 张力图（30 分制，n=1）</h3>
            </div>
            <div className="eval-legend" aria-hidden="true">
              <span>
                <i className="eval-legend__score" />
                评测得分 (/30)
              </span>
              <span>
                <i className="eval-legend__calls" />
                Draw Calls (max 7,242)
              </span>
            </div>
            <a
              href={upstreamFile("evals/skill-behavior/before-after-2026-09/README.md")}
              target="_blank"
              rel="noreferrer"
            >
              阅读完整评测报告 ↗
            </a>
          </div>

          <div className="eval-bars">
            {evalRuns.map((run) => {
              const scorePct = (run.score / run.max) * 100;
              const callsPct = run.drawCalls ? (run.drawCalls / MAX_CALLS) * 100 : 0;
              return (
                <div key={run.id} className={`eval-row ${run.baseline ? "is-baseline" : ""}`}>
                  <div className="eval-row__meta">
                    <strong>{run.label}</strong>
                    <div className="eval-row__stats">
                      <span className="eval-row__score">
                        {run.score} / {run.max}
                      </span>
                      {run.drawCalls ? (
                        <code className="eval-row__calls">
                          {run.drawCalls.toLocaleString()} calls
                        </code>
                      ) : (
                        <code className="eval-row__calls is-na">calls 未单列</code>
                      )}
                    </div>
                  </div>

                  <div className="eval-dual" aria-hidden="true">
                    <div className="eval-dual__track">
                      <i className="eval-dual__score" style={{ width: `${scorePct}%` }} />
                    </div>
                    <div className="eval-dual__track eval-dual__track--cost">
                      {run.drawCalls ? (
                        <i className="eval-dual__calls" style={{ width: `${callsPct}%` }} />
                      ) : null}
                    </div>
                  </div>

                  <div className="eval-row__foot">
                    <span>{run.note}</span>
                    {run.drawCalls ? (
                      <span className="eval-row__ratio">
                        {Math.round(run.drawCalls / run.score)} calls / 分
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <ul className="eval-caveats">
            {evalCaveats.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <blockquote className="limits__quote">
          构建成功，
          <br />
          不等于艺术通过。
        </blockquote>
      </div>
    </section>
  );
}
