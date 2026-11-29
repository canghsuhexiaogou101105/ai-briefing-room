const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const stories = [
  {
    id: "nvidia-nemotron-rtl",
    rank: "01",
    source: "NVIDIA",
    sourceType: "官方技术博客",
    topic: "模型",
    publishedAt: "2026-07-26T17:45:00-07:00",
    publishedLabel: "7.26 17:45",
    title: "NVIDIA 用 Nemotron 3 Ultra 跑通芯片 RTL 设计 Agent",
    summary:
      "NVIDIA 称 ACE-RTL 代理与 Nemotron 3 Ultra 配合后，在 CVDP 九类芯片设计任务上取得 97.1% 平均通过率，并以更少 token 完成迭代。",
    background:
      "RTL 设计不只是把需求写成 Verilog。工程师还要阅读规格、复用模块、运行仿真、定位失败并反复修正，单轮代码生成很难覆盖真实硬件工作流。",
    content:
      "ACE-RTL 采用生成、测试、反思的闭环，由生成器、反射器和协调器共同维护调试上下文。NVIDIA 表示，Nemotron 3 Ultra 是 550B 总参数、55B 激活参数的开放权重 MoE 混合 Mamba-Attention 模型，支持 1M token 上下文；固定 Agent 流程后，其 CVDP 平均通过率为 97.1%，每轮平均使用 6,629 token。",
    impact:
      "这组结果说明 Agent 编排和工具反馈可能和基础模型同样关键。但 97.1% 来自 NVIDIA 选定的 CVDP 流程与参数，属于供应商自测，不能直接外推到完整芯片设计或生产验证。",
    verification: "官方文章、论文入口和开源仓库交叉核对；基准成绩保留“NVIDIA 称”边界",
    image: asset("assets/news/nvidia-nemotron-rtl.webp"),
    imageAlt: "NVIDIA Nemotron 3 Ultra 芯片 RTL 编码研究配图",
    sourceUrl:
      "https://developer.nvidia.com/blog/nvidia-nemotron-3-ultra-leads-open-models-on-accuracy-and-efficiency-in-agentic-rtl-coding/",
    sourceTitle:
      "NVIDIA Nemotron 3 Ultra Leads Open Models on Accuracy and Efficiency in Agentic RTL Coding",
  },
  {
    id: "nvidia-semiconductor",
    rank: "02",
    source: "NVIDIA",
    sourceType: "官方技术博客",
    topic: "科研",
    publishedAt: "2026-07-26T17:45:00-07:00",
    publishedLabel: "7.26 17:45",
    title: "Applied Materials 与 NVIDIA 把芯片材料研发搬进数字主线",
    summary:
      "双方把原子级材料模拟、工艺开发和晶圆厂数字孪生连成一条 GPU 加速流程，试图压缩先进芯片从材料发现到量产的迭代时间。",
    background:
      "AI 算力增长推高了芯片性能与能耗目标，但材料、工艺和制造环节仍依赖大量物理实验。越靠近原子尺度，试错成本越高，传统 CPU 模拟也难以频繁探索参数空间。",
    content:
      "双方将 Applied Materials 的 Ginestra、ACE+ 等平台与 NVIDIA CUDA-X、PhysicsNeMo 和 Omniverse 结合。官方称 cuDSS 可带来最高 10 倍加速，cuEST 把部分原本需要 64 个 CPU 核心运行五天的 DFT 计算压缩到单张 B200 上约两小时，ACE+ 形貌模拟最高提速 35 倍。",
    impact:
      "如果这些加速能在真实产线复现，半导体研发会从少量物理试验转向更大规模的虚拟筛选。当前结果由合作方提供，实际良率、精度与部署成本仍需独立生产验证。",
    verification: "官方原文与配图说明已核验；速度数据均标明为合作方口径",
    image: asset("assets/news/nvidia-semiconductor.webp"),
    imageAlt: "Applied Materials 与 NVIDIA 芯片材料数字研发布局图",
    sourceUrl:
      "https://developer.nvidia.com/blog/advancing-semiconductor-innovation-across-materials-engineering-and-manufacturing/",
    sourceTitle:
      "Advancing Semiconductor Innovation Across Materials Engineering and Manufacturing",
  },
  {
    id: "nvidia-ising",
    rank: "03",
    source: "NVIDIA",
    sourceType: "官方技术博客",
    topic: "科研",
    publishedAt: "2026-07-27T09:00:00-07:00",
    publishedLabel: "7.27 09:00",
    title: "Ising Calibration 1.5 让量子计算机自动读取校准诊断",
    summary:
      "NVIDIA 发布 31B 开源视觉语言模型 Ising Calibration 1.5，能读取量子处理器的实验图表并建议下一步校准操作，同时提供可在单 GPU 运行的 NVFP4 版本。",
    background:
      "量子处理器需要持续校准。不同量子比特技术会产生形态各异的诊断图和实验数据，人工判读耗时，也依赖资深工程师经验。",
    content:
      "Ising Calibration 1.5 面向超导量子比特、量子点、离子阱、中性原子等多种硬件。NVIDIA 称，在 QCalEval 基准上，新模型在提供相关实验示例时比上一代提升 86.68%，并优于同尺寸开放模型；BF16 模型缩小 11.4%，NVFP4 版本可部署在单 GPU 或 DGX Spark。",
    impact:
      "这是通用视觉模型进入实验室控制回路的一个明确信号。量子校准仍高度依赖设备与实验分布，NVIDIA 自建的 QCalEval 成绩不能替代多实验室现场测试。",
    verification: "官方文章、模型卡入口与 QCalEval 基准说明已核验；性能为公司自测",
    image: asset("assets/news/nvidia-ising.webp"),
    imageAlt: "NVIDIA Ising 量子计算机自动校准模型配图",
    sourceUrl:
      "https://developer.nvidia.com/blog/nvidia-ising-enables-fully-automated-quantum-computer-calibration-with-enhanced-in-context-learning/",
    sourceTitle:
      "NVIDIA Ising Enables Fully Automated Quantum Computer Calibration with Enhanced In-Context Learning",
  },
  {
    id: "nvidia-nooa",
    rank: "04",
    source: "NVIDIA",
    sourceType: "官方技术博客",
    topic: "模型",
    publishedAt: "2026-07-27T02:00:00-07:00",
    publishedLabel: "7.27 02:00",
    title: "NVIDIA 开源 NOOA：把 Agent 写成一个 Python 对象",
    summary:
      "NOOA 研究预览把工具、状态、记忆和模型调用收进单一 Python 类，试图用普通软件工程方法提升 Agent 的可测试性与可复现性。",
    background:
      "Agent 系统通常由提示词、工具 schema、回调和 workflow 拼装而成，组件分散后难以版本化、审查和定位失败，也很难判断性能提升究竟来自模型还是脚手架。",
    content:
      "NOOA 提出类型化输入输出、引用传递、代码即动作、可编程循环、显式对象状态和模型可调用 harness API 六项设计。NVIDIA 在同一模型下报告了明显差异，例如 SWE-bench Verified 达到 82.2%，ARC-AGI-3 在 GPT-5.6-sol 上达到 85.1% 平均 RHAE，并称每局成本低于 20 美元。",
    impact:
      "NOOA 把 Agent harness 拉回可审计的软件工程范畴，这比再叠一层提示词更可维护。当前仍是研究预览，成绩依赖特定基准、工具权限和沙箱配置，跨企业任务的外推能力有限。",
    verification: "官方研究预览、代码与基准入口已核验；性能为 NVIDIA 实验室口径",
    image: asset("assets/news/nvidia-nooa.webp"),
    imageAlt: "NVIDIA NOOA Agent 研究预览配图",
    sourceUrl:
      "https://developer.nvidia.com/blog/six-agent-harness-capabilities-for-higher-model-performance/",
    sourceTitle: "Six Agent Harness Capabilities for Higher Model Performance",
  },
  {
    id: "google-eu-ai-act",
    rank: "05",
    source: "Google",
    sourceType: "官方博客",
    topic: "政策",
    publishedAt: "2026-07-24T14:00:00+00:00",
    publishedLabel: "7.24 14:00",
    title: "Google 签署 EU AI Act 生成内容透明度准则",
    summary:
      "Google 承诺遵守欧盟针对 AI 生成内容透明度的新准则，并继续推进 C2PA、SynthID 与跨平台水印互操作。",
    background:
      "生成式 AI 让内容来源更难判断。监管机构希望平台明确标识合成内容，但标签标准、元数据格式和用户呈现方式仍处于快速演进阶段。",
    content:
      "Google 表示，此次签署延续其 2025 年对 GPAI 行为准则的承诺，也与 C2PA 内容凭证和 SynthID 水印工作一致。公司称已与 Apple、ElevenLabs、Kakao、NVIDIA 和 OpenAI 合作推动互操作水印，同时警告过多重叠标签可能增加监管复杂度并让用户更难理解。",
    impact:
      "内容溯源正从产品功能变成合规基础设施。真正的检验点不是公司是否签署，而是水印能否跨编辑、转码和平台传播后继续可靠识别。",
    verification: "欧盟准则背景与 Google 官方签署文章已核对；批评意见保留为 Google 立场",
    image: asset("assets/news/google-eu-ai-act.jpg"),
    imageAlt: "Google 签署 EU AI Act 透明度准则官方配图",
    sourceUrl:
      "https://blog.google/company-news/outreach-and-initiatives/public-policy/eu-ai-act-transparency-code-of-practice/",
    sourceTitle: "Google signs EU AI Act Transparency Code of Practice",
  },
  {
    id: "google-noaa",
    rank: "06",
    source: "Google",
    sourceType: "官方博客",
    topic: "科研",
    publishedAt: "2026-07-27T17:00:00+00:00",
    publishedLabel: "7.27 17:00",
    title: "NOAA 把业务级天气预报超算迁上 Google Cloud",
    summary:
      "NOAA 选择 Google Cloud 作为 WCOSS 天气预报与气候超算系统的主要高性能计算提供方，成为大型气象中心把业务级数值预报迁入公有云的最新案例。",
    background:
      "全球天气模拟需要持续运行大规模数值模型，对算力、网络和可靠性要求极高。传统业务系统多部署在专用超算上，迁移到公有云意味着架构和采购方式同时变化。",
    content:
      "NOAA 将在 Google Cloud 的 H4D 虚拟机上运行 Weather and Climate Operational Supercomputing System。Google 称，这一迁移可提供更大规模、更快模型迭代和 AI 能力，用于运行全球大气模拟并加快预警生成。",
    impact:
      "公共部门核心科研负载进入公有云，会推动云厂商争夺高性能计算基础设施市场。天气业务容错要求高，后续更值得关注的是可用性、数据主权和长期成本。",
    verification: "Google 官方文章与 NOAA 合作背景已核验；运行效果尚未披露独立评估",
    image: asset("assets/news/google-noaa-weather.jpg"),
    imageAlt: "NOAA 与 Google Cloud 天气预报超算合作配图",
    sourceUrl:
      "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/noaa-google-cloud-weather-forecasting/",
    sourceTitle: "NOAA and Google Cloud collaborate to advance weather forecasting",
  },
  {
    id: "anthropic-open-weights",
    rank: "07",
    source: "Anthropic",
    sourceType: "官方声明",
    topic: "政策",
    publishedAt: "2026-07-27",
    publishedLabel: "7.27",
    title: "Anthropic 明确反对一刀切封禁开放权重模型",
    summary:
      "面对开放权重政策争议，Dario Amodei 表示 Anthropic 从未主张封禁这一类模型，并提出芯片管制、反蒸馏与强制安全测试三项替代措施。",
    background:
      "开放权重模型能降低部署成本、增强竞争和用户控制，但权重发布后难以撤回，也可能削弱滥用防护。围绕中国开放模型与美国企业使用的政策讨论因此迅速升温。",
    content:
      "Amodei 将风险拆为两类：前沿能力落入威权政府之手，以及高能力模型被用于网络、生物攻击或出现对齐问题。他支持限制先进芯片与制造设备、打击工业规模蒸馏，并要求所有足够高能力的模型在发布前接受强制安全测试，而不是按开放或闭源身份一概封禁。",
    impact:
      "这份声明把争论从“开源还是闭源”转向能力门槛、供应链和测试制度。它仍是公司立场而非监管结论，三项措施如何定义阈值、执法和跨境协作尚无答案。",
    verification: "Anthropic 官方声明原文与发布时间已核验；政策主张明确标注为作者立场",
    image: asset("assets/news/anthropic-open-weights.png"),
    imageAlt: "Anthropic 开放权重模型政策声明配图",
    sourceUrl: "https://www.anthropic.com/news/position-open-weights-models",
    sourceTitle: "Our position on open-weights models",
  },
  {
    id: "anthropic-cognizant",
    rank: "08",
    source: "Anthropic",
    sourceType: "官方公告",
    topic: "商业",
    publishedAt: "2026-07-27",
    publishedLabel: "7.27",
    title: "Cognizant 扩大与 Anthropic 合作，Claude 进入企业交付平台",
    summary:
      "Cognizant 将成为 Claude Partner Network 的 Global Premier Partner，把 Claude 与 Claude Code 嵌入工程和 IT 运营平台，并扩大认证人员规模。",
    background:
      "大型企业采用 AI 时，模型能力只是起点。行业知识、遗留系统、权限与合规约束往往决定项目能否从演示走向生产，系统集成商因此成为关键渠道。",
    content:
      "Anthropic 称，Cognizant 已有 3 万多名员工完成 Claude 培训，并把 Claude 接入 Flowsource、Neuro AI Engineering 和 Neuro IT Ops。Cognizant 给出的部署案例包括合同审阅时间最高缩短 40%、提取准确率超过 88%，以及部分核保人员每周节省约 8 小时。",
    impact:
      "企业 AI 竞争正在向交付能力和行业模板下沉。上述收益来自项目部署方自述，尚缺统一审计口径；合作真正考验的是权限隔离、模型更新和长期运维成本。",
    verification: "Anthropic 官方公告与文中合作方引述已核验；效率数字未独立审计",
    image: asset("assets/news/anthropic-cognizant.jpg"),
    imageAlt: "Anthropic 与 Cognizant 扩大企业 AI 合作配图",
    sourceUrl: "https://www.anthropic.com/news/cognizant-anthropic",
    sourceTitle: "Expanding our partnership with Cognizant",
  },
];
