/** 站点文案与案例数据 */

export const RESUME_URL = "/projects/张喆涵个人简历.pdf";
export const CONTACT_PHONE = "18826079659";
export const CONTACT_EMAIL = "3062282106@qq.com";

export const NAV = [
  { href: "#experience", label: "实习经历" },
  { href: "#background", label: "项目背景" },
  { href: "#main-case", label: "营销自动化" },
  { href: "#agent", label: "Agent" },
  { href: "#method", label: "评测与迭代" },
  { href: "#sub-cases", label: "业务案例" },
  { href: "#projects", label: "项目集" },
  { href: "#about", label: "关于我" },
];

export const PLATFORM_METRICS = [
  { value: "56+", label: "AI 管线" },
  { value: "58", label: "覆盖游戏" },
  { value: "37,461", label: "累计调用 · 套" },
  { value: "50–200%", unit: "+", label: "单模块效率提升" },
  { value: "31.6%", label: "月均产量提升" },
  { value: "54.3%", label: "渠道单素材成本降低" },
];

export const PLATFORM_VALUE = [
  { title: "提效", value: "5,300+", unit: "套 / 月", label: "单月产量峰值" },
  { title: "降低门槛", value: "2", unit: "步", label: "上传素材，接收结果" },
  { title: "资产沉淀", value: "900+", unit: "套广告位", label: "规范内置，管线复用" },
  { title: "业务适配", value: "22+", unit: "业务环节", label: "赛事 · 运营 · 营销" },
];

export const CASE_RESULT = [
  { value: "150+", label: "单任务最多生成素材数，12–15 分钟交付" },
  { value: "90%", label: "模块验收一次通过率" },
  { value: "约 70%", label: "单张模型调用成本降幅" },
];


export const PIPELINE = [
  { no: "01", title: "需求解析", hint: "目标与参数", type: "execute", detail: "将自然语言目标拆成结构化任务，明确活动、输入素材与交付范围。", rule: "必填参数缺失或取值非法，拦截后续执行。" },
  { no: "02", title: "规格推导", hint: "渠道与资源位", type: "execute", detail: "从已上架模板与渠道配置读取尺寸、体积上限、安全区和批次规模。", rule: "规格必须有存量配置依据，无法推导时停止提交。" },
  { no: "03", title: "素材生成", hint: "生成与合成", type: "execute", detail: "按任务调用出图、编辑与合成工具，登记候选产物并关联本轮需求。", rule: "产物文件真实存在且可读取，才能进入质检。" },
  { no: "04", title: "客观校验 L1", hint: "确定性交付底线", type: "gate", detail: "逐张核验尺寸、比例、格式、透明底、体积上限与必填槽位。", rule: "硬性问题直接拦截，不进入视觉评分。" },
  { no: "05", title: "视觉质检 L2", hint: "逐张读取画面", type: "gate", detail: "由只读质检代理核对主体、文字、版式与角色身份一致性，返回结构化结论。", rule: "质检代理没有提交入口；缺少可用证据时不放行。" },
  { no: "06", title: "带改动重做", hint: "未通过时触发", type: "retry", detail: "根据缺陷修改参数与产物，重做后重新经过门禁；默认最多重做两次。", rule: "指纹校验禁止原样重发；预算用尽或核验异常，升级人工确认。" },
  { no: "07", title: "交付与报告", hint: "成品与质量结论", type: "deliver", detail: "汇总成品、版本与检查结论，将不可交付项和升级原因一并记录。", rule: "仅交付达标产物，业务在终点验收并决定上架。" },
];

export const AGENT_ROLES = [
  { title: "执行代理", text: "组织任务、派发工具与汇总交付，承担流程推进。" },
  { title: "创意代理", text: "处理内容与生成策略，在任务边界内产出方案。" },
  { title: "视觉代理", text: "承担视觉制作与修改，产物与当前任务关联。" },
  { title: "质检代理", text: "独立检查产物，以只读权限给出质量结论。" },
];

