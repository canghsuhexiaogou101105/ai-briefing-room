const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const stories = [
  {
    id: "openai-protein",
    rank: "01",
    source: "OpenAI",
    sourceType: "官方博客",
    topic: "科研",
    publishedAt: "2026-11-24T21:00:00+08:00",
    publishedLabel: "11.24 21:00",
    title: "GPT‑6 仅靠推理与代码，完成蛋白质结构与序列设计",
    summary:
      "OpenAI 称 GPT‑6 系列可设计新的蛋白质形状与氨基酸序列。内部模型在多数测试任务上匹配或超过专用模型，但完整蛋白质结构预测仍是明显短板。",
    background:
      "蛋白质设计通常依赖结构预测、序列生成等多套专用模型。流程需要较强领域知识，也难以快速接受自然语言形式的新约束。",
    content:
      "OpenAI 表示，GPT‑6 系列在没有调用专用生物模型的情况下，仅通过推理和通用代码工具设计蛋白质结构及序列。与 Onava 合作的实验室测试显示，基于 GPT‑6.2 设计的小蛋白在五个靶点上出现结合证据，重设计的抗体也保留了结合能力。",
    impact:
      "这提供了通用模型进入科学工作流的早期信号，但样本仅覆盖有限靶点，不能据此推断其可替代成熟生物模型。论文仍应视为预印本，有效性需要同行评审和更大规模复现。",
    verification: "官方原文 + 摘要交叉核对；实验结论保留“官方声称”边界",
    image: asset("assets/news/openai-protein.png"),
    imageAlt: "OpenAI 蛋白质设计研究配图",
    sourceUrl:
      "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/",
    sourceTitle: "GPT‑6 models demonstrate intrinsic protein-design capabilities",
  },
  {
    id: "openai-shirudo",
    rank: "02",
    source: "OpenAI",
    sourceType: "官方博客",
    topic: "产品",
    publishedAt: "2026-11-24T05:20:00+08:00",
    publishedLabel: "11.24 05:20",
    title: "OpenAI 与 Cisco 推出开源 Linux 运行时 Shirudo",
    summary:
      "Shirudo 面向正在运行的 Linux 系统，在团队逐步部署补丁时提供保护层，目标是缩短系统暴露窗口。",
    background:
      "企业修补关键漏洞时，停机成本与兼容性风险往往导致补丁延迟，攻击面因此持续存在。运行时防护与补丁管理需要协同。",
    content:
      "OpenAI 与 Cisco 发布开源运行时 Shirudo，用于在 Linux 系统持续运行的情况下保护关键进程，并为团队部署补丁争取时间。它强调与现有修补流程配合，而不是取代补丁。",
    impact:
      "该发布把 AI 公司的安全能力延伸到基础设施层。实际价值取决于兼容范围、维护活跃度和真实攻击场景中的独立测试。",
    verification: "官方 RSS 摘要已核验；性能与覆盖范围未作额外推断",
    image: asset("assets/news/openai-shirudo.png"),
    imageAlt: "OpenAI 与 Cisco Shirudo 合作配图",
    sourceUrl: "https://openai.com/index/introducing-shirudo/",
    sourceTitle: "OpenAI and Cisco introduce Shirudo",
  },
  {
    id: "google-search",
    rank: "03",
    source: "Google",
    sourceType: "官方博客",
    topic: "产品",
    publishedAt: "2026-11-24T01:00:00+08:00",
    publishedLabel: "11.24 01:00",
    title: "Google 搜索接入 Wallet 与 Drive，个人智能再扩围",
    summary:
      "Google 将 Wallet 和 Drive 纳入 Search 的 Personal Intelligence，并计划打通 Gemini App 与 AI Mode 的个人上下文。",
    background:
      "搜索正从通用信息检索转向带有个人上下文的答案生成。Gmail、Calendar 与 Photos 已进入这一体系，更多数据源也放大了隐私边界问题。",
    content:
      "用户可选择连接 Google Wallet，让 AI Mode 读取消费记录以梳理财务目标；Drive 则用于结合文档、表格和 PDF 提供个性化回答。Wallet 为只读连接，不能移动或管理资金。Gemini App 与 AI Mode 的上下文互通将在随后几周上线。",
    impact:
      "产品竞争力将越来越依赖“上下文质量”，而不仅是模型能力。是否清晰提供授权、撤回与数据隔离，会成为用户信任的关键。",
    verification: "官方原文、产品状态与隐私限制已交叉核对",
    image: asset("assets/news/google-search.png"),
    imageAlt: "Google Search Personal Intelligence 官方配图",
    sourceUrl:
      "https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/",
    sourceTitle: "A more tailored Google Search that’s uniquely yours",
  },
  {
    id: "microsoft-copilotforce",
    rank: "04",
    source: "Microsoft",
    sourceType: "官方新闻",
    topic: "商业",
    publishedAt: "2026-11-18T02:10:00+08:00",
    publishedLabel: "11.18 02:10",
    title: "Microsoft 与 Salesforce 推出 Copilotforce",
    summary:
      "双方尝试把可信的客户上下文与可执行操作带入 Microsoft AI 体验，减少企业在 CRM 与办公工具之间切换。",
    background:
      "企业数据分散在 CRM、邮件、文档与协作工具中。AI 助手若无法读取统一上下文，就难以稳定完成跨系统任务。",
    content:
      "根据 Microsoft 官方新闻，Copilotforce 旨在把 Salesforce 的可信客户上下文和操作能力接入 Microsoft AI 体验，使销售与服务团队能在既有工作流中调用客户信息并推进任务。",
    impact:
      "这反映企业 AI 的竞争点正从单点助手转向跨 SaaS 的数据与动作编排。实际体验仍需观察权限模型、部署成本和双方产品边界。",
    verification: "官方标题与导语已核验；未采用无法回链的二手功能描述",
    image: asset("assets/news/microsoft-copilotforce.png"),
    imageAlt: "Microsoft 与 Salesforce Copilotforce 官方配图",
    sourceUrl:
      "https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/",
    sourceTitle:
      "Microsoft and Salesforce Announce Copilotforce, Bringing Trusted Customer Context and Action into Microsoft AI Experiences",
  },
  {
    id: "google-tools",
    rank: "05",
    source: "Google",
    sourceType: "官方博客",
    topic: "模型",
    publishedAt: "2026-11-20T02:00:00+08:00",
    publishedLabel: "11.20 02:00",
    title: "Gemini API 上线 Tool Retrieval，按需加载工具参数",
    summary:
      "Agent 不再需要在每次请求中携带全部工具参数。Gemini API 让模型按任务检索并加载所需 schema，以减少输入 token 和误选。",
    background:
      "当 Agent 接入几十甚至上百个工具时，完整参数定义会显著占用上下文，增加延迟与成本，也会干扰工具选择。",
    content:
      "开发者可在请求中加入 tool_search，并通过 defer_loading 暂缓加载部分工具 schema。模型仍能看到工具名称与描述，真正需要时再请求完整参数；检索、加载和函数调用可在一个请求内完成。",
    impact:
      "Tool Retrieval 把“工具目录管理”变成模型运行时的一部分，为大型企业 Agent 提供了更可扩展的接口。效果仍取决于工具描述的清晰度与服务端可靠性。",
    verification: "官方原文与示例代码已核验",
    image: asset("assets/news/google-tools.png"),
    imageAlt: "Gemini API Tool Retrieval 官方配图",
    sourceUrl:
      "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/",
    sourceTitle: "Introducing Tool Retrieval in the Gemini API",
  },
  {
    id: "gemini-android",
    rank: "06",
    source: "Google",
    sourceType: "官方博客",
    topic: "产品",
    publishedAt: "2026-11-19T01:00:00+08:00",
    publishedLabel: "11.19 01:00",
    title: "Gemini App 下探低内存 Android 设备",
    summary:
      "Google 重新设计 Gemini App，使其可在 Android Go edition 等低内存设备运行，覆盖更多入门级手机用户。",
    background:
      "大量用户的日常设备内存有限，此前只能使用基础语音命令。生成式 AI 的普惠程度因此受硬件门槛限制。",
    content:
      "Google 表示，符合条件的 Android Go edition 设备现在可使用 Gemini App。核心体验针对低内存硬件重新设计，支持 45 种以上语言的 Gemini Live、摄像头识别与翻译，以及 Nano Banana 图像生成。",
    impact:
      "移动 AI 的用户增量将更多来自新兴市场和入门设备。低内存优化、网络成本与本地化能力将决定体验是否真正可用。",
    verification: "官方原文与设备范围已核验",
    image: asset("assets/news/gemini-android.webp"),
    imageAlt: "Gemini App Android 低内存设备官方配图",
    sourceUrl:
      "https://blog.google/innovation-and-ai/products/gemini-app/gemini-lower-memory-devices/",
    sourceTitle: "The Gemini app is now available on lower-memory Android devices.",
  },
  {
    id: "anthropic-ipo",
    rank: "07",
    source: "Anthropic",
    sourceType: "官方公告",
    topic: "商业",
    publishedAt: "2026-11-18T00:00:00+08:00",
    publishedLabel: "11.18",
    title: "Anthropic 以每股 83 美元推进 IPO",
    summary:
      "Anthropic 公布首次公开募股定价：9.8 亿股 A 类普通股，预计以 ANT 为代码在纳斯达克交易。",
    background:
      "前沿模型研发与算力投入持续攀升，AI 实验室正在进入更公开的资本市场，也面临更严格的治理与财务披露。",
    content:
      "Anthropic 公告称，IPO 定价为每股 83 美元，发行 9.8 亿股 A 类普通股；股份预计于 2026 年 11 月 19 日开始在纳斯达克交易，代码为 ANT。承销商另有 30 天选择权，可追加购买最多 1.47 亿股。",
    impact:
      "上市将提高资本获取能力，也会把模型安全承诺、算力支出和商业增长放到更公开的审视之下。公告不构成投资建议。",
    verification: "官方公告与发布时间已核验；数字保持原文口径",
    image: asset("assets/news/anthropic-ipo.jpg"),
    imageAlt: "Anthropic 官方新闻配图",
    sourceUrl: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering",
    sourceTitle: "Anthropic prices initial public offering",
  },
  {
    id: "anthropic-models",
    rank: "08",
    source: "Anthropic",
    sourceType: "官方博客",
    topic: "模型",
    publishedAt: "2026-11-09T12:00:00+08:00",
    publishedLabel: "11.9",
    title: "Claude Fable 5.2 与 Mythos 5.2 推向高难技术任务",
    summary:
      "两款模型共享底层能力，Fable 面向所有用户并提供更强生物与网络安全防护，Mythos 则通过验证项目开放。",
    background:
      "AI 编程与科研 Agent 正从短任务走向长时间、高复杂度的技术工作。能力提升同时放大了滥用与失控风险。",
    content:
      "Anthropic 称新模型在编程、推理、视觉和长时任务上有所提升，生成速度较上一代最高快 30%。两者使用同一底层模型，Fable 内置网络与生物安全防护，Mythos 面向通过验证的安全与生命科学研究。标准价格为每百万输入 token 8 美元、输出 token 40 美元。",
    impact:
      "模型公司正尝试用“同一能力、不同准入”平衡产品覆盖与高风险能力管控。基准表现与安全评估仍需结合第三方复测判断。",
    verification: "官方 Model Card 页面、价格与可用范围已核验",
    image: asset("assets/news/anthropic-models.jpg"),
    imageAlt: "Anthropic Claude Fable 与 Mythos 官方配图",
    sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
    sourceTitle: "Introducing Claude Fable 5.2 and Claude Mythos 5.2",
  },
];
