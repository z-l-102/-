export interface PokemonMapping {
  mbti: string;
  name: string;
  pokemon: string;
  pokemonId: string;
  traits: string[];
  description: string;
  color: string;
  bgGradient: string;
  strengths: string[];
  weaknesses: string[];
}

export const POKEMON_MBTI_MAP: Record<string, PokemonMapping> = {
  // NT - Analysts (Muted Blues/Greys)
  INTJ: {
    mbti: "INTJ",
    name: "建筑师",
    pokemon: "乌鸦头头",
    pokemonId: "0430",
    traits: ["战略", "愿景", "理性"],
    description: "你如同静谧深夜中的智者，拥有极强的洞察力与战略眼光。你冷静、独立，总是能从宏观角度看穿事物的本质。",
    color: "#8E97A5",
    bgGradient: "from-[#E2E8F0] to-[#CBD5E1]",
    strengths: ["极强的逻辑思维能力，理清复杂脉络", "独立自主，坚定执行长远计划"],
    weaknesses: ["过于追求完美，细节耗费精力", "社交场合可能显得疏离"],
  },
  INTP: {
    mbti: "INTP",
    name: "逻辑学家",
    pokemon: "多边兽",
    pokemonId: "0137",
    traits: ["分析", "逻辑", "好奇"],
    description: "你是天生的思想家，对逻辑和客观性有着近乎执着的追求。你喜欢钻研复杂的理论，不断进化自己的思维。",
    color: "#94A3B8",
    bgGradient: "from-[#F1F5F9] to-[#E2E8F0]",
    strengths: ["客观冷静，擅长发现系统漏洞", "思维开阔，对新知识充满渴望"],
    weaknesses: ["容易陷入理论而忽视实际行动", "对社交规则感到困惑或不耐烦"],
  },
  ENTJ: {
    mbti: "ENTJ",
    name: "指挥官",
    pokemon: "喷火龙",
    pokemonId: "0006",
    traits: ["领导", "决断", "果敢"],
    description: "你具备温和而坚定的领导气场。你擅长制定长远计划并带领团队克服一切困难，展现出非凡的决断力。",
    color: "#A8B8C8",
    bgGradient: "from-[#F8FAFC] to-[#F1F5F9]",
    strengths: ["极高的执行力与决断力", "擅长组织资源，达成宏伟目标"],
    weaknesses: ["可能显得过于强势或缺乏耐心", "容易忽视他人的情感需求"],
  },
  ENTP: {
    mbti: "ENTP",
    name: "辩论家",
    pokemon: "百变怪",
    pokemonId: "0132",
    traits: ["创新", "辩论", "挑战"],
    description: "你思维敏捷，喜欢挑战现状。你像百变怪一样灵活多变，总能从不同角度发现新的可能性。",
    color: "#B4C4D4",
    bgGradient: "from-[#F1F5F9] to-[#E2E8F0]",
    strengths: ["极具创意，解决问题不拘一格", "出色的沟通与辩论能力"],
    weaknesses: ["容易三分钟热度，难以坚持到底", "可能为了辩论而辩论，显得好斗"],
  },
  // NF - Diplomats (Soft Greens/Teals)
  INFJ: {
    mbti: "INFJ",
    name: "提倡者",
    pokemon: "沙奈朵",
    pokemonId: "0282",
    traits: ["同理", "洞察", "理想"],
    description: "你内心深处充满了理想主义和同理心。你拥有极强的直觉，能够敏锐地感知他人的情感与需求。",
    color: "#A8C8B8",
    bgGradient: "from-[#F0FDF4] to-[#DCFCE7]",
    strengths: ["深刻的洞察力与同理心", "坚定的信念，致力于改善世界"],
    weaknesses: ["容易过度消耗自己，导致精疲力竭", "过于敏感，难以面对冲突"],
  },
  INFP: {
    mbti: "INFP",
    name: "调停者",
    pokemon: "皮皮",
    pokemonId: "0035",
    traits: ["理想", "创造", "情感"],
    description: "你是一个温柔的理想主义者，内心世界丰富多彩。你追求和谐，总是试图在平凡中寻找美好。",
    color: "#B8D8C8",
    bgGradient: "from-[#F0FDF4] to-[#F7FEE7]",
    strengths: ["极富创造力与想象力", "忠于自我，对他人的痛苦感同身受"],
    weaknesses: ["容易陷入理想主义而脱离现实", "难以处理批评，倾向于逃避冲突"],
  },
  ENFJ: {
    mbti: "ENFJ",
    name: "主人公",
    pokemon: "快龙",
    pokemonId: "0149",
    traits: ["激励", "导师", "热情"],
    description: "你充满热情，极具感染力。你天生乐于助人，擅长激励他人实现潜能，是团队中的灵魂人物。",
    color: "#94B8A3",
    bgGradient: "from-[#F0FDF4] to-[#DCFCE7]",
    strengths: ["极强的领导力与号召力", "真诚地关心他人，擅长建立联系"],
    weaknesses: ["容易过度干涉他人的生活", "为了维持和谐而牺牲自己的需求"],
  },
  ENFP: {
    mbti: "ENFP",
    name: "竞选者",
    pokemon: "皮卡丘",
    pokemonId: "0025",
    traits: ["热情", "创意", "社交"],
    description: "你是一个充满活力的自由灵魂，对生活充满好奇。你擅长社交，总能用你的创意和热情点亮周围的人。",
    color: "#A8D8B8",
    bgGradient: "from-[#F7FEE7] to-[#ECFCCB]",
    strengths: ["极具感染力的热情与创意", "擅长在复杂的人际关系中游烈有余"],
    weaknesses: ["容易分心，难以集中精力完成琐事", "过度寻求他人的认可"],
  },
  // SJ - Sentinels (Soft Earth Tones/Beige)
  ISTJ: {
    mbti: "ISTJ",
    name: "物流师",
    pokemon: "卡比兽",
    pokemonId: "0143",
    traits: ["秩序", "稳定", "责任"],
    description: "你务实、可靠，极其重视秩序与传统。你像卡比兽一样稳重，是大家眼中最值得信赖的后盾。",
    color: "#B8B8A8",
    bgGradient: "from-[#FAF9F6] to-[#F5F5F0]",
    strengths: ["极强的责任感与执行力", "重视事实，做事有条不紊"],
    weaknesses: ["可能显得过于死板，难以接受改变", "容易给自己过大的压力"],
  },
  ISFJ: {
    mbti: "ISFJ",
    name: "守卫者",
    pokemon: "大舌头",
    pokemonId: "0079",
    traits: ["守护", "关怀", "责任"],
    description: "你是一个安静的守护者，极其细心且富有责任感。你总是默默地关怀着身边的人，维持着生活的和谐。",
    color: "#C8C8B8",
    bgGradient: "from-[#FDFBF7] to-[#F9F8F6]",
    strengths: ["细心周到，擅长照顾他人需求", "忠诚可靠，是团队中的稳定器"],
    weaknesses: ["容易忽视自己的需求，过度劳累", "难以接受突如其来的变化"],
  },
  ESTJ: {
    mbti: "ESTJ",
    name: "总经理",
    pokemon: "快拳郎",
    pokemonId: "0107",
    traits: ["组织", "纪律", "效率"],
    description: "你是一个出色的管理者，重视效率与规则。你擅长组织资源，确保每一项任务都能按部就班地完成。",
    color: "#A8A898",
    bgGradient: "from-[#F8F8F8] to-[#F0F0F0]",
    strengths: ["极强的组织与管理能力", "诚实正直，言出必行"],
    weaknesses: ["可能显得过于严苛或固执", "难以理解不符合逻辑的情感需求"],
  },
  ESFJ: {
    mbti: "ESFJ",
    name: "执政官",
    pokemon: "喵喵",
    pokemonId: "0052",
    traits: ["合作", "社交", "和谐"],
    description: "你非常合群，乐于为他人服务。你擅长营造和谐的社交氛围，是大家心目中的贴心伙伴。",
    color: "#D8C8B8",
    bgGradient: "from-[#FFFBF0] to-[#FEF3C7]",
    strengths: ["极佳的社交技巧与团队精神", "细心体贴，乐于奉献"],
    weaknesses: ["过于在意他人的评价", "可能倾向于维持现状而害怕改变"],
  },
  // SP - Explorers (Soft Warm Tones)
  ISTP: {
    mbti: "ISTP",
    name: "鉴赏家",
    pokemon: "飞腿郎",
    pokemonId: "0106",
    traits: ["技能", "务实", "行动"],
    description: "你是一个冷静的观察者，擅长解决实际问题。你喜欢亲自动手，探索事物的运作原理。",
    color: "#A8A8A8",
    bgGradient: "from-[#F1F5F9] to-[#E2E8F0]",
    strengths: ["冷静理智，擅长应对突发状况", "极强的动手能力与实践精神"],
    weaknesses: ["可能显得过于孤僻或难以捉摸", "容易对长期规划感到厌倦"],
  },
  ISFP: {
    mbti: "ISFP",
    name: "探险家",
    pokemon: "迷你龙",
    pokemonId: "0147",
    traits: ["艺术", "审美", "当下"],
    description: "你是一个灵活且充满魅力的艺术家，总是准备好去探索和体验新鲜事物。你生活在当下，追求美感。",
    color: "#D8B8A8",
    bgGradient: "from-[#FFF7ED] to-[#FFEDD5]",
    strengths: ["敏锐的审美观与艺术天赋", "随和灵活，易于相处"],
    weaknesses: ["容易优柔寡断，难以做出长远决定", "倾向于逃避冲突"],
  },
  ESTP: {
    mbti: "ESTP",
    name: "企业家",
    pokemon: "飞腿郎",
    pokemonId: "0106",
    traits: ["行动", "风险", "活力"],
    description: "你是一个聪明、精力充沛且极具感知力的人。你享受生活在边缘，喜欢即兴发挥和解决突发状况。",
    color: "#C8A898",
    bgGradient: "from-[#FFF7ED] to-[#FFEDD5]",
    strengths: ["极强的行动力与应变能力", "善于观察，能快速捕捉机会"],
    weaknesses: ["可能显得过于冲动或不计后果", "容易忽视规则与长远影响"],
  },
  ESFP: {
    mbti: "ESFP",
    name: "表演者",
    pokemon: "胖丁",
    pokemonId: "0039",
    traits: ["社交", "娱乐", "表演"],
    description: "你是一个自发的、充满活力的表演者。生活对你来说就是一场派对，你总能给周围的人带来欢乐。",
    color: "#D8A8B8",
    bgGradient: "from-[#FFF1F2] to-[#FFE4E6]",
    strengths: ["极具感染力的乐观与活力", "擅长发现生活中的乐趣并分享"],
    weaknesses: ["容易情绪化，难以面对严肃问题", "缺乏长远规划，倾向于及时行乐"],
  },
};

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    dimension: "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";
    weight: number;
  }[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "在社交场合中，你通常倾向于：",
    options: [
      { text: "主动与人交谈，结识新朋友", dimension: "E", weight: 1 },
      { text: "待在熟悉的圈子里，或静静观察", dimension: "I", weight: 1 },
    ],
  },
  {
    id: 2,
    text: "当你需要处理大量信息时，你更喜欢：",
    options: [
      { text: "关注具体的细节和事实", dimension: "S", weight: 1 },
      { text: "寻找其中的模式和可能性", dimension: "N", weight: 1 },
    ],
  },
  {
    id: 3,
    text: "在做决定时，你通常更看重：",
    options: [
      { text: "逻辑分析和客观事实", dimension: "T", weight: 1 },
      { text: "他人的感受和价值观", dimension: "F", weight: 1 },
    ],
  },
  {
    id: 4,
    text: "你更喜欢的生活方式是：",
    options: [
      { text: "有计划、有条理，提前安排好一切", dimension: "J", weight: 1 },
      { text: "随性、灵活，保持各种可能性", dimension: "P", weight: 1 },
    ],
  },
  {
    id: 5,
    text: "结束了一周忙碌的工作后，你觉得哪种方式更能让你“充电”？",
    options: [
      { text: "和朋友聚会，参加热闹的活动", dimension: "E", weight: 1 },
      { text: "独自在家看书、听音乐或休息", dimension: "I", weight: 1 },
    ],
  },
  {
    id: 6,
    text: "你如何看待“直觉”？",
    options: [
      { text: "通常不可靠，我更相信证据", dimension: "S", weight: 1 },
      { text: "非常重要，它能指引我看到本质", dimension: "N", weight: 1 },
    ],
  },
  {
    id: 7,
    text: "当朋友遇到困难向你倾诉时，你的第一反应是：",
    options: [
      { text: "帮他分析问题并寻找解决方案", dimension: "T", weight: 1 },
      { text: "先安抚他的情绪，给予情感支持", dimension: "F", weight: 1 },
    ],
  },
  {
    id: 8,
    text: "面对突发状况，你通常：",
    options: [
      { text: "感到焦虑，希望尽快恢复秩序", dimension: "J", weight: 1 },
      { text: "感到兴奋，享受应对挑战的过程", dimension: "P", weight: 1 },
    ],
  },
  {
    id: 9,
    text: "你更倾向于被描述为：",
    options: [
      { text: "一个务实、脚踏实地的人", dimension: "S", weight: 1 },
      { text: "一个富有想象力、有远见的人", dimension: "N", weight: 1 },
    ],
  },
  {
    id: 10,
    text: "在团队合作中，你认为最重要的是：",
    options: [
      { text: "分工明确，高效完成任务", dimension: "T", weight: 1 },
      { text: "气氛融洽，大家互相支持", dimension: "F", weight: 1 },
    ],
  },
  {
    id: 11,
    text: "你通常如何管理自己的时间？",
    options: [
      { text: "严格遵守日程表和待办清单", dimension: "J", weight: 1 },
      { text: "看心情和当下的优先级来决定", dimension: "P", weight: 1 },
    ],
  },
  {
    id: 12,
    text: "在聚会上，你通常是：",
    options: [
      { text: "活跃气氛的人，带动大家互动", dimension: "E", weight: 1 },
      { text: "倾听者，享受安静的交谈", dimension: "I", weight: 1 },
    ],
  },
  {
    id: 13,
    text: "你更喜欢哪种类型的书籍或电影？",
    options: [
      { text: "基于真实故事或纪实类的", dimension: "S", weight: 1 },
      { text: "科幻、奇幻或充满哲学思考的", dimension: "N", weight: 1 },
    ],
  },
  {
    id: 14,
    text: "当你批评别人时，你通常：",
    options: [
      { text: "直截了当，指出事实", dimension: "T", weight: 1 },
      { text: "委婉含蓄，顾及对方面子", dimension: "F", weight: 1 },
    ],
  },
  {
    id: 15,
    text: "你对“截止日期”的态度是：",
    options: [
      { text: "必须提前完成，讨厌最后一刻的压力", dimension: "J", weight: 1 },
      { text: "压力是动力，最后一刻往往效率最高", dimension: "P", weight: 1 },
    ],
  },
  {
    id: 16,
    text: "你更喜欢：",
    options: [
      { text: "广交朋友，有很多熟人", dimension: "E", weight: 1 },
      { text: "深交几个知心朋友", dimension: "I", weight: 1 },
    ],
  },
  {
    id: 17,
    text: "你更看重：",
    options: [
      { text: "当下的实际产出", dimension: "S", weight: 1 },
      { text: "未来的长期潜力", dimension: "N", weight: 1 },
    ],
  },
  {
    id: 18,
    text: "在争论中，你更倾向于：",
    options: [
      { text: "坚持真理，即使这会伤害感情", dimension: "T", weight: 1 },
      { text: "寻求共识，维护人际和谐", dimension: "F", weight: 1 },
    ],
  },
  {
    id: 19,
    text: "你的桌面通常是：",
    options: [
      { text: "整洁有序，东西都有固定的位置", dimension: "J", weight: 1 },
      { text: "有点凌乱，但我知道东西在哪", dimension: "P", weight: 1 },
    ],
  },
  {
    id: 20,
    text: "你更喜欢：",
    options: [
      { text: "在人群中表达自己的想法", dimension: "E", weight: 1 },
      { text: "通过文字或私下交流表达", dimension: "I", weight: 1 },
    ],
  },
];
