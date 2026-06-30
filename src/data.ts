import { Quest, DayLifeItem, SkillItem, VideoItem, WorkItem, ArmoryItem } from './types';

export const MAIN_QUESTS: Quest[] = [
  {
    id: 'm1',
    title: '湖北大学，读电子与通信工程专业。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'A',
    percentage: 100,
    date: '2017.09',
    icon: 'graduation',
    type: 'main'
  },
  {
    id: 'm2',
    title: 'To B 硬件产品经理。',
    description: '聚焦手持终端领域，开始站在用户、市场与研发之间思考产品价值。',
    rewards: '',
    status: 'completed',
    difficulty: 'S',
    percentage: 100,
    date: '2020.08',
    icon: 'briefcase',
    type: 'main'
  },
  {
    id: 'm3',
    title: 'To C 硬件产品经理。',
    description: '进出行终端赛道，面对更广泛的消费者需求与产品体验挑战。',
    rewards: '',
    status: 'completed',
    difficulty: 'S',
    percentage: 100,
    date: '2024.03',
    icon: 'rocket',
    type: 'main'
  }
];

export const SIDE_QUESTS: Quest[] = [
  {
    id: 's1',
    title: '大学生创业中心',
    description: '组织跳蚤市场、创业知识竞答等活动。',
    rewards: '',
    status: 'completed',
    difficulty: 'C',
    percentage: 100,
    date: '2013.10',
    icon: 'shop',
    type: 'side'
  },
  {
    id: 's2',
    title: '搭建「天之悠 Yo」大学生兼职平台。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'B',
    percentage: 100,
    date: '2016.09',
    icon: 'globe',
    type: 'side'
  },
  {
    id: 's3',
    title: '组队摆地摊卖泡泡机，日营业额最高突破 2 万元。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'A',
    percentage: 100,
    date: '2020.05',
    icon: 'flame',
    type: 'side'
  },
  {
    id: 's4',
    title: '义乌江北下朱尝试直播带货，失败告终。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'A',
    percentage: 100,
    date: '2020.07',
    icon: 'flame',
    type: 'side'
  },
  {
    id: 's5',
    title: '接触 ChatGPT。第一次感受到 AI 对个人生产力的巨大放大效应。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'B',
    percentage: 100,
    date: '2023.07',
    icon: 'sparkles',
    type: 'side'
  },
  {
    id: 's6',
    title: '发布第一条 AI 科普短视频。',
    description: '尝试把自己的学习和思考分享给更多人。',
    rewards: '',
    status: 'completed',
    difficulty: 'B',
    percentage: 100,
    date: '2025.08',
    icon: 'tv',
    type: 'side'
  },
  {
    id: 's7',
    title: '沉溺玩小龙虾，开始AI编程。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'S',
    percentage: 100,
    date: '2026.03',
    icon: 'code',
    type: 'side'
  },
  {
    id: 's8',
    title: '上线了我的个人网站。',
    description: '',
    rewards: '',
    status: 'completed',
    difficulty: 'S',
    percentage: 100,
    date: '2026.06',
    icon: 'rocket',
    type: 'side'
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: '0成本拥有ai提示词神器，再也不用为视频分镜发愁',
    duration: '02:15',
    likes: '3251',
    comments: '189',
    shares: '420',
    views: '12.6W',
    publishDate: '2026-06-20',
    tags: ['AI分镜', '提示词神器', '自媒体提效'],
    coverUrl: '/src/assets/images/mzy_avatar_1781950437481.jpg',
    coverText: '生成所有视频分镜提示词\n只需要一句话',
    coverSubtext: '为什么才告诉我',
    coverStyleType: 'yellow-box',
    modalId: '7582247129268129043',
    description: '本视频介绍如何零成本快速生成契合分镜脚本的高质量 AI 提示词，一句话即可生成完整的分镜提示词链条。'
  },
  {
    id: 'v2',
    title: '一键生成生图工具，调用nano banana，不限次数？ 那我之前花的会员算什么，冤种一个。',
    duration: '01:45',
    likes: '1885',
    comments: '98',
    shares: '156',
    views: '12.3W',
    publishDate: '2026-06-18',
    tags: ['生图工具', 'Nano Banana', '生图不限次'],
    coverUrl: '/src/assets/images/mzy_precise_real_avatar_1781950965332.jpg',
    coverText: 'Nano banana 生图次数不够用？\n为什么才告诉我国内生成工具\n调用Nano banana，并不限次数',
    coverSubtext: '一键生成生图工具',
    coverStyleType: 'yellow-box',
    modalId: '7581885023704354067',
    description: '粉丝反馈 Nano Banana 的免费生图额度总是不够用？本期视频带你使用一键构建专属于你自己的生图工具，从而突破生图次数限制，彻底实现生图自由。'
  },
  {
    id: 'v3',
    title: 'GEMINI可以一键生成写真APP 那我之前花大几千拍的写真算什么，算我钱多吗',
    duration: '03:10',
    likes: '2.4W',
    comments: '2150',
    shares: '4890',
    views: '120.4W',
    publishDate: '2026-06-15',
    tags: ['Gemini 3', 'AI写真', '一键写真'],
    coverUrl: '/src/assets/images/mzy_exact_real_avatar_1781951120819.jpg',
    coverText: '可以一键生成 各种类型的写真\n写真拍的天塌了！',
    coverSubtext: '为什么才告诉我Gemini 3',
    coverStyleType: 'yellow-box',
    modalId: '7578915314071555355',
    description: '评测 Gemini 3 极度强悍的一键写真生成能力。无论是复古风、职场证件照还是科幻感写真，无需高昂费用，一键就能达到专业写真馆的输出质感。'
  },
  {
    id: 'v4',
    title: 'Gemini 可以一键生成去水印工具 我之前还百般找资源，刷广告，尿了',
    duration: '02:05',
    likes: '5694',
    comments: '420',
    shares: '910',
    views: '24W',
    publishDate: '2026-06-12',
    tags: ['Gemini 3.0', '去水印', '实用工具'],
    coverUrl: '/src/assets/images/mzy_real_avatar_1781950772553.jpg',
    coverText: '可以一键生成 去水印 工具',
    coverSubtext: '为什么才告诉我Gemini 3.0',
    coverStyleType: 'yellow-box',
    modalId: '7576309638770019634',
    description: '去水印工具每次都要看广告或者收费？本期视频教你如何利用 Gemini 3.0 一键自己写一个去水印工具，直接在本地完美运行，轻量快捷。'
  },
  {
    id: 'v5',
    title: 'deepseek制作自习课堂静音小游戏',
    duration: '01:58',
    likes: '1599',
    comments: '112',
    shares: '240',
    views: '9.9W',
    publishDate: '2026-06-10',
    tags: ['DeepSeek', '课堂静音器', '创意游戏'],
    coverUrl: '/src/assets/images/mzy_avatar_1781950437481.jpg',
    coverText: '可以制作自习课堂静音器',
    coverSubtext: '为什么才告诉我DeepSeek',
    coverStyleType: 'yellow-box',
    modalId: '75740790233827154',
    description: '使用 DeepSeek 极速编写一款好玩又好用的自习室静音监测惩罚小游戏，通过电脑麦克风分贝检测实现静音交互。'
  },
  {
    id: 'v6',
    title: '如何用Deepseek制作一份高质量PPT？',
    duration: '02:30',
    likes: '710',
    comments: '45',
    shares: '68',
    views: '3.0W',
    publishDate: '2026-06-08',
    tags: ['DeepSeek', '高质量PPT', '办公效率'],
    coverUrl: '/src/assets/images/mzy_avatar_1781950437481.jpg',
    coverText: '如何用Deepseek制作一\n份高质量PPT？',
    coverSubtext: 'DeepSeek+微信 功能有多触目',
    coverStyleType: 'yellow-box',
    modalId: '7549950174128803082',
    description: '教你如何利用 DeepSeek 的强大逻辑分析和内容生成能力，快速整理、大纲梳理并一键排版生成精美高质量 PPT 演示文稿。'
  },
  {
    id: 'v7',
    title: '又来分享办公小技巧了',
    duration: '01:40',
    likes: '2916',
    comments: '210',
    shares: '412',
    views: '12.3W',
    publishDate: '2026-06-05',
    tags: ['办公技巧', '文件传输', '效率神器'],
    coverUrl: '/src/assets/images/mzy_precise_real_avatar_1781950965332.jpg',
    coverText: '原来微信的文件助手',
    coverSubtext: '文件传输助手',
    coverStyleType: 'chat-bubble',
    modalId: '7547355261054480298',
    description: '分享微信自带的各种神级效率隐藏开关与微信助手奇妙用法，让日常多端传输和文件管理更加游刃有余。'
  },
  {
    id: 'v8',
    title: '垃圾deepseek？根本做不了PPT？AI届的科技和狠活！用deepseek把word变PPT！',
    duration: '03:25',
    likes: '2267',
    comments: '184',
    shares: '320',
    views: '13.8W',
    publishDate: '2026-06-02',
    tags: ['DeepSeek', 'Word转PPT', '办公效率'],
    coverUrl: '/src/assets/images/mzy_exact_real_avatar_1781951120819.jpg',
    coverText: '又不能把word文档转成ppt',
    coverSubtext: '垃圾deepseek？根本做不了',
    coverStyleType: 'chat-bubble',
    modalId: '7544759063818849586',
    description: '谁说大模型做不了 PPT？本视频手把手教你如何使用 DeepSeek 一键将繁杂的 Word 文档大纲智能化转换为结构严谨、排版精美的 PPT，这才是硬核生产力！'
  },
  {
    id: 'v9',
    title: '为什么我才知道deepseek还能生成科学森弹道导弹轨迹的动画教学视频！',
    duration: '04:15',
    likes: '1.7W',
    comments: '1450',
    shares: '3120',
    views: '463.7W',
    publishDate: '2026-05-30',
    tags: ['DeepSeek', '弹道导弹', '科普动画'],
    coverUrl: '/src/assets/images/mzy_original_photo_1781951567576.jpg',
    coverText: '能学生物线森弹道导弹轨迹动画',
    coverSubtext: '为什么才告诉我DeepSeek',
    coverStyleType: 'yellow-box',
    modalId: '7544429133532908846',
    description: '使用 DeepSeek 极速编写一个完整的物理运动模拟算法，完美还原弹道导弹的科学运行轨迹，用于极具震撼力的科普教学动画演示。'
  },
  {
    id: 'v10',
    title: '我怎么才发现这个邪修',
    duration: '04:10',
    likes: '80.4W',
    comments: '45200',
    shares: '112000',
    views: '741.8W',
    publishDate: '2026-05-28',
    tags: ['微信技巧', '效率工具', '玩机技巧'],
    coverUrl: '/src/assets/images/mzy_real_avatar_1781950772553.jpg',
    coverText: '我怎么才发现“微信文件助手”\n才是真正的效率神器',
    coverSubtext: '邪修..微信使用小技巧',
    coverStyleType: 'yellow-box',
    modalId: '7541046224930114825',
    description: '微信其实有很多隐藏的超级效率神器玩法。本期视频为大家盘点几个极其邪门但有奇效的微信使用技巧，让你的日常办公和日常沟通效率瞬间拉满！'
  },
  {
    id: 'v11',
    title: '为什么我才知道deepseek可以一键制作静音分贝图表，那我之前熬夜手动做的图算什么，算我勒快吗',
    duration: '02:50',
    likes: '1270',
    comments: '86',
    shares: '144',
    views: '9.6W',
    publishDate: '2026-05-25',
    tags: ['DeepSeek', '数据图表', '一键生成'],
    coverUrl: '/src/assets/images/mzy_avatar_1781950437481.jpg',
    coverText: '可以绘制各种专业图标',
    coverSubtext: '为什么才告诉我DeepSeek',
    coverStyleType: 'yellow-box',
    modalId: '7539949841738321203',
    description: '用 DeepSeek 极速生成完美契合的高阶数据可视化图表，告别漫长繁琐的手工作图，一键成片展示！'
  },
  {
    id: 'v12',
    title: '为什么到现在才告诉我，豆包可以做3d教学动画教材硬件，那我之前花一天做的3d效果算什么？算我有脑子吗',
    duration: '03:40',
    likes: '1714',
    comments: '110',
    shares: '205',
    views: '10.5W',
    publishDate: '2026-05-20',
    tags: ['豆包AI', '3D教学动画', '硬件演示'],
    coverUrl: '/src/assets/images/mzy_precise_real_avatar_1781950965332.jpg',
    coverText: '可以制作教学动画演示',
    coverSubtext: '为什么才告诉我豆包',
    coverStyleType: 'yellow-box',
    modalId: '7539556121575312667',
    description: '带你揭秘豆包 AI 强大的 3D 动画演示 and 物理骨骼架构生成，一键制作高品质硬件运行动画与立体教学素材！'
  }
];

