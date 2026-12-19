import type {
  CocktailBaseSpirit,
  CocktailFormulaFamily,
  CocktailGlassKind,
  CocktailSubView,
} from "../types";

export interface CocktailJourneyStep {
  no: string;
  title: string;
  badge: string;
  desc: string;
  targetSub: CocktailSubView;
  ctaLabel: string;
}

export type CocktailConceptId =
  | "long-vs-short"
  | "three-methods"
  | "ice-science"
  | "menu-traps"
  | "four-roles"
  | "how-to-order";

export interface CocktailConceptRow {
  label: string;
  colA: string;
  colB: string;
  colC?: string;
  swatchHex?: string;
}

export interface CocktailConceptCard {
  id: CocktailConceptId;
  shortTab: string;
  kicker: string;
  title: string;
  mythBuster: string;
  summary: string;
  layout: "compare-two" | "table" | "scale-list" | "script-cards";
  columns?: string[];
  rows: CocktailConceptRow[];
  relatedCocktailIds: string[];
  relatedTip: string;
}

export type CocktailMoodId =
  | "light-bubbly"
  | "sweet-sour"
  | "coffee-bitter"
  | "bold-slow";

export interface CocktailMoodPick {
  cocktailId: string;
  badge: string;
  plainReason: string;
}

export interface CocktailMoodGroup {
  id: CocktailMoodId;
  label: string;
  hint: string;
  picks: CocktailMoodPick[];
}

