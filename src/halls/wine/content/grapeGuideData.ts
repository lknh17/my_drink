import type { GrapeVarietalId } from "../types";

export interface WineBaseStyleCard {
  id: "red" | "white" | "rose" | "sparkling" | "sweet-fortified";
  name: string;
  englishName: string;
  swatchHex: string;
  rimHex: string;
  craftSecret: string;
  tasteProfile: string;
  servingTemp: string;
  starterKeywords: string[];
  recommendedWineId?: string;
}

export interface SweetnessScaleStep {
  id: "dry" | "off-dry" | "medium-sweet" | "sweet";
  label: string;
  englishLabel: string;
  sugarRange: string;
  everydayMetaphor: string;
  tasteNote: string;
  examples: string[];
  toneHex: string;
}

export interface FiveTastePillar {
  id: "tannin" | "acidity" | "body" | "sweetness" | "oak";
  no: string;
  name: string;
  englishName: string;
  metaphor: string;
  originSource: string;
  commonConfusion: string;
  quickTip: string;
  accentHex: string;
}

export interface BeginnerMythItem {
  id: string;
  no: string;
  mythTitle: string;
  verdictBadge: string;
  shortTruth: string;
  explanation: string;
  actionableTip: string;
}

export interface FirstBottleScenario {
  id: "soft-sweet" | "classic-dry-red" | "spicy-seafood" | "banquet-prestige";
  label: string;
  subtitle: string;
  wineIds: [string, string, string];
  whyThisFits: string;
}

export interface VarietalPlainGuide {
  tanninLevel: string;
  acidLevel: string;
  bodyLevel: string;
  buyingKeywords: string[];
  everydayShoppingGuide?: {
    headline: string;
    regionLabels: string[];
    tasteExpectation: string;
    buyingTip: string;
    relatedCellarNote: string;
  };
}

export interface LabelHotspot {
  id: string;
  no: string;
  labelText: string;
  category: string;
  plainMeaning: string;
  watchOut: string;
}

export interface WineLabelSample {
  id: "old-world" | "new-world";
  tabTitle: string;
  tabSub: string;
  summary: string;
  styleVariant: "bordeaux" | "napa";
  topCrest: string;
  hotspots: LabelHotspot[];
}

export interface SommelierTempCard {
  id: string;
  category: string;
  tempRange: string;
  fridgeGuide: string;
  decantAdvice: string;
  accentHex: string;
  examples: string;
}

export interface ChinesePairingRow {
  id: string;
  scene: string;
  dishes: string;
  recommendedType: string;
  avoidNote: string;
  whyItWorks: string;
  exampleWineId: string;
}

export const WINE_BASE_STYLES: WineBaseStyleCard[] = [
  {
    id: "red",
    name: "红葡萄酒",
    englishName: "Red Wine",
    swatchHex: "#7B1E32",
    rimHex: "#A83B4E",
    craftSecret: "红葡萄「连皮带籽」一起发酵，颜色与带涩感的单宁全部来自果皮浸渍。",
    tasteProfile: "黑樱桃、李子、红莓到雪松黑巧；有轻盈顺口（黑皮诺），也有厚实有骨（赤霞珠）。",
    servingTemp: "轻红 13–15℃ · 饱满干红 16–18℃",
    starterKeywords: ["黑皮诺（怕涩首选）", "梅洛 / 马瑟兰（顺滑饱满）", "赤霞珠（经典配牛排）"],
    recommendedWineId: "oregon-willamette-pinot",
  },
  {
    id: "white",
    name: "白葡萄酒",
    englishName: "White Wine",
    swatchHex: "#DFC96E",
    rimHex: "#EFE3A3",
    craftSecret: "先「去皮压榨」只取清澈果汁低温发酵——红葡萄若去皮轻压，一样能酿白葡萄酒！",
    tasteProfile: "几乎零涩感，主打清脆果酸与柑橘、青苹果、白桃、百香果或淡淡奶油坚果香。",
    servingTemp: "清爽干白 7–10℃ · 过桶干白 10–12℃",
    starterKeywords: ["新西兰长相思（百香果脆爽）", "德国雷司令（清甜高酸）", "勃艮第霞多丽（矿物/奶油）"],
    recommendedWineId: "marlborough-sauvignon",
  },
  {
    id: "rose",
    name: "桃红葡萄酒",
    englishName: "Rosé Wine",
    swatchHex: "#D97F84",
    rimHex: "#F0B6B9",
    craftSecret: "红葡萄只「短暂带皮浸泡」几小时到一天便滤出果皮，绝不是红酒兑白酒勾兑（除少数桃红香槟）。",
    tasteProfile: "草莓、西瓜、白桃与玫瑰花香，既有红葡萄果味，又像白葡萄酒一样清爽零涩。",
    servingTemp: "冰镇 8–10℃ 直饮",
    starterKeywords: ["法国普罗旺斯干型桃红（Provence Rosé）", "西班牙纳瓦拉桃红", "夏日野餐百搭酒"],
  },
  {
    id: "sparkling",
    name: "起泡酒",
    englishName: "Sparkling Wine",
    swatchHex: "#E8D389",
    rimHex: "#F6E9BC",
    craftSecret: "在密闭酒瓶或发酵罐内进行「二次发酵」，把天然产生的二氧化碳锁进酒液里。",
    tasteProfile: "细密气泡＋明亮酸度，既能解炸鸡烤鸭的油腻，又能瞬间拉满举杯仪式感。",
    servingTemp: "冰镇 6–8℃（瓶身冰凉起雾）",
    starterKeywords: ["法国香槟（Champagne · 顶级烤面包香）", "意大利普罗塞克（Prosecco · 清甜果香）", "西班牙卡瓦（Cava · 高性价比传统法）"],
    recommendedWineId: "reims-vintage-champagne",
  },
  {
    id: "sweet-fortified",
    name: "甜酒与加强酒",
    englishName: "Sweet & Fortified",
    swatchHex: "#C58328",
    rimHex: "#E5B45B",
    craftSecret: "通过贵腐菌脱水、严冬结冰压榨保留高糖，或在发酵中加入葡萄烈酒将度数提高到 17%–20%。",
    tasteProfile: "贵腐与冰酒呈杏脯蜂蜜甜香；波特甜浓厚重；而欧罗索雪莉则是极干坚果氧化风。",
    servingTemp: "冰酒/贵腐 6–10℃ · 雪莉 12–14℃ · 波特 16–18℃",
    starterKeywords: ["德国半甜雷司令", "加拿大 VQA 冰酒", "法国苏玳贵腐 / 葡萄牙波特 / 西班牙雪莉"],
    recommendedWineId: "sauternes-yquem-style",
  },
];

