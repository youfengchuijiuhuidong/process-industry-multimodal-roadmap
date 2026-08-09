# 过程工业多模态智能：从多源数据融合到过程基础模型与工业智能体的全景综述

## 研究范围与核心判断

本文把“过程工业多模态”限定在化工、石化、炼化、冶金、矿物加工、制药、能源、造纸、水处理等以**连续或批次物理化学过程**为核心的工业场景，而不是泛指整个智能制造。检索与梳理重点覆盖 2024 年以来、截至 **2026 年 8 月**公开的过程工业基础模型、LLM in Process Systems Engineering（PSE）、工业 Foundation Model、工业 Agent、多模态时间序列、故障诊断、P&ID/GraphRAG、流程模拟和工业厂商公开产品资料，并以 2025 年的 ProcessFM Perspective、2026 年 PSE-LLM 综述、工业 Foundation Model 系统综述以及工业 Agent 系统综述作为总体参照。citeturn8view0turn0search1turn0search2turn7view0

先给出本文最重要的结论：

> **截至 2026 年，过程工业正在从“多传感器融合”进入“多模态过程认知”阶段，但尚未进入“多模态自主控制”阶段。**

真正发生变化的并不是把摄像头、振动和文本简单拼在一起，而是 AI 系统开始尝试同时理解：

**过程时序 → 现场感知 → 工程图纸 → 工艺拓扑 → 操作文本 → 历史事件 → 物理机理 → 流程模拟器 → 控制与优化工具。**

ProcessFM 已经明确提出面向过程工业的基础模型框架，并将传感信息、工业知识以及物理化学机理纳入统一的工业基础模型设想；另一方面，最新 PSE 文献开始出现 P&ID GraphRAG、LLM 驱动流程模拟、数字孪生验证以及多 Agent 流程设计，这说明研究重心正在由“模型回答问题”向“模型理解装置并调用工程工具”迁移。citeturn8view0turn8view5turn5search6turn8view4

不过有一个非常重要、也很容易被宣传材料掩盖的事实：**当前文献里的“industrial multimodal”并不等于“process-industry multimodal”。** 2026 年前沿的 TS-MLLM 和 VLT 等模型主要在航空发动机、轴承、电池等 PHM 数据上验证，VLT 的实验数据包括 C-MAPSS、XJTU battery 和 CWRU bearing；因此它们证明的是“工业时序—频谱—文本联合建模具有潜力”，而不能直接等同于“已经解决大型化工连续过程的多模态建模”。这是本文在梳理文献后认为必须首先澄清的一点。citeturn9academia0turn8view2

换句话说，过程工业现在同时存在三条彼此相关、但成熟度差异很大的研究线：

| 路线 | 本质 | 当前判断 |
|---|---|---|
| 多源工业数据融合 | 多传感器、频谱、图像联合学习 | 已较成熟 |
| 多模态基础模型 | 时序/信号 + 图像 + 文本统一表征 | 快速发展中的研究前沿 |
| 多模态工业智能体 | 数据 + 工程知识 + 模拟器 + 优化器 + 人 | 最可能形成下一代工业系统，但仍主要处于原型阶段 |

后一条尤其重要。2026 年一项按照 PRISMA 2020 方法筛查 **2,341 篇文献、最终系统分析 88 个工业 Foundation-Model Agent 系统**的研究发现，75.0% 仍处于 TRL 4–6，只有 9.1% 给出了 TRL 7–9 的部署导向证据。这意味着，**“工业 Agent 已出现”是事实，“自主智能工厂已经成熟”则不是事实。** citeturn7view0turn7view1


## 过程工业究竟有哪些“模态”

我认为目前很多文献最大的概念问题，是把所有异构信息都叫“模态”。严格来说，应当把过程工业智能系统拆成三个层次：**观测模态、语义结构模态、机理与工具层**。这样比简单说“文字+图片+时序”更符合过程工业本身的结构。

### 观测模态：装置正在发生什么

第一类是最传统、也是最重要的**连续多变量时序**：

\[
X(t)=
[T(t),P(t),F(t),L(t),C(t),I(t),V(t),\ldots]
\]

其中可以包括温度、压力、流量、液位、组分、电流、电压、阀位、转速、振动等变量。过程工业的困难不只是时间序列本身，而是这些变量通常同时具有强耦合、多时间尺度、滞后、非平稳、工况切换和闭环反馈等特性。时间序列基础模型近年来已经形成一个独立研究方向，现有综述通常从 patch/raw-sequence、单变量/多变量、确定性/概率预测、训练目标以及模型尺度等角度对 Time-Series Foundation Models 进行分类。citeturn4academia27turn6search7

第二类是**高频信号与频谱**。设备振动、声学、声发射、电流信号和部分谱学信号，与普通 DCS 秒级趋势完全不同。正因如此，最新工业多模态模型通常不直接把所有信号“文本化”，而是同时处理时域信号与 FFT/STFT 等频域表征。TS-MLLM 联合建模 temporal signals、frequency-domain images 和 textual domain knowledge；VLT 更进一步把频谱视为连接连续时序与离散语言语义的“视觉桥梁”。citeturn9academia0turn9academia1