export const QUALITY_METRICS = [
  { value: "84.6%", label: "第一版即交付", sample: "55 / 65 个作品级轮次" },
  { value: "90.8%", label: "最终交付合格率", sample: "59 / 65 个作品级轮次" },
  { value: "57.1%", label: "自动重做自愈率", sample: "4 / 7 个重做轮次" },
  { value: "84.3%", label: "全量自主交付率", sample: "59 / 70 个全量轮次" },
];

export const EVAL_SUITE = [
  { count: "26", title: "归档准入对抗矩阵", text: "验证交付物归属与归档准入边界。" },
  { count: "29", title: "像素指纹矩阵", text: "核对重做是否产生了真实改动。" },
  { count: "12", title: "防抖边界用例", text: "覆盖重复提交与临界状态场景。" },
];

export const ITERATIONS = [
  { no: "P0", count: "5 轮", title: "画面核验未取到证据", decision: "先加固证据采集：核验前确保产物可读、可判，减少无证据的人工确认。" },
  { no: "P0", count: "2 轮", title: "核验链路故障", decision: "把链路重试与作品重做分开，让基础设施故障不消耗内容重做预算。" },
  { no: "P1", count: "4 轮", title: "作品缺陷仍未解决", decision: "按缺陷类型分配重做预算，版式问题调整参数，主体问题优先换策略。" },
];

export const HUMAN_COMPARE = [
  ["协作", "运营 ↔ 设计反复对齐", "运营配置，系统执行"],
  ["生产", "逐张制作", "分钟级批量交付"],
  ["扩产", "加人、加班", "复制规则"],
];

export const AI_COMPARE = [
  ["输入", "提示词", "企业资产 + 渠道 + 业务规则"],
  ["输出", "质量波动的半成品", "可投放成品"],
  ["复用", "每次重来", "跨公司 / 行业配置复用"],
];

export const MAIN_RESULTS = [
  { value: "40,000+", unit: "资源", label: "回流模块累计素材产出" },
  { value: "约50", unit: "倍", label: "产出效率提升" },
  { value: "70%", unit: "", label: "素材生成成本降低" },
  { value: "90%", unit: "", label: "业务验收一次通过率" },
  { value: "94%+", unit: "", label: "生成良品率" },
  { value: "20+", unit: "项", label: "已落地项目" },
];

export const PROJECTS = [
  { no: "01", title: "AI 分镜助手", desc: "将脚本拆解为分镜，把图像与视频生成衔接为异步任务。", tags: ["脚本拆解", "视频生成", "异步任务"], image: "/projects/分镜.png" },
  { no: "02", title: "H5 组件生成", desc: "按页面布局与参考风格生成组件，适配不同活动的视觉需求。", tags: ["组件生成", "布局匹配", "风格跟随"], image: "/projects/H5.webp" },
  { no: "03", title: "字效设计", desc: "从古风、金属、霓虹等风格中选择，为游戏标题和活动主视觉生成字效。", image: "/projects/flowx/ai-game-title-styles.webp" },
  { no: "04", title: "Logo 创作模块", desc: "内置六类风格模板，支持 Logo 创作及配套品牌延展。", tags: ["配套延展", "多尺寸", "多模型"], image: "/projects/logo.webp" },
  { no: "05", title: "宣发物料自动化管线", desc: "上传 KV 参考图，生成组件库并自动切图、打包交付。", tags: ["KV 参考图", "组件生成", "生产可用"], image: "/projects/H5智能制作.webp" },
  { no: "06", title: "智能定妆照", desc: "封装定妆照、人物三视图与换衣流程，支持批量处理。", tags: ["质感保留", "批量处理", "肤色矫正"], image: "/projects/定妆照.webp" },
];

export const CANVAS_DEMOS = [
  { title: "小游戏画布", desc: "以参考图拓展同风格游戏界面，拆分按钮和文字层，导出整图或独立素材供开发使用。", video: "/projects/flowx/mini-game-canvas-demo.mp4", poster: "/projects/flowx/mini-game-canvas-poster.webp" },
  { title: "无限画布", desc: "用节点串联出图、3D 导演台运镜、双参考视频生成和补帧，在一张画布上完成从构思到成片的流程。", video: "/projects/flowx/infinite-canvas-demo.mp4", poster: "/projects/flowx/infinite-canvas-poster.webp" },
];