export const SWEETNESS_SCALE: SweetnessScaleStep[] = [
  {
    id: "dry",
    label: "干型 Dry",
    englishLabel: "残糖 ≤ 4 g/L",
    sugarRange: "几乎无糖",
    everydayMetaphor: "像无糖清茶或苏打水",
    tasteNote: "酵母把葡萄汁里几乎全部糖分都酿成了酒精，入口不甜，靠果香与酸度撑起风味。",
    examples: ["绝大多数波尔多/勃艮第干红", "夏布利/桑塞尔干白", "欧罗索雪莉"],
    toneHex: "#7B1E32",
  },
  {
    id: "off-dry",
    label: "半干 Off-Dry",
    englishLabel: "残糖 4–12 g/L",
    sugarRange: "微润一缕甜",
    everydayMetaphor: "像三分糖清茶",
    tasteNote: "舌尖仅有一丝柔和圆润感，往往被高酸度托住，喝起来不觉得甜但格外顺口。",
    examples: ["德国 Feinherb 雷司令", "普罗塞克 Extra Dry", "部分阿尔萨斯琼瑶浆"],
    toneHex: "#9E4D36",
  },
  {
    id: "medium-sweet",
    label: "半甜 Medium-Sweet",
    englishLabel: "残糖 12–45 g/L",
    sugarRange: "清甜微酸",
    everydayMetaphor: "像冰镇鲜榨苹果梨汁",
    tasteNote: "明显甜美讨喜但仍带清爽果酸，酒精度通常较低（7%–10%），怕酸怕涩新手最爱。",
    examples: ["德国晚摘 Spätlese 雷司令", "意大利莫斯卡托阿斯蒂（Moscato d'Asti）"],
    toneHex: "#B5792B",
  },
  {
    id: "sweet",
    label: "甜型 Sweet",
    englishLabel: "残糖 > 45 g/L",
    sugarRange: "蜜露浓甜",
    everydayMetaphor: "像杏脯蜂蜜露或糖渍果酱",
    tasteNote: "极度浓缩甜美，但顶级甜酒必配凌厉高酸，小杯冰饮甜而不腻、层次惊人。",
    examples: ["法国苏玳贵腐甜白", "匈牙利托卡伊 5 筐", "加拿大 VQA 冰酒", "年份波特"],
    toneHex: "#C78B27",
  },
];