export const WORKS: WorkItem[] = [
  {
    id: 'w8',
    title: '一键生成属于你自己的 AI 写真工作室',
    description: '采用 Stable Diffusion / Lora 人脸深度映射训练的个人精细写真馆，支持数十种极具质感的写真风格和光影氛围渲染。',
    longDescription: '调用服务端代理运行的一站式肖像定制与质感写真风格，包括奶油糖果风、元气动漫二次元、春日樱花少女以及优雅中式复古。支持智能质感调光与背景虚化调校，让你零门槛拥有超仙朋友圈头像！',
    tags: ['少女感氛围', '梦幻糖果风', '多风格漫改', '绝美头像定制'],
    githubUrl: 'https://github.com/Mu-Youyong/ai-portrait-workshop',
    demoUrl: 'https://ai-portrait-studio-363512136288.asia-east1.run.app/',
    featured: true,
    vibeFactor: '💖 仙女级梦幻写真馆'
  },

  {
    id: 'w9',
    title: '课堂静音检测器',
    description: '一款自习室分贝监测与趣味惩罚小游戏。',
    longDescription: '调用 Web Media Devices API 实时获取麦克风分贝值，当声音超过设定阈值时触发警报动画，并随机生成幽默惩罚任务，助力课堂及自习室保持安静。',
    tags: ['智能检测', '网页音频', '分贝监测', '趣味惩罚'],
    githubUrl: 'https://github.com/Mu-Youyong/deepseek-classroom-silencer',
    demoUrl: 'https://ai.studio/build',
    featured: true,
    vibeFactor: '🤫 智能分贝监测仪'
  },
  {
    id: 'w10',
    title: 'Gemini 3 Build 专属生图画廊 (Nano Banana Unlimited)',
    description: '调用 Nano Banana API 构建的个人不限次数生图面板。',
    longDescription: '通过封装服务端代理，突破客户端生图次数限制。支持多种画风预设选择（复古、写实、二次元），并支持一键下载高分辨率原图。',
    tags: ['Gemini Build', 'Nano Banana', 'Image Generation', 'API Integration'],
    githubUrl: 'https://github.com/Mu-Youyong/nano-banana-generator',
    demoUrl: 'https://ai.studio/build',
    featured: true,
    vibeFactor: '🎨 Endless Creative Canvas'
  }
];

