"use client";

import { useMemo, useState } from "react";

type Stage = {
  id: string;
  period: string;
  short: string;
  title: string;
  thesis: string;
  bottleneck: string;
  gain: string;
  risk: string;
  papers: string[];
  tone: string;
};

const stages: Stage[] = [
  {
    id: "statistics",
    period: "1993—2005",
    short: "统计",
    title: "数据基础与统计过程监测",
    thesis: "高维过程变量第一次被系统地压缩、监测和比较。",
    bottleneck: "变量很多，但正常变化与真正异常难以分离。",
    gain: "PCA、PLS 与 Multiway 方法保留主要变化，建立可重复的监测基线。",
    risk: "弱故障信息可能在压缩中消失，线性相关也不等于因果。",
    papers: ["Tennessee Eastman Process · 1993", "Multiblock & Multiway PLS · 1995", "FDD Review I–III · 2003"],
    tone: "cyan",
  },
  {
    id: "fusion",
    period: "2006—2016",
    short: "融合",
    title: "多源感知与信息融合",
    thesis: "不同精度、频率和失效模式的传感器开始共同描述过程。",
    bottleneck: "单个传感器覆盖有限，且可能漂移、延迟或失效。",
    gain: "冗余提高可靠性，互补信息扩大可观测范围。",
    risk: "时间错位、冲突信息和共同原因故障会制造虚假确定性。",
    papers: ["ExpHAZOP+ · 2009", "Goal-based HAZOP · 2010", "Multisensor Data Fusion Review · 2013"],
    tone: "teal",
  },
  {
    id: "representation",
    period: "2017—2022",
    short: "表征",
    title: "深度表征与工程知识数字化",
    thesis: "模型从手工特征转向原始信号学习，图纸与孪生成为机器上下文。",
    bottleneck: "复杂非线性、时频模式和工程关系难以由固定特征表达。",
    gain: "深度网络学习任务相关表示，P&ID 从像素走向可计算图结构。",
    risk: "黑箱压缩、伪相关、过期图纸和跨装置偏移更加突出。",
    papers: ["DBN Chemical FDD · 2017", "Multi-rate Sensor Fusion · 2019", "P&ID Digitization · 2020", "PSE 4.0 · 2021"],
    tone: "green",
  },
  {
    id: "foundation",
    period: "2023—2024",
    short: "预训练",
    title: "时序基础模型与科学多模态",
    thesis: "一个模型开始跨数据集、跨任务迁移，时序第一次进入语言模型语境。",
    bottleneck: "每个装置、每个任务都需重新训练，知识难以复用。",
    gain: "大规模预训练形成可迁移先验，支持零样本或少样本预测。",
    risk: "通用 benchmark 的成功不能自动外推到连续化工过程。",
    papers: ["TimesFM · 2024", "Chronos · 2024", "MOMENT · 2024", "Time-LLM · 2024", "ChatTS · 2024"],
    tone: "violet",
  },
  {
    id: "grounding",
    period: "2025",
    short: "Grounding",
    title: "过程基础模型与工程 Grounding",
    thesis: "研究重心从处理工业数据转向理解装置结构、物理机理与操作语义。",
    bottleneck: "统一表征仍不知道设备如何连接，也不知道什么在物理上成立。",
    gain: "P&ID、知识图谱、机理和模拟器共同收缩模型的解释空间。",
    risk: "错误检索、拓扑识别误差和预训练偏差会变成错误先验。",
    papers: ["ProcessFM · 2025", "Talking like P&IDs · 2025", "Reactor Foundation Model · 2025", "Digital Twin Fault Handling · 2025"],
    tone: "amber",
  },
  {
    id: "agents",
    period: "2026—",
    short: "可信行动",
    title: "工程 Agent 与可信过程智能",
    thesis: "模型开始调用图谱、模拟器和优化器，但行动必须经过独立验证。",
    bottleneck: "认知结果不能安全、直接地进入控制与安全层。",
    gain: "提议—检索—仿真—约束—人工授权形成可审计工作流。",
    risk: "幻觉放大、自动化偏误、错误置信与责任边界仍未解决。",
    papers: ["ChatP&ID · 2026", "From Text to Simulation · 2026", "HAZOP Benchmark · 2026", "P&ID-grounded Validation · 2026"],
    tone: "red",
  },
];

