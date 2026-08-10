import type { Metadata } from "next";
import { papers } from "../../../data/papers";
import { getTopic, topics } from "../../../data/topics";
import { sitePath } from "../../../lib/site-path";

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  return {
    title: topic ? `${topic.title}｜过程多模态图谱` : "专题脉络｜过程多模态图谱",
    description: topic?.subtitle,
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);

  if (!topic) {
    return <main className="topic-missing" id="main-content"><p>专题不存在</p><a href={sitePath("/")}>返回首页</a></main>;
  }

  const topicPaperIds = Array.from(new Set(topic.milestones.flatMap((milestone) => milestone.paperIds)));
  const topicPapers = topicPaperIds.map((id) => papers.find((paper) => paper.id === id)).filter(Boolean);
  const currentIndex = topics.findIndex((item) => item.slug === topic.slug);
  const previous = topics[(currentIndex - 1 + topics.length) % topics.length];
  const next = topics[(currentIndex + 1) % topics.length];

  return (
    <main className="topic-page" id="main-content">
      <header className="topic-header">
        <a className="brand" href={sitePath("/")}><span className="brand-mark">PM</span><span>过程多模态图谱</span></a>
        <nav aria-label="专题导航"><a href={sitePath("/#roadmap")}>发展路线</a><a href={sitePath("/#topics")}>专题脉络</a><a href={sitePath("/#papers")}>论文库</a></nav>
        <a className="header-cta" href={sitePath("/")}>返回总览 <span>↗</span></a>
      </header>

      <section className="topic-hero">
        <div>
          <p className="eyebrow light"><span /> {topic.code}</p>
          <h1>{topic.title}</h1>
          <p className="topic-subtitle">{topic.subtitle}</p>
        </div>
        <aside>
          <span>CORE QUESTION</span>
          <p>{topic.coreQuestion}</p>
          <small>{topicPapers.length} 篇关键论文 · {topic.milestones.length} 个信息转折</small>
        </aside>
      </section>

      <section className="topic-judgment">
        <span>本专题判断</span><p>{topic.judgment}</p>
      </section>

      <section className="topic-section topic-lineage">
        <div className="topic-section-heading"><p>01 · SHORTEST LINEAGE</p><h2>一条最短但不断裂的主线</h2><span>每一阶段都必须回答：上一代缺少什么信息，这一代补上了什么。</span></div>
        <ol>
          {topic.milestones.map((milestone, index) => (
            <li key={milestone.title}>
              <div className="lineage-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="lineage-body"><span>{milestone.label}</span><h3>{milestone.title}</h3><p>{milestone.body}</p></div>
              <div className="lineage-papers">{milestone.paperIds.map((id) => { const paper = papers.find((item) => item.id === id); return paper ? <a key={id} href="#key-papers">{paper.year} · {paper.title}</a> : null; })}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="topic-section system-section">
        <div className="topic-section-heading"><p>02 · SYSTEM SECTION</p><h2>谁负责理解，谁负责验证</h2><span>将数据、模型、知识、工具与责任主体明确分层。</span></div>
        <div className="system-layers">
          {topic.system.map((layer, index) => <article key={layer.name}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{layer.owner}</small><h3>{layer.name}</h3><p>{layer.role}</p></div></article>)}
        </div>
      </section>

      <section className="topic-section ledger-section">
        <div className="topic-section-heading"><p>03 · INFORMATION LEDGER</p><h2>每类信息的价值与损失</h2><span>新增输入不自动等于新增证据；必须记录它在哪里失真、由谁校验。</span></div>
        <div className="ledger-table">
          <div className="ledger-head"><span>信息来源</span><span>提供什么</span><span>在哪里损失</span><span>如何验证</span></div>
          {topic.ledger.map((row) => <div className="ledger-row" key={row.source}><strong>{row.source}</strong><span>{row.value}</span><span>{row.loss}</span><span>{row.verification}</span></div>)}
        </div>
      </section>

      <section className="topic-section evaluation-section">
        <div className="topic-section-heading"><p>04 · EVALUATION MAP</p><h2>评测指标看见了什么，又漏掉什么</h2><span>单一数字不能跨越任务定义与工业环境差异。</span></div>
        <div className="evaluation-grid">{topic.evaluation.map((item, index) => <article key={item.task}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.task}</h3><div><small>可观察证据</small><p>{item.evidence}</p></div><div><small>主要盲区</small><p>{item.blindSpot}</p></div></article>)}</div>
      </section>

      <section className="topic-section key-papers" id="key-papers">
        <div className="topic-section-heading"><p>05 · KEY EVIDENCE</p><h2>沿脉络阅读关键论文</h2><span>同行评审、预印本以及对过程工业的直接性分开标注。</span></div>
        <div className="topic-paper-grid">
          {topicPapers.map((paper) => paper && <article key={paper.id}><div><span>{paper.year}</span><small>{paper.relevance} · {paper.status}</small></div><h3>{paper.title}</h3><p>{paper.role}</p><div className="topic-paper-footer"><span>{paper.track}</span>{paper.url ? <a href={paper.url} target="_blank" rel="noreferrer">原始来源 ↗</a> : <a href={sitePath("/#papers")}>论文库 ↗</a>}</div></article>)}
        </div>
      </section>

      <section className="topic-section boundaries-section">
        <div className="boundary-column"><p>06 · WHAT CANNOT YET BE CLAIMED</p><h2>当前不能成立的结论</h2><ul>{topic.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div className="question-column"><p>07 · NEXT RESEARCH QUESTIONS</p><h2>由证据缺口推导的问题</h2><ol>{topic.questions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></div>
      </section>

      <nav className="topic-pager" aria-label="切换专题">
        <a href={sitePath(`/topics/${previous.slug}/`)}><span>← 上一专题</span><strong>{previous.title}</strong></a>
        <a href={sitePath("/#topics")}><span>五条专题脉络</span><strong>返回专题总览</strong></a>
        <a href={sitePath(`/topics/${next.slug}/`)}><span>下一专题 →</span><strong>{next.title}</strong></a>
      </nav>
    </main>
  );
}