第三类是**工业视觉与视频**，包括可见光、红外、热像、火焰、泄漏 plume、腐蚀、料面、泡沫、炉况、仪表读数以及检维修照片等。更一般的多模态时序研究已经将 time series 与 image、text、audio、graph、table 等多种表示视为可联合建模对象，而不是只能把数值序列直接送进 Transformer。citeturn6search8turn6search19

### 语义与结构模态：装置“意味着什么”

过程工业真正区别于普通 IoT 的地方，其实在这一层。

首先是**文本知识**：SOP、操作规程、开停车方案、报警记录、交接班记录、设备手册、检修工单、异常事件报告、HAZOP、MOC 文件和历史经验。这类信息过去长期与实时过程数据分离，而 LLM/RAG 恰好擅长把非结构化知识重新带入运行决策。PSE 综述特别指出，LLM 在故障场景中的真正优势之一，是关联 numerical anomalies、maintenance notes、alarm logs 和 operating procedures，而不是取代传统异常检测算法本身。citeturn7view3

更关键的是**工程结构信息**：PFD、P&ID、设备—管线—阀门—仪表关系、控制回路、物流方向和资产层级。

例如两个 tag：

> TI-101 上升  
> PI-204 上升

本身只是两条趋势。

一旦知道：

> TI-101 → R-101 → E-102 → V-204 → PI-204

问题就从“相关性”变成了“过程路径上的因果假设”。

这正是为什么 P&ID/Knowledge Graph 是过程工业多模态里非常关键、却长期被普通视觉语言研究低估的一支。2026 年发表在 *AIChE Journal* 的 ChatP&ID 将 DEXPI 编码的 P&ID 转换为知识图谱，再让 LLM 通过 GraphRAG 查询；论文报告，与直接将原始图片输入模型相比，图结构表示的回答准确率提高 18%，而相较于直接读取 smart P&ID 文件，token 成本减少 85%，最佳 ContextRAG 设置取得 91% 的准确率。citeturn8view5

这个结果揭示了一个很重要的规律：

> **对于工程图纸，“让 VLM 看图”未必是最终路线；“把图纸转成机器可计算的工程图结构，再让 LLM 推理”可能更加可靠。**

### 机理和模拟器并不是普通“模态”

这里我想对 ProcessFM 中比较宽泛的 multimodal 概念再做一步区分。

质量守恒、能量守恒、热力学、反应动力学、传递过程模型、CFD、Aspen Plus、gPROMS、MPC 和数字孪生，严格说不应与“照片”“文本”“时序”放在同一层，因为它们不是纯观察信息，而是**约束、可计算世界模型和可执行工具**。ProcessFM 强调物理化学机制的重要性，而 PSE Agent 文献进一步表明，专业工具调用正在成为工业大模型架构的核心组成部分。citeturn8view0turn5search4

因此，我认为过程工业最终的多模态系统更准确的表达应该是：

\[
\textbf{Multimodal Perception}
+
\textbf{Structured Engineering Knowledge}
+
\textbf{Physics}
+
\textbf{Tools}
\]

而不是：

\[
\text{Image}+\text{Text}+\text{Sensor}
\]

这也是过程工业未来很可能不会简单复制 GPT-4o、Gemini 一类消费级多模态模型路线的根本原因。


## 技术路线正在怎样演化

如果把过去十余年的发展放在同一张图里，我认为可以概括为六代技术范式。

### 从特征级融合走向统一表示

最早的工业多模态本质上是经典 feature fusion：

\[
z=f(x_{vibration},x_{audio},x_{image},x_{temperature})
\]

随后通过 early fusion、late fusion、attention 或 ensemble 完成分类、预测、故障诊断。这一范式仍然非常有价值，而且在有明确设备、固定任务和充足标签时，往往比大模型更经济。现代工业 Foundation Model 并没有证明传统模型已经失效；工业 Agent 系统综述反而显示，传统的 optimization/rule-based agent 与 FM-based agent 更可能长期共存。citeturn0search3

### 时序基础模型开始替代“每个装置训练一个模型”

Foundation Model 范式进入工业后的第一个明显变化，是试图让一个模型学到跨设备、跨数据集甚至跨领域的通用 temporal representation。现有 TSFM 已经探索 zero-shot/few-shot forecasting、classification、anomaly detection 等任务；例如 TimeFound 使用大规模真实和合成时间序列训练 200M/710M 参数模型，目标就是对未见数据集执行 zero-shot forecasting。citeturn4academia28

但过程工业不能直接从“跨领域时序预测有效”推导出“跨装置过程机理已经学会”。最新理论研究本身也指出，time-series foundation model 的跨领域迁移为什么能够成立仍是值得解释的问题，因为来自不同 dynamical systems 的数据并没有语言中那样显然共享的语义结构。citeturn4academia29

因此对于过程工业，更合理的研究问题并不是：

> 能不能造一个更大的 TSFM？

而是：

> **通用 temporal prior 与具体装置的工艺结构、控制结构和物理机制应该怎样结合？**

### 时序开始真正进入 MLLM

这是 2025–2026 年最值得重视的突破。

LLM 原本天然处理离散 token，而工业数据通常是连续数值。过去已经形成五类常见连接方法：直接 textual prompting、数值量化/tokenization、representation alignment、把时间序列绘制成视觉表示，以及通过工具让 LLM 间接分析时序。citeturn6search3turn6search7