export const FIVE_TASTE_PILLARS: FiveTastePillar[] = [
  {
    id: "tannin",
    no: "01",
    name: "单宁",
    englishName: "Tannin · 涩感骨架",
    metaphor: "像泡浓了的红茶，或咬一口没熟透的柿子时，牙龈和舌面微微收紧发干的「涩感」。",
    originSource: "来自葡萄皮、葡萄籽、果梗与橡木桶——因此红酒才有明显单宁，白酒几乎没有。",
    commonConfusion: "单宁不是苦味，也不是坏酒标志；它是红酒的「钢筋骨架」和天然防腐剂。",
    quickTip: "怕涩选黑皮诺、梅洛、马瑟兰；单宁强的赤霞珠一配牛排羊排，脂肪会瞬间把涩感化柔。",
    accentHex: "#7B1E32",
  },
  {
    id: "acidity",
    no: "02",
    name: "酸度",
    englishName: "Acidity · 生津清爽",
    metaphor: "像咬开一颗青苹果或挤入柠檬汁时，两颊瞬间分泌口水的「清爽明亮感」。",
    originSource: "葡萄天然自带的酒石酸与苹果酸，气候越凉爽的产区（如德国、香槟、夏布利）酸度越高。",
    commonConfusion: "好酸度不是醋味，而是让葡萄酒不发闷、解油腻、提海鲜鲜味的生命线。",
    quickTip: "觉得酒太酸时，试试配一口海鲜、酸甜菜或奶油芝士，酸度会立刻变得圆润迷人。",
    accentHex: "#4A6542",
  },
  {
    id: "body",
    no: "03",
    name: "酒体",
    englishName: "Body · 口腔重量",
    metaphor: "脱脂牛奶 = 轻酒体（黑皮诺/长相思）；全脂牛奶 = 中等酒体（梅洛/霞多丽）；鲜奶油 = 饱满酒体（赤霞珠/巴罗萨设拉子）。",
    originSource: "主要由酒精度、浸出物、甘油与残糖共同决定——通常酒精度越高，酒体越饱满厚重。",
    commonConfusion: "酒体轻不等于「兑水味淡」，轻酒体一样可以香气万千、余味绵长。",
    quickTip: "配餐记住「轻配轻、重配重」：清蒸鱼配轻白，红烧肉、烤羊排配饱满干红。",
    accentHex: "#8C4A33",
  },
  {
    id: "sweetness",
    no: "04",
    name: "甜度",
    englishName: "Sweetness · 舌尖残糖",
    metaphor: "舌尖直接尝到的糖分多少；但要分清「真的含糖」与「闻起来像成熟水果的果香甜美」。",
    originSource: "发酵结束后酒液里剩下的天然葡萄残糖（g/L），并非后期往干红里加白砂糖。",
    commonConfusion: "很多人喝澳洲设拉子觉得「甜甜的」，其实它是干红（不含糖），甜感来自极熟果香和香草桶香！",
    quickTip: "真正想喝微甜酒，认准酒精度 7%–11% 的半甜雷司令、Moscato、冰酒或贵腐酒。",
    accentHex: "#A67C37",
  },
  {
    id: "oak",
    no: "05",
    name: "橡木桶味",
    englishName: "Oak · 烘烤陈香",
    metaphor: "香草、烤吐司、雪松木、咖啡、黑巧克力、烤椰丝——这些全不是葡萄自带的，而是橡木桶给的！",
    originSource: "制桶时炭火烘烤木板产生风味物质，同时桶壁微量透氧让锋利单宁慢慢变圆润。",
    commonConfusion: "不是所有好酒都必须过重橡木桶：夏布利、雷司令、马尔堡长相思恰恰以「不过桶的纯净」见长。",
    quickTip: "法国桶偏雪松与细致烤面包，美国桶偏香草与烤椰子；过桶时间越长、新桶比例越高，木香越浓。",
    accentHex: "#6D4B34",
  },
];

