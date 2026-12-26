import { stats } from "../data/site";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const principles = [
  {
    index: "01",
    title: "结构先于表面",
    en: "STRUCTURE BEFORE SURFACE",
    body: "轮廓、比例、部件与连接先成立，材质才有东西可以附着。一个近景能站住的模型，不靠更多纹理，靠更清楚的构造。",
  },
  {
    index: "02",
    title: "行为属于模型",
    en: "BEHAVIOUR BELONGS TO THE MODEL",
    body: "关节、接触、转速与读数都绑定到同一套权威状态。会动不等于会模拟，关键帧不能替代传动关系。",
  },
  {
    index: "03",
    title: "观察先于断言",
    en: "OBSERVATION BEFORE CLAIM",
    body: "构建成功只是开始。看总览、看近景、看交互，再把看到的部分与仍然受限的部分分开写清楚。",
  },
];

export default function Manifesto() {
  return (
    <section id="method" className="section section--dark manifesto">
      <div className="container">
        <SectionHeader
          index="01"
          label="MANIFESTO"
          tone="dark"
          aside="A SCENE IS AN ARGUMENT"
          title={
            <>
              大多数 3D 生成
              <br />
              从画面开始。
              <br />
              <span className="manifesto__turn">我们从一个对象开始。</span>
            </>
          }
          intro="先问这个对象由什么构成、怎样连接、什么在驱动它，再决定用套件、改写，还是从零建模。画面是结果，不是起点。"
        />

        <div className="manifesto__body">
          <Reveal className="manifesto__quote">
            <span className="manifesto__quote-mark" aria-hidden="true">
              “
            </span>
            <p>
              场景不是一张更厚的图。
              <br />
              它必须能运行、能被旋转、
              <br />
              也能被指出哪里错了。
            </p>
            <span className="manifesto__quote-note">WORKING PRINCIPLE / 2026</span>
          </Reveal>

          <div className="principles">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} className="principle" delay={index * 80}>
                <div className="principle__meta">
                  <span>{principle.index}</span>
                  <span>{principle.en}</span>
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="manifesto__ledger">
          {stats.map((stat) => (
            <div className="ledger-stat" key={stat.en}>
              <div className="ledger-stat__value">
                <CountUp value={stat.value} />
              </div>
              <div className="ledger-stat__label">
                <span>{stat.label}</span>
                <span>{stat.en}</span>
              </div>
            </div>
          ))}
        </Reveal>
        <p className="manifesto__source">
          计数在构建时从目录数据重算，不手写。数字会随内容变化，而不是随文案变化。
        </p>
      </div>
    </section>
  );
}