ChatTS 是一个很有代表性的中间阶段。它把 multivariate time series 作为一种与图像类似的独立 modality，并利用合成 time-series/text QA 数据进行 alignment；作者报告其在设计的 alignment 和 reasoning benchmark 上相较所比较方法取得明显提升。citeturn9academia2

2026 年的 TS-MLLM 则明确建立：

\[
\text{Temporal signal}
+
\text{Frequency image}
+
\text{Text knowledge}
\rightarrow
\text{Unified representation}
\]

其中 temporal branch 捕获长程时间动态，Spectrum-aware Vision-Language Model Adaptation 学习频域视觉与语义信息，再由 temporal-centric multimodal attention 以时序特征为 query 主动检索视觉和文本信息。citeturn9academia0

随后 VLT 又进一步形成：

\[
\text{Time}
\leftrightarrow
\text{Frequency/Vision}
\leftrightarrow
\text{Language}
\]

并增加 Time-aware Mixture-of-Experts、frequency-text joint learner，以及用于缓解跨模态优化冲突的 gradient alignment。作者在 few-shot、noise 和 missing-modality 场景下报告了更好的鲁棒性和泛化能力，但论文自己也明确承认，当前仍主要聚焦数值预测和分类，真正的 time-series-to-text diagnostic reasoning 尚未充分解决。citeturn9academia1turn8view2

这一点非常关键。今天很多论文已经能够做到：

> signal → fault category

但真正的过程工业多模态应该做到：

> signal + process context + topology + history  
> → **fault hypothesis + evidence + causal path + action recommendation**

二者不是同一难度等级。

### 故障诊断正在从分类问题变成语义推理问题

这是目前最明显的应用突破口。

FaultGPT 直接从 vibration signal 构造时频图，再让 vision-language model 输出 fault diagnosis QA/report，而不是只给一个分类标签；DiagLLM、FD-LLM 等工作则继续探索振动、频谱和文字知识之间的语义对齐。citeturn1search10turn1search2turn1search12

VisualTimeAnomaly 进一步系统测试了一个很有意思的问题：是否可以直接把时间序列画成图，再让通用 MLLM 做 anomaly detection。其 benchmark 包含约 12.4k 个 time-series images，并覆盖单变量、多变量和 irregular time series。结果显示 MLLM 对 range-wise 和 variate-wise anomaly 的表现好于 point anomaly，而且对部分缺失数据具有一定鲁棒性。citeturn9academia3

但是对于真正的化工过程，最值得关注的并不是 bearing benchmark 的准确率。

PSE 综述提出了一个更现实的定位：传统 PCA、contribution plot 或专业 FDD 模型继续负责高速检测，LLM 则负责**解释检测结果、关联历史事件、搜索维护记录和操作规程、形成下一步排查建议**。作者明确认为，fault diagnosis 可能是 LLM 在 PSE 中最清晰的价值场景之一。citeturn7view3

因此未来的最佳系统很可能不是：

\[
LLM \rightarrow anomaly
\]

而是：

\[
\text{Dedicated detector}
\rightarrow
\text{LLM/MLLM}
\rightarrow
\text{Contextual diagnosis}
\]

这实际上体现了过程工业 AI 一个反复出现的规律：

> **Foundation Model 的价值更多来自“连接原本分裂的信息”，而不一定来自替代每一个专用算法。**

### P&ID 正从“图片”变成 AI 的过程世界模型

过程工业里的另一个重要前沿，是从 document RAG 走向 **GraphRAG**。

普通 RAG 可以回答：

> “泵 P-101 的检维修要求是什么？”

但涉及：

> “P-101 停机以后，哪些下游设备可能受影响？”

就需要 topology。

ChatP&ID 的意义就在这里。它不是只对 OCR 结果做向量检索，而是利用 DEXPI 把 P&ID 映射为 labeled property graph，再做图检索和 LLM reasoning。其作者已经把潜在应用延伸到 HAZOP 等工程工作。citeturn8view5

如果把这一方向与实时 historian 结合，未来非常自然会形成：

\[
\text{异常 Tag}
\rightarrow
\text{P\&ID graph traversal}
\rightarrow
\text{candidate causal path}
\rightarrow
\text{historical evidence}
\rightarrow
\text{mechanistic verification}
\]

这可能比单纯训练一个“超级工业 LLM”更加重要。

### LLM 正从知识助手走向工程工具编排器

这是 2026 年 PSE 最明显的另一条前沿。

Liang 等人的 chemical process simulation agent 已经让 LLM 通过工具调用逐步构造流程模型；在论文给出的水—甲醇分离示例中，Agent 在 9 个交互步骤里进行了 18 次 simulator tool calls。citeturn5search6

Tian 等人在 AAAI 2026 提出的工作则试图从自然语言描述直接生成可执行 chemical process simulations，使用多个专门 Agent 分工完成问题理解、流程结构生成、参数配置以及结果分析。citeturn5search8

更进一步，2026 年 *Communications Engineering* 的 distillation reasoning agent 将 LLM 与 RAG、Aspen Plus 等工具结合，自动完成资料获取、流程模拟、优化、碳核算和部分脱碳方案生成。这个工作的重要性并不是某个具体节能数字，而是说明 **LLM + engineering tools 已经可以形成端到端工程 workflow prototype**。citeturn8view4