export const BEGINNER_MYTHS: BeginnerMythItem[] = [
  {
    id: "wine-legs",
    no: "误区 01",
    mythTitle: "「挂杯越明显、酒泪流得越慢，酒就越好？」",
    verdictBadge: "纯属物理现象",
    shortTruth: "挂杯只说明酒精度、残糖或甘油偏高，与品质高低毫无直接关系。",
    explanation:
      "摇杯后杯壁滑落的「酒泪」源于酒精与水的表面张力差异（马兰戈尼效应）。酒精度 15% 的普通浓重餐酒或甜酒挂杯往往非常夸张，而几千元的优雅勃艮第名庄（13%）或冷凉雷司令（9%）挂杯反而很轻薄。",
    actionableTip: "看杯壁只用来辅助估算酒精度高低，判断好酒要看香气干净度、酸涩平衡与余味长短。",
  },
  {
    id: "screwcap-vs-cork",
    no: "误区 02",
    mythTitle: "「螺旋盖一定是廉价低端酒，软木塞才高级？」",
    verdictBadge: "过时老偏见",
    shortTruth: "螺旋盖能 100% 杜绝木塞污染（TCA 霉味）并锁住鲜活果香，大量名庄都在用。",
    explanation:
      "天然软木塞虽适合数十年超长陈年的顶级名庄，但有约 2%–5% 概率出现「木塞味」（像湿纸板、发霉地下室）毁掉整瓶酒。新西兰超 95% 精品酒与澳洲众多名庄改用精密螺旋盖，只为保证开瓶那一刻绝对新鲜纯净。",
    actionableTip: "买白葡萄酒、桃红、新西兰与澳洲日常至中高端酒，见到螺旋盖放心闭眼入！",
  },
  {
    id: "bordeaux-aoc-lafite",
    no: "误区 03",
    mythTitle: "「同是波尔多 AOC，为什么 30 元到 3 万元都有？拉菲传奇是拉菲吗？」",
    verdictBadge: "读懂金字塔",
    shortTruth: "法国 AOC 产区范围越小通常越精选；「拉菲传奇」只是集团入门品牌，不是一级庄正牌。",
    explanation:
      "波尔多像一座金字塔：底层是覆盖整个大区的「Bordeaux AOC」（产量庞大，几十元起步）；往上是梅多克/圣埃美隆等子产区；再往上是波雅克（Pauillac）、玛歌等核心名村；塔尖才是 1855 列级庄。至于拉菲：正牌叫「大拉菲」（Château Lafite Rothschild，数千元起），副牌叫「小拉菲」（Carruades de Lafite），而超市百元左右的「拉菲传奇/传说」仅是拉菲集团出品的波尔多大区入门餐酒。",
    actionableTip: "买波尔多时，看到具体村庄名（Pauillac / Margaux / Saint-Julien / Saint-Émilion）往往比笼统的 Bordeaux 更精准。",
  },
  {
    id: "room-temperature",
    no: "误区 04",
    mythTitle: "「红酒就要室温直接喝，不能放冰箱？」",
    verdictBadge: "致命温差",
    shortTruth: "老话说的「室温」是欧洲古老石砌城堡 16–18℃ 的室温，不是中国夏秋 26℃ 的客厅！",
    explanation:
      "葡萄酒温度一旦超过 22℃，酒精挥发会变得刺鼻辣喉，果香松垮发腻，单宁也会显得粗糙，哪怕上千元好酒都会瞬间掉价。相反，红酒喝前放冰箱冷藏 15–25 分钟降到凉爽手感，香气立刻收紧变高级。",
    actionableTip: "记住「红酒临喝冰一刻钟，白酒临喝提前离冰箱一刻钟」——全季都不踩雷。",
  },
  {
    id: "buying-formula",
    no: "误区 05",
    mythTitle: "「站在货架前头晕眼花：新手买酒三步防踩雷公式」",
    verdictBadge: "三步实操法",
    shortTruth: "先定怕不怕涩/喜不喜欢甜 → 新世界看葡萄品种、旧世界看产区 → 核对背标三要素。",
    explanation:
      "第一步定口味：怕涩选白葡萄酒/半甜雷司令/黑皮诺，配红肉选梅洛、马瑟兰、赤霞珠、设拉子。第二步选阵营：新世界（澳、智、新、美、阿）果味直白且直接标品种，新手盲选成功率最高；旧世界（法、意、西、德）多标地名，按产区选。第三步看背标：选「原瓶进口」（条码非 69 开头，除非买中国精品酒庄）、确认葡萄汁含量 100% 且无乱七八糟添糖香精、清爽干白挑近 1–3 年新鲜年份。",
    actionableTip: "避开「瓶身重得像哑铃、中文名带皇家御用、标价千元却打一折卖 68 元」的贴牌杂牌酒！",
  },
];

export const FIRST_BOTTLE_SCENARIOS: FirstBottleScenario[] = [
  {
    id: "soft-sweet",
    label: "怕涩怕酸 · 顺口微甜入门",
    subtitle: "零单宁涩感，鲜爽微甜或蜜香浓润，第一口就能喝出愉悦果香",
    wineIds: [
      "mosel-slate-riesling-feinherb",
      "niagara-vidal-icewine",
      "tokaji-aszu-5-puttonyos",
    ],
    whyThisFits: "这三支完全没有红酒的干涩感，从清甜微酸的德国雷司令到冰酒、贵腐，用天然高酸托住甘甜，喝起来像精致果蜜却绝不齁腻。",
  },
  {
    id: "classic-dry-red",
    label: "经典干红 · 建立红酒基准",
    subtitle: "从轻盈勃艮第、端正波尔多到柔顺中国马瑟兰，三瓶摸清干红光谱",
    wineIds: [
      "gevrey-chambertin-vieilles-vignes",
      "pauillac-left-bank-blend",
      "xige-vine-marselan",
    ],
    whyThisFits: "黑皮诺代表轻盈高酸红果，波雅克代表坚实黑果单宁，宁夏老藤马瑟兰则是果香浓却不涩口的中国餐桌标杆，三瓶就能建立完整坐标系。",
  },
  {
    id: "spicy-seafood",
    label: "配川菜火锅 / 海鲜白肉",
    subtitle: "高酸解腻、脆爽提鲜、细密气泡冲刷油脂，彻底告别红酒配海鲜的腥味",
    wineIds: [
      "marlborough-sauvignon",
      "reims-vintage-champagne",
      "penglai-qiushan-valley-chardonnay",
    ],
    whyThisFits: "长相思与蓬莱海岸霞多丽配清蒸鱼虾提鲜无腥味；冰镇香槟或半甜雷司令配重油火锅、盐酥鸡更能以气泡与酸度瞬间清口。",
  },
  {
    id: "banquet-prestige",
    label: "聚餐宴请 · 懂点名产区",
    subtitle: "名头响亮、口感大气顺滑，饭局自带话题度且人人都容易喝得开心",
    wineIds: [
      "napa-opus-cabernet",
      "barossa-old-vine-shiraz",
      "yunnan-aoyun-cabernet",
    ],
    whyThisFits: "纳帕谷与巴罗萨老藤香气奔放饱满、单宁圆润讨喜，人人一喝就懂；云南海拔 2600 米敖云则自带中国风土传奇故事，宴请极有格调。",
  },
];

