export type ApplicationStage = {
  id: string;
  index: string;
  title: string;
  question: string;
  inputs: string[];
  tasks: string[];
  methods: string[];
  paperIds: string[];
  researchMaturity: number;
  industryMaturity: number;
  boundary: string;
};

export const applicationStages: ApplicationStage[] = [
  { id: "discovery", index: "01", title: "研发发现", question: "能否更快连接分子、材料、波谱与文献证据？", inputs: ["分子结构", "波谱", "文献", "实验记录"], tasks: ["信息抽取", "性质预测", "候选筛选"], methods: ["ChemVLM", "科学文献 MLLM", "跨模态检索"], paperIds: ["chemvlm-2025", "processfm-2025"], researchMaturity: 3, industryMaturity: 1, boundary: "可辅助检索和候选排序，不能替代实验复现、分析仪器与化学安全审查。" },
  { id: "design", index: "02", title: "工艺设计", question: "能否把需求转成可运行、可校核的流程模型？", inputs: ["需求文本", "物性", "设备库", "流程图"], tasks: ["流程生成", "模拟配置", "方案比较"], methods: ["Reactor FM", "Text-to-Simulation", "Simulator Agent"], paperIds: ["reactor-fm-2025", "text-simulation-2026", "processfm-2025"], researchMaturity: 3, industryMaturity: 2, boundary: "模拟器能够运行不等于设计正确，物性、边界、守恒和安全条件必须独立审查。" },
  { id: "operations", index: "03", title: "生产运行", question: "能否综合实时状态、操作事件与工程知识？", inputs: ["Historian", "报警", "SOP", "班组日志"], tasks: ["预测", "状态解释", "操作查询"], methods: ["TSFM", "Historian Copilot", "ProcessFM"], paperIds: ["timesfm-2024", "chronos-2024", "moment-2024", "processfm-2025"], researchMaturity: 3, industryMaturity: 2, boundary: "适合离线预测与辅助查询；没有独立验证时，不应把生成建议直接送入闭环控制。" },
  { id: "maintenance", index: "04", title: "运维诊断", question: "能否从发现异常进一步解释设备、路径与根因？", inputs: ["过程时序", "振动/频谱", "工单", "设备拓扑"], tasks: ["异常检测", "故障分类", "RCA"], methods: ["深度 FDD", "多源融合", "事件图"], paperIds: ["dbn-fdd-2017", "fusion-review-2013", "chatpid-2026"], researchMaturity: 4, industryMaturity: 2, boundary: "已知故障分类相对成熟；未知故障、跨装置迁移和因果根因仍需工程师复核。" },
  { id: "safety", index: "05", title: "过程安全", question: "能否生成有来源、有拓扑约束的危险分析？", inputs: ["P&ID", "HAZOP", "事故报告", "法规"], tasks: ["危险检索", "偏差分析", "草案生成"], methods: ["GraphRAG", "HAZOP Copilot", "Validator"], paperIds: ["hazopexpert-1996", "hazop-rag-2026", "chatpid-2026", "hazop-agent-2026", "safe-control-2026"], researchMaturity: 3, industryMaturity: 1, boundary: "可准备材料和草案；不能声称覆盖全部危险，也不能替代跨专业 HAZOP 团队签署。" },
  { id: "optimization", index: "06", title: "优化决策", question: "能否调用模拟器与优化器比较候选方案？", inputs: ["模型状态", "约束", "价格/碳", "模拟结果"], tasks: ["反事实", "优化", "多目标权衡"], methods: ["Digital Twin", "Optimization Agent", "Tool Use"], paperIds: ["dt-agent-2025", "text-simulation-2026"], researchMaturity: 3, industryMaturity: 2, boundary: "适合监督式方案比较；模型失配、约束遗漏和目标函数偏差必须显式暴露。" },
  { id: "control", index: "07", title: "监督控制", question: "能否在安全域内提出、检查并授权操作建议？", inputs: ["实时状态", "P&ID", "约束", "控制策略"], tasks: ["候选动作", "安全校核", "人工授权"], methods: ["Agent", "Validator", "MPC / DCS"], paperIds: ["safe-control-2026", "dt-agent-2025"], researchMaturity: 2, industryMaturity: 1, boundary: "不应绕过 BPCS/SIS、联锁、MOC 和人工授权；高频闭环不是当前 LLM Agent 的合理执行层。" },
];

