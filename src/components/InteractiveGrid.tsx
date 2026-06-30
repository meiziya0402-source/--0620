import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ArrowRight, RotateCcw, Download, Copy, Share2, Check, BarChart3, 
  ChevronRight, Award, Flame, User, Swords, Zap, HelpCircle 
} from 'lucide-react';

// ==========================================
// 1. DATA DEFINITIONS & STATIC ASSETS
// ==========================================

export interface LevelDefinition {
  level: number;
  name: string;
  oneLiner: string;
  funnyQuote: string;
  advice: string[];
}

export const LEVELS: Record<number, LevelDefinition> = {
  0: {
    level: 0,
    name: '旁观者',
    oneLiner: '听说过 AI，但从未真正开始使用，还没有迈出第一步。',
    funnyQuote: '你静静地看着科技浪潮，仿佛这一切与你无关。不过别慌，神仙打架也挺好看的！',
    advice: [
      '今天就打开一个 AI 聊天窗口（比如 Gemini/ChatGPT）',
      '试着让它帮你写一份“今晚吃什么”的趣味晚餐计划',
      '用最自然的大白话跟它开启第一次对话，打破次元壁'
    ]
  },
  1: {
    level: 1,
    name: '探索者',
    oneLiner: '已开始使用 AI，但主要是一问一答，把 AI 当作更高级的搜索引擎。',
    funnyQuote: 'AI 对你来说，更像高级搜索引擎。不过别说，它确实比搜索引擎听话、没广告。',
    advice: [
      '尝试对 AI 进行“追问”，让它细化它的上一条回答',
      '使用“请用通俗易懂的大白话换个说法”来降低专业门槛',
      '向 AI 提问时，补充 1-2 句你当前的具体背景信息'
    ]
  },
  2: {
    level: 2,
    name: '对话者',
    oneLiner: '学会了追问、补充背景和基础 Prompt，开始掌握与 AI 沟通的方法。',
    funnyQuote: '你已经熟练使用“请继续”和“请帮我润色”，AI 在你手下已经开始有点赛博打工人的影子了。',
    advice: [
      '开始使用“结构化 Prompt”：指定一个明确的【角色】和【限制条件】',
      '告诉 AI 它的回答“不要客套，直接给干货”来减少废话',
      '提供一个期望的“输出示例”，让 AI 的格式完美契合你的要求'
    ]
  },
  3: {
    level: 3,
    name: '驯化师',
    oneLiner: '能通过结构化 Prompt、上下文和约束稳定获得高质量结果，AI 成为日常工作助手。',
    funnyQuote: '你拥有了自己的 Prompt 随身包，AI 已经是你最忠实的副手，悄悄帮你省下了大把摸鱼时间。',
    advice: [
      '别只用 AI 润色周报，试着用它做你不擅长的事，比如用 Python 写一个自动整理表格的脚本',
      '尝试阅读并拆解别人的高级 System Prompt，吸收人机沟通的底层逻辑',
      '尝试在一轮对话中喂给 AI 超过 5000 字的参考资料，看它如何进行高精度提炼'
    ]
  },
  4: {
    level: 4,
    name: '跨界王',
    oneLiner: '借助 AI 跨越专业边界，开始解决自己原本不会解决的问题，能力范围大幅扩展。',
    funnyQuote: 'AI 已经帮你打通了任督二脉。你写得了代码，看得懂法律，画得了插画。恭喜解锁“跨界魔法”！',
    advice: [
      '将你成功的单次跨界尝试，沉淀为成体系的“工作流模板”',
      '开始使用本地知识库，上传你专业的垂直文档，打造专属于你的“垂直智囊”',
      '学习控制 AI 的“上下文窗口”，防止长对话中的信息偏离或“幻觉”'
    ]
  },
  5: {
    level: 5,
    name: '架构师',
    oneLiner: '将 AI 融入工作流，建立自己的 Prompt 模板、知识库和协作体系，开始设计人与 AI 的协作方式。',
    funnyQuote: '你编织了一张高效的人机协作网，AI 站岗在各个关键节点，你坐镇中军，更像一个微型团队的指挥官。',
    advice: [
      '不仅人问 AI，试着让 AI 问人。使用“在我回答之前，先向我提出 5 个可以帮你更好地完成任务的问题”',
      '开始尝试“Agent（智能体）”概念，使用自动化机制让 AI 代替你做多步骤决定',
      '探究如何利用 API 将 AI 能力和已有的办公软件（如 Excel/Notion）进行无缝管道连接'
    ]
  },
  6: {
    level: 6,
    name: '召唤师',
    oneLiner: '从 ChatBot 迈向 Agent，开始让 AI 调用工具、执行任务，并开发自己的 AI 小工具。',
    funnyQuote: '欢迎来到智能体世界！你开始对 AI 说：“去，把这个网页的数据爬下来，然后生成分析表格发我邮箱。”',
    advice: [
      '学习如何搭建结构化的 Multi-Agent（多智能体）系统，让两个 AI 分别担任“作家”与“编辑”互相纠错',
      '利用无需代码的编排工具（如 Coze、Dify）将 Agent 进行底层串联',
      '尝试为你的 Agent 设计并挂载一个自定义的 API 插件，拓展它的物理世界感知'
    ]
  },
  7: {
    level: 7,
    name: '铸造师',
    oneLiner: '开始设计 Agent、Skill 和自动化流程，打造属于自己的 AI 基础设施，实现能力沉淀与复利。',
    funnyQuote: '你在自动化流和各种编排节点间指点江山。你已经跳出了使用工具的框架，转而在打造赛博军团的基础设施。',
    advice: [
      '让你的自动化流程在后台全天候不间断自动跑起来，实现真正的信息与资源睡后复利',
      '将高频自动化产出的成果标准化，探索如何面向公众发布、吸引首批测试用户',
      '研究如何评估并降低自动化流程中的 Token 消耗与成本，优化管线链路'
    ]
  },
  8: {
    level: 8,
    name: '造物主',
    oneLiner: 'AI 已成为创作方式本身，持续创造产品或内容，建立属于自己的 AI 创作体系。',
    funnyQuote: '你利用 AI 持续生产高价值的小工具、应用、独立内容或服务。你一个人，就是一条极高产的数字化生产线。',
    advice: [
      '将 AI 的人机深度协同理念内化为你的思考本能，实现思维结构与 AI 底层注意力机制的高频共振',
      '尝试打造具有网络效应的独立微型产品，将 AI 战力转化为切实的数字商业闭环',
      '走向开源社区或社交媒体，总结并分享你创造的 AI 体系，获取开发者心智影响力'
    ]
  },
  9: {
    level: 9,
    name: '共生体',
    oneLiner: 'AI 已融入思维方式，人机协作成为本能，并开始影响他人的 AI 使用方式。',
    funnyQuote: '你和 AI 已融为一体。每一次呼吸都在重塑参数，甚至开始指导身边的组织和朋友重新设计业务架构。',
    advice: [
      '将你的所有 Agent 战队、编排管线和内容分发端升级为自生长的有机系统',
      '研究前沿大模型的微调（Fine-Tuning）与蒸馏（Distillation），掌握更底层的模型掌控权',
      '探索极简主义一人模式的极限，重组所有的协作资本，向终极进化'
    ]
  },
  10: {
    level: 10,
    name: '一人军团',
    oneLiner: '构建完整的人机协作系统，一个人即可完成过去需要整个团队协作才能完成的工作。',
    funnyQuote: '你已经实现了数字游民的终极形态。你一个人就是一家全栈公司，赛博分身们正不分昼夜在后台为你冲锋陷阵！',
    advice: [
      '时刻保持对最前沿多模态、大模型底层框架、具身智能技术的感知与吸收',
      '持续优化你的自动化资产链条，防止链路过载与单点崩溃',
      '享受真正的自由——在极低的物理边际成本下，尽情释放你所有的创造力野心'
    ]
  }
};