export const VARIETAL_LADDER_RED: GrapeVarietalId[] = [
  "pinot-noir",
  "merlot",
  "sangiovese",
  "marselan",
  "syrah",
  "cabernet-sauvignon",
  "nebbiolo",
];

export const VARIETAL_LADDER_WHITE: GrapeVarietalId[] = [
  "sauvignon-blanc",
  "riesling",
  "chenin-blanc",
  "chardonnay",
  "gewurztraminer",
];

export const VARIETAL_PLAIN_GUIDE: Record<GrapeVarietalId, VarietalPlainGuide> = {
  "pinot-noir": {
    tanninLevel: "低涩 · 轻盈丝滑",
    acidLevel: "明亮高酸 · 鲜活生津",
    bodyLevel: "轻至中等酒体",
    buyingKeywords: ["勃艮第 Bourgogne", "俄勒冈 Willamette", "新西兰中奥塔哥"],
  },
  merlot: {
    tanninLevel: "中等柔涩 · 天鹅绒感",
    acidLevel: "柔和适中",
    bodyLevel: "中等偏饱满",
    buyingKeywords: ["波尔多右岸 Saint-Émilion", "智利 Merlot", "加州梅洛"],
  },
  sangiovese: {
    tanninLevel: "中高涩 · 干爽利落",
    acidLevel: "高酸 · 咸鲜解腻",
    bodyLevel: "中等饱满",
    buyingKeywords: ["Chianti Classico 黑公鸡", "Rosso di Montalcino", "Brunello"],
  },
  marselan: {
    tanninLevel: "中上但极细滑 · 不咬口",
    acidLevel: "适中温润",
    bodyLevel: "饱满圆润",
    buyingKeywords: ["宁夏贺兰山马瑟兰", "新疆焉耆马瑟兰", "河北怀来马瑟兰"],
  },
  syrah: {
    tanninLevel: "高涩 · 浓厚有力",
    acidLevel: "中至偏低（澳洲）/ 中高（北罗纳）",
    bodyLevel: "非常饱满",
    buyingKeywords: ["澳洲巴罗萨 Shiraz", "南罗纳 Côtes du Rhône", "北罗纳 Crozes-Hermitage"],
  },
  "cabernet-sauvignon": {
    tanninLevel: "高涩 · 钢铁骨架",
    acidLevel: "中等清晰",
    bodyLevel: "饱满雄厚",
    buyingKeywords: ["波尔多左岸 Médoc/Pauillac", "智利迈坡 Maipo", "加州纳帕 / 宁夏"],
  },
  nebbiolo: {
    tanninLevel: "极高涩 · 需醒酒或陈年",
    acidLevel: "极高酸 · 鲜烈挺拔",
    bodyLevel: "中饱却劲道十足",
    buyingKeywords: ["入门选 Langhe Nebbiolo", "进阶选 Barbaresco / Barolo"],
  },
  "sauvignon-blanc": {
    tanninLevel: "无涩感",
    acidLevel: "极高脆爽酸度",
    bodyLevel: "轻盈清透",
    buyingKeywords: ["新西兰 Marlborough（百香果）", "法国 Sancerre（打火石矿物）"],
  },
  riesling: {
    tanninLevel: "无涩感",
    acidLevel: "白葡萄最高锐利酸度",
    bodyLevel: "轻盈通透",
    buyingKeywords: ["德国 Mosel（Feinherb 半干 / Spätlese 半甜）", "澳洲克莱尔谷干型"],
  },
  "chenin-blanc": {
    tanninLevel: "无涩感",
    acidLevel: "极高挺拔酸度",
    bodyLevel: "中等饱满带蜂蜡质地",
    buyingKeywords: ["法国卢瓦尔 Vouvray（武弗雷）", "南非老藤 Chenin Blanc", "Savennières"],
    everydayShoppingGuide: {
      headline: "馆藏 32 支单品里暂无单一白诗南，日常买瓶按这两条路径最准：",
      regionLabels: ["法国卢瓦尔 · Vouvray AOC（武弗雷）", "南非 · Swartland / Stellenbosch Old Vine Chenin Blanc"],
      tasteExpectation:
        "闻起来有熟梨、烤苹果、洋甘菊与淡淡蜂蜡蜂蜜感，入口酸度极其明亮。卢瓦尔武弗雷常分 Sec（干型）、Demi-Sec（半干）与 Moelleux（甜型），看清这几个词就不会买错甜度！",
      buyingTip: "日常配海鲜、烤鸡或清淡川菜，花 120–250 元买一支南非老藤白诗南或卢瓦尔半干武弗雷，性价比极高。",
      relatedCellarNote: "想体验同等高酸甜酒张力，可先看馆藏里的匈牙利托卡伊贵腐（福尔明酿造）或德国摩泽尔雷司令。",
    },
  },
  chardonnay: {
    tanninLevel: "无涩感",
    acidLevel: "冷凉极高 / 暖区圆润",
    bodyLevel: "清脆至奶油饱满两极",
    buyingKeywords: ["爱清爽买 Chablis 夏布利", "爱奶油香草买加州/勃艮第桶陈"],
  },
  gewurztraminer: {
    tanninLevel: "无涩感",
    acidLevel: "柔和偏低 · 圆润微油感",
    bodyLevel: "中等偏饱满",
    buyingKeywords: ["法国阿尔萨斯 Alsace Gewürztraminer", "意大利 Alto Adige 上阿迪杰"],
    everydayShoppingGuide: {
      headline: "馆藏 32 支单品里暂无单一琼瑶浆，日常买瓶认准这两个黄金产区：",
      regionLabels: ["法国 · Alsace AOC Gewürztraminer（阿尔萨斯）", "意大利 · Alto Adige DOC（上阿迪杰）"],
      tasteExpectation:
        "还没喝就能闻到极其张扬的鲜荔枝、玫瑰花露、白桃和淡淡姜花香料味，酒体圆润丰满、酸度很低，常常带一点点微甜（半干），怕酸的新手往往一口就爱上。",
      buyingTip: "150–300 元即可买到非常正宗的阿尔萨斯村庄级或特级园琼瑶浆；务必冰镇到 8–10℃，配咖喱、川粤辛香菜或盐焗鸡极其惊艳。",
      relatedCellarNote: "若想先在馆藏中感受芳香微甜白葡萄酒如何配辣菜，可试读德国摩泽尔半甜雷司令。",
    },
  },
};