export const benchmarkGroups = [
  { type: "连续化工过程", name: "Tennessee Eastman Process", role: "FDD 历史主轴与跨年代比较", reality: "机理仿真", modalities: "多变量动态时序、故障标签", tasks: "监测、检测、诊断", limitation: "故障设置固定，不包含真实维护、组织与长期漂移。", paperIds: ["tep-1993", "dbn-fdd-2017"] },
  { type: "批次过程", name: "发酵、聚合等公开批次数据", role: "Multiway / Multiblock 与批次轨迹", reality: "实验或工业节选", modalities: "批次 × 时间 × 变量、质量标签", tasks: "终点质量、批次异常", limitation: "批次长度、阶段对齐和工况变化会形成捷径。", paperIds: ["multiway-pls-1995"] },
  { type: "通用时序", name: "TSFM 多领域预测集合", role: "零样本预训练与迁移比较", reality: "公开数据集合", modalities: "单/多变量时序", tasks: "预测、分类、插补、异常", limitation: "跨数据集性能不等于连续过程理解或根因解释。", paperIds: ["timesfm-2024", "chronos-2024", "moment-2024", "time-llm-2024"] },
  { type: "工程图纸", name: "公开 P&ID / DEXPI 示例", role: "图像解析、图重建与拓扑问答", reality: "公开工程示例", modalities: "图像、矢量对象、图、文本", tasks: "检测、图重建、GraphRAG", limitation: "规模小、符号与标准分布有限，智能图纸不等同遗留扫描图。", paperIds: ["pid-digitization-2020", "talking-pids-2025", "pid-process-graphs-2026", "chatpid-2026"] },
  { type: "安全知识", name: "HAZOP、事故报告与法规文本", role: "危险检索、生成、因果与一致性评测", reality: "真实记录与专家知识", modalities: "表格、文本、P&ID", tasks: "检索、偏差分析、草案", limitation: "数据保密、标注主观、低频高后果场景遗漏成本极高。", paperIds: ["hazopexpert-1996", "exphazop-2009", "hazop-rag-2026", "hazop-agent-2026", "safe-control-2026"] },
  { type: "流程模拟", name: "流程模拟器与数字孪生任务", role: "工具调用、收敛、反事实与方案验证", reality: "机理模型 / 数字孪生", modalities: "文本规格、模型、运行状态", tasks: "建模、求解、优化、故障处置", limitation: "收敛不等于正确；结果受物性、边界和模型失配限制。", paperIds: ["text-simulation-2026", "dt-agent-2025"] },
];

export const evaluationRequirements = [
  { name: "单模态与组合消融", minimum: "报告每种模态及关键组合，并控制容量与数据", prevents: "把更大模型的收益误判为融合收益" },
  { name: "缺失模态", minimum: "随机缺失、连续掉线和结构化缺失", prevents: "只在所有传感器完好时成立" },
  { name: "时间错位", minimum: "注入可控延迟、漂移和采样率变化", prevents: "把未来信息或错误事件对齐当作能力" },
  { name: "冲突模态", minimum: "注入漂移、异常值、错误文档和共同原因失效", prevents: "默认所有信息源永远一致可信" },
  { name: "校准与拒答", minimum: "ECE/Brier、风险—覆盖曲线或等价指标", prevents: "只看准确率而忽略错误置信" },
  { name: "跨域外推", minimum: "跨工况、设备、时间、装置或工厂", prevents: "把同分布 benchmark 写成工业泛化" },
  { name: "决策效用", minimum: "误报、漏报、提前量、操作成本与风险后果", prevents: "信息增加但工程决策反而变差" },
];
