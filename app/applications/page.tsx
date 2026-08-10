import type { Metadata } from "next";
import { applicationStages, benchmarkGroups, evaluationRequirements } from "../../data/applications";
import { papers } from "../../data/papers";
import { sitePath } from "../../lib/site-path";

export const metadata: Metadata = {
  title: "应用与评测图谱｜过程多模态图谱",
  description: "按过程全生命周期查看多模态技术的工程任务、数据、证据成熟度、应用边界与评测要求。",
};

const maturityLevels = [
  ["1", "概念/观点", "无部署证据"], ["2", "小规模实验", "实验室原型"], ["3", "多基准验证", "工程原型/数字孪生"], ["4", "真实场景试点", "受监督试点"], ["5", "多场景复现", "稳定产品或生产部署"],
];

const evidenceLevels = [
  ["A", "同行评审原始研究"], ["B", "同行评审综述/观点"], ["C", "预印本"], ["D", "官方产品或机构资料"], ["E", "二手报道/评论"],
];

const informationLevels = [
  ["I0", "只展示联合模型结果", "只能写‘使用了多种模态’"], ["I1", "单模态或简单组合基线", "可描述指定基线上的联合收益"], ["I2", "完整消融且控制容量/数据", "可判断各模态的增量贡献"], ["I3", "缺失、错位、冲突或噪声实验", "可判断特定退化下的融合鲁棒性"], ["I4", "跨域验证并报告校准或决策效用", "较强工程信息价值，仍不等于部署"],
];