export const ARMORY: ArmoryItem[] = [
  {
    id: 'a1',
    title: 'Leopold Aschenbrenner - 态势感知：通往 AGI 之路 (Situational Awareness)',
    category: 'Inspiration',
    description: '前 OpenAI 核心智库成员撰写的 165 页重磅报告。深度预测了从现在到 2030 年间算力群爆发、超智体（Superintelligence）诞生、国家安全竞争以及通往 AGI 的技术与商业发展曲线。',
    link: 'https://situationalawareness.report/',
    badge: '趋势神作',
    saveCount: 1240
  },
  {
    id: 'a2',
    title: 'Andrej Karpathy - 软件 2.0 (Software 2.0)',
    category: 'Development',
    description: '特斯拉前 AI 总监 Karpathy 提出的里程碑式概念。指出在传统 Software 1.0 中人类通过指令编写逻辑，而在以神经网络为主的 Software 2.0 范式下，我们通过构建数据集和目标函数，让计算机自动探索并演化出完美模型。',
    link: 'https://karpathy.medium.com/software-2-0-a64152b37c35',
    badge: '范式先驱',
    saveCount: 890
  },
  {
    id: 'a3',
    title: 'Dario Amodei - 机器精神之光：AI 积极未来的愿景 (Machines of Loving Grace)',
    category: 'Inspiration',
    description: 'Anthropic 联合创始人撰写的万字长文。极其罕见地从正面视角，全景展望了未来 5-10 年强人工智能（AGI）在生物医疗、消除贫困、全球治理、工作形态与心智自由等维度的颠覆性积极变革。',
    link: 'https://darioamodei.com/machines-of-loving-grace',
    badge: '必读长文',
    saveCount: 950
  },
  {
    id: 'a4',
    title: 'Paul Graham - 如何独立思考 (How to Think for Yourself)',
    category: 'Inspiration',
    description: '硅谷教父 Paul Graham 的经典之作。在 AI 充斥和信息过载的浪潮中，探讨如何避免被算法和群体意志同化。在这个大模型能够生成一切观点的新时代，真正独立的思考能力和元认知比以往任何时候都更加稀缺。',
    link: 'https://paulgraham.com/think.html',
    badge: '黑客精神',
    saveCount: 1100
  },
  {
    id: 'a5',
    title: 'Bill Gates - AI 时代已经开启 (The Age of AI has begun)',
    category: 'Inspiration',
    description: '比尔·盖茨对人工智能发展的里程碑式展望。他将 GPT 带来的革命与微处理器、个人电脑和互联网的诞生相提并论，并深度探讨了 AI 在工作生产力、医疗资源平权、全球教育升级等维度的变革潜能。',
    link: 'https://www.gatesnotes.com/The-Age-of-AI-Has-Begun',
    badge: '大咖视野',
    saveCount: 740
  },
  {
    id: 'a6',
    title: 'Ilya Sutskever - Ilya 的 AI 必读论文清单 (Ilya\'s Reading List)',
    category: 'Learning',
    description: '前 OpenAI 首席科学家 Ilya Sutskever 亲手开出的 30 篇经典深度学习核心论文清单。涵盖了现代 Transformer、生成模型及深度强化学习的底层真理，是透彻理解 AI 算法本质的黄金钥匙。',
    link: 'https://arc.net/folder/D062A5FE-E63C-4C94-BFD1-84AD4599528D',
    badge: '硬核极客',
    saveCount: 1520
  },
  {
    id: 'a7',
    title: 'Andrej Karpathy - 大语言模型极速上手指南 (Intro to Large Language Models)',
    category: 'Learning',
    description: '由 Karpathy 录制的长达 1 小时的经典大语言模型科普视频。用极其通俗、不含复杂公式的语言，为所有人讲透了 LLM 的训练过程、分词机制、微调技术、安全边界以及未来的“大模型操作系统”生态。',
    link: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
    badge: '硬核科普',
    saveCount: 1840
  },
  {
    id: 'a8',
    title: 'Lilian Weng - LLM 智能体构建之禅 (LLM-powered Agents)',
    category: 'Development',
    description: 'OpenAI 安全和应用总监 Lilian Weng 撰写的殿堂级博客文章。系统性地拆解并阐述了如何利用大语言模型（LLM）作为大脑，结合规划、记忆、工具使用三个核心要素，构建具有自主执行力的 AI 智能体系统。',
    link: 'https://lilianweng.github.io/posts/2023-06-23-agent/',
    badge: '架构殿堂',
    saveCount: 1380
  }
];

