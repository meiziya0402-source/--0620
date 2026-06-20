import { Quest, DayLifeItem, SkillItem, VideoItem, WorkItem, ArmoryItem } from './types';

export const MAIN_QUESTS: Quest[] = [
  {
    id: 'm1',
    title: '突破全栈架构边界',
    description: '独立开发基于 Node.js 弹性调度的多人实时协作画板，支持高稳定 Canvas 同步。',
    rewards: '解锁「系统架构师」徽章 / 深度认知 WebSocket 集群扩容机制 / 物理引擎离线同步技术',
    status: 'in-progress',
    difficulty: 'S',
    percentage: 75
  },
  {
    id: 'm2',
    title: '地球游历计划（30个城市）',
    description: '深度体验并记录 30 个不同城市的 culture 与技术社区氛围，探索数字游民生活方式。',
    rewards: '解锁「数字游牧民」特殊称号 / 累积 30+ 地方志影像日记 / 建立跨地域技术伙伴网络',
    status: 'in-progress',
    difficulty: 'A',
    percentage: 20
  },
  {
    id: 'm3',
    title: '构建高质量个人知识母体',
    description: '完备整理五年累积的技术弹药库、设计系统与自动化脚本，实现 90% 重复工作模板化。',
    rewards: '解锁「效率大师」终极形态 / 极速开发套件「Armory Core」/ 产出 10+ 篇深度技术指南',
    status: 'completed',
    difficulty: 'A',
    percentage: 100
  },
  {
    id: 'm4',
    title: '掌握 WebGL 粒子动力学与着色器',
    description: '深入学习三维着色器语言 GLSL，能通过原生 WebGL 或 Three.js 独立手写百万级粒子流体特效。',
    rewards: '获得「视觉魔法师」标签 / 独立手写 5 款 Awwwards 级别视觉艺术互动网站',
    status: 'in-progress',
    difficulty: 'S',
    percentage: 45
  }
];

export const SIDE_QUESTS: Quest[] = [
  {
    id: 's1',
    title: '完成一次 48H 生存黑客马拉松',
    description: '在无预先准备情况下加入极限编码赛，独自设计并完成一款结合生动视觉的创意产品。',
    rewards: '体力上限永久提升 / 获得极限交付思维模型 / 获得最具极客范项目奖项',
    status: 'completed',
    difficulty: 'S',
    percentage: 100
  },
  {
    id: 's2',
    title: '抖音/社交媒体技术分享受众增长',
    description: '将深奥的 WebGL、创意前端动画和 Vibe Coding 概念转换为通俗易懂的视觉短视频，实现两万粉丝。',
    rewards: '「技术播种者」声望提升 / 磨炼视频叙事与高密度知识包装技巧 / 认识同行创作者',
    status: 'in-progress',
    difficulty: 'B',
    percentage: 60
  },
  {
    id: 's3',
    title: '设计一款 Web Audio 粒子粒子合成器',
    description: '利用 Web Audio API 捕获声音波形，将谐波频率映射为环形画布上的动态星云。',
    rewards: '掌握基础声学信号处理 / 精通音频振荡器与动态节点链 / 获得极高完成度创意单品',
    status: 'completed',
    difficulty: 'A',
    percentage: 100
  },
  {
    id: 's4',
    title: '践行年度数字极简主义与健身习惯',
    description: '实现硬拉 1.5 倍体重、跑步 10 公里跑进 48 分钟内；非工作数字设备时间控制在 2 小时/天。',
    rewards: '敏捷性 +20% / 专注度显著回升 / 拥有随时进入黑客流态（Flow State）的体魄',
    status: 'in-progress',
    difficulty: 'A',
    percentage: 80
  },
  {
    id: 's5',
    title: '写一款超美观的纯 CSS 创意排版网格',
    description: '不依赖大体积框架，用纯 CSS Grid、Subgrid、以及酷炫的混合模式，设计一套杂志排版风极具视觉冲击力的网格。',
    rewards: '精通现代化 CSS 复杂布局标准 / 被多个设计灵感网站收录 / 丰富作品集底色',
    status: 'completed',
    difficulty: 'B',
    percentage: 100
  }
];