因此，从架构意义上看，process FM 正从：

\[
\text{LLM as model}
\]

向：

\[
\text{LLM as orchestrator}
\]

变化。


## 当前真正形成了怎样的系统架构

综合 ProcessFM、工业 Foundation Model、PSE LLM、Agent、P&ID 和多模态时序文献，我认为当前正在收敛出一个比“工业大模型”更准确的架构。

可以把它称作：

> **Process Multimodal Intelligence Stack**

大致如下：

```text
                         ┌─────────────────────────────┐
                         │ Human / Operator / Engineer │
                         └──────────────┬──────────────┘
                                        │
                               Natural Language
                                        │
                    ┌───────────────────▼───────────────────┐
                    │     Multimodal Reasoning / Agent      │
                    │ LLM · MLLM · Planner · Memory · RAG   │
                    └──────┬───────────┬─────────────┬──────┘
                           │           │             │
                    ┌──────▼─────┐ ┌──▼────────┐ ┌──▼─────────────┐
                    │ Time-series │ │ GraphRAG  │ │ Tool / Simulator│
                    │ Foundation  │ │ P&ID / KG │ │ Aspen / MPC / DT│
                    │ Model       │ │           │ │ Optimizer       │
                    └──────┬─────┘ └──┬────────┘ └──┬─────────────┘
                           │           │             │
         ┌─────────────────┴───────────┴─────────────┴─────────────┐
         │                  Industrial Semantic Layer               │
         │ Asset model · Tag mapping · events · SOP · history       │
         └─────────────────────────────┬────────────────────────────┘
                                       │
      ┌────────────────────────────────┴──────────────────────────────┐
      │                         Plant Data                            │
      │ DCS · Historian · LIMS · MES · CMMS · vision · vibration    │
      └────────────────────────────────┬──────────────────────────────┘
                                       │
                           Physical Process / Plant
```

这张结构图是本文基于现有工作的综合抽象，而不是某一篇论文原样提出的模型；其依据来自 ProcessFM 的多层基础模型设想、ChatP&ID 的图结构知识层、TS-MLLM/VLT 的多模态信号层以及 process-simulation Agent 的工具调用层。citeturn8view0turn9academia0turn9academia1turn8view5turn5search6

更进一步，我认为这里至少应当存在**四种不同“智能”**：

| 层 | 要回答的问题 | 最合适的技术 |
|---|---|---|
| 感知智能 | 装置现在发生了什么？ | TSFM、CV、signal model、anomaly detector |
| 语义智能 | 这些现象意味着什么？ | LLM/MLLM、RAG |
| 结构/因果智能 | 为什么变量之间相关？ | P&ID Graph、KG、causal/process topology |
| 工程决策智能 | 下一步应该做什么？ | Agent + physics + simulator + optimizer |

这也解释了为什么“用一个 LLM 端到端解决所有过程问题”并不是目前最可信的架构。PSE 综述对现有成果的评价也基本一致：LLM 在自然语言、文档知识和高层推理方面有真正价值，但对于数值计算、低延迟闭环控制和严格约束满足，成熟的工程工具仍然更加可靠。citeturn0search1turn7view3


## 工业落地到了什么程度

### 已经比较现实的是“过程工业 Copilot”

当前产业界真正进入产品的，并不是 autonomous refinery，而是：

> **Natural-language interface + Industrial data + RAG + engineering context**

AVEVA 的 Industrial AI Assistant 已经支持查询 CONNECT 中的 streams、events、assets、visualizations 和部分文档信息，并采用 RAG 方式根据用户问题确定需要检索的数据，再由 LLM 组织响应。AVEVA 还明确说明系统可以回答实时或历史工业数据相关的问题，并按照现有访问权限返回结果。citeturn2search0turn2search9

Honeywell 的公开资料显示，其 GenAI workforce/maintenance 方案会综合 Process Historian、LMS、SAP 和 document server 等来源，为维护和现场人员提供辅助信息。这类产品的核心仍是**跨系统知识访问和工作辅助**，而不是用生成模型替换底层控制。citeturn2search7turn2search13

Siemens 则公开形成了 Design / Planning / Engineering / Operations / Services Copilot 的产品路线，并在 process industries 中包括 P&ID digitalization 和 Simatic eaSie 等方向；2025 年其进一步提出由 orchestrator 调用多个 specialized industrial agents 的架构。citeturn3search0

这些产品共同说明：

> **第一轮工业 GenAI 商业化，本质上是“把工业数据和知识变得可对话”。**

它们距离“过程基础模型直接感知全厂并自治运行”仍有明显距离。工业 Agent 的系统性统计同样支持这一判断：88 个研究系统中，66 个位于 TRL 4–6，而只有 8 个达到作者划分的 TRL 7–9。citeturn7view2

### 我对不同方向成熟度的判断

下面的分值不是某篇文献提供的官方 TRL，而是本文综合论文验证程度、产品化情况和安全要求后的**研究判断**：