export const LABEL_DECODER_SAMPLES: WineLabelSample[] = [
  {
    id: "old-world",
    tabTitle: "旧世界酒标示例 · 法国波尔多列级庄",
    tabSub: "地名先于品种 · 酒标通常不写「赤霞珠」三个字",
    summary:
      "旧世界（法国、意大利、西班牙）最让新手犯晕的一点，是酒标正面几乎不写葡萄品种，而是写产区名与酒庄名——因为法律早已规定波雅克产区只能用赤霞珠、梅洛等法定品种。",
    styleVariant: "bordeaux",
    topCrest: "GRAND VIN DE BORDEAUX",
    hotspots: [
      {
        id: "ow-estate",
        no: "①",
        labelText: "CHÂTEAU GRAND-PUY TERROIR",
        category: "酒庄名（Château / Domaine）",
        plainMeaning: "在波尔多「Château（城堡）」指自有葡萄园的酒庄；在勃艮第则更常见「Domaine（酒庄/庄园）」。",
        watchOut: "如果波尔多酒标上写着 Château，却没有具体村庄产区、价格又低至几十元，多半只是普通大区贴牌酒。",
      },
      {
        id: "ow-class",
        no: "②",
        labelText: "GRAND CRU CLASSÉ EN 1855",
        category: "官方分级称号（1855 列级 / Grand Cru）",
        plainMeaning: "标明这座酒庄在 1855 年梅多克官方评选中位列列级名庄；而在勃艮第，Grand Cru 则代表最顶级的「特级葡萄园地块」。",
        watchOut: "小心文字陷阱：圣埃美隆的「Grand Cru」只是产区入门门槛，远不同于波尔多 1855 列级或勃艮第特级园！",
      },
      {
        id: "ow-appellation",
        no: "③",
        labelText: "APPELLATION PAUILLAC CONTRÔLÉE",
        category: "核心产区等级（AOC / AOP）",
        plainMeaning: "最关键的一行！说明葡萄 100% 来自波尔多左岸顶级名村「波雅克」，也就隐含了品种以赤霞珠为主、骨架坚实。",
        watchOut: "记住规律：法国酒标里产区范围越小（大区 Bordeaux → 子产区 Médoc → 村庄 Pauillac），法规越严格、水准通常越高。",
      },
      {
        id: "ow-vintage",
        no: "④",
        labelText: "2019",
        category: "采收年份（Vintage）",
        plainMeaning: "指葡萄采摘酿造的年份，而非装瓶日期。旧世界受当年天气影响明显，像波尔多 2015/2016/2019/2020 都是极佳好年份。",
        watchOut: "不是越老越好！90% 的百元日常干红、干白应在采收后 2–5 年内喝完，放十年只会变酸变淡。",
      },
      {
        id: "ow-bottling",
        no: "⑤",
        labelText: "MIS EN BOUTEILLE AU CHÂTEAU · 13.5% VOL · 750ML",
        category: "原酒庄装瓶 & 酒精度",
        plainMeaning: "「Mis en bouteille au Château」表示在酒庄原址发酵并装瓶，品质可控度远高于拉到别处散装灌装的酒。",
        watchOut: "酒精度可预判酒体：12.5%–13.5% 偏优雅适中，14.5% 以上通常更浓郁饱满。",
      },
    ],
  },
  {
    id: "new-world",
    tabTitle: "新世界酒标示例 · 美国纳帕谷 / 澳洲巴罗萨",
    tabSub: "品种与酒庄直给 · 新手一眼就能读懂口感",
    summary:
      "新世界（美国、澳洲、新西兰、智利、阿根廷、中国精品酒庄）对新手极为友好：酒标直接标出核心葡萄品种、品牌酒庄名与地理产区，看懂品种就能猜出七八成风味。",
    styleVariant: "napa",
    topCrest: "ESTATE GROWN & BOTTLED",
    hotspots: [
      {
        id: "nw-brand",
        no: "①",
        labelText: "SILVERCREST VINEYARDS",
        category: "酒庄 / 品牌名",
        plainMeaning: "新世界酒庄更强调酿酒师与品牌口碑，同一品牌往往同时出品从百元日常款到千元单一园的多个系列。",
        watchOut: "认清具体系列名（例如 Reserve / Single Vineyard），不要把大品牌的百元基础款误当旗舰款买单。",
      },
      {
        id: "nw-varietal",
        no: "②",
        labelText: "CABERNET SAUVIGNON",
        category: "葡萄品种（直给风味密码）",
        plainMeaning: "直接告诉你主要葡萄品种（美国/澳洲法规要求单一品种标注通常至少含 75%–85% 该葡萄），看到赤霞珠就知道是饱满黑果＋紧实单宁。",
        watchOut: "同样道理：怕涩直接找 Pinot Noir / Merlot / Riesling / Sauvignon Blanc，绝不会买错方向。",
      },
      {
        id: "nw-region",
        no: "③",
        labelText: "OAKVILLE · NAPA VALLEY AVA",
        category: "地理产区（AVA / GI / DO）",
        plainMeaning: "标注葡萄来源的精确地理界线——从宽泛的 California 缩窄到 Napa Valley，再缩窄到核心子产区 Oakville，风土含金量步步提升。",
        watchOut: "澳洲对应标 GI（如 Barossa Valley），新西兰标 Marlborough，智利标 DO（如 Maipo Valley）；产区越具体越有风土特色。",
      },
      {
        id: "nw-vintage",
        no: "④",
        labelText: "VINTAGE 2021 · OLD VINE",
        category: "年份与老藤说明",
        plainMeaning: "新世界气候普遍更稳定，年份波动小于欧洲；「Old Vine（老藤）」说明藤龄较长、产量更低，果味往往更浓缩深邃。",
        watchOut: "选购清爽干白（如新西兰长相思）务必看准近 1–2 年的新鲜年份，千万别买囤了五六年的旧年份。",
      },
      {
        id: "nw-abv",
        no: "⑤",
        labelText: "ALC. 14.5% BY VOL. · CONTAINS SULFITES",
        category: "酒精度与「含亚硫酸盐」提示",
        plainMeaning: "14.5% 提示加州/澳洲阳光充足、酒体饱满浓郁；而「Contains Sulfites（含二氧化硫/亚硫酸盐）」几乎所有正规葡萄酒都会标注。",
        watchOut: "看到含二氧化硫别惊慌！它是微量合法抗氧化剂（甚至酵母发酵也会天然产生），含量往往比一包葡萄干还低。",
      },
    ],
  },
];

