import type { Metadata } from "next";
import { papers } from "../../../data/papers";
import { topics } from "../../../data/topics";
import { sitePath } from "../../../lib/site-path";

export function generateStaticParams() {
  return papers.map((paper) => ({ id: paper.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const paper = papers.find((item) => item.id === id);
  return {
    title: paper ? `${paper.title}｜过程多模态图谱` : "论文详情｜过程多模态图谱",
    description: paper?.role,
  };
}

export default async function PaperPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const paper = papers.find((item) => item.id === id);

  if (!paper) {
    return <main className="topic-missing" id="main-content"><p>论文不存在</p><a href={sitePath("/#papers")}>返回论文库</a></main>;
  }

  const relatedTopics = topics.filter((topic) => topic.milestones.some((milestone) => milestone.paperIds.includes(paper.id)));
  const relatedPapers = papers.filter((item) => item.id !== paper.id && item.track === paper.track).slice(0, 3);
  const previous = papers[(papers.indexOf(paper) - 1 + papers.length) % papers.length];
  const next = papers[(papers.indexOf(paper) + 1) % papers.length];

  return (
    <main className="paper-page" id="main-content">
      <header className="topic-header paper-header">
        <a className="brand" href={sitePath("/")}><span className="brand-mark">PM</span><span>过程多模态图谱</span></a>
        <nav aria-label="论文详情导航"><a href={sitePath("/#roadmap")}>发展路线</a><a href={sitePath("/#topics")}>专题脉络</a><a href={sitePath("/#papers")}>论文库</a></nav>
        <a className="header-cta" href={sitePath("/#papers")}>返回论文库 <span>↗</span></a>
      </header>

      <section className="paper-detail-hero">
        <div className="paper-detail-meta">
          <span>{paper.year}</span><span>{paper.relevance}</span><span>{paper.status}</span><span>{paper.track}</span>
        </div>
        <h1>{paper.title}</h1>
        <p>{paper.authors} · {paper.venue}</p>
        <div className="paper-detail-tags">{paper.modalities.map((item) => <span key={item}>{item}</span>)}</div>
        <aside><small>站内角色</small><p>{paper.role}</p></aside>
      </section>

      <section className="paper-reading-map">
        <a href="#two-minute"><span>01</span>2 分钟读懂</a>
        <a href="#information-profile"><span>02</span>信息角色</a>
        <a href="#evidence-boundary"><span>03</span>证据边界</a>
        <a href="#lineages"><span>04</span>所属脉络</a>
      </section>

      <section className="paper-detail-section two-minute-detail" id="two-minute">
        <div className="paper-detail-heading"><p>01 · TWO-MINUTE READ</p><h2>四句话建立正确预期</h2><span>问题、方法、证据和边界分开表述，避免把作者主张写成跨场景事实。</span></div>
        <ol>
          <li><span>问题</span><p>{paper.problem}</p></li>
          <li><span>方法</span><p>{paper.method}</p></li>
          <li><span>证据</span><p>{paper.evidence}</p></li>
          <li><span>边界</span><p>{paper.boundary}</p></li>
        </ol>
      </section>

      <section className="paper-detail-section paper-information-profile" id="information-profile">
        <div className="paper-detail-heading light-heading"><p>02 · INFORMATION PROFILE</p><h2>它增加了什么信息？</h2><span>这里描述可观察的信息作用，不虚构精确互信息数值。</span></div>
        <div className="profile-flow">
          <article><span>INPUT</span><h3>输入信息</h3><p>{paper.modalities.join(" · ")}</p><small>观测、知识或工具状态</small></article>
          <b>→</b>
          <article className="profile-core"><span>Δ INFORMATION</span><h3>增量价值</h3><p>{paper.informationGain}</p><small>相对于上一代方法</small></article>
          <b>→</b>
          <article><span>CHECK</span><h3>验证通道</h3><p>{paper.verification}</p><small>尽量采用独立失效模式</small></article>
        </div>
        <div className="profile-rule"><span>编辑原则</span><p>生成结果是已有信息的重组，不被计作新的现场证据；结构先验可以收缩解释空间，但不能替代当前观测。</p></div>
      </section>

      <section className="paper-detail-section evidence-boundary" id="evidence-boundary">
        <div className="paper-detail-heading"><p>03 · EVIDENCE &amp; SCOPE</p><h2>证据在哪个范围内成立</h2><span>页面只陈述当前资料支持的结论，并显式保存无法外推的部分。</span></div>
        <div className="evidence-grid">
          <article><span>AUTHOR REPORT</span><h3>作者报告</h3><p>{paper.evidence}</p><small>证据类型 · {paper.status}</small></article>
          <article><span>EDITORIAL READING</span><h3>对路线的意义</h3><p>{paper.role}</p><small>过程关系 · {paper.relevance}</small></article>
          <article className="boundary-card"><span>DO NOT GENERALIZE</span><h3>不能自动外推</h3><p>{paper.boundary}</p><small>需要额外实验或工业证据</small></article>
        </div>
        <blockquote>所有定量结果都应被理解为“作者在指定数据集和设置下报告”；它们不能自动外推到跨装置、时间外漂移或工业部署。</blockquote>
      </section>

      <section className="paper-detail-section paper-lineages" id="lineages">
        <div className="paper-detail-heading"><p>04 · KNOWLEDGE CONNECTIONS</p><h2>把单篇论文放回发展脉络</h2><span>同一篇工作可能在不同专题中承担不同角色。</span></div>
        {relatedTopics.length > 0 ? <div className="paper-topic-links">{relatedTopics.map((topic) => <a href={sitePath(`/topics/${topic.slug}/`)} key={topic.slug}><small>{topic.code}</small><h3>{topic.title}</h3><p>{topic.coreQuestion}</p><span>进入专题 ↗</span></a>)}</div> : <p className="no-lineage">该论文尚未进入首批专题脉络。</p>}
      </section>

      <section className="paper-detail-section related-papers">
        <div className="paper-detail-heading"><p>05 · SAME TRACK</p><h2>继续阅读同一技术分支</h2><span>{paper.track}中的相邻节点。</span></div>
        <div>{relatedPapers.map((item) => <a href={sitePath(`/papers/${item.id}/`)} key={item.id}><span>{item.year}</span><h3>{item.title}</h3><p>{item.role}</p><small>{item.relevance} · {item.status} ↗</small></a>)}</div>
      </section>

      <section className="paper-source-bar">
        <div><span>来源状态</span><p>{paper.status} · {paper.venue}</p></div>
        {paper.url ? <a href={paper.url} target="_blank" rel="noreferrer">打开 DOI / 论文原始页面 <span>↗</span></a> : <p>当前仅展示站内核验元数据</p>}
      </section>

      <nav className="topic-pager paper-pager" aria-label="切换论文">
        <a href={sitePath(`/papers/${previous.id}/`)}><span>← 上一篇</span><strong>{previous.title}</strong></a>
        <a href={sitePath("/#papers")}><span>EVIDENCE LIBRARY</span><strong>返回论文库</strong></a>
        <a href={sitePath(`/papers/${next.id}/`)}><span>下一篇 →</span><strong>{next.title}</strong></a>
      </nav>
    </main>
  );
}