export const WORKFLOW_DEMOS = [
  { title: "资源位", video: "/projects/flowx/vfx-kv-extend.mp4", poster: "/projects/flowx/vfx-kv-extend-poster.webp" },
  { title: "原位超级拆分", video: "/projects/flowx/vfx-image-split.mp4", poster: "/projects/flowx/vfx-image-split-poster.webp" },
  { title: "角色动作迁移", video: "/projects/flowx/vfx-motion-transfer.mp4", poster: "/projects/flowx/vfx-motion-transfer-poster.webp" },
];

export const DYNAMIC_GIF_COLS = [
  ["/projects/gif1.mp4"],
  ["/projects/gif2.mp4"],
  ["/projects/gif3.mp4"],
];

export const SIMPLIFY_LANES = [
  { tag: "传统流程", steps: "制作 AE 工程 / 找规范 / 手动导出" },
  { tag: "商业平台", steps: "上传 KV / 写提示词 / 调参数 / 导出 / 转格式" },
  { tag: "FlowX", steps: "上传 KV / 导出", highlight: true },
];

export const INTERNSHIPS = [
  {
    company: "逸仙集团",
    team: "IT 中心",
    logo: { src: "/projects/yatsen-group-logo.png", width: 596, height: 335 },
    role: "AI 产品实习生",
    start: "2026-01",
    end: "2026-04",
    summary: "面向完美日记、科兰黎等品牌，负责飞书和企业微信智能体的产品规划、需求拆解、原型设计和效果验收。为私域运营智能体设计 RAG 知识库，支持品牌知识检索与回答溯源。同时参与品牌小程序和商城后台的权益礼金、礼品券功能设计。",
    demos: [
      {
        id: "zhixu",
        title: "品牌知识库搭建与RAG工程",
        lead: "为员工和外部 Agent 提供统一的企业知识检索服务。",
        paragraphs: [
          "设计并搭建品牌知识库",
          "员工通过网页查询，外部 Agent 通过 MCP 按同一权限检索有效资料并回读原文。结合混合检索、Rerank 重排和分阶段结果对照，定位召回遗漏与排序问题。",
        ],
        video: "/projects/zhixu-knowledge-demo.mp4",
        poster: "/projects/zhixu-knowledge-demo-poster.webp",
      },
      {
        id: "private-agent",
        title: "企微私域客服智能体",
        paragraphs: [
          "设计达尔肤企微私域客服智能体。会话与记忆按品牌和用户隔离，后续咨询可沿用已确认的肤质、偏好等信息。回复评价经复核后回流知识与评测集。",
        ],
        video: "/projects/private-agent-launch.mp4",
        poster: "/projects/private-agent-launch-poster.webp",
      },
      {
        id: "galenic-checkin",
        title: "科兰黎小红书门店打卡小程序",
        paragraphs: [
          "把门店内容沉淀为可复用资产，生成受品牌已确认的事实约束，草稿预生成入库、原子分发，小程序与服务端、Agent 共用同一套接口。",
        ],
        video: "/projects/galenic-checkin-demo.mp4",
        poster: "/projects/galenic-checkin-demo-poster.webp",
      },
    ],
  },
  {
    company: "网易互娱",
    team: "管线生产与设计组",
    logo: { src: "/projects/netease-games-logo.png", width: 177, height: 58 },
    role: "AIGC 产品实习生",
    start: "2026-04",
    end: "2026-11",
    summary: "参与游戏美术 AIGC 平台建设，为游戏运营和设计团队设计素材生产管线。负责多模态 Agent 的设计与搭建，编排执行、创意、视觉和质检四类角色，制定 12 项评测维度及验收标准。相关管线的生产效率提升约 75%。",
  },
];

export const ABOUT_SKILLS = [
  "产品原型与 Spec",
  "AI 全栈",
  "AIGC 创作",
  "Agent 编排与评测",
  "Figma",
  "Claude Code",
  "Blender",
  "ComfyUI",
];