export const TODAY_LIFE: DayLifeItem[] = [
  {
    id: 'l1',
    time: '08:30 AM',
    category: 'sport',
    title: '晨跑与自然共振',
    content: '绕湖晨跑 5.2 公里，清晨的冷空气、雾汽、水鸟的掠影让大脑迅速清空，恢复了最深层的宁静。',
    mood: '🔋 精力 100%'
  },
  {
    id: 'l2',
    time: '10:30 AM',
    category: 'code',
    title: '优化主页点阵矩阵追踪逻辑',
    content: '重构了 React 平滑过渡系数（Lerp Factor），用轻量级的 RequestAnimationFrame 实现完美顺滑的鼠标动态交互，解决了低端屏的微小抖动。',
    mood: '🧠 灵感爆棚 95%'
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: '【设计美学】重做个人网站！我是如何极致打磨每一像素的阴影 and 间距的？',
    duration: '03:40',
    likes: '4.5w',
    comments: '3.8k',
    shares: '1.2w',
    views: '15.2w',
    publishDate: '2026-06-15',
    tags: ['网页设计', 'CSS', 'Tailwind', '美学'],
    modalId: '7582247129268129043',
    description: '个人站点应该是我们极客的门面。这次带大家从零重构，讲解如何运用高对比色、柔和漫散射霓虹、及渐变边框实现极致呼吸感排版。'
  },
  {
    id: 'v2',
    title: '【粒子文字】怎么用 Canvas 制作黑客帝国般的动态粒子粒子汇聚？',
    duration: '04:15',
    likes: '2.1w',
    comments: '1.9k',
    shares: '5.4k',
    views: '9.8w',
    publishDate: '2026-06-10',
    tags: ['Canvas', '极客创意', '核心算法', 'Hacker'],
    modalId: '7582247129268129042',
    description: '深入粒子文字原理！带大家逐像素读取离屏画布数据，通过缓动因子 (Lerp) 和引力方程引爆屏幕上的百万行点阵汇聚。'
  },
  {
    id: 'v3',
    title: '【VLOG】数字游民生活日记：带着键盘和笔记本去旅行',
    duration: '06:10',
    likes: '1.5w',
    comments: '920',
    shares: '4.2k',
    views: '15.4w',
    publishDate: '2026-06-05',
    tags: ['数字游民', '随笔VLOG', '心流体验', '今日生活'],
    modalId: '7582247129268129041',
    description: '探索白天看海、爬山，晚上坐在温暖的小酒馆里吹着风写代码是一种什么样的绝对心流。用镜头记录下山川和写在咖啡馆代码中相碰撞的瞬间。'
  },
  {
    id: 'v4',
    title: '【程序员桌搭】重度机械美学！程序员的极客光影改造！',
    duration: '03:15',
    likes: '2.3w',
    comments: '2.5k',
    shares: '8.9k',
    views: '24.5w',
    publishDate: '2026-06-02',
    tags: ['桌搭分享', '极客硬件', '生产力工具', '美学'],
    modalId: '7582247129268129040',
    description: '这可能是最让人舒适的冷色调与霓虹氛围桌面。自制流光溢彩氛围灯带、单片机屏幕以及副屏专属的炫酷矩阵波形动效。内附全套软硬件清单。'
  },
  {
    id: 'v5',
    title: '【Vibe Coding】为什么在人工智能时代，我们要用直觉写代码？',
    duration: '04:12',
    likes: '8.4k',
    comments: '1.2k',
    shares: '1.9k',
    views: '9.6w',
    publishDate: '2026-05-28',
    tags: ['AI编码', '开发者日常', '科技博主', '思考'],
    modalId: '7582247129268129039',
    description: '深度分析 AI 提效后，开发者的核心壁垒是什么。不是繁琐的样板代码，而是直觉、美学感知度和将各种天马行空的想法融合（Vibe）的能力。'
  },
  {
    id: 'v6',
    title: '【极光渲染管道】我用纯 React 实现了梦幻极光！',
    duration: '02:45',
    likes: '1.2w',
    comments: '840',
    shares: '3.1k',
    views: '12.8w',
    publishDate: '2026-05-18',
    tags: ['创意前端', 'React', 'Canvas', '动效'],
    modalId: '7582247129268129038',
    description: '拆解如何运用一维噪声和贝塞尔曲线做微调，直接用 React State 控制百万级顶点的重绘。这个极光简直太治愈了，来看保姆级核心数学公式。'
  },
  {
    id: 'v7',
    title: '【碰撞沙盒】用纯 TypeScript 实现一个解压重力学碰撞弹性球！',
    duration: '05:02',
    likes: '3.2w',
    comments: '2.9k',
    shares: '9.1k',
    views: '18.5w',
    publishDate: '2026-05-12',
    tags: ['物理引擎', 'TypeScript', '双向碰撞', '减压'],
    modalId: '7582247129268129037',
    description: '纯向量几何计算与动量守恒公式！带大家一步一个脚印实现完整的圆体物理碰撞动力学碰撞。看着上百个小球碰撞时，正弦音效被平滑合成。'
  },
  {
    id: 'v8',
    title: '【星云粒子】Web Audio 声音可视化：捕获周围的星尘！',
    duration: '03:50',
    likes: '7.8k',
    comments: '560',
    shares: '1.5k',
    views: '8.1w',
    publishDate: '2026-05-02',
    tags: ['声音艺术', 'HTML5Canvas', 'WebAudio', '黑客风'],
    modalId: '7582247129268129036',
    description: '用 Web Audio API 捕捉环境麦克风的频率数据，然后利用 Fast Fourier Transform 计算出频谱，直接喂到粒子轨道重力方程中。弹琴时粒子就像星云一样扩散！'
  },
  {
    id: 'v9',
    title: '【效率革命】我是如何靠「知识弹药库」跳过90%的重复开发的？',
    duration: '05:30',
    likes: '1.9w',
    comments: '1.8k',
    shares: '11.2k',
    views: '19.8w',
    publishDate: '2026-04-20',
    tags: ['工作效率', 'GitHub开源', '架构设计', '效率工具'],
    modalId: '7582247129268129035',
    description: '开发个人网站或小程序，不应该每次都重头开始写。教你构建一套高度抽象和封装的 UI 及工具函数库，通过一键命令直接同步常用架构，极大释放创造力。'
  },
  {
    id: 'v10',
    title: '【GLSL着色器】零基础入门 WebGL：从片段着色器渲染梦幻星空',
    duration: '06:40',
    likes: '1.1w',
    comments: '980',
    shares: '3.4k',
    views: '11.2w',
    publishDate: '2026-04-10',
    tags: ['WebGL', 'GLSL', '渲染管线', '视觉特效'],
    modalId: '7582247129268129034',
    description: '带你掀开 GPU 硬件级渲染的神秘面纱！从顶点缓冲区开始，学习编写极具像素高级质感的 3D 暗夜星云片段渲染代码。'
  },
  {
    id: 'v11',
    title: '【性能优化】流畅重绘 60FPS！用 RequestAnimationFrame 玩转大屏渲染插值',
    duration: '04:55',
    likes: '2.4w',
    comments: '1.5k',
    shares: '6.2k',
    views: '14.2w',
    publishDate: '2026-04-01',
    tags: ['前端开发', '动画瓶颈', 'FPS', '渲染优化'],
    modalId: '7582247129268129033',
    description: '你真的懂得如何把重绘消耗控制在毫秒内吗？解析 React 渲染插值和 WebGL 帧率对齐的最佳平滑姿势，终结掉帧和画面微抖动。'
  },
  {
    id: 'v12',
    title: '【纯CSS神技】丢掉庞大的 UI 组件，用纯 Grid 和混合模式制作杂志级前卫排版',
    duration: '03:55',
    likes: '1.6w',
    comments: '750',
    shares: '2.9k',
    views: '9.5w',
    publishDate: '2026-03-20',
    tags: ['CSS', '排版设计', 'Grid', '不规则排版'],
    modalId: '7582247129268129032',
    description: '深度体验强大的 CSS Subgrid 及不规则框流排布。教你用精简的代码渲染出国际杂志般的倾斜渐变、卡片层叠与酷炫多轨道网格。'
  },
  {
    id: 'v13',
    title: '【多人协作画板】打造高稳定性 Canvas 多人同屏同步协作系统',
    duration: '07:20',
    likes: '3.8w',
    comments: '4.2k',
    shares: '15.4k',
    views: '28.9w',
    publishDate: '2026-03-08',
    tags: ['WebSocket', '多人协作', '架构扩展', '全栈开发'],
    modalId: '7582247129268129031',
    description: '如何承载百人同屏实时挥舞画笔？演示心跳包调校、物理级平滑插值路径拟合、与 Node 服务端弹性伸缩的优雅工程实践。'
  },
  {
    id: 'v14',
    title: '【开发心流】如何开启极致深度专注的 Hacker Flow State 状态？',
    duration: '05:15',
    likes: '2.6w',
    comments: '2.1k',
    shares: '7.8k',
    views: '16.4w',
    publishDate: '2026-02-25',
    tags: ['黑客心流', '深度专注', '效率工具', '极客生活'],
    modalId: '7582247129268129030',
    description: '分享我如何在繁杂的信息干扰中实现每天4次完美高深度代码专注。关于环境光、机械键盘段落感、数字极简主义清单的私人硬核食谱。'
  }
];