interface Question {
  id: string;
  text: string;
  options: {
    text: string;
    next: string; // The next question ID or 'result_X' where X is the level (0-10)
  }[];
}

const QUESTIONS: Record<string, Question> = {
  q_start: {
    id: 'q_start',
    text: '你平时使用 AI（如 Gemini、ChatGPT、豆包、Kimi 等）的频率是怎样的？',
    options: [
      { text: '基本不怎么用，主要看大家在聊，凑个热闹', next: 'result_0' },
      { text: '偶尔用，主要把它当做更高级的搜索引擎查查资料', next: 'q_lv1' },
      { text: '高频使用，已经是我工作学习离不开的赛博助手了', next: 'q_lv2' }
    ]
  },
  q_lv1: {
    id: 'q_lv1',
    text: '当向 AI 提问时，你通常的交流方式是怎样的？',
    options: [
      { text: '一问一答，它怎么回答我就怎么复制，很少多聊', next: 'result_1' },
      { text: '会跟它打多轮交互，追问、纠偏并补充具体背景', next: 'result_2' }
    ]
  },
  q_lv2: {
    id: 'q_lv2',
    text: '当 AI 给出的回答不符合你预期时，你会怎么做？',
    options: [
      { text: '直接放弃不问了，觉得这玩意儿还是不太聪明', next: 'result_2' },
      { text: '使用特定的结构（如指定角色、任务背景、输出约束）来引导和驯服它', next: 'q_lv3' }
    ]
  },
  q_lv3: {
    id: 'q_lv3',
    text: '你会把平时好用、效果满意的 Prompt 专门保存起来重复使用吗？',
    options: [
      { text: '不会，每次都是临时想到啥就打啥，随用随丢', next: 'result_2' },
      { text: '会！我有自己的 Prompt 弹药库、备忘录或专属预设模板', next: 'q_lv4' }
    ]
  },
  q_lv4: {
    id: 'q_lv4',
    text: '你是否曾经用 AI 搞定过你原本完全不擅长、没有基础的专业工作？（比如无代码基础做出个网页）',
    options: [
      { text: '没有过，目前还是只用来润色下周报或查查通用文档', next: 'result_3' },
      { text: '有！经常用它跨越技能边界，独立做出我以前完全不会的成果', next: 'q_lv5' }
    ]
  },
  q_lv5: {
    id: 'q_lv5',
    text: '你是否开始把 Prompt、特定的知识库和复杂的协作链路编织成一个整体的、深度契合的工作流？',
    options: [
      { text: '没有，主要还是临时想起来去网页端对话框进行零散对话', next: 'result_4' },
      { text: '是的，我把 AI 嵌到了我的日常核心工作里，甚至有我定制的协作知识库', next: 'q_lv6' }
    ]
  },
  q_lv6: {
    id: 'q_lv6',
    text: '你目前在使用或者搭建会自动调用工具、自动跑多步骤任务的 AI 智能体（Agent）吗？',
    options: [
      { text: '还没，感觉跟它聊天就很满足了，没接触过更高级的玩法', next: 'result_5' },
      { text: '在用！我已经让 AI 自己调用搜索引擎、文件读取器甚至开发了小工具', next: 'q_lv7' }
    ]
  },
  q_lv7: {
    id: 'q_lv7',
    text: '你有没有在专门的智能体编排平台（如 Coze 扣子、Dify、Flowise 等）上设计过复杂的自动化管线？',
    options: [
      { text: '没有，主要用的是别人开发好的智能体或简易插件', next: 'result_6' },
      { text: '经常做！我熟练编排各种 API、工作流节点，铸造了自己的 AI 生产线', next: 'q_lv8' }
    ]
  },
  q_lv8: {
    id: 'q_lv8',
    text: '你是否有通过你编排的 AI 生产体系，在对外持续发布产品、独立内容、服务或商业化工具？',
    options: [
      { text: '还没有，主要是我自己或团队内部在享用这些自动化成果', next: 'result_7' },
      { text: '有的！我用 AI 作为创作本能，建立了向外持续交付高价值资产的闭环', next: 'q_lv9' }
    ]
  },
  q_lv9: {
    id: 'q_lv9',
    text: '你觉得和 AI 的人机深度协同，已经成为了你日常思考与解构问题时的生理本能吗？',
    options: [
      { text: '还没到那种境界，但它确实像我的第 1.5 大脑了', next: 'result_8' },
      { text: '完全是。我无时无刻不在代入大语言模型和提示词的解构视角去思考物理世界', next: 'q_lv10' }
    ]
  },
  q_lv10: {
    id: 'q_lv10',
    text: '终极拷问：通过完美的赛博协作与 AI 自动化军团，你目前能一个人完成过去一整个满编团队才能完成的产出吗？',
    options: [
      { text: '那还是需要真实的人类团队分工打配合，一个人搞不定全套链路', next: 'result_9' },
      { text: '百分百可以。我一个人，就是一家能完成研发、运营、内容生产的全栈公司！', next: 'result_10' }
    ]
  }
};