export const STRENGTHS = [
  ["01", "业务问题抽象", "结合用户反馈与任务路径，识别高频生产问题，把业务经验、渠道规范和素材要求转为可配置规则。"],
  ["02", "AI 机制设计", "为模型与 Agent 定义路由、执行契约、验收门禁和异常恢复，让生成能力能够承担具体任务。"],
  ["03", "复杂流程产品化", "梳理多角色、多工具的协作路径，将批量生产、异步状态与结果交付组织为统一任务流程。"],
  ["04", "跨团队落地", "协同运营、美术推进模块上线，对齐输入规范与业务验收标准，持续跟进使用反馈和迭代。"],
  ["05", "原型与 MVP 验证", "使用 Figma 完成交互与高保真原型，编写 Spec，理解前后端协作与异步任务状态，推进可行性验证。"],
  ["06", "效果评估与成本控制", "用评测集验证权限、重做与状态边界，分别观察一次通过、自愈和人工介入；用分层路由平衡调用成本。"],
];

export const AGENT_PAST = ["找到正确模块", "理解并填写参数", "上传与引用素材", "等待并检查状态", "手动进入下一步"];
export const AGENT_NOW = ["描述批量目标", "自动拆解步骤", "批量调用工具", "跟踪与失败恢复", "交付完整结果"];
export const AGENT_LOOP = ["任务拆解", "工具调用", "状态反馈", "异常处理", "结果交付"];
export const AGENT_PROTOCOL = ["能力清单", "输入输出", "状态反馈", "异常协议"];
export const AGENT_TOOLS = ["资源生成", "素材管理", "动态生成", "任务中心"];

export const GUARD_STEPS = [
  { no: "01", title: "真实痛点", text: "一线生产和真实反馈" },
  { no: "02", title: "值不值得做", text: "频次 × 收益，对照投入 × 风险" },
  { no: "03", title: "按标准验收", text: "对照交付标准逐项过" },
  { no: "04", title: "用数据复盘", text: "用量、失败、反馈，驱动下一轮" },
];

export const GUARD_ROUTES = [
  { tag: "确定性任务", title: "优先工具", text: "切图、压缩、命名、分组、多规格导出" },
  { tag: "生成性任务", title: "调用模型", text: "选题、风格、角色与画面；人留验收" },
  { tag: "低频或已成熟", title: "接入或不做", text: "市场已有、或用量低投入大的，不重复建设" },
  { tag: "成本判断", title: "把额度花在生成上", text: "一次调用不贵，重试和人工返工才贵" },
];

export const REPEAT_OLD = ["需求方提单", "等待排期", "人工处理", "交付"];
export const REPEAT_NEW = ["选业务场景", "上传素材自动处理", "交付"];
export const REPEAT_CASES = [
  {
    title: "选手定妆照",
    flow: "传统流程 → 专业效率管线 → AI 网页服务",
    note: "历年管线实战，约减少",
    stat: "83%",
    after: "人力处理投入",
    images: ["/projects/定妆照界面.png", "/projects/定妆照展示.webp"],
  },
  {
    title: "Logo 智能延展",
    flow: "逐个调整 / 命名 / 打包 → 专业效率管线 → 算法智能处理",
    stat: "80%",
    extra: "提效 400%",
    note: "机械操作耗时减少",
    images: ["/projects/logo延展1.png", "/projects/logo延展2.png"],
  },
  {
    title: "多渠道资源位",
    flow: "裁切 / 压缩 / 转格式 / 命名 → 专业效率管线 → 算法智能处理",
    stat: "50%",
    note: "多环节操作封装为自动化流程，提效",
    images: ["/projects/资源位1.png", "/projects/资源位2.webp"],
  },
];

export const SCENE_ROLES = [
  { title: "美术人员", text: "减少重复操作，把时间留给创意、视觉判断与最终质检。" },
  { title: "业务人员", text: "简单、标准化任务可自助完成，减少提单与等待排期。" },
];

export const SCENE_USE_CASES = [
  { title: "视觉生成", text: "端内 banner、周边素材、海报" },
  { title: "赛事生产", text: "选手定妆照、标题设计、赛事资源位" },
  { title: "广告适配", text: "回流广告、短视频封面、渠道素材" },
  { title: "品牌延展", text: "Logo 延展、描边、多规格适配" },
  { title: "动效包装", text: "循环动效、模板化动画、批量成片" },
  { title: "交付处理", text: "裁切、压缩、格式、命名、归档" },
];
