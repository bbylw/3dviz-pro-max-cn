const limits = [
  {
    index: "01",
    title: "不把动画当模拟",
    en: "MOTION IS NOT SIMULATION",
    body: "齿轮会转、心脏会搏动，并不自动意味着传动比、压力或血流被计算过。",
  },
  {
    index: "02",
    title: "不把套件等级当上限",
    en: "A KIT TIER IS NOT A CEILING",
    body: "T0–T4 描述套件管线已经证明到哪里，不是创作的天花板。",
  },
  {
    index: "03",
    title: "不把没看过的帧写成已观察",
    en: "NEVER DESCRIBE AN UNSEEN FRAME",
    body: "构建成功不等于艺术通过。没有真实捕获，就明确说没有看到。",
  },
  {
    index: "04",
    title: "不隐藏覆盖缺口",
    en: "GAPS STAY VISIBLE",
    body: "缺什么、为什么缺、下一步补什么，都要留下记录。",
  },
];

export default function Limits() {
  return (
    <section id="limits" className="chapter limits">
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

        <blockquote className="limits__quote">
          构建成功，
          <br />
          不等于艺术通过。
        </blockquote>
      </div>
    </section>
  );
}