const lenses = [
  {
    id: "observation",
    index: "01",
    label: "观测信息",
    title: "装置现在发生什么？",
    body: "温度、压力、流量、振动、图像、频谱和化验，是关于当前过程状态的直接但不完美观测。",
    note: "价值受采样率、延迟、漂移与缺失约束",
  },
  {
    id: "prior",
    index: "02",
    label: "结构先验",
    title: "这些信号可能意味着什么？",
    body: "P&ID、SOP、历史工单、知识图谱与机理模型不替代现场测量，但能排除不可能的解释。",
    note: "价值受版本、完整度与检索正确性约束",
  },
  {
    id: "generated",
    index: "03",
    label: "生成输出",
    title: "系统建议我们相信什么？",
    body: "诊断解释、HAZOP 草案与操作建议是已有信息的重组，不是新的现场证据，必须回指来源。",
    note: "必须经过拓扑、机理、模拟或人工验证",
  },
];

const branches = [
  { n: "01", title: "数据与感知", desc: "Historian、振动、声学、光谱、视觉与化验", tags: ["时序", "频谱", "视觉"] },
  { n: "02", title: "表征与对齐", desc: "从统计压缩到事件级跨模态对齐", tags: ["融合", "TSFM", "MLLM"] },
  { n: "03", title: "工程知识", desc: "让文档、P&ID 与拓扑关系成为可查询上下文", tags: ["P&ID", "KG", "GraphRAG"] },
  { n: "04", title: "机理与世界模型", desc: "用守恒、热力学、模拟器和数字孪生检查答案", tags: ["Physics", "DT", "Simulator"] },
  { n: "05", title: "基础模型与 Agent", desc: "把理解、工具调用与工作流编排连接起来", tags: ["ProcessFM", "Copilot", "Agent"] },
  { n: "06", title: "安全与治理", desc: "校准、拒答、独立验证、人工授权与责任边界", tags: ["HAZOP", "Validation", "HITL"] },
];

const featuredPapers = [
  { year: "1993", kind: "历史基准", title: "A Plant-Wide Industrial Process Control Problem", meta: "Downs & Vogel · Computers & Chemical Engineering", role: "建立 Tennessee Eastman 公共试验场" },
  { year: "2013", kind: "融合综述", title: "Multisensor Data Fusion: A Review of the State-of-the-Art", meta: "Khaleghi et al. · Information Fusion", role: "定义冗余、互补与信息不完美" },
  { year: "2025", kind: "母文献", title: "Foundation Models for the Process Industry", meta: "Ren et al. · Engineering", role: "提出数据、知识、机理与计算的统一框架" },
  { year: "2026", kind: "工程结构", title: "GraphRAG for Engineering Diagrams: ChatP&ID", meta: "Alimin & Schweidtmann · AIChE Journal", role: "把 P&ID 图结构带入可追溯问答" },
];