| 方向 | 研究成熟度 | 工业成熟度 | 判断 |
|---|---:|---:|---|
| 文档/SOP/设备知识 RAG | ★★★★★ | ★★★★☆ | 已可形成稳定价值，AVEVA/Honeywell/Siemens 均已出现对应产品路线。citeturn2search0turn2search7turn3search0 |
| Historian + natural-language analytics | ★★★★☆ | ★★★★☆ | 已进入商业产品，但主要仍是查询、解释和辅助。citeturn2search0turn2search26 |
| P&ID + LLM | ★★★★☆ | ★★★☆☆ | P&ID 数字化已有商业实践，GraphRAG 进入高质量学术验证阶段。citeturn3search0turn8view5 |
| Time-Series Foundation Model | ★★★★☆ | ★★☆☆☆ | 通用模型研究很活跃，但跨工业装置可靠性仍待证明。citeturn4academia27turn4academia28 |
| Time + Vision + Text MLLM | ★★★☆☆ | ★★☆☆☆ | TS-MLLM/VLT 已展示 few-shot 与 multimodal gains，但仍主要是 benchmark 研究。citeturn9academia0turn9academia1 |
| 多模态故障解释 | ★★★★☆ | ★★★☆☆ | 非常契合 LLM 能力，但最好与专用检测模型协同。citeturn7view3turn1search10 |
| Agent + process simulator | ★★★☆☆ | ★★☆☆☆ | 2026 年出现多个有说服力 prototype，但仍需要专家监督。citeturn5search6turn5search8turn8view4 |
| Agent + Digital Twin validation | ★★★☆☆ | ★★☆☆☆ | “先提议、再仿真验证”是合理路线，但还远没有标准化。citeturn5search2 |
| LLM 直接闭环控制 | ★★☆☆☆ | ★☆☆☆☆ | 研究存在，但延迟、随机性、稳定性和约束保证都使其不适合直接取代传统低层控制。citeturn7view3 |
| 完全自治 process plant | ★☆☆☆☆ | ★☆☆☆☆ | 当前缺乏足够的工业部署证据；整体 FM-Agent 文献仍以原型为主。citeturn7view0 |

所以，如果问：

> **“过程工业多模态现在发展得怎么样？”**

比较准确的答案是：

**感知融合已经成熟；知识融合正在产品化；基础模型融合正在突破；Agent 工具调用进入原型期；安全闭环自治仍然很早。**


## 真正卡住这个领域的关键问题

### 跨模态对齐问题比模型规模更重要

工业过程里的数据不是同时发生的。

振动可能 20 kHz，

控制量可能 100 ms，

historian 可能 1 s，

报警是 event，

实验室化验可能每数小时一次，

维修工单可能一天以后才产生，

P&ID 则可能几年才更新一次。

因此，真正的多模态学习不是简单 concatenation，而是：

\[
(x_i,t_i)
\leftrightarrow
(x_j,t_j)
\leftrightarrow
event_k
\]

究竟哪些信息属于**同一个工业事件**？

多模态时序综述已经把 temporal alignment、missing modality、cross-modal interaction 等问题视为这一领域的核心挑战；VLT 也专门设计了 reliability-aware reweighting 来处理跨模态冲突和不完整模态。citeturn6search8turn9academia1

对于过程工业，这一问题还要额外增加 transport delay、control-loop delay、reaction residence time 等物理时间尺度，因此它实际上是：

> **temporal alignment + process topology alignment + causal alignment**

而不仅是普通 AI 里的 timestamp synchronization。

### 工业多模态缺的不是正常数据，而是“有意义的异常”

连续过程可以积累数年 normal operation 数据，但真正的 runaway、compressor surge、严重 fouling、trip、泄漏或复杂联锁动作相对稀少。Time-series foundation model 研究因此越来越重视 synthetic data；相关综述明确把数据规模、质量和多样性不足视为 Foundation Model 时代 time-series training 的关键障碍，并将合成数据视为重要补充路线。citeturn4academia30

这也是为什么过程工业非常适合：

\[
\text{Historical data}
+
\text{Simulator-generated abnormal data}
+
\text{Physics constraints}
+
\text{Expert text}
\]

而不是仅仅复制互联网“爬更多数据”的 scaling strategy。

### 跨工厂泛化比 benchmark 准确率困难得多

一台轴承实验台上的 zero-shot transfer，与从炼厂 A 迁移到炼厂 B 完全不同。

即使工艺相同，也可能存在：

仪表量程不同、tag 命名不同、控制策略不同、催化剂不同、原料性质不同、设备尺寸不同、采样周期不同、历史数据库规则不同。

工业 Agent 系统综述把 lack of generalization 列为最常见挑战之一；VLT 等工作也正因这一问题，开始强调 cross-domain、few-shot、noise 和 missing-modality 场景，而不只报告 full-data accuracy。citeturn7view0turn9academia1

未来真正重要的 benchmark 因而不应该是：

> train/test randomly split 同一个装置。

而应该是：

> **train plant A → test plant B**

甚至：

> **train chemistry A → adapt chemistry B**

### 工程知识不能永远只靠向量 RAG

普通 vector RAG 对“找到某段说明书”非常有效，却不天然理解：

> 流向、连接关系、旁路、冗余、控制回路、上下游传播。

ChatP&ID 的结果已经说明，把工程图纸转成 graph 后可以明显改善结构化工程查询。citeturn8view5

因此过程工业知识系统很可能从：

\[
\text{Document RAG}
\]

演进到：