export default function ApplicationsPage() {
  return (
    <main className="applications-page" id="main-content">
      <header className="topic-header application-header">
        <a className="brand" href={sitePath("/")}><span className="brand-mark">PM</span><span>过程多模态图谱</span></a>
        <nav aria-label="应用图谱导航"><a href={sitePath("/#roadmap")}>发展路线</a><a href={sitePath("/#topics")}>专题脉络</a><a href="#benchmarks">评测地图</a><a href={sitePath("/#papers")}>论文库</a></nav>
        <a className="header-cta" href={sitePath("/")}>返回总览 <span>↗</span></a>
      </header>

      <section className="application-hero">
        <div><p className="eyebrow light"><span /> ENGINEERING APPLICATION ATLAS</p><h1>从研究能力，<br />走向<span>工程责任。</span></h1><p>按过程全生命周期查看：模型处理什么信息、解决什么任务、证据成熟到哪一步，以及哪条边界不能越过。</p></div>
        <aside>
          <div><span>07</span><p>工程环节</p></div><div><span>06</span><p>评测对象</p></div><div><span>03</span><p>推荐边界</p></div>
          <blockquote>研究成熟度与工业成熟度必须分开；同行评审状态与信息价值证据也必须分开。</blockquote>
        </aside>
      </section>

      <section className="application-boundaries">
        <article className="ready"><span>当前可用</span><h2>辅助查询、资料检索、报告草拟与离线分析</h2><p>前提是保留来源、适用范围和人工复核入口。</p></article>
        <article className="review"><span>需要专家复核</span><h2>诊断解释、HAZOP 草案、模拟配置与优化建议</h2><p>模型提供候选；工程师和独立工具负责验证与授权。</p></article>
        <article className="blocked"><span>不应直接自治</span><h2>绕过安全层的操作与无验证高频闭环控制</h2><p>不得绕过 BPCS、SIS、联锁、MOC 与责任主体。</p></article>
      </section>

      <section className="application-section lifecycle-section">
        <div className="application-heading"><p>01 · PROCESS LIFECYCLE</p><h2>七个工程环节，七种证据门槛</h2><span>不要用同一套“准确率”衡量研发检索、故障诊断、HAZOP 和控制建议。</span></div>
        <div className="lifecycle-map">
          {applicationStages.map((stage) => (
            <article id={stage.id} key={stage.id}>
              <header><span>{stage.index}</span><div><small>PROCESS LIFECYCLE</small><h3>{stage.title}</h3></div><p>{stage.question}</p></header>
              <div className="lifecycle-body">
                <dl><div><dt>输入信息</dt><dd>{stage.inputs.map((item) => <span key={item}>{item}</span>)}</dd></div><div><dt>工程任务</dt><dd>{stage.tasks.map((item) => <span key={item}>{item}</span>)}</dd></div><div><dt>代表方向</dt><dd>{stage.methods.map((item) => <span key={item}>{item}</span>)}</dd></div></dl>
                <div className="maturity-card"><p>MATURITY SPLIT</p><div><span>研究成熟度</span><b>{stage.researchMaturity} / 5</b><i><em style={{ width: `${stage.researchMaturity * 20}%` }} /></i></div><div><span>工业成熟度</span><b>{stage.industryMaturity} / 5</b><i><em style={{ width: `${stage.industryMaturity * 20}%` }} /></i></div></div>
                <div className="lifecycle-boundary"><span>推荐边界</span><p>{stage.boundary}</p></div>
                <div className="lifecycle-papers">{stage.paperIds.map((id) => { const paper = papers.find((item) => item.id === id); return paper ? <a href={sitePath(`/papers/${paper.id}/`)} key={paper.id}><span>{paper.year}</span>{paper.title}<b>↗</b></a> : null; })}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="application-section benchmark-section" id="benchmarks">
        <div className="application-heading light-heading"><p>02 · DATASET &amp; BENCHMARK MAP</p><h2>结论在哪里成立？</h2><span>数据集决定技术结论能否外推。真实、仿真、行业范围和标签来源必须显式呈现。</span></div>
        <div className="benchmark-grid">
          {benchmarkGroups.map((item, index) => <article key={item.name}><div className="benchmark-number">{String(index + 1).padStart(2, "0")}</div><span>{item.type} · {item.reality}</span><h3>{item.name}</h3><p className="benchmark-role">{item.role}</p><dl><div><dt>模态</dt><dd>{item.modalities}</dd></div><div><dt>任务</dt><dd>{item.tasks}</dd></div><div className="benchmark-limit"><dt>不能证明</dt><dd>{item.limitation}</dd></div></dl><div className="benchmark-papers">{item.paperIds.map((id) => { const paper = papers.find((entry) => entry.id === id); return paper ? <a href={sitePath(`/papers/${id}/`)} key={id}>{paper.year} · {paper.title} ↗</a> : null; })}</div></article>)}
        </div>
      </section>

      <section className="application-section evaluation-requirements">
        <div className="application-heading"><p>03 · COMMON EVALUATION MATRIX</p><h2>多模态结论的最低检验</h2><span>每项测试都对应一种常见的错误结论。</span></div>
        <div className="requirement-table"><div className="requirement-head"><span>评测维度</span><span>最低要求</span><span>防止的错误结论</span></div>{evaluationRequirements.map((item) => <div className="requirement-row" key={item.name}><strong>{item.name}</strong><p>{item.minimum}</p><p>{item.prevents}</p></div>)}</div>
      </section>

      <section className="application-section maturity-system">
        <div className="application-heading light-heading"><p>04 · EVIDENCE &amp; MATURITY</p><h2>三把尺子，不能混成一个分数</h2><span>研究是否充分、来源是否可靠、新模态是否真的提供增量信息，是三个独立问题。</span></div>
        <div className="maturity-columns">
          <article><span>R / I MATURITY</span><h3>研究与工业成熟度</h3><div className="maturity-level-list">{maturityLevels.map(([level, research, industry]) => <div key={level}><b>{level}</b><p>{research}</p><p>{industry}</p></div>)}</div></article>
          <article><span>SOURCE BADGE</span><h3>来源证据等级</h3><div className="evidence-level-list">{evidenceLevels.map(([level, text]) => <div key={level}><b>{level}</b><p>{text}</p></div>)}</div><small>A–C 是默认学术证据；D 只能证明公开产品路线；E 不作为关键结论的唯一证据。</small></article>
          <article><span>INFORMATION VALUE</span><h3>信息价值证据</h3><div className="information-level-list">{informationLevels.map(([level, minimum, wording]) => <div key={level}><b>{level}</b><p><strong>{minimum}</strong>{wording}</p></div>)}</div></article>
        </div>
      </section>

      <section className="application-closing"><p>工程问题不是“模型能不能给出答案”，</p><h2>而是答案由什么证据支持，<br />在哪一层被验证，<br />由谁承担行动责任。</h2><a href={sitePath("/#topics")}>进入五条专题脉络 <span>→</span></a></section>
    </main>
  );
}

