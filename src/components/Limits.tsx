import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const limits = [
  {
    index: "01",
    title: "不把动画当模拟",
    en: "MOTION IS NOT SIMULATION",
    body: "齿轮会转、心脏会搏动，并不自动意味着传动比、压力或血流被计算过。事实断言需要来源、模型与检查。",
  },
  {
    index: "02",
    title: "不把套件等级当上限",
    en: "A KIT TIER IS NOT A CEILING",
    body: "T0–T4 描述的是套件管线已经证明到哪里，不是创作的天花板。没有 Blender 仍可自建，有 Blender 也不自动等于高质量。",
  },
  {
    index: "03",
    title: "不把没看过的帧写成已观察",
    en: "NEVER DESCRIBE AN UNSEEN FRAME",
    body: "构建成功不等于艺术通过。没有真实捕获，就明确说没有看到；没有运行，就不描述画面。",
  },
  {
    index: "04",
    title: "不隐藏覆盖缺口",
    en: "GAPS STAY VISIBLE",
    body: "目录里没有的方向是覆盖空白，不是技术不可用。缺什么、为什么缺、下一步补什么，都要留下记录。",
  },
];

export default function Limits() {
  return (
    <section id="limits" className="section limits">
      <div className="container">
        <SectionHeader
          index="08"
          label="HONESTY / 边界"
          aside="WHAT IT DOES NOT CLAIM"
          title={
            <>
              它不声称的事，
              <br />
              和它能做的事一样重要。
            </>
          }
          intro="空间智能的可信度，不来自更厚的滤镜，而来自知道哪些部分已经被检查、哪些仍然只是近似。"
        />

        <div className="limits__grid">
          {limits.map((item, index) => (
            <Reveal key={item.index} className="limit-card" delay={index * 70}>
              <div className="limit-card__meta">
                <span>{item.index}</span>
                <span>{item.en}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="limits__closing">
          <span aria-hidden="true">“</span>
          <blockquote>
            构建成功，
            <br />
            不等于艺术通过。
          </blockquote>
          <p>所以每一轮都要回到画面：总览是否可信，近景是否经得起看，交互是否还在说同一件事。</p>
        </Reveal>
      </div>
    </section>
  );
}