\[
\text{Document RAG}
+
\text{GraphRAG}
+
\text{Time-series retrieval}
+
\text{Simulator retrieval}
\]

这将是比“再换一个更大的 LLM”更实质性的工程进步。

### 最大的红线仍然是控制与安全

这是过程工业与普通企业 Agent 的根本区别。

低层闭环控制要求 deterministic response、毫秒级 latency、稳定性分析和 constraint handling。PSE 综述估计，传统 PID 的计算可以在微秒到亚毫秒级完成，MPC 通常在毫秒至数十毫秒尺度求解，而典型大型 LLM inference 要慢几个数量级，并且具有随机性，也缺少经典控制意义上的 formal stability 和 constraint guarantee。citeturn7view3

因此值得特别强调：

> **语言模型“推理正确”与控制系统“稳定安全”不是一个概念。**

未来较可信的架构应该是：

```text
LLM / MLLM
     │
     │ propose
     ▼
Simulation / Digital Twin
     │
     │ verify
     ▼
Safety / Constraint Layer
     │
     │ approve
     ▼
APC / MPC / DCS
     │
     ▼
Physical Plant
```

也就是：

> **propose → verify → constrain → execute**

而不是：

> **prompt → valve**

PSE 文献同样主张 supervisory use：LLM 可以提出 set-point change、mode transition 或异常处置方案，但最终由 conventional control system 验证和执行。citeturn7view3turn5search2


## 我认为未来真正值得做的研究方向

经过这一轮文献梳理，我会把未来三到五年的重点重新排序。与其泛泛地说“研究工业大模型”，不如集中到下面这些具体问题。

### 过程工业原生 Time-Series Foundation Model

目前 Chronos、Timer、TimeFound 等 TSFM 证明了大规模 temporal pretraining 的可行性，但过程工业需要的不只是通用 waveform representation，而是能理解：

\[
\text{multivariate dynamics}
+
\text{control actions}
+
\text{operating modes}
+
\text{process topology}
\]

的基础模型。VLT 和 TS-MLLM 已经开始向 industrial time-series foundation model 靠近，但其主要 benchmark 仍以 equipment PHM 为主。citeturn4academia27turn9academia0turn8view2

真正高价值的问题是：

> **能否训练“plant-agnostic but process-aware”的基础模型？**

即基础 representation 可以迁移，而工艺结构通过 P&ID/graph/physics conditioning 注入。

### 时序—P&ID—文本三模态联合模型

这是我认为目前**明显研究不足、但特别符合过程工业本质**的方向。

现有两支研究实际上还分开：

\[
\text{Time + Frequency + Text}
\]

有 TS-MLLM/VLT。citeturn9academia0turn9academia1

而：

\[
\text{P\&ID + Graph + Language}
\]

有 ChatP&ID。citeturn8view5

真正应该做的是：

\[
\boxed{
\text{Process Time Series}
+
\text{P\&ID Graph}
+
\text{Operating Text}
}
\]

它才真正允许模型从：

> “哪个变量异常？”

走向：

> “异常从哪里产生、沿哪条工艺路径传播、为什么最终触发这个报警？”

这很可能是 process multimodal intelligence 的关键论文方向之一。

### 机理约束的多模态基础模型

过程数据包含大量偶然相关性。

机理模型提供的是：

\[
\frac{dM}{dt}
=
F_{in}-F_{out}+R
\]

\[
\frac{dE}{dt}
=
Q+W+\sum H_{in}-\sum H_{out}
\]

等结构约束。

ProcessFM 已经把 physical-chemical mechanisms 视为过程 Foundation Model 不可缺少的组成部分，但目前真正做到“机制深度进入 foundation representation”的研究仍然有限。citeturn8view0

未来可以探索：

**physics-informed pretraining、constraint-aware decoding、simulator consistency loss、mass/energy-balance verifier、mechanism-conditioned attention。**

目标不是让 LLM 背诵质量守恒，而是：

> **任何生成的状态解释或控制建议，都必须通过物理一致性校验。**

### 过程事件级 multimodal alignment

目前模型通常按 sample/window 做 alignment。

过程工业更合理的基本单位可能不是 window，而是：

> **event**

例如：

```text
03:12 valve starts sticking
03:14 flow oscillation
03:16 controller output saturates
03:18 reactor temperature rises
03:19 high-temperature alarm
03:27 operator intervention
09:00 maintenance note
next day: valve inspection
```

这些记录应该被学习成一个：

\[
\text{Process Event Graph}
\]

然后把时序、报警、文本、P&ID 和 maintenance result 都挂到这个 graph 上。

这比单纯 multimodal embedding 更接近真实的 root-cause diagnosis。

### Simulation-augmented multimodal learning

真实严重异常数据太少，模拟器天然就是过程工业自己的“数据生成器”。

因此可以形成：

\[
\text{Aspen/gPROMS/Digital Twin}
\rightarrow
\text{synthetic multimodal episodes}
\]

包括：

时序、报警序列、fault labels、mechanistic explanation、operator action、结果。

Time-series FM 文献已经证明 synthetic data 是 Foundation Model 时代的重要研究方向，而 PSE Agent 文献又证明 LLM 可以主动调用模拟器；把两者合并，就是一个非常自然但目前尚未充分开发的路线。citeturn4academia30turn5search6turn8view4