export default function Home() {
  const [activeStage, setActiveStage] = useState(stages[0].id);
  const [activeLens, setActiveLens] = useState(lenses[0].id);
  const stage = useMemo(() => stages.find((item) => item.id === activeStage) ?? stages[0], [activeStage]);
  const lens = useMemo(() => lenses.find((item) => item.id === activeLens) ?? lenses[0], [activeLens]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页顶部">
          <span className="brand-mark">PM</span>
          <span>过程多模态图谱</span>
        </a>
        <nav aria-label="主导航">
          <a href="#roadmap">发展路线</a>
          <a href="#information">信息视角</a>
          <a href="#technology">技术树</a>
          <a href="#papers">论文</a>
        </nav>
        <a className="header-cta" href="#roadmap">开始探索 <span aria-hidden="true">↘</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> PROCESS MULTIMODAL ATLAS · 1993—2026</p>
          <h1>从多源感知，<br />到<span>懂过程</span>、会验证、<br />能安全行动。</h1>
          <p className="hero-lead">用一条可追溯到论文的技术路线，理解时序、图纸、文本、机理与工程工具如何汇合为过程智能。</p>
          <div className="hero-actions">
            <a className="button primary" href="#roadmap">探索六阶段路线 <span>→</span></a>
            <a className="button secondary" href="#papers">浏览关键论文</a>
          </div>
          <dl className="hero-stats">
            <div><dt>46</dt><dd>本地核验论文</dd></div>
            <div><dt>6</dt><dd>历史阶段</dd></div>
            <div><dt>5</dt><dd>叙事专题</dd></div>
          </dl>
        </div>

        <div className="hero-system" aria-label="从真实过程到可信行动的信息流示意">
          <div className="system-topline"><span>PROCESS INFORMATION FLOW</span><span className="live-dot">LIVE MAP</span></div>
          <div className="plant-orbit">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="core"><span>真实过程</span><strong>X<sub>t</sub></strong><small>不可完全观测</small></div>
            <div className="signal signal-a"><i />DCS 时序</div>
            <div className="signal signal-b"><i />P&amp;ID 拓扑</div>
            <div className="signal signal-c"><i />SOP / 工单</div>
            <div className="signal signal-d"><i />机理 / 孪生</div>
          </div>
          <div className="system-chain">
            <div><span>01</span><strong>观测</strong><small>采样有损</small></div>
            <b>→</b>
            <div><span>02</span><strong>融合</strong><small>增量信息</small></div>
            <b>→</b>
            <div><span>03</span><strong>验证</strong><small>独立通道</small></div>
          </div>
          <p className="system-caption">多模态的价值不在于输入更多，而在于新信息能否在正确时间减少对状态、故障与风险的不确定性。</p>
        </div>
      </section>

      <section className="judgement-strip" aria-label="领域核心判断">
        <span>核心判断</span>
        <p>过程工业正在从<strong>“多传感器融合”</strong>进入<strong>“多模态过程认知”</strong>，但尚未进入“多模态自主控制”。</p>
        <small>更新于 2026.08</small>
      </section>

      <section className="section roadmap" id="roadmap">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> DEVELOPMENT ROADMAP</p><h2>六次信息瓶颈的突破</h2></div>
          <p>不是模型名称的堆叠，而是过程系统逐步从“看见变量”走向“理解结构并验证行动”。点击阶段查看它新增了什么信息，又引入了什么风险。</p>
        </div>

        <div className="stage-tabs" role="tablist" aria-label="历史阶段">
          {stages.map((item, index) => (
            <button
              key={item.id}
              className={item.id === activeStage ? "active" : ""}
              onClick={() => setActiveStage(item.id)}
              role="tab"
              aria-selected={item.id === activeStage}
              aria-controls="stage-panel"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.short}</strong>
              <small>{item.period}</small>
            </button>
          ))}
        </div>

        <article className={`stage-panel tone-${stage.tone}`} id="stage-panel" role="tabpanel">
          <div className="stage-main">
            <p className="stage-period">{stage.period}</p>
            <h3>{stage.title}</h3>
            <p className="stage-thesis">{stage.thesis}</p>
            <div className="stage-logic">
              <div><span>旧的信息瓶颈</span><p>{stage.bottleneck}</p></div>
              <div><span>新增能力</span><p>{stage.gain}</p></div>
              <div><span>新的失真风险</span><p>{stage.risk}</p></div>
            </div>
          </div>
          <aside>
            <p>代表工作</p>
            <ol>{stage.papers.map((paper) => <li key={paper}>{paper}</li>)}</ol>
            <a href="#papers">查看相关论文 <span>↗</span></a>
          </aside>
        </article>
      </section>

      <section className="section info-section" id="information">
        <div className="info-intro">
          <p className="eyebrow light"><span /> INFORMATION-THEORETIC LENS</p>
          <h2>信息增加，<br />不等于<span>理解增加。</span></h2>
          <p>一条可信的过程结论必须区分：来自现场的新观测、用于约束解释的工程先验，以及模型生成的候选说法。</p>
          <div className="formula-card">
            <small>新增模态的条件信息增益</small>
            <p>ΔI<sub>j</sub> = I(Y; M<sub>j</sub> | M<sub>1…j−1</sub>)</p>
            <span>只有在已有信息之外仍降低任务不确定性，新增模态才有不可替代的价值。</span>
          </div>
        </div>
        <div className="lens-panel">
          <div className="lens-tabs" role="tablist" aria-label="信息类型">
            {lenses.map((item) => (
              <button key={item.id} className={item.id === activeLens ? "active" : ""} onClick={() => setActiveLens(item.id)} role="tab" aria-selected={item.id === activeLens}>
                <span>{item.index}</span>{item.label}
              </button>
            ))}
          </div>
          <article className="lens-content" role="tabpanel">
            <span className="lens-index">{lens.index}</span>
            <p>{lens.label}</p>
            <h3>{lens.title}</h3>
            <div className="lens-divider" />
            <p className="lens-body">{lens.body}</p>
            <div className="lens-note"><span>边界</span>{lens.note}</div>
          </article>
          <div className="info-rule"><span>DATA PROCESSING INEQUALITY</span><p>模型可以压缩、关联和重组信息，<strong>不能凭空创造来自装置的新证据。</strong></p></div>
        </div>
      </section>

      <section className="section technology" id="technology">
        <div className="section-heading compact">
          <div><p className="eyebrow"><span /> TECHNOLOGY DEPENDENCY TREE</p><h2>过程智能的六层技术栈</h2></div>
          <p>通用多模态常以图像—语言为中心；过程工业自己的核心组合，是 Historian 时序 × P&amp;ID 结构 × 工程知识 × 可计算机理。</p>
        </div>
        <div className="branch-grid">
          {branches.map((branch) => (
            <article key={branch.n}>
              <div className="branch-number">{branch.n}</div>
              <h3>{branch.title}</h3>
              <p>{branch.desc}</p>
              <div>{branch.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <button aria-label={`查看${branch.title}分支`}>查看分支 <b>↗</b></button>
            </article>
          ))}
        </div>
      </section>

      <section className="section papers" id="papers">
        <div className="section-heading compact">
          <div><p className="eyebrow"><span /> EVIDENCE LIBRARY</p><h2>从母文献进入具体证据</h2></div>
          <p>每篇论文不仅回答“做了什么”，还记录它减少了什么不确定性、证据在哪个设置下成立，以及没有解决什么。</p>
        </div>
        <div className="paper-list">
          {featuredPapers.map((paper) => (
            <article key={paper.title}>
              <div className="paper-year">{paper.year}</div>
              <div className="paper-main"><span>{paper.kind}</span><h3>{paper.title}</h3><p>{paper.meta}</p></div>
              <p className="paper-role">{paper.role}</p>
              <button aria-label={`查看论文：${paper.title}`}>↗</button>
            </article>
          ))}
        </div>
        <div className="paper-footer"><p><strong>46</strong> 篇已核验本地全文 · 同行评审与预印本分开标注 · 直接证据与相邻技术分开呈现</p><button>进入完整论文库 <span>→</span></button></div>
      </section>

      <section className="closing">
        <p className="eyebrow light"><span /> THE NEXT QUESTION</p>
        <h2>不是模型还能看见什么，<br />而是它能否知道<strong>什么值得相信。</strong></h2>
        <p>沿着发展阶段、技术依赖和信息证据三条线，继续探索过程工业多模态的真实边界。</p>
        <a href="#roadmap">从 1993 年开始 <span>→</span></a>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark">PM</span><span>过程多模态图谱</span></div>
        <p>基于可追溯学术证据的过程工业多模态发展路线。</p>
        <span>2026 · OPEN RESEARCH ATLAS</span>
      </footer>
    </main>
  );
}