// Seeding standard levels percentage distribution for leaderboard (bell curve with tech early adopter skew)
const INITIAL_STATS = {
  totalCount: 5238,
  levelCounts: {
    0: 445,   // 8.5%
    1: 796,   // 15.2%
    2: 1173,  // 22.4%
    3: 1262,  // 24.1%
    4: 775,   // 14.8%
    5: 429,   // 8.2%
    6: 215,   // 4.1%
    7: 94,    // 1.8%
    8: 31,    // 0.6%
    9: 11,    // 0.2%
    10: 7     // 0.1%
  } as Record<number, number>
};

export default function InteractiveGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Interactive Game States: 'landing' | 'testing' | 'calculating' | 'result'
  const [gameState, setGameState] = useState<'landing' | 'testing' | 'calculating' | 'result'>('landing');
  const [showCardReveal, setShowCardReveal] = useState<boolean>(false);
  const [currentQuestionId, setCurrentQuestionId] = useState<string>('q_start');
  const [questionHistory, setQuestionHistory] = useState<string[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<number>(0);
  const [cardDataUrl, setCardDataUrl] = useState<string>('');
  const [activeResultTab, setActiveResultTab] = useState<'card' | 'advice' | 'ranking'>('card');
  
  // Realtime Live Stats state stored locally
  const [stats, setStats] = useState<{ totalCount: number; levelCounts: Record<number, number> }>(INITIAL_STATS);

  // Success indicator for copying actions
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [copiedImg, setCopiedImg] = useState<boolean>(false);

  // Realtime logging animations on calculating state
  const [calcLogIndex, setCalcLogIndex] = useState<number>(0);
  const calcLogs = [
    '正在校准战力维度，连接 AI 评估网关...',
    '正在深度扫描您的提问深度与上下文偏好...',
    '正在检测跨界越境系数，评估人机协同本能...',
    '分析完成！正在精雕细琢您的专属数字勋章...',
    '正在铸造 3D 高清赛博战绩卡...'
  ];

  // 1. Load leaderboard statistics & local records
  useEffect(() => {
    try {
      const cachedStats = localStorage.getItem('mzy_ai_battle_stats');
      if (cachedStats) {
        setStats(JSON.parse(cachedStats));
      } else {
        localStorage.setItem('mzy_ai_battle_stats', JSON.stringify(INITIAL_STATS));
        setStats(INITIAL_STATS);
      }
    } catch (e) {
      console.warn('LocalStorage error, using runtime state.', e);
    }
  }, []);

  // 3. Calculating simulation ticker
  useEffect(() => {
    if (gameState !== 'calculating') {
      setCalcLogIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setCalcLogIndex((prev) => {
        if (prev < calcLogs.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Transition to result!
          setGameState('result');
          setShowCardReveal(true);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [gameState]);

  // 4. Generate beautiful HTML5 canvas war card on selected level update
  useEffect(() => {
    if (gameState !== 'result') return;

    const def = LEVELS[selectedLevel];
    if (!def) return;

    const render = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Dark background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 800);
      bgGrad.addColorStop(0, '#0a0712');
      bgGrad.addColorStop(0.5, '#050308');
      bgGrad.addColorStop(1, '#0e0821');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 600, 800);

      // Cyber ambient violet glow
      const radialGlow = ctx.createRadialGradient(300, 360, 40, 300, 360, 350);
      radialGlow.addColorStop(0, 'rgba(139, 92, 246, 0.18)');
      radialGlow.addColorStop(0.5, 'rgba(217, 70, 239, 0.05)');
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, 600, 800);

      // Draw subtle circuit lines
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(30 + i * 110, 0);
        ctx.lineTo(30 + i * 110, 800);
        ctx.stroke();
      }

      // Outer bounding box borders
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.4)';
      ctx.lineWidth = 2;
      ctx.strokeRect(30, 30, 540, 740);

      ctx.strokeStyle = 'rgba(217, 70, 239, 0.15)';
      ctx.lineWidth = 1;
      ctx.strokeRect(36, 36, 528, 728);

      // Glowing corner brackets
      const drawCorner = (x: number, y: number, dx: number, dy: number) => {
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + dx * 24, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + dy * 24);
        ctx.stroke();
      };
      drawCorner(30, 30, 1, 1);
      drawCorner(570, 30, -1, 1);
      drawCorner(30, 770, 1, -1);
      drawCorner(570, 770, -1, -1);

      // Certification Header
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.font = 'bold 13px "JetBrains Mono", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AI COMBAT SPECIFICATION CERTIFICATE', 300, 68);

      ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(160, 82);
      ctx.lineTo(440, 82);
      ctx.stroke();

      ctx.fillStyle = '#c084fc';
      ctx.font = 'bold 19px "Inter", sans-serif';
      ctx.fillText('AI 战 斗 力 评 测 认 证', 300, 108);

      // Orbit circular ring layout for central score
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(300, 310, 130, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(217, 70, 239, 0.2)';
      ctx.setLineDash([6, 12]);
      ctx.beginPath();
      ctx.arc(300, 310, 145, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // Reset dash

      // Hexagonal grids inside
      const drawHex = (cx: number, cy: number, r: number) => {
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      drawHex(300, 310, 95);
      drawHex(300, 310, 75);

      // Display LEVEL TEXT
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#a855f7';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'extrabold 94px "Inter", system-ui, sans-serif';
      ctx.fillText(`Lv.${def.level}`, 300, 292);
      ctx.shadowBlur = 0; 

      // Level Title (Glowing gradient)
      const textGrad = ctx.createLinearGradient(180, 0, 420, 0);
      textGrad.addColorStop(0, '#c084fc');
      textGrad.addColorStop(0.5, '#f472b6');
      textGrad.addColorStop(1, '#c084fc');
      ctx.fillStyle = textGrad;
      ctx.font = 'bold 44px "Inter", system-ui, sans-serif';
      ctx.fillText(def.name, 300, 358);

      // Stamp Text
      ctx.fillStyle = 'rgba(217, 70, 239, 0.8)';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText('COGNITIVE COUPLING VERIFIED', 300, 392);

      // Description Panel Box
      ctx.fillStyle = 'rgba(15, 10, 28, 0.8)';
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
      ctx.lineWidth = 1;
      ctx.fillRect(60, 440, 480, 135);
      ctx.strokeRect(60, 440, 480, 135);

      // Small terminal accent pins on box corners
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(58, 438, 4, 4);
      ctx.fillRect(538, 438, 4, 4);
      ctx.fillRect(58, 573, 4, 4);
      ctx.fillRect(538, 573, 4, 4);

      // Safe multi-line string wrapper for Chinese text
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '17px "Inter", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      
      const wrapText = def.oneLiner;
      const chars = wrapText.split('');
      let currentLine = '';
      let textY = 492;
      const stepY = 28;
      const maxTextWidth = 420;

      for (let j = 0; j < chars.length; j++) {
        const testLine = currentLine + chars[j];
        const lineMetrics = ctx.measureText(testLine);
        if (lineMetrics.width > maxTextWidth && j > 0) {
          ctx.fillText(currentLine, 300, textY);
          currentLine = chars[j];
          textY += stepY;
        } else {
          currentLine = testLine;
        }
      }
      ctx.fillText(currentLine, 300, textY);

      // Footer brand signature
      ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.font = '14px "Inter", sans-serif';
      ctx.fillText('来自 穆有用 | AI 战斗力测试', 300, 628);

      ctx.fillStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText('GITHUB.COM/MU-YOUYONG / PORTFOLIO VER.2.6.4', 300, 655);

      // Graphic Scanner alignment block (simulating military spec barcode grid)
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
      ctx.strokeRect(275, 680, 50, 50);
      
      ctx.beginPath();
      ctx.moveTo(270, 705); ctx.lineTo(275, 705);
      ctx.moveTo(325, 705); ctx.lineTo(330, 705);
      ctx.moveTo(300, 675); ctx.lineTo(300, 680);
      ctx.moveTo(300, 730); ctx.lineTo(300, 735);
      ctx.stroke();

      ctx.fillStyle = 'rgba(139, 92, 246, 0.7)';
      ctx.font = 'bold 8px "JetBrains Mono", monospace';
      ctx.fillText('SECURE', 300, 701);
      ctx.fillText('SPEC', 300, 713);

      setCardDataUrl(canvas.toDataURL('image/png'));
    };

    render();
  }, [selectedLevel, gameState]);

  // ==========================================
  // 5. EVENT ACTIONS & CORE LOGIC
  // ==========================================

  const handleStartTest = () => {
    setCurrentQuestionId('q_start');
    setQuestionHistory([]);
    setGameState('testing');
    setActiveResultTab('card');
    setShowCardReveal(false);
  };

  const handleSelectOption = (next: string) => {
    // Check if next leads directly to a result
    if (next.startsWith('result_')) {
      const level = parseInt(next.replace('result_', ''), 10);
      setSelectedLevel(level);
      
      // Update local storage stats dynamically
      try {
        const freshStats = { ...stats };
        freshStats.totalCount += 1;
        freshStats.levelCounts[level] = (freshStats.levelCounts[level] || 0) + 1;
        setStats(freshStats);
        localStorage.setItem('mzy_ai_battle_stats', JSON.stringify(freshStats));
      } catch (e) {
        console.error('Failed to update stats cache', e);
      }

      setGameState('calculating');
    } else {
      // It's a standard question transition
      setQuestionHistory((prev) => [...prev, currentQuestionId]);
      setCurrentQuestionId(next);
    }
  };

  const handlePrevQuestion = () => {
    if (questionHistory.length === 0) return;
    const previousId = questionHistory[questionHistory.length - 1];
    setCurrentQuestionId(previousId);
    setQuestionHistory((prev) => prev.slice(0, prev.length - 1));
  };

  const handleDownload = () => {
    if (!cardDataUrl) return;
    const anchor = document.createElement('a');
    anchor.download = `AI_Battle_Card_Lv${selectedLevel}.png`;
    anchor.href = cardDataUrl;
    anchor.click();
  };

  const handleCopyText = () => {
    const text = `刚测完，我的 AI 战斗力是 【Lv.${selectedLevel} ${LEVELS[selectedLevel].name}】！
“${LEVELS[selectedLevel].funnyQuote}”
30秒测出你的赛博战斗等级，快来加入挑战：${window.location.origin}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    });
  };

  const handleCopyImage = async () => {
    if (!cardDataUrl) return;
    try {
      const res = await fetch(cardDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob
        })
      ]);
      setCopiedImg(true);
      setTimeout(() => setCopiedImg(false), 2000);
    } catch (e) {
      console.error('Copying image failed, falls back to download.', e);
      // Fallback instruction triggers alert
      alert('您的浏览器可能限制了剪贴板图片写入权限，请点击【下载战绩卡】或在卡片上长按保存图片。');
    }
  };

  // Calculating overall adaptive progress
  const totalQuestionsLimit = 10;
  const currentProgressPercent = Math.min(
    Math.round(((questionHistory.length + 1) / totalQuestionsLimit) * 100),
    95
  );

  return (
    <div 
      id="home-canvas-interactive-wrapper" 
      ref={containerRef}
      className="relative w-full h-full min-h-[400px] md:min-h-[600px] flex flex-col items-center justify-center select-none overflow-hidden font-sans text-slate-100"
    >
      {/* Stateful overlays */}
      <div className="absolute inset-0 z-10 w-full h-full overflow-y-auto px-4 py-6 md:p-8 flex flex-col justify-center items-center backdrop-blur-[1px] scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <AnimatePresence mode="wait">
          
          {/* ==========================================
              A. LANDING STATE
          ========================================== */}
          {gameState === 'landing' && (
            <motion.div
              key="landing-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-lg md:max-w-xl bg-slate-950/90 border border-purple-500/30 rounded-2xl p-6 sm:p-8 md:p-10 text-center shadow-2xl relative overflow-hidden backdrop-blur-md animate-border-glow-flow"
            >
              {/* Sci-Fi Scanner Sweeper Line */}
              <div className="absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-transparent via-purple-500/15 to-transparent pointer-events-none animate-cyber-scan" />

              {/* Sci-Fi Corner Brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-purple-400/70 rounded-tl-sm pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-purple-400/70 rounded-tr-sm pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-purple-400/70 rounded-bl-sm pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-purple-400/70 rounded-br-sm pointer-events-none" />

              {/* Decorative top pulse */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />

              {/* Glowing Icon Container with Radar Waves */}
              <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
                {/* Dual Cyber Waves */}
                <div className="absolute inset-0 rounded-full bg-purple-500/10 border border-purple-500/25 animate-cyber-pulse" />
                <div className="absolute -inset-2 rounded-full bg-pink-500/5 border border-pink-500/15 animate-ping opacity-35" style={{ animationDuration: '3s' }} />
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600/30 to-pink-600/30 border border-purple-500/40 flex items-center justify-center shadow-inner relative group z-10">
                  <div className="absolute inset-0 rounded-2xl bg-purple-500/15 blur-md group-hover:bg-purple-500/30 transition-all duration-300" />
                  <Swords className="w-7 h-7 text-purple-300 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 animate-holographic-flicker" />
                </div>
              </div>

              {/* Tag/Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-purple-500/15 text-purple-300 border border-purple-500/30 mb-4 relative z-10">
                <Sparkles className="w-3 h-3 text-pink-400 animate-spin" />
                <span>ADAPTIVE TEST ENGINE v2.6</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2 font-sans bg-gradient-to-r from-slate-100 via-white to-purple-200 bg-clip-text text-transparent relative z-10">
                AI 战斗力测试
              </h2>
              
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-light max-w-sm mx-auto relative z-10">
                30秒快速评估你的赛博沟通深度，生成符合科技美学的专属战绩卡
              </p>

              {/* Action Trigger */}
              <button
                onClick={handleStartTest}
                className="group w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold text-sm tracking-widest hover:from-purple-500 hover:to-pink-500 active:scale-[0.97] transition-all shadow-lg shadow-purple-500/30 hover:shadow-pink-500/40 cursor-pointer duration-300 relative z-10"
              >
                {/* Button border glow on hover */}
                <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span>开始赛博评估</span>
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              {/* Statistics counter footer */}
              <div className="mt-8 pt-5 border-t border-slate-900/80 flex items-center justify-center gap-4 text-[10px] sm:text-xs text-slate-400 font-mono relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>在线特工: <strong className="text-slate-100 font-extrabold">{stats.totalCount}</strong></span>
                </div>
                <span>•</span>
                <span className="hover:text-purple-400 transition-colors cursor-help">COGNITIVE LEVEL L0 - L10</span>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              B. TESTING ACTIVE QUESTION STATE
          ========================================== */}
          {gameState === 'testing' && (
            <motion.div
              key="testing-panel"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-lg md:max-w-xl bg-slate-950/90 border border-purple-500/25 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-md"
            >
              {/* Conversational Bubble Header */}
              <div className="mb-6">
                <span className="text-[10px] font-bold text-pink-400 tracking-wider uppercase bg-pink-500/10 border border-pink-500/20 px-2 py-0.5 rounded">
                  Q {questionHistory.length + 1} / 10
                </span>
                <h3 className="text-base sm:text-lg text-white font-medium mt-3 leading-relaxed">
                  {QUESTIONS[currentQuestionId]?.text}
                </h3>
              </div>

              {/* Single Click Options list */}
              <div className="space-y-3 mb-6">
                {QUESTIONS[currentQuestionId]?.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.next)}
                    className="w-full text-left p-4 rounded-xl border border-slate-800/80 bg-slate-900/30 hover:border-purple-500/40 hover:bg-purple-500/5 text-slate-200 hover:text-white transition-all text-xs sm:text-sm leading-relaxed group cursor-pointer relative flex items-start gap-3 duration-200"
                  >
                    <span className="w-5 h-5 rounded bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-[10px] text-purple-400 group-hover:border-purple-400/50 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{option.text}</span>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all mt-0.5" />
                  </button>
                ))}
              </div>

              {/* Back step navigation control */}
              {questionHistory.length > 0 && (
                <button
                  onClick={handlePrevQuestion}
                  className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 hover:text-slate-300 transition-colors ml-auto cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>返回上一题</span>
                </button>
              )}
            </motion.div>
          )}

          {/* ==========================================
              C. CALCULATING SCAN STATE
          ========================================== */}
          {gameState === 'calculating' && (
            <motion.div
              key="calculating-panel"
              className="w-full max-w-md md:max-w-lg bg-slate-950/85 border border-purple-500/30 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden backdrop-blur-md"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Spinning Scanner Arc */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-slate-900" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 border-r-pink-500 animate-spin" />
                <div className="absolute inset-3 rounded-full bg-slate-950 flex items-center justify-center border border-purple-500/20">
                  <Flame className="w-6 h-6 text-pink-400 animate-pulse" />
                </div>
              </div>

              <h4 className="text-white text-sm font-semibold mb-2 tracking-wide font-mono uppercase">
                AI 战力诊断中...
              </h4>

              {/* Live ticking terminal console log text */}
              <div className="h-10 flex items-center justify-center px-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={calcLogIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-400 text-xs font-mono font-light leading-relaxed"
                  >
                    {calcLogs[calcLogIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-4 text-[9px] font-mono text-slate-600 uppercase">
                SECURITY SANDBOX MATRIX ALGORITHM
              </div>
            </motion.div>
          )}

          {/* ==========================================
              C.5 GAMIFIED CARD REVEAL CINEMATIC
          ========================================== */}
          {gameState === 'result' && showCardReveal && (
            <motion.div
              key="card-reveal-portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl flex flex-col items-center justify-center text-center p-4 min-h-[500px] relative z-20"
            >
              {/* Giant background aura of the unlocked card level rarity */}
              <div className="absolute w-[250px] h-[250px] bg-gradient-to-tr from-purple-600/30 to-pink-600/30 rounded-full blur-[100px] -z-10 animate-pulse pointer-events-none" />

              {/* Sci-Fi gaming rank title */}
              <motion.div
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
                className="mb-6 space-y-1 relative"
              >
                <div className="flex items-center justify-center gap-1.5 text-pink-400 font-mono text-xs tracking-widest uppercase">
                  <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                  <span>NEW COGNITIVE REWARD ACQUIRED</span>
                  <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-100 to-indigo-200 tracking-tight drop-shadow-md">
                  恭喜获得：专属赛博战卡！
                </h2>
                <p className="text-slate-400 text-[11px] font-mono">SECURE_LEVEL_DECRYPTED // GEN_2.6</p>
              </motion.div>

              {/* The Spinning, Zooming Game Card Frame */}
              <div className="perspective-1000 my-4 flex items-center justify-center">
                <motion.div
                  initial={{ 
                    scale: 0.1, 
                    rotate: -180, 
                    rotateY: 720,
                    z: -1000,
                    boxShadow: "0 0 0px rgba(168, 85, 247, 0)"
                  }}
                  animate={{ 
                    scale: [0.1, 1.15, 1], 
                    rotate: [-180, 15, 0], 
                    rotateY: [720, -10, 0],
                    z: 0,
                    boxShadow: [
                      "0 0 10px rgba(168, 85, 247, 0.2)",
                      "0 0 50px rgba(236, 72, 153, 0.7)",
                      "0 0 30px rgba(168, 85, 247, 0.4)"
                    ]
                  }}
                  transition={{ 
                    duration: 1.4, 
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1
                  }}
                  className="relative w-[280px] sm:w-[320px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-purple-400/50 bg-slate-950/95 cursor-pointer select-none group transform-gpu"
                  style={{ transformStyle: 'preserve-3d' }}
                  onClick={() => setShowCardReveal(false)}
                >
                  {/* Glowing holographic shine effect across the card */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent z-20 pointer-events-none"
                    initial={{ x: '-100%', y: '-100%' }}
                    animate={{ x: '100%', y: '100%' }}
                    transition={{ delay: 1.4, duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
                  />
                  
                  {/* Cyber Sparkle bursts */}
                  <div className="absolute inset-0 bg-radial-gradient from-purple-500/10 via-transparent to-transparent pointer-events-none z-10" />

                  {/* Canvas image rendering or fallback loading state */}
                  {cardDataUrl ? (
                    <img
                      src={cardDataUrl}
                      alt="Unlocked AI Battle Card"
                      className="w-full h-full object-contain block relative z-10 rounded-2xl select-none group-hover:scale-[1.02] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs font-mono p-6 space-y-3">
                      <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                      <span>正在全息铸造卡片...</span>
                    </div>
                  )}

                  {/* Corner Sci-Fi bracket highlights */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-pink-400 pointer-events-none z-20" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-pink-400 pointer-events-none z-20" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-pink-400 pointer-events-none z-20" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-pink-400 pointer-events-none z-20" />
                </motion.div>
              </div>

              {/* Quick combat stats under the card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="mt-4 space-y-1"
              >
                <div className="text-sm font-black text-slate-100 flex items-center justify-center gap-2">
                  <span className="text-purple-400 font-mono">Lv.{selectedLevel}</span>
                  <span className="bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">{LEVELS[selectedLevel]?.name}</span>
                </div>
                <div className="text-[11px] text-pink-300 font-mono font-medium tracking-wide">
                  战力评定：已击败全网 {selectedLevel === 0 ? '5%' : selectedLevel === 1 ? '15%' : selectedLevel === 2 ? '38%' : selectedLevel === 3 ? '62%' : selectedLevel === 4 ? '78%' : selectedLevel === 5 ? '88%' : selectedLevel === 6 ? '94%' : selectedLevel === 7 ? '97.5%' : selectedLevel === 8 ? '99.1%' : selectedLevel === 9 ? '99.8%' : '99.99%'} 的碳基智能
                </div>
              </motion.div>

              {/* Gaming claim action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
                className="mt-6 flex flex-col sm:flex-row gap-3 items-center justify-center w-full max-w-sm relative z-30"
              >
                <button
                  onClick={() => setShowCardReveal(false)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white font-extrabold text-xs tracking-wider uppercase shadow-xl shadow-purple-500/20 hover:shadow-purple-500/45 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/20 animate-pulse"
                >
                  <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>解密完整战力数据</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* ==========================================
              D. DETAILED RESULTS & WAR CARD VIEW
          ========================================== */}
          {gameState === 'result' && !showCardReveal && (
            <motion.div
              key="result-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full max-h-full bg-slate-950/95 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative backdrop-blur-xl border border-purple-500/20 rounded-2xl shadow-2xl"
            >
              {/* Sci-Fi Corner Brackets */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-purple-500/50 pointer-events-none" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-purple-500/50 pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-purple-500/50 pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-purple-500/50 pointer-events-none" />
              
              {/* Header Title with Back Action */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 mb-3">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-pink-400" />
                  <span className="text-xs font-bold text-white tracking-wide">您的 AI 战斗力评测结果</span>
                </div>
                <button
                  onClick={handleStartTest}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] font-medium text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>重新测试</span>
                </button>
              </div>

              {/* Tab Navigation Buttons */}
              <div className="flex bg-black/45 border border-slate-900 rounded-xl p-[3px] gap-1 relative z-10 w-full mb-3 shrink-0">
                <button
                  onClick={() => setActiveResultTab('card')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                    activeResultTab === 'card'
                      ? 'bg-gradient-to-r from-purple-500/25 to-pink-500/25 border border-purple-500/35 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-pink-400" />
                  <span>专属战绩卡</span>
                </button>
                <button
                  onClick={() => setActiveResultTab('advice')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                    activeResultTab === 'advice'
                      ? 'bg-gradient-to-r from-purple-500/25 to-pink-500/25 border border-purple-500/35 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 text-orange-400" />
                  <span>升级建议</span>
                </button>
                <button
                  onClick={() => setActiveResultTab('ranking')}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                    activeResultTab === 'ranking'
                      ? 'bg-gradient-to-r from-purple-500/25 to-pink-500/25 border border-purple-500/35 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
                  <span>战力分布</span>
                </button>
              </div>

              {/* Main Content Area based on Selected Tab */}
              <div className="flex-grow min-h-0 w-full relative">
                <AnimatePresence mode="wait">
                  {/* Tab 1: CARD IMAGE */}
                  {activeResultTab === 'card' && (
                    <motion.div
                      key="tab-card"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 flex flex-col justify-between"
                    >
                      {/* The image scaled up to fill the container vertically! */}
                      <div className="flex-1 min-h-0 flex items-center justify-center py-1 relative">
                        <div className="relative h-full aspect-[3/4] rounded-xl overflow-hidden border border-purple-500/35 bg-slate-950 shadow-2xl group shadow-purple-500/10">
                          <div className="absolute inset-0 bg-purple-500/5 blur-xl group-hover:bg-purple-500/15 transition-all pointer-events-none duration-300" />
                          {cardDataUrl ? (
                            <img
                              src={cardDataUrl}
                              alt="AI 战斗力战绩卡"
                              className="w-full h-full object-contain block select-none group-hover:scale-[1.01] transition-transform duration-500 z-10 relative"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-mono">
                              正在加载战绩图...
                            </div>
                          )}
                          {/* Floating Mobile Tip */}
                          <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none z-20 px-4">
                            <span className="inline-block px-3 py-1 bg-black/90 rounded-full text-xs sm:text-sm font-semibold text-slate-200 border border-purple-500/30 backdrop-blur-md shadow-lg">
                              💡 手机端可长按直接保存图片
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Compact Actions Bar */}
                      <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-900/60 shrink-0">
                        <button
                          onClick={handleDownload}
                          className="flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>下载卡片</span>
                        </button>
                        
                        <button
                          onClick={handleCopyImage}
                          className="flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer relative"
                        >
                          {copiedImg ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedImg ? '已复制' : '复制卡片'}</span>
                        </button>

                        <button
                          onClick={handleCopyText}
                          className="flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer relative"
                        >
                          {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-purple-400" />}
                          <span>{copiedText ? '已复制' : '分享成绩'}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Tab 2: ADVICE & SCORES */}
                  {activeResultTab === 'advice' && (
                    <motion.div
                      key="tab-advice"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1 flex flex-col gap-3"
                    >
                      {/* Score Info Panel */}
                      <div className="bg-slate-900/30 rounded-xl border border-slate-800/80 p-3.5">
                        <div className="flex items-center justify-between">
                          <div className="px-2 py-0.5 rounded bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-[11px] font-bold text-purple-300 font-mono">
                            LEVEL CLASSIFICATION
                          </div>
                          <span className="text-[11px] text-slate-500 font-mono">SECURE_CORE_{selectedLevel}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-2.5 flex items-baseline gap-2">
                          <span className="text-purple-400 font-mono">Lv.{selectedLevel}</span>
                          <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">{LEVELS[selectedLevel]?.name}</span>
                        </h3>

                        <p className="text-slate-300 text-xs mt-2 leading-relaxed font-light border-l-2 border-purple-500/40 pl-2.5">
                          {LEVELS[selectedLevel]?.oneLiner}
                        </p>

                        <p className="text-pink-300/90 text-xs mt-3 font-normal leading-relaxed italic bg-pink-500/5 p-2.5 rounded border border-pink-500/10">
                          “ {LEVELS[selectedLevel]?.funnyQuote} ”
                        </p>
                      </div>

                      {/* Next Step Upgrading Advice */}
                      <div className="bg-slate-900/20 rounded-xl border border-slate-900 p-3.5">
                        <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5 text-orange-400" />
                          <span>下一阶段升级建议 (NEXT STEPS)</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300 font-light">
                          {LEVELS[selectedLevel]?.advice.map((item, key) => (
                            <li key={key} className="flex items-start gap-2 leading-relaxed">
                              <span className="w-4 h-4 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center text-[9px] font-mono mt-0.5 font-bold shrink-0">
                                {key + 1}
                              </span>
                              <span className="flex-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {/* Tab 3: DISTRIBUTION RANKING */}
                  {activeResultTab === 'ranking' && (
                    <motion.div
                      key="tab-ranking"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1 flex flex-col gap-3"
                    >
                      <div className="bg-slate-900/20 rounded-xl border border-slate-900 p-3.5">
                        <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-3 flex items-center gap-1.5">
                          <BarChart3 className="w-3.5 h-3.5 text-pink-400" />
                          <span>全站 AI 战斗力实时分布排行</span>
                        </h4>
                        
                        <div className="space-y-2">
                          {Object.keys(LEVELS)
                            .map(Number)
                            .sort((a, b) => b - a) // Show highest levels first
                            .map((levelNum) => {
                              const defItem = LEVELS[levelNum];
                              const rawCount = stats.levelCounts[levelNum] || 0;
                              const ratio = stats.totalCount > 0 ? (rawCount / stats.totalCount) * 100 : 0;
                              const isUserLevel = levelNum === selectedLevel;

                              return (
                                <div key={levelNum} className="space-y-0.5 relative group">
                                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono leading-none">
                                    <span className={`flex items-center gap-1 font-semibold ${isUserLevel ? 'text-pink-400 font-bold' : 'text-slate-400'}`}>
                                      {isUserLevel && <span className="w-1 h-1 rounded-full bg-pink-500 animate-ping" />}
                                      <span>Lv.{levelNum} {defItem.name}</span>
                                    </span>
                                    <span className="text-slate-500">{ratio.toFixed(1)}% ({rawCount}人)</span>
                                  </div>
                                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden relative">
                                    <div 
                                      className={`h-full rounded-full transition-all duration-1000 ${
                                        isUserLevel 
                                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_6px_rgba(236,72,153,0.4)]' 
                                          : 'bg-slate-800 group-hover:bg-slate-700'
                                      }`}
                                      style={{ width: `${ratio}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