export const SOMMELIER_TEMP_CARDS: SommelierTempCard[] = [
  {
    id: "temp-sparkling",
    category: "起泡酒 · 香槟 / 普罗塞克",
    tempRange: "6–8℃",
    fridgeGuide: "冰箱冷藏层冰透 3–4 小时，或冰桶冰水混合物冰镇 20 分钟。",
    decantAdvice: "绝对不要用醒酒器！倒酒时倾斜酒杯保留细密气泡。",
    accentHex: "#A67C37",
    examples: "年份香槟、卡瓦、莫斯卡托起泡",
  },
  {
    id: "temp-white-sweet",
    category: "干白 · 桃红 · 甜酒",
    tempRange: "8–12℃",
    fridgeGuide: "清爽干白/冰酒冷藏 2–3 小时直饮；过桶霞多丽或贵腐取出放 10 分钟再喝更香。",
    decantAdvice: "绝大多数无需醒酒；极少数顶级年轻勃艮第干白可杯中缓慢晃醒。",
    accentHex: "#4A6542",
    examples: "马尔堡长相思、摩泽尔雷司令、夏布利、冰酒",
  },
  {
    id: "temp-light-red",
    category: "轻盈干红",
    tempRange: "13–15℃",
    fridgeGuide: "喝前放冰箱冷藏 35–45 分钟，摸上去略微冰凉爽手。",
    decantAdvice: "开瓶静置 15–30 分钟（瓶醒）或直接进大肚杯慢慢喝，防止过度氧化跑掉娇嫩花香。",
    accentHex: "#9E3B4D",
    examples: "勃艮第与俄勒冈黑皮诺、博若莱、年轻桑娇维塞",
  },
  {
    id: "temp-full-red",
    category: "饱满干红与加强红酒",
    tempRange: "16–18℃",
    fridgeGuide: "常温偏高时喝前冷藏 15–25 分钟，切忌顶着 26℃ 客厅室温喝出刺鼻酒精味。",
    decantAdvice: "年轻厚重款（3–6 年内波尔多/巴罗洛/纳帕/宁夏赤霞珠）倒入醒酒器醒 45–90 分钟，单宁瞬间变柔。",
    accentHex: "#7B1E32",
    examples: "波尔多左岸、纳帕赤霞珠、巴罗洛、巴罗萨设拉子、宁夏马瑟兰",
  },
];