### 多模态 Root-Cause Reasoning，而不是 fault classification

下一阶段 benchmark 不应该继续主要问：

> Fault 1 / Fault 2 / Fault 3？

而应该问：

> **根因是什么？**

> **证据是什么？**

> **哪个观测支持/反驳这个根因？**

> **异常传播路径是什么？**

> **下一步检查什么可以最大程度降低不确定性？**

PSE 综述已经把 contextual explanation 视为 LLM 相对于传统检测器的核心附加价值，因此这一路线既有学术意义，也符合操作员真实工作流程。citeturn7view3

### GraphRAG + historian 的在线过程认知

ChatP&ID 已经证明 GraphRAG 对 P&ID 有效，AVEVA 等系统则已经实现自然语言访问实时/历史工业数据。下一步很自然是把两条产业与学术路线合并：

\[
\text{GraphRAG(P\&ID)}
+
\text{Historian Query}
+
\text{Document RAG}
\]

形成：

> **结构检索 + 动态检索 + 语义检索。**

citeturn8view5turn2search0

这种系统甚至不需要训练一个几百亿参数“过程行业专属 LLM”，也可能产生很高工业价值。

### Simulator-in-the-loop Industrial Agent

从当前文献发展速度看，这很可能是未来几年最重要的工程方向之一。

已有流程模拟 Agent、multi-agent text-to-simulation 和 distillation reasoning agent 都表明，“LLM 负责规划，工程软件负责计算”的设计比“LLM 自己近似所有工程计算”更合理。citeturn5search6turn5search8turn8view4

长期形态可能是：

```text
Operator
   ↓
Planner Agent
   ↓
 ┌───────────────┬───────────────┬───────────────┐
 ↓               ↓               ↓
Data Agent    Simulation Agent  Knowledge Agent
 ↓               ↓               ↓
Historian       Aspen          SOP / P&ID
 └───────────────┴───────────────┘
                 ↓
             Critic Agent
                 ↓
          Constraint Checker
                 ↓
              Human
```

这比“超级模型”更像真正的工业 AI 系统。

### 可证明安全的 Agent–Control Interface

最终最难、也最有价值的问题不是“让 LLM 会调阀门”，而是：

> **怎么证明它只能在允许的范围内建议调阀门？**

所以未来应该研究的并不是简单 autonomous control，而是：

\[
\text{LLM Action Space}
\cap
\text{Safe Operating Envelope}
\]

例如：

LLM 只生成高层操作意图；

由 optimization/MPC 将意图转成 feasible control trajectory；

由 safety layer 检查 hard constraints；

由 operator 或 certified automation system 授权。

PSE 的最新评述也明确认为，LLM 更适合作为 supervisory reasoning layer，而不是高速 deterministic controller。citeturn7view3

### 工业多模态 benchmark 必须重新设计

现在很多论文 benchmark 都有一个严重问题：

> “同一个数据集上比准确率。”

这不能回答真正的工业问题。

更合理的 process multimodal benchmark 至少应覆盖：

| 维度 | 应测试的问题 |
|---|---|
| Cross-condition | 工况变化还能否工作？ |
| Cross-unit | 换一个同类设备还能否工作？ |
| Cross-plant | 换一个工厂还能否迁移？ |
| Missing modality | P&ID、图像、某类传感器缺失怎么办？ |
| Noisy modality | 某一模态错误是否会拖垮整体？ |
| Unseen fault | 没见过的故障能否给出合理解释？ |
| Causal reasoning | 能否找到传播路径，而不是相关变量？ |
| Physical consistency | 是否满足物理约束？ |
| Action safety | 建议是否落在安全操作域内？ |
| Explanation grounding | 每个结论是否能找到数据/文档/图纸依据？ |

现有 VLT 已经开始将 few-shot、noise 和 incomplete modality 放进评估，这比只看 full-data accuracy 前进了一大步；工业 Agent 文献则进一步说明 generalization、hallucination、output instability、data scarcity 和 latency 是跨系统重复出现的真实问题。citeturn9academia1turn7view0


## 对整个领域的最终判断与建议阅读框架

这一轮深入检索后，我对“过程工业多模态”的判断比最开始更明确了。

**第一，不能把“工业多模态”和“过程工业多模态”混为一谈。** 当前真正实现 signal–vision–language unified foundation model 的代表性研究，很多仍来自 rotating machinery、aero-engine、battery PHM；这批工作非常重要，但只是给过程工业提供技术模块，而不是已经解决 process intelligence。citeturn9academia0turn8view2

**第二，过程工业最核心的模态其实不是视觉，而是“时序 + 工艺结构”。** 通用 MLLM 世界通常围绕 image–language 展开，而过程工业的“世界结构”保存在 historian 和 P&ID 里。因此我认为：

\[
\boxed{
\text{Time Series}+\text{P\&ID Graph}
}
\]

很可能比：

\[
\text{Image}+\text{Text}
\]

更接近过程工业自己的“视觉—语言基础模型”。ChatP&ID 和新一代 industrial time-series MLLM 已经分别解决这两个问题的一部分，但目前还没有真正把二者统一起来。citeturn8view5turn9academia0turn9academia1

**第三，多模态不是终点，grounded reasoning 才是终点。**