export const SKILLS: SkillItem[] = [
  { name: '🧠 产品规划', level: 80, displayLevel: 'Lv.8.0', category: '产品设计' },
  { name: '📡 智能硬件（IoT）', level: 70, displayLevel: 'Lv.7.0', category: '智能硬件' },
  { name: '🚀 项目执行力', level: 80, displayLevel: 'Lv.8.0', category: '项目管理' },
  { name: '🤖 AI工具应用', level: 65, displayLevel: 'Lv.6.5', category: 'AI工具' },
  { name: '⚙️ AI产品思维', level: 55, displayLevel: 'Lv.5.5', category: '产品思维' },
  { name: '🎬 内容创作', level: 45, displayLevel: 'Lv.4.5', category: '内容/自媒体' },
  { name: '🌍 个人品牌', level: 40, displayLevel: 'Lv.4.0', category: '影响力' },
  { name: '💻 Vibe Coding', level: 30, displayLevel: 'Lv.3.0', category: '全栈开发' },
  { name: '💰 独立项目与商业化', level: 35, displayLevel: 'Lv.3.5', category: '独立项目' }
];

export const TODAY_LIFE: DayLifeItem[] = [
  {
    id: 'l1',
    time: '08:30',
    category: 'chill',
    title: '极简手冲与数字冥想',
    content: '清晨用一杯黑咖啡开启。关闭手机所有不必要的即时通知，在静默中进行15分钟的数字排毒，为今天进入高纯度的心流状态拉满阈值。',
    mood: '🧘 宁静 Focus'
  },
  {
    id: 'l2',
    time: '10:00',
    category: 'code',
    title: '调试 Web Audio 频率捕获内核',
    content: '优化 FFT (快速傅里叶变换) 算法的数据平滑因子（smoothingTimeConstant），确保碰撞圆球在极其微小的声波谐振下仍能平滑过渡、渲染满帧 60 帧的缓动。',
    mood: '⚡ 极客 Code flow'
  },
  {
    id: 'l3',
    time: '12:30',
    category: 'food',
    title: '低碳健康简餐',
    content: '一份煎三文鱼、牛油果配羽衣甘蓝沙拉。高浓度 Omega-3 补充脑力，让整个下午的 WebGL 着色器公式逻辑计算充满清朗的能量。',
    mood: '🥗 轻盈 Balance'
  },
  {
    id: 'l4',
    time: '16:30',
    category: 'sport',
    title: '落日公路公路单车跟骑突破',
    content: '沿着滨江骑行道追着橙红色落日完成了快节奏的 20km 骑行，最大心率达到 168bpm，充分消耗酸性，给大脑组织注入饱满的氧气。',
    mood: '🚴 暴爽 Cardio'
  },
  {
    id: 'l5',
    time: '21:30',
    category: 'reading',
    title: '深读着色器编译之禅',
    content: '研究三维复杂矩阵变换（Matrix Transforms）和光照模型。WebGL 原生的高性能让一切像素级别的魔法都具备数学理性的终极美感。',
    mood: '📖 启发 Mind-expand'
  }
];