export const WORKS: WorkItem[] = [
  {
    id: 'w1',
    title: 'Aurora Shader Portal (极光视界着色器门户)',
    description: '基于 WebGL 与自定义片段着色器（Fragment Shader）渲染的高度可定制、抗锯齿梦幻级虚拟极光效果。',
    longDescription: '该项目采用纯原生 WebGL 实现超高性能渲染，通过一维和二维 Simplex 噪音公式动态叠加出变幻无穷、多层次的极光绸带。支持交互式调整波长、极光色系梯度、重力变形和风速。利用多重渲染目标（MRT）和后期高光渐变，烘托出极度舒适的数字梦境场景。',
    tags: ['WebGL', 'GLSL', 'React', 'Noise Algorithms', 'Creative Coding'],
    githubUrl: 'https://github.com/meiziya/aurora-shader-portal',
    demoUrl: '#',
    featured: true,
    vibeFactor: '🌌 Hyper-Performance Visual Shader'
  },
  {
    id: 'w2',
    title: 'Spectra Nebula (Web Audio 动态粒子星云)',
    description: '实时音频采样信号分析仪，具有重力计算和弹性连接点的流体声学可视化引擎。',
    longDescription: '通过调用 Web Audio API 实现环境音频的实时傅里叶变换（FFT），获得不同频段的能量值。之后将低、中、高频的能量分配为引力、斥力和粒子放射源的大小，在一款自定义粒子重力沙盒中进行模拟。当你播放交响乐或哼唱时，画布会根据节奏瞬间绽放出极其绚烂、符合物理力学规则的水墨流体星云图案。',
    tags: ['Web Audio API', 'Physics Canvas', 'Soundscapes', 'Framer Motion'],
    githubUrl: 'https://github.com/meiziya/spectra-nebula',
    demoUrl: '#',
    featured: true,
    vibeFactor: '🎵 Acoustics Particle Gravity Sandbox'
  },
  {
    id: 'w3',
    title: 'Cyberpunk Command Suite (赛博终极黑客控制台)',
    description: '专为极客定制、集成了思维导图、快速 system 监视和多重仿真终端（Mock SSH）的高对比度操控板。',
    longDescription: '完全采用 Tailwind Grid 结构搭建，完美复刻复古工业操作员仪表盘的硬核质感。内含自主编写的实时命令解析器，支持查看模拟硬件利用率、编辑待办清单、查阅快捷文档，更有经典的跳舞粒子矩阵（Matrix Shower）装饰组件，为日常开发注入满满仪式感。',
    tags: ['Tailwind CSS', 'CSS Grid', 'Mock Terminal', 'JetBrains Mono', 'System Theme'],
    githubUrl: 'https://github.com/meiziya/cyberpunk-command-suite',
    demoUrl: '#',
    featured: true,
    vibeFactor: '⌨️ Brutalist Cybernetics Interface'
  },
  {
    id: 'w4',
    title: 'Gravity Cascade Sandbox (重力级联碰撞沙盒)',
    description: '完全由 TypeScript 实现的双物理碰撞引擎模拟器，配以炫目的动态色彩渲染和微动连线效果。',
    longDescription: '这是一个可以用作正念冥想或日常减压的完全客户端模拟项目。用户可以通过点击和拖拽在画布内创建数百个带材质和质量的钢性弹力球，球体相互撞击时会根据其速度和相对角度产生柔和的正弦合成音效。球体距离较近时会在其重心点间绘制渐变的能量流连线，产生惊人、自然的几何衍生艺术。',
    tags: ['HTML5 Canvas', 'Physics Engine', 'Visual Arts', 'TypeScript'],
    githubUrl: 'https://github.com/meiziya/gravity-cascade',
    demoUrl: '#',
    featured: false,
    vibeFactor: '🌀 Collision Sound Synth Art'
  }
];

