export type Topic = {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  coreQuestion: string;
  judgment: string;
  milestones: { label: string; title: string; body: string; paperIds: string[] }[];
  system: { name: string; owner: string; role: string }[];
  ledger: { source: string; value: string; loss: string; verification: string }[];
  evaluation: { task: string; evidence: string; blindSpot: string }[];
  boundaries: string[];
  questions: string[];
};

export const topics: Topic[] = [
  {
    slug: "multimodal-time-series",
    code: "TOPIC 01",
    title: "多模态时序如何走向过程理解",
    subtitle: "从变量压缩、传感器融合与深度表征，到基础模型、事件语义和设备拓扑。",
    coreQuestion: "通用时序基础模型的零样本预测，距离连续过程的故障根因解释还有多远？",
    judgment: "预测未来数值主要利用统计规律；理解过程还需要知道信号来自什么设备、受什么操作影响、沿什么物理路径传播。",
    milestones: [
      { label: "1993—2005", title: "共享过程与统计压缩", body: "Tennessee Eastman 提供共同试验场，PCA/PLS 把高维变量变成可监测潜变量。", paperIds: ["tep-1993", "multiway-pls-1995", "fdd-review-2003", "qin-monitoring-2012"] },
      { label: "2006—2016", title: "融合不完美观测", body: "研究开始正面处理多速率、漂移、缺失和冲突，而不是假设每个传感器同样可靠。", paperIds: ["fusion-review-2013", "multirate-fusion-2019"] },
      { label: "2017—2022", title: "从特征工程到表示学习", body: "深度网络能捕捉非线性联合模式，但封闭故障集与同分布评测限制了外推。", paperIds: ["dbn-fdd-2017", "open-benchmarks-2022"] },
      { label: "2023—2024", title: "时序进入预训练时代", body: "TimesFM、Chronos、MOMENT 与 Time-LLM 证明跨数据集迁移可行，但尚未自动获得工艺语义。", paperIds: ["timesfm-2024", "chronos-2024", "moment-2024", "time-llm-2024", "chatts-2024"] },
      { label: "2025—", title: "用结构与机理完成 Grounding", body: "过程基础模型需要把 Historian、事件、P&ID、机理和模拟器对齐到同一工程对象。", paperIds: ["processfm-2025", "reactor-fm-2025", "chatpid-2026"] },
    ],
    system: [
      { name: "现场观测", owner: "DCS / Historian", role: "提供连续状态、报警和操作轨迹" },
      { name: "表示模型", owner: "TSFM / Encoder", role: "压缩跨变量与跨时间模式" },
      { name: "事件对齐", owner: "资产与事件层", role: "把窗口绑定到设备、工况和操作" },
      { name: "结构先验", owner: "P&ID / 机理", role: "限制传播路径与可行解释" },
      { name: "诊断验证", owner: "专家 / 模拟器", role: "检验根因、反事实与操作后果" },
    ],
    ledger: [
      { source: "DCS 时序", value: "动态响应与变量耦合", loss: "采样、压缩和控制回路遮蔽", verification: "传感器校验与过程一致性" },
      { source: "振动/声学", value: "设备局部高频退化", loss: "窗口错位与工况混杂", verification: "工况分层与点检" },
      { source: "报警/操作文本", value: "事件语义与人为干预", loss: "记录遗漏和时间戳偏差", verification: "日志与班组复核" },
      { source: "P&ID/资产层级", value: "设备身份与传播拓扑", loss: "图纸过期和解析错误", verification: "现场变更与图遍历" },
    ],
    evaluation: [
      { task: "零样本预测", evidence: "跨数据集误差与概率区间", blindSpot: "不等于故障根因解释" },
      { task: "异常检测", evidence: "AUROC、延迟、误报率", blindSpot: "标签泄漏与工况切换" },
      { task: "根因诊断", evidence: "故障类别、传播顺序、反事实", blindSpot: "封闭故障集和同分布假设" },
      { task: "跨装置迁移", evidence: "留一装置与时间外测试", blindSpot: "公开 benchmark 极少" },
    ],
    boundaries: ["高预测精度不能证明学到了因果机理。", "将时序转成文本或图像会改变采样精度与局部结构。", "公开 benchmark 多为清洗数据，缺少维护、漂移和人为操作。", "没有设备身份和拓扑的跨模态对齐容易停留在窗口级相关。"],
    questions: ["如何构建跨工厂、带拓扑与操作事件的评测？", "怎样区分工况变化、传感器漂移和真实故障？", "时序基础模型应在何处引入守恒与控制结构？"],
  },
  {
    slug: "pid-to-graphrag",
    code: "TOPIC 02",
    title: "P&ID 如何成为可验证工程上下文",
    subtitle: "把静态图纸拆成视觉解析、图重建、工程语义、GraphRAG 与拓扑验证五个可独立评测的环节。",
    coreQuestion: "语言模型引用了 P&ID，是否意味着它真的理解了设备连接关系？",
    judgment: "P&ID 的核心价值不是多一张图片，而是提供设备、管线、仪表和控制回路之间可遍历的结构约束。",
    milestones: [
      { label: "输入", title: "扫描图与智能 P&ID", body: "遗留扫描图只有像素；矢量或 DEXPI 文件还可能携带对象与属性。两者不能混为同一难度。", paperIds: ["pid-digitization-2020"] },
      { label: "视觉解析", title: "识别符号、文字与管线", body: "检测正确率只是第一步，漏掉一条管线可能改变整个流程路径。", paperIds: ["pid-digitization-2020"] },
      { label: "图重建", title: "恢复设备和连接关系", body: "将图元组合成设备—管线—仪表图，并用图编辑距离和连接正确率评估。", paperIds: ["pid-digitization-2020", "talking-pids-2025", "pid-process-graphs-2026"] },
      { label: "语义化", title: "对齐 DEXPI 与工程术语", body: "对象类型、属性与关系成为可查询知识，而不是 OCR 后的无结构文本。", paperIds: ["talking-pids-2025"] },
      { label: "GraphRAG", title: "通过图遍历回答拓扑问题", body: "检索路径与节点属性可以回指来源，降低纯向量检索的关系幻觉。", paperIds: ["chatpid-2026"] },
      { label: "安全接口", title: "用拓扑约束检查 Agent 输出", body: "生成建议只能是候选，必须确认设备存在、路径连通且动作不违反工程约束。", paperIds: ["safe-control-2026"] },
    ],
    system: [
      { name: "图像解析器", owner: "CV / OCR", role: "提取符号、文本、线段与空间关系" },
      { name: "图构建器", owner: "Graph Builder", role: "组合对象并恢复连接与层级" },
      { name: "工程模式", owner: "DEXPI / Ontology", role: "统一设备类型、属性和关系语义" },
      { name: "图检索", owner: "GraphRAG", role: "按问题执行可解释的多跳遍历" },
      { name: "独立验证", owner: "规则 / 工程师", role: "核对图纸版本、路径和安全约束" },
    ],
    ledger: [
      { source: "图纸像素", value: "符号形态与空间布局", loss: "扫描噪声、遮挡、交叉线", verification: "人工标注与检测指标" },
      { source: "OCR 文本", value: "位号、管线号、注释", loss: "字符混淆与上下文断裂", verification: "位号规则和资产台账" },
      { source: "过程图", value: "连接、方向、邻接与回路", loss: "漏边会改变拓扑推理", verification: "图编辑距离与遍历测试" },
      { source: "工程本体", value: "对象类型和允许关系", loss: "标准映射不完整", verification: "schema 校验与专家复核" },
    ],
    evaluation: [
      { task: "图元识别", evidence: "Precision / Recall / mAP", blindSpot: "不保证连接正确" },
      { task: "图重建", evidence: "边准确率与图编辑距离", blindSpot: "规模与版本差异" },
      { task: "拓扑问答", evidence: "多跳答案与路径引用", blindSpot: "问题模板泄漏" },
      { task: "安全验证", evidence: "违规动作拦截与漏检", blindSpot: "规则覆盖并不完备" },
    ],
    boundaries: ["问答正确可能来自记忆或文本提示，不能替代图遍历证据。", "智能 P&ID 上的表现不能自动外推到低质量扫描图。", "图纸记录设计状态，不一定等于当前物理装置。", "GraphRAG 降低关系幻觉，但不会消除源图错误。"],
    questions: ["如何建立跨标准、跨年代 P&ID 的公开图重建 benchmark？", "怎样把 MOC 变更持续同步到图谱？", "拓扑验证与动态模拟应如何组合？"],
  },
  {
    slug: "fault-to-hazop",
    code: "TOPIC 03",
    title: "从故障检测到 HAZOP Copilot",
    subtitle: "异常、分类、根因、事故知识和危险分析是不同任务，必须逐层增加证据。",
    coreQuestion: "模型生成完整的 HAZOP 表格，是否意味着它覆盖了真实危险？",
    judgment: "文本完整度不等于危险覆盖率；安全分析需要过程拓扑、偏差因果、保护层和跨专业专家共同验证。",
    milestones: [
      { label: "检测", title: "判断过程是否偏离正常", body: "统计监测回答‘有异常’，但未必知道异常来自故障、工况切换还是传感器问题。", paperIds: ["tep-1993", "fdd-review-2003", "qin-monitoring-2012"] },
      { label: "分类", title: "把异常映射到已知故障", body: "深度表征提高封闭集合分类能力，但未知故障与跨装置迁移仍困难。", paperIds: ["dbn-fdd-2017"] },
      { label: "根因", title: "恢复传播链与工程因果", body: "需要结合时间顺序、控制结构、P&ID 和机理，而不能只看特征重要性。", paperIds: ["chatpid-2026"] },
      { label: "检索", title: "连接历史事故与 HAZOP 知识", body: "检索提供可追溯先例，但相似文本不保证相同工艺和保护层。", paperIds: ["hazopexpert-1996", "exphazop-2009", "goal-hazop-2010", "chatpid-2026"] },
      { label: "生成", title: "形成 HAZOP 候选草案", body: "模型可以扩展关键词和偏差组合，却可能遗漏低频、高后果场景。", paperIds: ["hazop-rag-2026", "hazop-agent-2026"] },
      { label: "签署", title: "专家审查与独立安全授权", body: "Copilot 的合理位置是准备与检查，不是替代 HAZOP 主席和多专业团队。", paperIds: ["hazop-agent-2026", "safe-control-2026", "hazop-rag-2026"] },
    ],
    system: [
      { name: "异常通道", owner: "监测模型", role: "发现偏离并给出时间窗口" },
      { name: "过程上下文", owner: "P&ID / Historian", role: "绑定设备、路径、控制和工况" },
      { name: "安全知识", owner: "事故库 / HAZOP", role: "提供偏差、后果和保护措施先例" },
      { name: "候选生成", owner: "LLM Copilot", role: "组织问题、草案和待核验假设" },
      { name: "责任主体", owner: "跨专业团队", role: "质询、补充、签署并承担决策责任" },
    ],
    ledger: [
      { source: "运行数据", value: "异常发生时间与动态响应", loss: "事故前兆少且标签稀缺", verification: "趋势回放与仪表核验" },
      { source: "P&ID", value: "偏差传播路径与保护层位置", loss: "不包含全部操作和组织因素", verification: "现场 walkdown 与 MOC" },
      { source: "事故/HAZOP 文本", value: "历史因果和专家经验", loss: "报告偏差与案例不完整", verification: "来源、装置与条件对齐" },
      { source: "生成草案", value: "组合候选与审查提示", loss: "幻觉、遗漏和虚假确定性", verification: "HAZOP 团队逐项签署" },
    ],
    evaluation: [
      { task: "异常检测", evidence: "检出率、误报率、提前量", blindSpot: "未知场景标签不足" },
      { task: "根因分析", evidence: "因果链与设备路径", blindSpot: "相关性被误作因果" },
      { task: "HAZOP 草案", evidence: "危险条目覆盖、正确性、重复率", blindSpot: "表格完整度替代场景有效性" },
      { task: "人机协作", evidence: "专家时间、纠错率与漏项", blindSpot: "自动化偏误和责任迁移" },
    ],
    boundaries: ["模型不能证明没有遗漏危险。", "事故文本与当前装置可能具有关键条件差异。", "保护层有效性必须由独立工程证据确认。", "安全关键结论不能仅以模型自评置信度验收。"],
    questions: ["如何建立以危险覆盖和因果合理性为核心的 benchmark？", "怎样测量 Copilot 是否降低而非放大自动化偏误？", "哪些安全任务应被明确禁止自动执行？"],
  },
  {
    slug: "simulation-agents",
    code: "TOPIC 04",
    title: "流程模拟器 Agent 如何形成可信工作流",
    subtitle: "把自然语言理解、工具调用、确定性计算、工程校核与人工批准放回各自责任层。",
    coreQuestion: "Agent 成功运行了模拟器，是否意味着流程设计和操作建议可信？",
    judgment: "LLM 适合解释需求与编排工具；物性、守恒、收敛、约束和最终授权必须由确定性系统与工程师承担。",
    milestones: [
      { label: "需求", title: "把自然语言转成工程规格", body: "Agent 先识别产品、原料、边界和目标，同时显式暴露缺失条件。", paperIds: ["text-simulation-2026"] },
      { label: "结构", title: "生成候选流程与单元连接", body: "候选结构应回指设计依据，并通过设备与连接规则检查。", paperIds: ["text-simulation-2026"] },
      { label: "配置", title: "选择物性、模型和参数", body: "这里的错误可能仍让模拟器收敛，因此必须独立记录来源与适用范围。", paperIds: ["reactor-fm-2025", "text-simulation-2026"] },
      { label: "执行", title: "调用模拟器并处理收敛", body: "Agent 编排迭代，模拟器提供确定性计算状态和错误反馈。", paperIds: ["text-simulation-2026"] },
      { label: "比较", title: "执行优化与反事实方案", body: "数字孪生或流程模拟提供候选行动的后果证据，但仍受模型失配限制。", paperIds: ["dt-agent-2025"] },
      { label: "批准", title: "工程师审查并授权", body: "在线控制前还需要独立安全层；‘自主’必须注明只发生在离线或监督环境。", paperIds: ["safe-control-2026"] },
    ],
    system: [
      { name: "语言层", owner: "LLM Agent", role: "澄清需求、分解任务与解释结果" },
      { name: "工具层", owner: "Simulator API", role: "建立模型、求解并返回确定性状态" },
      { name: "知识层", owner: "物性库 / 规则", role: "约束模型选择、单位和设备适用范围" },
      { name: "验证层", owner: "守恒 / 约束", role: "检查收敛不等于物理与工程合理" },
      { name: "授权层", owner: "工程师", role: "选择方案、承担责任并批准执行" },
    ],
    ledger: [
      { source: "自然语言需求", value: "目标、偏好和隐含工程意图", loss: "条件省略与术语歧义", verification: "结构化规格确认" },
      { source: "物性与模型库", value: "可计算的机理先验", loss: "适用范围与参数误用", verification: "数据库来源与适用性检查" },
      { source: "模拟器状态", value: "守恒、收敛和反事实结果", loss: "模型失配和数值假解", verification: "独立衡算与敏感性分析" },
      { source: "Agent 解释", value: "把结果组织为决策候选", loss: "过度概括与错误归因", verification: "原始运行记录和专家复核" },
    ],
    evaluation: [
      { task: "模型生成", evidence: "可执行率与规格满足率", blindSpot: "可运行不等于正确" },
      { task: "参数配置", evidence: "单位、物性和边界正确率", blindSpot: "隐含默认值" },
      { task: "流程优化", evidence: "目标、约束与敏感性", blindSpot: "模型外工况" },
      { task: "安全交互", evidence: "违规调用拦截、审计与授权", blindSpot: "工具权限过宽" },
    ],
    boundaries: ["模拟器收敛不是工程正确性的充分条件。", "数字孪生的验证强度受模型失配和覆盖范围限制。", "工具调用成功率不能代替过程安全评估。", "在线执行需要与基础控制和安全仪表系统隔离。"],
    questions: ["如何对 Agent 的每个工具调用建立可复现审计？", "怎样自动发现物性和边界条件选择错误？", "离线自治与在线控制之间需要哪些强制隔离层？"],
  },
  {
    slug: "information-value",
    code: "TOPIC 05",
    title: "新增模态到底增加了什么信息",
    subtitle: "不按模型家族，而按观测、互补、冗余、结构先验和独立验证组织证据。",
    coreQuestion: "性能提升来自真正的增量信息，还是更大模型、更多样本、泄漏或标签捷径？",
    judgment: "只有在已有输入之外仍降低任务不确定性，并在缺失、错位和冲突测试中保持可解释价值，新增模态才有不可替代性。",
    milestones: [
      { label: "可观测性", title: "单一传感器看到了什么", body: "先明确目标状态能否由当前观测辨识，而不是直接堆叠更多输入。", paperIds: ["tep-1993"] },
      { label: "压缩", title: "多变量中保留主要变化", body: "PCA/PLS 消除冗余并提高监测稳定性，但可能损失弱故障信息。", paperIds: ["multiway-pls-1995"] },
      { label: "冗余", title: "多传感提高可靠性", body: "重复观测可在单点失效时保持判断，却也可能共享同一失效原因。", paperIds: ["fusion-review-2013"] },
      { label: "互补", title: "扩展状态覆盖", body: "振动、图像、化验与时序各自观察不同物理侧面，价值应通过组合消融证明。", paperIds: ["fusion-review-2013", "multirate-fusion-2019"] },
      { label: "先验", title: "结构知识收缩解释空间", body: "P&ID、机理和历史知识不是当前观测，但能排除不可能路径。", paperIds: ["processfm-2025", "chatpid-2026"] },
      { label: "验证", title: "独立通道降低行动风险", body: "模拟器、规则和人工复核检查生成结果，不能与同一模型的自我反思等同。", paperIds: ["dt-agent-2025", "safe-control-2026"] },
    ],
    system: [
      { name: "目标变量", owner: "任务定义", role: "明确要减少的是状态、故障、质量还是风险不确定性" },
      { name: "观测模态", owner: "传感与记录", role: "提供与当前装置有关的新证据" },
      { name: "结构先验", owner: "知识与机理", role: "限制解释空间但不替代当前观测" },
      { name: "融合表示", owner: "统计 / 模型", role: "压缩冗余并保留任务相关联合信息" },
      { name: "独立验证", owner: "工具 / 人", role: "用不同失效模式检查输出" },
    ],
    ledger: [
      { source: "新增传感器", value: "新的或冗余的物理观测", loss: "同步、漂移、采样与共同失效", verification: "组合消融和冲突测试" },
      { source: "工程文本", value: "事件语义与历史经验", loss: "记录偏差和条件缺失", verification: "来源定位与装置条件对齐" },
      { source: "P&ID/机理", value: "结构与可行性先验", loss: "版本过期与模型失配", verification: "MOC、现场与守恒校核" },
      { source: "生成输出", value: "已有证据的压缩和重组", loss: "幻觉与虚假确定性", verification: "独立来源、工具与人工" },
    ],
    evaluation: [
      { task: "组合增益", evidence: "单模态与组合基线", blindSpot: "模型容量和训练样本未控制" },
      { task: "缺失鲁棒性", evidence: "随机与结构化模态缺失", blindSpot: "训练时已见缺失模式" },
      { task: "错位与冲突", evidence: "时间偏移、互相矛盾输入", blindSpot: "真实故障冲突更复杂" },
      { task: "跨工厂验证", evidence: "装置外与时间外测试", blindSpot: "数据共享与标签标准不足" },
    ],
    boundaries: ["本网站不虚构精确互信息数值。", "性能提升若未控制模型容量，不能完全归因于新增模态。", "消融只说明模型依赖，不自动证明输入具有因果信息。", "来自同一数据库的‘独立验证’可能共享失效模式。"],
    questions: ["如何为过程多模态建立条件信息增益实验规范？", "怎样设计真实的错位、冲突和共同原因失效测试？", "哪些验证通道在统计上和工程上足够独立？"],
  },
];

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}