export interface CocktailChapterGuide {
  code: string;
  sub: CocktailSubView;
  title: string;
  questionHook: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export interface CocktailFormulaFamilyMeta {
  id: CocktailFormulaFamily;
  code: string;
  name: string;
  englishName: string;
  ratioFormula: string;
  accentHex: string;
  archetype: string;
  whyItWorks: string;
  tastesLike: string;
  friendlinessStars: number;
  friendlinessLabel: string;
  signatureTip: string;
}

export interface CocktailBaseSpiritMeta {
  id: CocktailBaseSpirit;
  name: string;
  englishName: string;
  rawSource: string;
  flavorBackbone: string;
  accentHex: string;
  beginnerNote: string;
}

export interface CocktailLadderStep {
  cocktailId: string;
  stageTag: string;
  whyNext: string;
}

export interface CocktailProgressionLadder {
  id: string;
  title: string;
  subtitle: string;
  startAnchor: string;
  accentHex: string;
  steps: CocktailLadderStep[];
}

export interface CocktailPartSwitch {
  id: "base" | "modifier" | "acid-bitter" | "ice-dilution";
  icon: string;
  name: string;
  englishName: string;
  shareNote: string;
  whatItIs: string;
  flavorRole: string;
  dialEffect: string;
  examples: string[];
  accentHex: string;
}

export interface HomeBarStarterBottle {
  id: string;
  spiritKey: CocktailBaseSpirit;
  name: string;
  englishName: string;
  budgetHint: string;
  whyPick: string;
  unlocks: string[];
  accentHex: string;
}

export interface HomeBarToolSpec {
  no: string;
  name: string;
  englishName: string;
  role: string;
  homeSubstitute: string;
}

export interface CocktailGlassSpec {
  id: CocktailGlassKind;
  name: string;
  englishName: string;
  volumeMl: string;
  iceGeometry: string;
  fluidAndTempNote: string;
  aromaMechanism: string;
  demoColorHex: string;
  demoGarnish: string;
  bestForIds: string[];
}

export const COCKTAIL_JOURNEY_STEPS: CocktailJourneyStep[] = [
  {
    no: "01",
    title: "一杯酒的 4 个零件",
    badge: "看穿液态建筑",
    desc: "基酒搭骨架、修饰酒接香甜、鲜酸苦精立张力、冰块融水定触感——酒吧满墙百瓶酒只干这四件事。",
    targetSub: "craft",
    ctaLabel: "看四大零件 →",
  },
  {
    no: "02",
    title: "记住 6 大黄金公式",
    badge: "举一反三秘诀",
    desc: "古典、马天尼、2:1:1 酸酒、高球长饮、意式气泡与咖啡茶酒——记住 6 个模板就能读懂百页英文酒单。",
    targetSub: "formulas",
    ctaLabel: "进六大公式 →",
  },
  {
    no: "03",
    title: "搅拌 / 摇合 / 直调定口感",
    badge: "读懂酒精度与酸甜苦",
    desc: "为什么含果汁必须摇合、纯酒必须搅拌？在二维口味罗盘里直接看清酒精度、酸甜苦倾向与进阶路径。",
    targetSub: "matrix",
    ctaLabel: "开口味罗盘 →",
  },
  {
    no: "04",
    title: "不社恐点单 + 居家 3 瓶起步",
    badge: "落到今晚一杯",
    desc: "翻看 24 款经典配方、三秒译码卡与酒吧点单话术，再看懂如何在家买 3 瓶基酒就能摇出 8+ 款经典。",
    targetSub: "menu",
    ctaLabel: "翻 24 款酒单 →",
  },
];

export const COCKTAIL_MYTH_CONCEPTS: CocktailConceptCard[] = [
  {
    id: "long-vs-short",
    shortTab: "长饮 vs 短饮",
    kicker: "CONCEPT 01 · 杯子大小与喝醉速度",
    title: "长饮（Long Drink）vs 短饮（Short Drink）：为什么小杯反而更烈？",
    mythBuster:
      "千万别以为“大高杯份量多所以容易喝醉”！恰恰相反：高杯长饮加了大量苏打水、汤力水或果汁，酒精度通常只有 9%–13%；而精致小巧的马天尼杯、古典杯短饮几乎全是纯烈酒，高达 24%–34%！",
    summary:
      "酒吧酒单的隐形第一分类就是长饮与短饮。看清酒杯高矮和有没有加气泡延长液，三秒就能预判今晚这一杯是适合慢慢聊，还是应该小口慢酌。",
    layout: "compare-two",
    columns: ["对比维度", "长饮 Long Drink（约 9%–15% vol）", "短饮 Short Drink（约 18%–34% vol）"],
    rows: [
      {
        label: "典型杯型与体积",
        colA: "高球杯、柯林杯、大肚酒杯（总液量 180–300 ml，满杯冰）",
        colB: "古典杯、马天尼三角杯、高脚 Coupe 碟杯（总液量 75–120 ml）",
      },
      {
        label: "液体构造",
        colA: "一份基酒 + 大量延长液（苏打水、汤力水、姜汁啤酒、起泡酒）",
        colB: "高度浓缩的纯烈酒 + 修饰酒/苦精，或仅配少量鲜果汁",
      },
      {
        label: "饮用节奏与体感",
        colA: "气泡解渴、冰爽低负担，可边聊边喝 30–40 分钟不易醉",
        colB: "香气高度集中、质感丝滑或浓烈，需小口细品，空腹别猛喝",
      },
      {
        label: "典型代表（含特例提醒）",
        colA: "金汤力、莫吉托、阿佩罗橙光、威士忌高球（特例：长岛冰茶是 22% 伪装长饮！）",
        colB: "干马天尼、古典威士忌、尼格罗尼、曼哈顿、经典代基里",
      },
    ],
    relatedCocktailIds: ["gin-tonic", "aperol-spritz", "dry-martini", "old-fashioned"],
    relatedTip: "点击对比：11% 清爽长饮金汤力 vs 30%–32% 浓烈短饮马天尼与古典",
  },
  {
    id: "three-methods",
    shortTab: "搅拌 / 摇合 / 直调",
    kicker: "CONCEPT 02 · 技法不是为了耍帅",
    title: "搅拌（Stirred）vs 摇合（Shaken）vs 直调（Built）：凭什么决定做法？",
    mythBuster:
      "邦德说马天尼要“Shaken, not stirred”其实会让酒液浑浊起泡！调酒界有条朴素铁律：含鲜果汁、蛋清、奶油、咖啡等不同密度原料才必须用力摇合乳化；全清酒液配方必须静静搅拌保持水晶透亮与丝绸触感。",
    summary:
      "三种基本技法背后全是流体力学与热力学：同样是把酒变冰并加入 15%–25% 融水，摇合引入空气和细泡，搅拌保留厚重丝滑，直调则靠冰与气泡水自然融合。",
    layout: "table",
    columns: ["调酒技法", "何时必须使用", "冰温与融水特征", "最终口感与代表酒款"],
    rows: [
      {
        label: "搅拌 Stirred",
        colA: "✓ 纯酒配方（烈酒 + 味美思 + 苦精）",
        colB: "稳步降温至约 0℃，融水 15–22%，无多余气泡",
        colC: "酒体如水晶透亮、入口丝绸厚润（干马天尼、尼格罗尼、古典威士忌、曼哈顿）。",
      },
      {
        label: "摇合 Shaken",
        colA: "✓ 含鲜果汁 / 蛋清 / 浓缩咖啡 / 浓糖浆",
        colB: "8–15 秒极速降至 -5℃ 附近，融水 20–28%，卷入微气泡",
        colC: "质地蓬松轻盈、微带冰雾或雪白泡冠，酸味边缘柔和（威士忌酸、玛格丽特、代基里、浓缩咖啡马天尼）。",
      },
      {
        label: "直调 Built",
        colA: "✓ 含苏打水 / 汤力水 / 起泡酒 / 姜汁啤酒",
        colB: "杯内满冰直接叠加，绝不放进摇壶（否则碳酸喷涌！）",
        colC: "最大限度锁住刺喉脆爽气泡，清爽解渴（金汤力、莫吉托、阿佩罗橙光、威士忌高球）。",
      },
    ],
    relatedCocktailIds: ["classic-negroni", "whiskey-sour", "mojito", "espresso-martini"],
    relatedTip: "点开看看：搅拌、摇合与直调如何造就截然不同的四杯酒",
  },
  {
    id: "ice-science",
    shortTab: "冰块不是偷工减料",
    kicker: "CONCEPT 03 · 隐形的第四种原料",
    title: "满杯冰块不是偷工减料！15%–25% 精准融水是好鸡尾酒的灵魂",
    mythBuster:
      "第一次去酒吧看到满杯冰，常怀疑商家省酒——其实大错特错！同样一杯高球，冰放得越满、冰块越大越硬，融化反而越慢；只放三四块小冰反而瞬间化成水，让整杯酒既不冰又淡如洗杯水！",
    summary:
      "纯烈酒高达 40% 以上，直接喝往往酒精灼口、香气紧闭。恰到好处的冰融水既是降温媒介，也是把烈酒、甜润与酸苦黏合在一起的润滑剂。",
    layout: "scale-list",
    columns: ["冰型与科学角色", "融水速度", "为什么必须这样配"],
    rows: [
      {
        label: "手凿透明大冰块 / 大冰球",
        colA: "极慢 · 表面积最小",
        colB: "定向冷冻排走空气，紧实晶透。用于古典威士忌、尼格罗尼，让高度酒在 20 分钟内缓慢舒展不水掉。",
      },
      {
        label: "满杯大透明方冰 / 长冰柱",
        colA: "慢 · 稳态保冷",
        colB: "用于金汤力、威士忌高球、阿佩罗橙光。满杯冰让酒温迅速锁在 0–2℃，既护住强气泡又大幅减慢融水。",
      },
      {
        label: "雪堆细碎冰（Crushed Ice）",
        colA: "快 · 高稀释解烈",
        colB: "表面积巨大，专用于高酒精度夏日酒（薄荷朱利普、迈泰、莫吉托），故意靠持续融水把烈酒柔化得冰凉爽口。",
      },
      {
        label: "无冰直饮（Straight Up）",
        colA: "零后续稀释",
        colB: "干马天尼、代基里、曼哈顿已在摇壶/调酒杯中完成全部降温融水，滤入预冷高脚杯防止继续冲淡风味。",
      },
    ],
    relatedCocktailIds: ["old-fashioned", "whisky-highball", "mint-julep", "daiquiri"],
    relatedTip: "对照四种典型冰型：大冰、冰柱、碎冰与无冰高脚杯",
  },
  {
    id: "menu-traps",
    shortTab: "最易踩坑的 5 个酒名",
    kicker: "CONCEPT 04 · 别按字面意思瞎点",
    title: "酒吧最容易踩坑的 5 个酒名真相：先扫雷再点单！",
    mythBuster:
      "鸡尾酒世界充满了百年前流传下来的戏谑别名——按中文字面直觉去点，十有八九会与心里期待南辕北辙。花 30 秒背熟这五个反转，立刻变身半个行家。",
    summary:
      "这五款经典名酒几乎出现在全球每一家清吧的常驻酒单上，也是新手最容易“端上来一口愣住”的高频误区。",
    layout: "scale-list",
    columns: ["常见误解酒名", "真实酒精度与风味", "真相拆解"],
    rows: [
      {
        label: "1. 长岛冰茶（Long Island Iced Tea）",
        colA: "约 22% vol · 无茶强烈",
        colB: "一滴茶叶都没有！里面装了伏特加、金酒、朗姆、龙舌兰、橙酒五种烈酒，靠柠檬与可乐伪装成冰红茶，后劲极猛。",
      },
      {
        label: "2. 干马天尼（Dry Martini）",
        colA: "约 30% vol · 极干纯烈",
        colB: "“Dry”指含糖量极低而非“干爽果饮”。它几乎是一杯冰镇纯金酒配少量干味美思，零甜味且烈度极高，绝非少女果味酒。",
      },
      {
        label: "3. 威士忌酸（Whiskey Sour）",
        colA: "约 18% vol · 酸甜温柔",
        colB: "并不酸到皱眉！鲜柠檬酸被糖浆、波本香草和绵密蛋白泡柔和包裹，喝起来像顺滑微醺的鲜榨柠檬茶，极受新手欢迎。",
      },
      {
        label: "4. 莫斯科骡子（Moscow Mule）",
        colA: "约 12% vol · 鲜姜青柠",
        colB: "既不产自莫斯科也不含任何奇怪原料——只是伏特加 + 鲜辣姜汁啤酒 + 青柠，装在冰凉铜杯里，像微醺冰姜汽水一样好喝。",
      },
      {
        label: "5. 美式佬（Americano）",
        colA: "约 10% vol · 意式苦橙",
        colB: "完全不含咖啡！它是金巴利 + 甜味美思 + 苏打水组成的意大利经典气泡开胃酒，反而是尼格罗尼的“低度气泡前辈”。",
      },
    ],
    relatedCocktailIds: [
      "long-island-iced-tea",
      "dry-martini",
      "whiskey-sour",
      "moscow-mule",
      "americano",
    ],
    relatedTip: "逐一点开这 5 款“名字有反转”的馆藏酒款看清真相",
  },
  {
    id: "four-roles",
    shortTab: "酒吧百瓶酒各自干啥",
    kicker: "CONCEPT 05 · 一表看懂酒墙分工",
    title: "基酒 vs 修饰酒 vs 酸苦平衡：酒吧满墙百瓶酒只做 4 种角色",
    mythBuster:
      "走进清吧看到吧台后面闪闪发亮的两百个酒瓶别发懵！再复杂的配方拆到最后，每瓶液体都只扮演【骨架基酒】【连接修饰酒】【酸苦张力】【气泡延长/东方香材】四类角色之一。",
    summary:
      "理解这四个分工后，你看任何鸡尾酒配方表，立刻就能脑补出它在嘴里的前调、中调与收口。",
    layout: "table",
    columns: ["液态角色", "核心职责", "典型代表瓶", "少了它会怎样"],
    rows: [
      {
        label: "1. 基酒（Base Spirit）",
        colA: "搭骨架、定酒精度与主香底色",
        colB: "金酒、威士忌、朗姆、龙舌兰、伏特加、干邑、清香白酒",
        colC: "整杯酒失去支撑感，变成普通饮料或糖水。",
      },
      {
        label: "2. 修饰酒与甜源（Modifier）",
        colA: "柔化酒精棱角、丰富果香草本与顺滑度",
        colB: "味美思（干/甜）、君度橙酒、咖啡酒、蔗糖浆、杏仁糖浆、蛋清",
        colC: "烈酒与鲜酸直接硬碰硬，喝起来割裂刺口。",
      },
      {
        label: "3. 酸苦张力（Acid & Bitter）",
        colA: "解腻提神、收紧酒体线条、制造回甘",
        colB: "鲜柠檬/青柠汁、安格仕苦精、金巴利、阿佩罗、佩肖德苦精",
        colC: "酒体发闷发腻，喝两口就失去继续喝下去的欲望。",
      },
      {
        label: "4. 延长与东方风土（Top / Tea）",
        colA: "拉低酒精度、注入碳酸活力或茶花地域魂",
        colB: "冰苏打水、汤力水、姜汁啤酒、香槟、武夷岩茶、金桂、新鲜薄荷",
        colC: "缺少长饮的解渴畅快感或独特的嗅觉记忆点。",
      },
    ],
    relatedCocktailIds: [
      "classic-negroni",
      "margarita",
      "xinghua-osmanthus-fenjiu-sour",
      "wuyi-dahongpao-gin-negroni",
    ],
    relatedTip: "打开任意配方看“比例色块酒杯”，四大角色一目了然",
  },
  {
    id: "how-to-order",
    shortTab: "清吧不社恐点单话术",
    kicker: "CONCEPT 06 · 第一次去清吧直接抄作业",
    title: "第一次去清吧（Cocktail Bar）不社恐：报这 3 个维度，调酒师秒懂你！",
    mythBuster:
      "在好的鸡尾酒吧，完全不需要强背英文酒名装懂！专业调酒师最喜欢客人直接说出“酸甜苦偏好 + 想要清爽气泡还是浓郁短饮 + 酒精度承受度”——下面 3 句万能话术，今晚坐上吧台就能直接照念。",
    summary:
      "如果酒单全是特调或看不懂英文名，微笑着把你的口味坐标报给调酒师，往往能喝到比盲点惊艳十倍的专属定制杯。",
    layout: "script-cards",
    columns: ["你的场景", "可直接抄给调酒师说的话", "调酒师多半会为你端上"],
    rows: [
      {
        label: "话术 A · 清爽怕烈星人",
        colA: "“你好，我想喝一杯度数低一点、带气泡、偏柑橘或草本清爽的，不要太甜也不要太苦。”",
        colB: "金汤力、阿佩罗橙光、莫吉托（少糖）、经典金菲士，或定制水果高球。",
      },
      {
        label: "话术 B · 酸甜易饮入门",
        colA: "“我平时不太常喝烈酒，喜欢酸甜果香、口感顺滑一点的，酒感中等偏轻就好。”",
        colB: "蛋白威士忌酸、经典代基里、莫斯科骡子、中式金桂汾酒酸，或热带果香特调。",
      },
      {
        label: "话术 C · 爱美式黑巧的质感派",
        colA: "“平时爱喝冰美式和黑巧，能接受一点草本微苦或咖啡烘烤感，想喝一杯有层次的经典款。”",
        colB: "浓缩咖啡马天尼、美式佬（低度）、古典尼格罗尼、布莱瓦迪耶，或武夷岩茶尼格罗尼。",
      },
    ],
    relatedCocktailIds: ["gin-tonic", "whiskey-sour", "espresso-martini", "classic-negroni"],
    relatedTip: "提前预览调酒师最常推荐的四张经典王牌",
  },
];

export const COCKTAIL_MOOD_CONCIERGE: CocktailMoodGroup[] = [
  {
    id: "light-bubbly",
    label: "低度清爽 · 气泡微醺不醉",
    hint: "9%–12% 轻盈酒精度 + 跳跃冰爽气泡，午后露台与下班开场零负担",
    picks: [
      {
        cocktailId: "aperol-spritz",
        badge: "9度威尼斯落日",
        plainReason:
          "3 份起泡酒配 2 份甜橙阿佩罗，入口满是阳光甜橙花果香与一丝轻盈微苦，好看又完全不怕醉。",
      },
      {
        cocktailId: "gin-tonic",
        badge: "百搭杜松气泡",
        plainReason:
          "冰凉汤力水带出清冽奎宁微甘，金酒杜松子与鲜青柠香气扑面而来，解渴清爽、配什么小食都不出错。",
      },
      {
        cocktailId: "mojito",
        badge: "哈瓦那鲜薄荷",
        plainReason:
          "拍醒的新鲜薄荷与鲜青柠酸甜融进碎冰白朗姆里，如一阵清凉海风吹散暑气，人人都能轻松喝完一整杯。",
      },
    ],
  },
  {
    id: "sweet-sour",
    label: "酸甜果香 · 零门槛入门首选",
    hint: "明亮柑橘或鲜姜平衡烈酒边缘，几乎没有苦味，新手盲点稳赢",
    picks: [
      {
        cocktailId: "whiskey-sour",
        badge: "云朵蛋白酸酒",
        plainReason:
          "鲜榨黄柠檬、糖浆与波本香草被绵密雪白蛋白泡温柔包裹，入口酸甜丝滑，是清吧满意度最高的破冰第一杯。",
      },
      {
        cocktailId: "daiquiri",
        badge: "极简青柠甘蔗",
        plainReason:
          "只有白朗姆、鲜青柠与糖三样纯净原料，冰冷通透、酸甜脆爽利落，喝完彻底爱上经典摇合短饮。",
      },
      {
        cocktailId: "moscow-mule",
        badge: "冰铜杯姜汁青柠",
        plainReason:
          "辛香提神的姜汁啤酒撞上鲜青柠与干净伏特加，12% 轻松微醺，既像高级手工鲜姜汽水又自带微暖层次。",
      },
    ],
  },
  {
    id: "coffee-bitter",
    label: "咖啡风味 · 苦甜开胃质感派",
    hint: "现萃浓缩咖啡或意式苦橙草本，像冰美式与黑巧克力一样越喝越上头",
    picks: [
      {
        cocktailId: "espresso-martini",
        badge: "醒神意式浓缩",
        plainReason:
          "现萃 Espresso 打出绵密琥珀奶泡，搭咖啡利口酒与伏特加，宛如液态冰美式提拉米苏，餐后微醺一绝。",
      },
      {
        cocktailId: "americano",
        badge: "10度苦橙气泡",
        plainReason:
          "不用怕苦！苏打水把金巴利与甜味美思的药草苦橙推得轻盈灵动，像一杯高级意大利草本气泡开胃饮。",
      },
      {
        cocktailId: "classic-negroni",
        badge: "1:1:1 红宝石传奇",
        plainReason:
          "金酒、金巴利、甜味美思等份三角咬合，入口甘甜、中段柑橘爽苦、尾韵绵长回甘，是成年人的微醺勋章。",
      },
    ],
  },
  {
    id: "bold-slow",
    label: "浓烈纯酒 · 深夜大冰慢酌派",
    hint: "24%–32% 搅拌纯酒骨架，在大冰缓慢融化间细品橡木、香料与岩茶",
    picks: [
      {
        cocktailId: "old-fashioned",
        badge: "威士忌纯酒原典",
        plainReason:
          "波本香草橡木、一抹浓糖与芳香苦精在透明大冰旁缓缓舒展，橙皮精油先入鼻尖，最经得起深夜慢聊。",
      },
      {
        cocktailId: "manhattan",
        badge: "黑樱桃丝绒皇后",
        plainReason:
          "黑麦威士忌的胡椒筋骨披上甜味美思果干草本外衣，无冰高脚杯盛装，沉底那颗酒渍黑樱桃更是绝妙收尾。",
      },
      {
        cocktailId: "wuyi-dahongpao-gin-negroni",
        badge: "武夷岩茶东方版",
        plainReason:
          "中足火大红袍冷萃入伦敦干金酒，炭焙兰香与金巴利苦橙在等份结构里彼此点亮，喝出老茶客才懂的苦尽甘来。",
      },
    ],
  },
];

export const COCKTAIL_CHAPTER_GUIDES: CocktailChapterGuide[] = [
  {
    code: "01",
    sub: "formulas",
    title: "六大公式",
    questionHook: "记住 6 个黄金比例模板，举一反三读懂百款鸡尾酒",
    summary:
      "按六大基酒与六大黄金公式梳理 24 款经典：每一张公式卡都亮出精确比例、风味平衡原理与新手星级，一键直达旗下全部配方。",
    highlights: ["6 大黄金比例公式条", "6 大基酒一键交叉筛", "24 款经典归属谱系"],
    ctaLabel: "进入六大公式树 →",
  },
  {
    code: "02",
    sub: "matrix",
    title: "口味罗盘",
    questionHook: "一眼看清酒精度、酸甜苦倾向，从平时爱喝的饮料无缝进阶",
    summary:
      "把 24 款酒标定在「酒精度 ABV × 酸甜苦爽倾向」二维罗盘四象限中，并贴心设计 4 条从柠檬茶、冰美式、果茶出发的酒吧进阶阶梯。",
    highlights: ["ABV × 酸甜苦四象限罗盘", "悬停实时平衡条读数", "4 条饮品进阶阶梯"],
    ctaLabel: "打开口味罗盘 →",
  },
  {
    code: "03",
    sub: "menu",
    title: "24款酒单",
    questionHook: "三秒白话译码卡 + 液态比例酒杯 + 酒吧定制话术",
    summary:
      "按入门友好度、公式、基酒与调酒技法随心筛选 24 款名作；每杯均配三秒译码、分层比例杯型、调酒师步骤与品饮护照笔记。",
    highlights: ["入门友好度一键筛选", "分层液体酒杯可视化", "酒吧怎么点定制贴士"],
    ctaLabel: "翻开 24 款酒单 →",
  },
  {
    code: "04",
    sub: "craft",
    title: "技法与居家吧",
    questionHook: "四大零件开关、热力学工坊，3 瓶基酒 + 5 件工具在家开吧",
    summary:
      "拆解基酒、修饰酒、酸苦与融水的风味开关；给出预算友好的居家 3 瓶起步与 5 件工具清单，立刻解锁 8+ 款经典与 6 大标准酒杯。",
    highlights: ["居家 3 瓶解锁 8+ 经典", "4 步冰温热力学长卷", "6 大标准酒杯陈列柜"],
    ctaLabel: "走进调酒工坊 →",
  },
];

export const COCKTAIL_FORMULA_FAMILIES: CocktailFormulaFamilyMeta[] = [
  {
    id: "old-fashioned",
    code: "FORMULA 01",
    name: "古典公式",
    englishName: "The Old Fashioned Template",
    ratioFormula: "烈酒 2 oz (60ml) : 糖 0.25 oz (7ml) : 苦精 2–3 滴 + 融水",
    accentHex: "#B0822D",
    archetype: "19 世纪鸡尾酒始祖",
    whyItWorks:
      "用极少量糖分磨平高度酒精与橡木单宁的锋利边缘，再用浓缩草本苦精增添嗅觉复杂度，靠冰块融水把整杯纯烈酒拉开层次。",
    tastesLike: "木质香草、烤焦糖、香料与清爽柑橘皮精油，酒感扎实醇厚，几乎没有果汁酸味。",
    friendlinessStars: 3,
    friendlinessLabel: "★★★☆☆ 醇烈慢酌",
    signatureTip: "几乎适用于任何你喜欢的陈年烈酒：波本、黑麦、陈年朗姆甚至陈年龙舌兰都能直接套用！",
  },
  {
    id: "martini-bitter",
    code: "FORMULA 02",
    name: "马天尼与苦甜烈酒公式",
    englishName: "Spirit-Forward · Martini & Negroni",
    ratioFormula: "基酒 2 : 味美思 1  或  基酒 1 : 苦酒 1 : 甜味美思 1",
    accentHex: "#C73E3A",
    archetype: "全酒搅拌短饮巅峰",
    whyItWorks:
      "不用果汁，而是用“加烈草本葡萄酒（味美思）”与意式苦酒来修饰烈酒：既维持丝绸澄澈的纯酒质地，又搭建出干爽咸鲜或苦尽甘来的立体结构。",
    tastesLike: "冷峻透明的杜松白花（马天尼），或红宝石般迷人的苦橙、焦糖、樱桃与药草回甘（尼格罗尼 / 曼哈顿）。",
    friendlinessStars: 3,
    friendlinessLabel: "★★★☆☆ 经典进阶",
    signatureTip: "牢记“全酒搅拌不摇合”；初次接触可从微甜圆润的布莱瓦迪耶或加甜味美思的曼哈顿过渡。",
  },
  {
    id: "sour-citrus",
    code: "FORMULA 03",
    name: "酸酒 2:1:1 黄金公式",
    englishName: "The 2:1:1 Citrus Sour",
    ratioFormula: "基酒 2 (50–60ml) : 鲜柑橘酸 1 (25ml) : 甜源 0.75–1 (18–25ml)",
    accentHex: "#D19A2A",
    archetype: "万能摇合入门王牌",
    whyItWorks:
      "人类味蕾天生迷恋“酸与甜的动态平衡”：鲜榨柠檬/青柠的果酸切开酒精灼热，糖浆或橙酒柔化酸度，强力摇合则带入冰雾空气与轻盈质地。",
    tastesLike: "明亮鲜活的柠檬/青柠果香、清爽酸甜，再根据基酒呈现波本香草、白朗姆甘蔗或干邑果干余味。",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 零门槛必学",
    signatureTip: "只要记住 2:1:1，手里有任何一瓶烈酒 + 半颗鲜柠檬 + 糖浆，在家摇十秒就绝对好喝！",
  },
  {
    id: "highball-fizz",
    code: "FORMULA 04",
    name: "高球与清爽长饮公式",
    englishName: "Highball & Tall Refreshers",
    ratioFormula: "基酒 1 (45–50ml) : 冰镇气泡延长液 2.5–3 (120–140ml)",
    accentHex: "#155E58",
    archetype: "低度解渴佐餐神饮",
    whyItWorks:
      "用满杯硬冰与大量冰镇碳酸饮料（苏打水、汤力水、姜汁啤酒）把高度烈酒拉长稀释到 10%–12%，靠升腾气泡持续把香气推送到鼻腔。",
    tastesLike: "冰凉刺喉的细密碳酸、清脆柑橘或鲜姜薄荷，喝起来轻盈无压迫感，极适合聚会与配菜。",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 零门槛畅饮",
    signatureTip: "做好高球只有三个秘诀：冰块塞满、气泡水刚开瓶够冰、吧勺轻提一下千万别猛搅！",
  },
  {
    id: "spritz-aperitivo",
    code: "FORMULA 05",
    name: "意式苦甜开胃气泡公式",
    englishName: "Italian Spritz & Sparkling Aperitivo",
    ratioFormula: "起泡酒 3 (90ml) : 苦甜开胃酒 2 (60ml) : 苏打水 1 (30ml)",
    accentHex: "#D95D39",
    archetype: "威尼斯午后露台仪式",
    whyItWorks:
      "利用干型起泡酒/香槟的果香碳酸，把意式柑橘药草开胃酒的微苦转化为明媚的食欲信号，酒精度轻盈却风味饱满有层次。",
    tastesLike: "落日甜橙、葡萄柚微苦、青苹果香槟细泡与淡淡草本清香，最适合餐前唤醒味蕾。",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 午后微醺首选",
    signatureTip: "Aperol Spritz 和美式佬仅约 9%–10% vol；而换上香槟配金酒的 French 75 则更华丽带劲。",
  },
  {
    id: "coffee-tiki-eastern",
    code: "FORMULA 06",
    name: "咖啡、热带与东方茶酒公式",
    englishName: "Coffee · Tiki · Eastern Tea Fusion",
    ratioFormula: "经典公式骨架 × 现萃浓缩 / 坚果热带 / 中国白酒与冷萃茗茶",
    accentHex: "#2F6B61",
    archetype: "当代风味破界实验场",
    whyItWorks:
      "所有高级特调都不是胡乱混搭，而是站在酸酒、尼格罗尼与高球五大经典公式的肩膀上，精准替换风味模块（如用现萃咖啡、杏仁糖浆、清香汾酒或武夷岩茶替代原零件）。",
    tastesLike: "横跨冰美式提拉米苏、海岛烤杏仁朗姆、秋日金桂清香白酒，到武夷岩茶炭焙苦橙的丰富奇境。",
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 惊喜破圈",
    signatureTip: "在酒吧看到新奇中式特调别害怕，先问清它是“酸酒骨架”还是“尼格罗尼骨架”，三秒就能猜出好不好喝！",
  },
];

export const COCKTAIL_BASE_SPIRITS: CocktailBaseSpiritMeta[] = [
  {
    id: "gin",
    name: "金酒 Gin",
    englishName: "Botanical & Juniper",
    rawSource: "谷物中性烈酒 × 杜松子与植物再蒸馏",
    flavorBackbone: "松柏杜松、柑橘皮、芫荽花草，清冷立体最适合调酒",
    accentHex: "#155E58",
    beginnerNote: "居家必买第一瓶！既能调最爽口的金汤力，也能支撑干马天尼、尼格罗尼与茶酒特调。",
  },
  {
    id: "whisky",
    name: "威士忌 Whisky",
    englishName: "Oak, Vanilla & Rye Spice",
    rawSource: "玉米（波本）、黑麦（Rye）或麦芽谷物橡木桶陈酿",
    flavorBackbone: "烤橡木、香草焦糖、烘焙香料与坚果温暖酒体",
    accentHex: "#B0822D",
    beginnerNote: "调酒优先选波本（香草甜润）或黑麦（辛香干爽），高球、威士忌酸、古典全靠它。",
  },
  {
    id: "rum",
    name: "朗姆酒 Rum",
    englishName: "Sugarcane & Tropical",
    rawSource: "甘蔗汁或糖蜜发酵蒸馏（分白朗姆与陈年朗姆）",
    flavorBackbone: "清甜甘蔗、青草矿感（白朗姆）或熟香蕉焦糖香料（陈年）",
    accentHex: "#2F8A6B",
    beginnerNote: "天生与青柠、薄荷、坚果是绝配，莫吉托、代基里与热带迈泰的阳光灵魂。",
  },
  {
    id: "tequila",
    name: "龙舌兰 Tequila",
    englishName: "100% Blue Agave",
    rawSource: "墨西哥哈利斯科州蓝色龙舌兰球茎烘烤蒸馏",
    flavorBackbone: "熟植物清甜、白胡椒、鲜柑橘与矿物质鲜感",
    accentHex: "#879E30",
    beginnerNote: "切记认准酒标上的 “100% de Agave”，干净清爽毫无廉价刺鼻酒精味。",
  },
  {
    id: "vodka",
    name: "伏特加 Vodka",
    englishName: "Crystal Neutral Canvas",
    rawSource: "小麦、黑麦或马铃薯高纯度柱式精馏",
    flavorBackbone: "洁净透明、柔滑中性的隐形酒精度画布",
    accentHex: "#5B7888",
    beginnerNote: "想让现萃浓缩咖啡、鲜辣姜汁啤酒成为绝对主角时，纯净伏特加是最忠实的搭档。",
  },
  {
    id: "brandy-baijiu-aperitif",
    name: "干邑 / 白酒 / 开胃酒",
    englishName: "Brandy · Baijiu · Aperitivo",
    rawSource: "葡萄白兰地、清香高粱白酒、意式柑橘草本开胃酒",
    flavorBackbone: "葡萄果干（干邑）、青苹果粮香（清香汾酒）、落日甜苦橙（阿佩罗/金巴利）",
    accentHex: "#C73E3A",
    beginnerNote: "打开欧陆优雅与东方风土的钥匙：从 9 度阿佩罗橙光一路喝到中式金桂汾酒酸。",
  },
];

export const COCKTAIL_PROGRESSION_LADDERS: CocktailProgressionLadder[] = [
  {
    id: "lemon-tea-to-sour",
    title: "路线 01 · 平时爱喝柠檬茶 / 气泡水 → 酒吧酸甜清爽线",
    subtitle: "从零门槛低度柑橘气泡起步，一步步喝懂经典 2:1:1 酸酒骨架",
    startAnchor: "起点：冰柠檬茶 / 气泡水爱好者",
    accentHex: "#155E58",
    steps: [
      {
        cocktailId: "gin-tonic",
        stageTag: "Step 1 · 清冽入门",
        whyNext: "11% 低度杜松气泡，像更立体的青柠微苦气泡水，完全没有酒精压迫感",
      },
      {
        cocktailId: "mojito",
        stageTag: "Step 2 · 薄荷果酸",
        whyNext: "加入鲜青柠、拍醒薄荷与白朗姆，体验高球长饮里草本与甘蔗的清甜平衡",
      },
      {
        cocktailId: "whiskey-sour",
        stageTag: "Step 3 · 初识摇合短饮",
        whyNext: "去掉苏打水，靠绵密蛋白泡与鲜柠檬把波本威士忌化作丝绒酸甜经典",
      },
      {
        cocktailId: "margarita",
        stageTag: "Step 4 · 盐边柑橘进阶",
        whyNext: "升级到 22% 蓝色龙舌兰与橙酒，尝尝半圈海盐如何瞬间放大鲜青柠香气",
      },
    ],
  },
  {
    id: "coffee-to-negroni",
    title: "路线 02 · 平时爱喝冰美式 / 黑巧克力 → 苦甜开胃质感线",
    subtitle: "如果你能欣赏黑咖啡与可可的“苦尽甘来”，这条意大利风味阶梯会让你彻底上瘾",
    startAnchor: "起点：冰美式 / 黑巧爱好者",
    accentHex: "#C73E3A",
    steps: [
      {
        cocktailId: "aperol-spritz",
        stageTag: "Step 1 · 9度微苦甜橙",
        whyNext: "从极轻盈的阿佩罗落日橙光起步，温和适应意大利柑橘药草的淡淡微苦",
      },
      {
        cocktailId: "americano",
        stageTag: "Step 2 · 初识金巴利",
        whyNext: "把阿佩罗升级为金巴利，但仍保留 10% 低度苏打气泡，轻松踏入红宝石苦甜门",
      },
      {
        cocktailId: "espresso-martini",
        stageTag: "Step 3 · 咖啡微醺桥",
        whyNext: "在 17% 摇合短饮里享受现萃意式浓缩的烘焙苦香与丝滑甜润平衡",
      },
      {
        cocktailId: "classic-negroni",
        stageTag: "Step 4 · 苦甜巅峰三角",
        whyNext: "拿掉气泡水换上干金酒，正式通关鸡尾酒界最具辨识度的 1:1:1 等份杰作",
      },
    ],
  },
  {
    id: "fruit-tea-to-tiki",
    title: "路线 03 · 平时爱喝果茶 / 热带果汁 → 香气果调进阶线",
    subtitle: "喜欢丰沛果香、鲜姜微辣或坚果甜香？避开廉价糖水，一路升级到正统 Tiki",
    startAnchor: "起点：果茶 / 果汁饮品爱好者",
    accentHex: "#D1862C",
    steps: [
      {
        cocktailId: "moscow-mule",
        stageTag: "Step 1 · 冰姜青柠",
        whyNext: "12% 铜杯鲜姜啤酒配青柠，比普通甜果饮更有层次，辛香冰爽零门槛",
      },
      {
        cocktailId: "french-75",
        stageTag: "Step 2 · 香槟柠檬升级",
        whyNext: "升级为 15% 干型香槟搭配金酒与鲜柠檬，感受高级细腻起泡与清透果酸",
      },
      {
        cocktailId: "daiquiri",
        stageTag: "Step 3 · 纯粹青柠甘蔗",
        whyNext: "进入 20% 纯净无冰摇合杯，只靠三样原料品出清冽干净的酸甜校准功力",
      },
      {
        cocktailId: "mai-tai",
        stageTag: "Step 4 · 正统海岛迈泰",
        whyNext: "陈年朗姆、手工杏仁糖浆与干橙酒交织，领略 Tiki 黄金时代的高级热带风味",
      },
    ],
  },
  {
    id: "highball-to-martini",
    title: "路线 04 · 想进阶深夜纯酒慢酌 → 威士忌与马天尼殿堂",
    subtitle: "从清爽 10 度高球出发，循序渐进适应纯烈酒的丝绸质地、草本苦甜与冰冷锋芒",
    startAnchor: "起点：想喝懂纯酒经典款",
    accentHex: "#B0822D",
    steps: [
      {
        cocktailId: "whisky-highball",
        stageTag: "Step 1 · 认识威士忌底香",
        whyNext: "仅 10% 零糖强气泡，让你毫无压力地熟悉橡木、蜂蜜与麦芽的清爽香气",
      },
      {
        cocktailId: "boulevardier",
        stageTag: "Step 2 · 苦甜温柔缓冲",
        whyNext: "波本的香草焦糖配甜味美思与金巴利，用丰润甜苦包住 25% 酒精边缘",
      },
      {
        cocktailId: "manhattan",
        stageTag: "Step 3 · 步入无冰丝绒杯",
        whyNext: "体验 28% 黑麦与甜味美思在无冰 Coupe 杯里浓醇紧致的优雅质地",
      },
      {
        cocktailId: "old-fashioned",
        stageTag: "Step 4 · 纯酒大冰原典",
        whyNext: "退去味美思，在 32% 波本、一丝糖浆与芳香苦精里听见透明大冰缓慢融化的节奏",
      },
      {
        cocktailId: "dry-martini",
        stageTag: "Step 5 · 极干水晶之巅",
        whyNext: "直面近乎零甜度、零度以下的冰冷杜松锋芒，完成经典鸡尾酒的终极成人礼",
      },
    ],
  },
];

export const COCKTAIL_FOUR_PARTS: CocktailPartSwitch[] = [
  {
    id: "base",
    icon: "🥃",
    name: "基酒骨架",
    englishName: "Base Spirit · 决定核心人格",
    shareNote: "45–60 ml 主轴",
    whatItIs: "整杯鸡尾酒的脊梁与酒精核心，通常是 40%–47% 的蒸馏烈酒（金酒、威士忌、朗姆、龙舌兰、伏特加、干邑或清香白酒）。",
    flavorRole: "给出酒体的主香底色与力量感，哪怕套用完全相同的公式，只要换掉基酒就能长出一杯全新的经典。",
    dialEffect:
      "在 2:1:1 酸酒公式里，基酒用波本是威士忌酸，换白朗姆就是代基里，换龙舌兰配橙酒变成玛格丽特，换清香汾酒就成了中式金桂汾酒酸！",
    examples: ["波本 → 香草橡木", "金酒 → 松柏草本", "白朗姆 → 清甜甘蔗", "清香汾酒 → 青苹果粮香"],
    accentHex: "#155E58",
  },
  {
    id: "modifier",
    icon: "🍯",
    name: "修饰酒与甜源",
    englishName: "Modifier & Sweetener · 缝合与增厚",
    shareNote: "7–30 ml 连接层",
    whatItIs: "包括味美思（加烈草本葡萄酒）、橙皮/咖啡等利口酒，以及蔗糖浆、蜂蜜、杏仁糖浆、鲜蛋清等风味与质感调节剂。",
    flavorRole: "柔化酒精的辛辣锋芒，提供丝滑黏度，并把烈酒与鲜酸/苦味连接成和谐整体。",
    dialEffect:
      "同样是糖，白糖浆干净透亮，红糖/蜂蜜带来焦糖花香，杏仁糖浆赋予坚果奶感；而把干味美思换成甜味美思，冷峻马天尼就立刻转向温润曼哈顿。",
    examples: ["干/甜味美思 → 草本葡萄酒体", "君度橙酒 → 明亮蜜橙", "1:1 蔗糖浆 → 校准鲜酸", "蛋清 → 绵密丝绒泡"],
    accentHex: "#B0822D",
  },
  {
    id: "acid-bitter",
    icon: "🍋",
    name: "鲜酸与苦精",
    englishName: "Acid & Bitters · 张力与调酒盐",
    shareNote: "2 滴苦精 或 25 ml 鲜汁",
    whatItIs: "现榨黄柠檬/青柠汁负责清爽酸度；浓缩芳香苦精（如安格仕、佩肖德）与意式苦酒（金巴利、阿佩罗）则像料理里的盐和香料。",
    flavorRole: "防止酒液发腻发闷，瞬间拉出立体轮廓、唤醒唾液并拉长收口回甘。",
    dialEffect:
      "切记果汁必须现榨（瓶装浓缩汁有熟闷味）；而看似只有两滴的安格仕苦精，却是让古典威士忌和曼哈顿从“加糖烈酒”跃升为“艺术鸡尾酒”的点睛开关。",
    examples: ["鲜黄柠檬 → 柔和圆润酸", "鲜青柠 → 锐利热带酸", "安格仕苦精 → 肉桂丁香收口", "金巴利 → 红宝石苦橙"],
    accentHex: "#C73E3A",
  },
  {
    id: "ice-dilution",
    icon: "🧊",
    name: "冰块与融水",
    englishName: "Ice & Dilution · 隐形第四原料",
    shareNote: "15%–28% 精准融水",
    whatItIs: "冰块不仅负责把酒降到零度附近，它在搅拌或摇合时融化的水份，直接构成了成酒 1/5 左右的体积。",
    flavorRole: "没有融水就没有柔顺口感——水分子会拆开紧密抱团的乙醇分子，释放隐藏在烈酒深处的花果香。",
    dialEffect:
      "搅拌用大冰低速释放约 18% 融水，得到透明丝滑触感；摇合用高速撞击释放约 25% 融水并卷入微泡，得到冰雾蓬松感；手凿大冰球则在杯中延缓后续变淡。",
    examples: ["手凿大冰 → 慢融护纯酒", "满杯方冰 → 护强碳酸", "细碎冰 → 柔化夏日烈酒", "预冷无冰杯 → 锁住瞬间平衡"],
    accentHex: "#2F7D85",
  },
];

export const COCKTAIL_HOMEBAR_BOTTLES: HomeBarStarterBottle[] = [
  {
    id: "starter-gin",
    spiritKey: "gin",
    name: "第 1 瓶 · 伦敦干金酒",
    englishName: "London Dry Gin（如必富达 / 添宁）",
    budgetHint: "约 ¥90–¥160 / 700ml",
    whyPick: "草本香气极清晰、零桶陈负担，兑上汤力水立刻就是酒吧水准，加鲜柠檬与苏打秒变金菲士。",
    unlocks: ["金汤力", "经典金菲士", "加起泡酒变法式 75"],
    accentHex: "#155E58",
  },
  {
    id: "starter-bourbon",
    spiritKey: "whisky",
    name: "第 2 瓶 · 肯塔基波本威士忌",
    englishName: "Bourbon Whisky（如野火鸡 / 四玫瑰 / 美格）",
    budgetHint: "约 ¥130–¥210 / 700ml",
    whyPick: "自带香草焦糖甜香，比烟熏单麦更亲和百搭：直调出高球、摇合出威士忌酸、配大冰苦精出古典威士忌。",
    unlocks: ["日式威士忌高球", "蛋白威士忌酸", "古典威士忌", "薄荷朱利普"],
    accentHex: "#B0822D",
  },
  {
    id: "starter-rum",
    spiritKey: "rum",
    name: "第 3 瓶 · 清爽白朗姆酒",
    englishName: "Light White Rum（如哈瓦那 3 年 / 百加得）",
    budgetHint: "约 ¥80–¥130 / 700ml",
    whyPick: "甘蔗清甜极其讨好味蕾，和家中常备的青柠、薄荷与白糖一拍即合，夏夜招待朋友零差评。",
    unlocks: ["古巴莫吉托", "经典代基里"],
    accentHex: "#2F8A6B",
  },
];

export const COCKTAIL_HOMEBAR_TOOLS: HomeBarToolSpec[] = [
  {
    no: "01",
    name: "双头量酒器",
    englishName: "Jigger（30ml / 45ml）",
    role: "鸡尾酒好喝全靠比例精准！误差 5 ml 鲜柠檬汁就能让一杯酸酒失衡，这是比摇壶更优先必买的第一件工具。",
    homeSubstitute: "临时可用带刻度的厨房小量杯或电子秤代替。",
  },
  {
    no: "02",
    name: "波士顿摇壶 / 三段式摇壶",
    englishName: "Boston / Cobbler Shaker",
    role: "制作所有含鲜果汁、蛋清与咖啡的摇合鸡尾酒，10 秒极速降温乳化并打出绵密泡冠。",
    homeSubstitute: "新手推荐先入密封顺手的三段式摇壶（自带滤冰孔），进阶再换波士顿双锡摇壶。",
  },
  {
    no: "03",
    name: "螺旋长柄吧勺",
    englishName: "Barspoon（30cm）",
    role: "贴着杯壁平稳画圈搅拌纯酒配方（古典、尼格罗尼），也是高球直调时“轻提一圈不消泡”的灵魂利器。",
    homeSubstitute: "可用修长光滑的搅拌长勺或筷子临时应急。",
  },
  {
    no: "04",
    name: "霍桑隔冰器 + 小茶滤",
    englishName: "Hawthorne Strainer + Fine Mesh",
    role: "倒酒时挡住摇壶里的大冰，配合小细网滤掉碎冰渣与柠檬果肉丝，让酒体瞬间呈现清吧级丝滑透亮。",
    homeSubstitute: "家里冲泡茶叶用的不锈钢小茶漏就能完美充当双重细滤网。",
  },
  {
    no: "05",
    name: "硅胶大冰格（5cm 方冰）",
    englishName: "Large 5cm Silicone Ice Mold",
    role: "改变居家调酒质感最立竿见影的十元神器！一块 5 厘米大冰融化极慢，告别冰箱小碎冰三分钟化水悲剧。",
    homeSubstitute: "提前把烧开晾凉的纯净水冻成大冰，冰体更紧实少气泡。",
  },
];

export const HOMEBAR_UNLOCKED_COCKTAIL_IDS: string[] = [
  "gin-tonic",
  "whisky-highball",
  "old-fashioned",
  "whiskey-sour",
  "daiquiri",
  "mojito",
  "gin-fizz",
  "mint-julep",
];

export const HOMEBAR_UPGRADE_COCKTAIL_IDS: string[] = [
  "classic-negroni",
  "boulevardier",
  "manhattan",
  "americano",
];

export const COCKTAIL_GLASS_SPECS: CocktailGlassSpec[] = [
  {
    id: "rocks",
    name: "古典杯 / 洛克杯",
    englishName: "Rocks / Old Fashioned Glass",
    volumeMl: "240–300 ml",
    iceGeometry: "单块 5cm 手凿透明大方冰或大冰球",
    fluidAndTempNote: "厚重杯底像天然蓄冷垫隔绝桌面与手掌传热，宽阔口径正好容下一整块晶透大冰缓慢释放融水。",
    aromaMechanism: "大口径让柑橘皮精油、威士忌橡木香草与苦精药草同步铺展，凑近杯缘即可闻到饱满层叠香气。",
    demoColorHex: "#B84930",
    demoGarnish: "橙皮卷",
    bestForIds: ["old-fashioned", "classic-negroni", "boulevardier", "whiskey-sour", "wuyi-dahongpao-gin-negroni"],
  },
  {
    id: "martini",
    name: "马天尼三角杯",
    englishName: "Martini Cocktail Glass",
    volumeMl: "150–180 ml",
    iceGeometry: "成酒无冰，须提前彻底冷冻酒杯",
    fluidAndTempNote: "纤长高脚把手掌温度远远隔开，倒 V 形斜壁让透明酒液迅速铺开降温并保持锋利清爽。",
    aromaMechanism: "极致宽阔的圆口把干金酒松柏香、柠檬皮雾或意式浓缩绵密油脂泡直接送到鼻尖下方。",
    demoColorHex: "#E8E4CE",
    demoGarnish: "橄榄",
    bestForIds: ["dry-martini", "espresso-martini"],
  },
  {
    id: "coupe",
    name: "高脚碟形杯",
    englishName: "Coupe Glass",
    volumeMl: "160–200 ml",
    iceGeometry: "成酒无冰，预冷杯身盛装摇合/搅拌短饮",
    fluidAndTempNote: "相比马天尼杯锐角斜壁，优雅微收的圆弧杯肚更不易泼洒，也更能稳稳托住蛋白泡沫或丝绒酒液。",
    aromaMechanism: "圆润微拢的杯口兼顾视觉复古美感与聚香效果，非常适合呈现酸酒的洁白泡冠与曼哈顿的宝石深红。",
    demoColorHex: "#D89A3F",
    demoGarnish: "柠檬皮与樱桃",
    bestForIds: ["daiquiri", "manhattan", "sidecar", "xinghua-osmanthus-fenjiu-sour"],
  },
  {
    id: "highball",
    name: "高球杯 / 柯林杯",
    englishName: "Highball / Collins Glass",
    volumeMl: "300–360 ml",
    iceGeometry: "满杯大透明方冰、整根冰柱或雪顶碎冰",
    fluidAndTempNote: "修长窄径减少酒液与空气接触面，搭配满杯冰与垂直冰柱，让苏打水与汤力水的强碳酸气泡久久不散。",
    aromaMechanism: "升腾的碳酸柱把杜松子、薄荷与鲜姜香气一路托出杯口，大口畅饮也畅快利落。",
    demoColorHex: "#82C2AD",
    demoGarnish: "薄荷与青柠",
    bestForIds: ["gin-tonic", "mojito", "whisky-highball", "moscow-mule", "gin-fizz", "americano"],
  },
  {
    id: "margarita",
    name: "玛格丽特双层碟杯",
    englishName: "Margarita Glass",
    volumeMl: "220–260 ml",
    iceGeometry: "无冰直上（亦可改用古典杯配大冰）",
    fluidAndTempNote: "独特两段阶梯杯肚与超宽杯沿专为一圈精致海盐边设计，高脚设计防止手温加速升温。",
    aromaMechanism: "宽大杯口让每口啜饮都能在半圈海盐与纯净果酸之间自由切换，最大化青柠与熟龙舌兰的明媚张力。",
    demoColorHex: "#D7D66A",
    demoGarnish: "半圈海盐与青柠片",
    bestForIds: ["margarita"],
  },
  {
    id: "spritz-wine",
    name: "大肚开胃酒杯 / 香槟郁金香杯",
    englishName: "Spritz Wine & Champagne Flute",
    volumeMl: "260–420 ml",
    iceGeometry: "Spritz 装满大冰；French 75 无冰冷藏",
    fluidAndTempNote: "大肚弧壁能容下足量冰块与丰富起泡酒液，微收杯口锁住香槟与普罗塞克珍贵的细密气泡。",
    aromaMechanism: "收拢的杯壁把甜橙、鲜柠檬与起泡酒的青苹果花香温柔聚在鼻腔前，举杯瞬间仪式感拉满。",
    demoColorHex: "#EB5E28",
    demoGarnish: "橙片",
    bestForIds: ["aperol-spritz", "french-75"],
  },
];

export const COCKTAIL_METHOD_LABELS = {
  stirred: "搅拌 Stirred",
  shaken: "摇合 Shaken",
  built: "直调 Built",
} as const;

export const COCKTAIL_TIER_LABELS = {
  easy: "初饮友好",
  classic: "经典进阶",
  advanced: "硬核烈口",
} as const;

export const COCKTAIL_ROLE_LABELS = {
  base: "基酒骨架",
  modifier: "修饰 / 甜源",
  "acid-bitter": "酸苦张力",
  "tea-eastern": "东方茶 / 香材",
} as const;

export function getCocktailShortName(title: string, maxLen = 8): string {
  const focused = title.includes("·")
    ? title.split("·").slice(1).join("·").trim() || title
    : title;
  return focused.length > maxLen ? `${focused.slice(0, maxLen)}…` : focused;
}