模型看到更多模态，并不意味着它理解过程。

真正目标应该是：

\[
\text{Observation}
\rightarrow
\text{Structure}
\rightarrow
\text{Mechanism}
\rightarrow
\text{Hypothesis}
\rightarrow
\text{Verification}
\rightarrow
\text{Decision}
\]

这也是为什么 ProcessFM、GraphRAG、数字孪生和 Agent-tool integration 最终很可能会汇合。citeturn8view0turn8view5turn5search2turn8view4

**第四，Foundation Model 不会简单替代传统过程系统。**

更可能形成这样的长期分工：

\[
\boxed{
\begin{aligned}
\text{LLM/MLLM} &\rightarrow \text{理解、解释、规划}\\
\text{TSFM/CV} &\rightarrow \text{感知与预测}\\
\text{KG/P\&ID} &\rightarrow \text{结构与关系}\\
\text{Physics/DT} &\rightarrow \text{物理验证}\\
\text{Optimizer/MPC} &\rightarrow \text{约束决策}\\
\text{DCS/SIS} &\rightarrow \text{确定执行与安全}
\end{aligned}}
\]

这一架构与现有 PSE 控制评述和 simulation-agent 工作的方向高度一致：让 Foundation Model 去做传统控制器不擅长的复杂语义推理和工具编排，而不是放弃几十年形成的确定性控制与安全体系。citeturn7view3turn5search6turn8view4

**第五，短期最有产业价值的是 Copilot，中期最值得期待的是 Process Agent，长期才是 Autonomous Process Operations。** AVEVA、Honeywell、Siemens 已经证明第一阶段正在商业化，而大规模工业 Agent 系统性研究又显示第二阶段仍以 prototype/early validation 为主。citeturn2search0turn2search7turn3search0turn7view0

所以，如果把 2026 年这个领域压缩成一棵真正的研究技术树，我现在会画成：

```text
                    PROCESS MULTIMODAL INTELLIGENCE
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
       Perception           Knowledge            Physics
          │                    │                    │
    ┌─────┼─────┐        ┌─────┼─────┐        ┌─────┼─────┐
    │     │     │        │     │     │        │     │     │
   TS   Vision Signal   Text  P&ID   KG      Model  DT   Simulator
    │     │     │        │     │     │        │     │     │
    └─────┴──┬──┘        └─────┴──┬──┘        └─────┴──┬──┘
             │                    │                    │
             └──────────────┬─────┴────────────────────┘
                            │
                   Multimodal Alignment
                            │
                    Foundation Model
                            │
              ┌─────────────┼─────────────┐
              │             │             │
            RAG          GraphRAG      Reasoning
              │             │             │
              └─────────────┼─────────────┘
                            │
                         AGENT
                            │
       ┌─────────────┬──────┼──────┬──────────────┐
       │             │      │      │              │
   Diagnosis     Simulation  │ Optimization    Planning
                            │
                      Decision Support
                            │
                      Safety Validator
                            │
                     MPC / APC / DCS
                            │
                       PROCESS PLANT
```

这棵树比简单的“数据—模型—应用”更能反映截至 2026 年真实的研究收敛方向。其各个主枝分别已经能在 ProcessFM、Time-Series FM、多模态时序模型、ChatP&ID、PSE Agent 和工业产品中找到对应证据。citeturn8view0turn4academia27turn9academia0turn8view5turn5search6turn3search0

如果从**博士选题/基金项目**角度再做一次筛选，我最看好的不是笼统的“化工大模型”，而是下面三个交叉点：

> **Process Time Series × P&ID Graph × LLM**

这是最具有过程工业独特性的“原生多模态”。

> **Multimodal Diagnosis × Mechanistic Verification**

这是最有希望真正超越传统 fault classifier 的方向。

> **LLM Agent × Digital Twin × Constrained Control**

这是从 Copilot 走向可信过程自治最关键的系统路线。

这三条线分别对应**认知、诊断、行动**三个层次，而且都存在非常清楚、尚未被完全占领的研究空白。现有文献已经分别证明其中的单个模块能够工作，但这些模块真正组合成“懂过程、会验证、能安全行动”的统一系统，仍然是过程工业多模态在 2026 年最核心的开放问题。citeturn9academia0turn9academia1turn8view5turn5search2turn8view4

作为后续构建技术树最值得作为“母文献”的文献组合，我会以 **Ren et al., *Foundation Models for the Process Industry*（Engineering, 2025）** 定义整个 ProcessFM 问题空间，以 **Gopaluni et al., *Large Language Models in Process Systems Engineering*（2026）** 定义 PSE 下游任务和安全边界，以 **Henkel et al., *Foundation-Model-Based Agents in Industrial Automation*（2026）** 校准真实工业成熟度，再用 **Multimodal Time-Series Survey / TS-MLLM / VLT** 建立时序多模态支线，用 **ChatP&ID** 建立工程图与知识图谱支线，用 **Liang、Tian、Tan 等 simulation-agent 工作**建立 Agent—工具—数字孪生支线。这样形成的技术树才会既有学术出处，又能反映 2026 年真正的技术前沿，而不是把若干热门 AI 名词排列在一起。citeturn8view0turn0search1turn7view0turn6search8turn9academia0turn9academia1turn8view5turn5search6turn5search8turn8view4