export const CHINESE_TABLE_PAIRINGS: ChinesePairingRow[] = [
  {
    id: "sichuan-spicy",
    scene: "川湘麻辣",
    dishes: "水煮鱼、毛血旺、辣子鸡、剁椒鱼头",
    recommendedType: "微甜高酸白葡萄酒（德国半甜雷司令、低度起泡）或清脆干白",
    avoidNote: "避开高酒精、高单宁重橡木干红——酒精和单宁会把辣椒灼热感放大两倍！",
    whyItWorks: "冰凉微甜能瞬间安抚口腔辣痛，低酒精度（8%–11%）不助火，明亮高酸还能把红油涮得干干净净。",
    exampleWineId: "mosel-slate-riesling-feinherb",
  },
  {
    id: "cantonese-seafood",
    scene: "粤菜海鲜清蒸",
    dishes: "清蒸石斑/鲈鱼、白灼基围虾、蒜蓉扇贝、白切鸡",
    recommendedType: "脆爽干白（长相思、夏布利、蓬莱海岸霞多丽）或干型香槟",
    avoidNote: "避开厚重单宁红酒——单宁遇上海鲜铁离子和鱼油会产生明显的金属腥味。",
    whyItWorks: "就像吃海鲜挤一瓣鲜柠檬：高酸度天然去腥提鲜，淡淡海风矿物感与鱼贝清甜水乳交融。",
    exampleWineId: "marlborough-sauvignon",
  },
  {
    id: "peking-duck",
    scene: "北京烤鸭与卤味",
    dishes: "片皮烤鸭配甜面酱、烧鹅、卤水鹅掌、酱鸭",
    recommendedType: "轻盈高酸红酒（黑皮诺）、果香柔顺马瑟兰，或微甜雷司令/起泡",
    avoidNote: "避开单宁过于生硬苦涩的年轻重桶红酒，以免与甜面酱和卤香料打架。",
    whyItWorks: "黑皮诺的酸樱桃果酸能切开鸭皮油脂，低单宁不会发苦；甜美红果和微微香料还与甜面酱完美呼应。",
    exampleWineId: "gevrey-chambertin-vieilles-vignes",
  },
  {
    id: "bbq-lamb-steak",
    scene: "烤肉 · 牛排 · 炖羊肉",
    dishes: "炭烤牛排、手抓滩羊、新疆烤串、慢炖牛腩",
    recommendedType: "饱满干红（赤霞珠、巴罗萨设拉子、门多萨马尔贝克、宁夏马瑟兰）",
    avoidNote: "避开过于清瘦轻盈的白葡萄酒，否则在浓烈烤肉面前会像喝白水。",
    whyItWorks: "蛋白质和脂肪是单宁天生的「柔顺剂」——肉脂裹住干涩单宁让酒变丝滑，单宁与酸度又反过来替烤肉解腻。",
    exampleWineId: "barossa-old-vine-shiraz",
  },
  {
    id: "hotpot-party",
    scene: "朋友火锅局",
    dishes: "牛油麻辣锅、鸳鸯锅、潮汕牛肉锅、番茄锅",
    recommendedType: "冰镇起泡酒 / 香槟、半甜雷司令，或冰镇清爽桃红",
    avoidNote: "麻辣锅切忌配常温烈性干红；若吃清汤潮汕牛肉锅，则可配微冰的黑皮诺或梅洛。",
    whyItWorks: "火锅热气腾腾、汤底浓郁，冰凉细密的气泡或冰甜果酸最能降温解腻，让整场饭局喝得轻松不闷头。",
    exampleWineId: "reims-vintage-champagne",
  },
  {
    id: "braised-pork",
    scene: "家常红烧肉与浓油赤酱",
    dishes: "东坡肉、红烧排骨、梅干菜扣肉、葱烧海参",
    recommendedType: "圆润熟果干红（波尔多右岸梅洛、马瑟兰、西班牙里奥哈珍藏、阿玛罗尼）",
    avoidNote: "红烧菜普遍放糖且带酱油鲜甜，避开极酸瘦硬、无果味的低成熟度干红。",
    whyItWorks: "梅洛、马瑟兰与里奥哈自带丰腴熟李子果香与柔和单宁，既能承接酱油焦糖甜香，又能化解肥肉腻感。",
    exampleWineId: "xige-vine-marselan",
  },
];