export const ARMORY: ArmoryItem[] = [
  {
    id: 'a1',
    title: 'Awwwards Creative Inspirations Collection',
    category: 'Design',
    description: '全球最新最潮的可交互、高完成度独立数字作品灵感、转场微动效和高保真排版集锦，创意开发的弹药来源。',
    link: 'https://www.awwwards.com/',
    badge: '灵感黑料',
    saveCount: 342
  },
  {
    id: 'a2',
    title: 'Tailwind CSS v4 Standard Reference Card',
    category: 'Development',
    description: '更轻、更快、原生基于 CSS 的新版 Tailwind v4 实用指南。包含全新的 @theme 配置机制和高级容器查询支持。',
    link: 'https://tailwindcss.com/',
    badge: '架构利器',
    saveCount: 512
  },
  {
    id: 'a3',
    title: 'Framer Motion Interactive Animation Recipes',
    category: 'Inspiration',
    description: '极为精致的 React 动作组配置食谱，帮助你迅速实现页面转场、无缝布局形变（LayoutId）、卡片层叠与多重弹动效果。',
    link: 'https://motion.dev/',
    badge: '极力推荐',
    saveCount: 228
  },
  {
    id: 'a4',
    title: 'Raycast Dynamic Workflows & Automation Plugins',
    category: 'Productivity',
    description: '跳过冗长的操作系统点选动作！利用快捷键和脚本一键生成开发目录、管理剪贴板、翻译文本以及操控本地资源。',
    link: 'https://www.raycast.com/',
    badge: '效率榨汁机',
    saveCount: 195
  },
  {
    id: 'a5',
    title: 'Read.cv - Architectural Portfolio Platform',
    category: 'Productivity',
    description: '最受全球数字设计和前端程序员喜爱的极简、模块化个人履历排版灵感站。其字体和极少主义的排版风格是高级感的不二法门。',
    link: 'https://read.cv/',
    badge: '排版圣经',
    saveCount: 167
  },
  {
    id: 'a6',
    title: 'Google Google Arts & Culture WebGL Lab',
    category: 'Learning',
    description: '由谷歌艺术实验室推出的顶尖 WebGL、3D 空间测绘可视化实验平台。包含多款开源的百万级粒子深度映射和流体模拟算法。',
    link: 'https://artsandculture.google.com/',
    badge: '美学巅峰',
    saveCount: 104
  }
];

export const SKILLS: SkillItem[] = [
  { name: 'TypeScript / React', level: 98, category: 'Frontend' },
  { name: 'WebGL / GLSL Shaders', level: 92, category: 'Frontend' },
  { name: 'HTML5 Canvas / Math Animations', level: 95, category: 'Frontend' },
  { name: 'Tailwind CSS / Creative layouts', level: 99, category: 'Frontend' },
  { name: 'Node.js / Websockets / Express', level: 88, category: 'Backend' },
  { name: 'Figma / UIUX Design Systems', level: 90, category: 'Design/Tools' },
  { name: 'Video Editing / Narrative Storytelling', level: 85, category: 'Soft Skills' },
  { name: 'Digital Minimal / Deep Focus Mindset', level: 90, category: 'Soft Skills' }
];
