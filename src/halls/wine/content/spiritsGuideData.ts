import type { SpiritsSubView, WorldSpiritCategory, WorldSpiritSpecimen } from "../types";

export interface SpiritsJourneyStep {
  no: string;
  title: string;
  badge: string;
  desc: string;
  targetSub: SpiritsSubView;
  ctaLabel: string;
}

export type SpiritsConceptId =
  | "single-malt-vs-blended"
  | "cask-styles"
  | "peat-ppm"
  | "brandy-cognac-grade"
  | "age-statement-nas"
  | "how-to-drink-spirits";

export interface SpiritsConceptRow {
  label: string;
  colA: string;
  colB: string;
  colC?: string;
  swatchHex?: string;
}

export interface SpiritsConceptCard {
  id: SpiritsConceptId;
  shortTab: string;
  kicker: string;
  title: string;
  mythBuster: string;
  summary: string;
  layout: "table" | "compare-two" | "color-map" | "scale-list";
  columns: string[];
  rows: SpiritsConceptRow[];
  relatedSpiritIds: string[];
  relatedTip: string;
}

export type SpiritsMoodId =
  | "gentle-entry"
  | "sweet-sherry-cognac"
  | "smoky-peat"
  | "botanical-exotic";

export interface SpiritsMoodPick {
  spiritId: string;
  badge: string;
  plainReason: string;
}

export interface SpiritsMoodGroup {
  id: SpiritsMoodId;
  label: string;
  hint: string;
  picks: SpiritsMoodPick[];
}

export interface SpiritsChapterGuide {
  code: string;
  sub: SpiritsSubView;
  title: string;
  questionHook: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export interface SpiritFamilyBeginnerMeta {
  tastesLike: string;
  familiarAnchors: string[];
  neatVsMixRole: string;
  friendlinessStars: number;
  friendlinessLabel: string;
  drinkingTip: string;
}

export interface WhiskyNationBranch {
  id: string;
  flagCode: string;
  name: string;
  englishName: string;
  grainAndStill: string;
  caskAndFlavor: string;
  keyDifference: string;
  accentHex: string;
  representativeIds: string[];
}

export interface SpiritsLadderStep {
  spiritId: string;
  stageTag: string;
  whyNext: string;
}

export interface SpiritsProgressionLadder {
  id: string;
  title: string;
  subtitle: string;
  startAnchor: string;
  accentHex: string;
  steps: SpiritsLadderStep[];
}

export interface SpiritsFlavorSwitch {
  id: "raw-sugar" | "still-type" | "heart-cut" | "oak-climate";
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

export interface SpiritsDrinkingMethod {
  stepNo: string;
  badge: string;
  title: string;
  action: string;
  whyNoBurn: string;
  bestFor: string;
}

export type SpiritBeginnerLevel = "gentle" | "classic" | "bold";

export const SPIRIT_LEVEL_LABELS: Record<SpiritBeginnerLevel, string> = {
  gentle: "初饮柔顺",
  classic: "经典进阶",
  bold: "硬核重口",
};

export const SPIRITS_JOURNEY_STEPS: SpiritsJourneyStep[] = [
  {
    no: "01",
    title: "糖源原料定骨架",
    badge: "六大基酒底色",
    desc: "发芽大麦、玉米、葡萄、甘蔗、草本、龙舌兰——不同农作物先定下一瓶烈酒最底层的植物与谷物底香。",
    targetSub: "genealogy",
    ctaLabel: "看六大基酒谱 →",
  },
  {
    no: "02",
    title: "蒸馏器定轻重",
    badge: "厚重 vs 清净",
    desc: "紫铜壶式蒸馏保留丰沛果酯与油脂，适合纯饮慢啜；连续柱式蒸馏提纯彻底，造就清爽干净酒体。",
    targetSub: "distill-ritual",
    ctaLabel: "进蒸馏工程室 →",
  },
  {
    no: "03",
    title: "橡木桶重绘 70% 风味",
    badge: "透明变琥珀",
    desc: "刚蒸出的烈酒其实全像水一样透明！波本桶给香草太妃，雪莉桶给果干黑巧，水楢桶带来东方檀木线香。",
    targetSub: "whisky-cask",
    ctaLabel: "开产区与桶陈 →",
  },
  {
    no: "04",
    title: "四种喝法不辣喉",
    badge: "告别一口闷",
    desc: "闻香杯小口抿、加 2 滴软水破香、手凿大冰球慢融、1:3 冰镇苏打 Highball，把 40–60° 喝出绵密层次。",
    targetSub: "monographs",
    ctaLabel: "翻 32 款名酒 →",
  },
];

export const SPIRITS_MYTH_CONCEPTS: SpiritsConceptCard[] = [
  {
    id: "single-malt-vs-blended",
    shortTab: "单一麦芽 vs 调和 vs 桶强",
    kicker: "CONCEPT 01 · 威士忌酒标最常见术语",
    title: "单一麦芽、调和威士忌、单桶与桶强——别再把“单一”理解成单桶！",
    mythBuster:
      "先破迷思：“单一麦芽 Single Malt”不是“来自同一个木桶”，更不等于一定比“调和威士忌”高级！它真正表达的是【仅出自同一家酒厂】且【100% 用发芽大麦酿造】，出厂前通常仍会由数百个木桶调配保持风味稳定。",
    summary:
      "去酒吧点单或超市挑威士忌，酒标上最常出现这四个词。它们描述的是「用了哪家厂的酒、什么谷物、有没有跨桶勾调、装瓶前加没加水稀释」。",
    layout: "table",
    columns: ["酒标术语", "酒厂与原料规则", "调配与加水方式", "口感特征与选购真相"],
    rows: [
      {
        label: "单一麦芽 Single Malt",
        colA: "同一家酒厂 + 100% 发芽大麦",
        colB: "同厂多桶调配，常加水至 40–46%",
        colC: "最能鲜明展现单家酒厂的蒸馏器性格与地域风土（如山崎 12、麦卡伦 18、阿贝 10）。",
      },
      {
        label: "调和威士忌 Blended",
        colA: "多家麦芽酒厂 + 谷物威士忌",
        colB: "多厂多桶跨界调和，常为 40–43%",
        colC: "绝非廉价代名词！顶级调和追求圆融顺口、风味立体且性价比极高（如响、尊尼获加蓝牌）。",
      },
      {
        label: "单桶 Single Cask",
        colA: "同一家酒厂的某一只橡木桶",
        colB: "绝不与他桶混合，每桶仅两三百瓶",
        colC: "瓶瓶都是独一无二的“孤本”性格，但并非每只单桶都比大厂精心调配的标准版平衡。",
      },
      {
        label: "桶强 Cask Strength",
        colA: "可为单桶或多桶原液",
        colB: "装瓶前不加水稀释，直出 52–65%",
        colC: "香气浓缩度爆表、油脂丰厚（如噶玛兰 Solist），饮用时自己按喜好逐滴加水最有趣！",
      },
    ],
    relatedSpiritIds: ["macallan-18-sherry-oak", "yamazaki-12", "kavalan-solist", "ardbeg-10"],
    relatedTip: "对照馆藏：从 43% 标准单一麦芽一路对比到 57% 单桶原酒",
  },
  {
    id: "cask-styles",
    shortTab: "波本桶 / 雪莉桶 / 水楢桶",
    kicker: "CONCEPT 02 · 透明原酒如何变成琥珀金",
    title: "波本桶 vs 雪莉桶 vs 水楢桶 vs 红酒过桶：70% 的风味和颜色从哪来？",
    mythBuster:
      "新手常以为威士忌和干邑刚蒸出来就是琥珀色——错！所有蒸馏烈酒刚离开铜壶时都像矿泉水一样完全透明！金黄到红褐的色泽与多达 70% 的风味，全是烈酒在橡木桶里慢慢“吃”进木材单宁与前世酒渍得来的。",
    summary:
      "不同国家法规和酒厂传统造就了丰富多彩的“二手橡木桶江湖”：这只木桶上一任装过什么酒，就直接决定了杯中出现香草太妃、葡萄干黑巧，还是东方檀香。",
    layout: "color-map",
    columns: ["橡木桶类型", "前世与木种密码", "杯中色泽与核心风味"],
    rows: [
      {
        label: "波本桶（Bourbon Cask）",
        swatchHex: "#D9A247",
        colA: "美国白橡木 · 曾陈年过美国波本威士忌",
        colB: "酒色呈明亮柠檬金至淡琥珀，释放温柔的香草、奶油太妃、椰丝、蜂蜜与鲜梨苹果香，最能衬托酒厂本色。",
      },
      {
        label: "雪莉桶（Oloroso / PX Sherry）",
        swatchHex: "#8D4526",
        colA: "欧洲橡木为主 · 曾润养西班牙雪莉强化葡萄酒",
        colB: "酒色深沉如红铜到桃花心木，带来浓郁葡萄干、无花果、黑巧克力、烤坚果与肉桂香料，极受亚洲饮者偏爱。",
      },
      {
        label: "日本水楢桶（Mizunara Oak）",
        swatchHex: "#B87535",
        colA: "北海道珍稀水楢木 · 树龄须 200 年且木质易漏",
        colB: "短期难以驯服，长期熟成后绽放独一无二的东方伽罗、檀木、古寺线香与清幽椰香（山崎 12 的灵魂一笔）。",
      },
      {
        label: "红酒 / 波特桶过桶（Wine Finish）",
        swatchHex: "#9A3F32",
        colA: "法国或葡萄牙橡木 · 曾装波特、马德拉或干红",
        colB: "常作最后 6–24 个月“换桶润色”，赋予玫瑰琥珀光泽及熟草莓、李子酱、橙皮与活泼果酸（如噶玛兰 Vinho）。",
      },
    ],
    relatedSpiritIds: [
      "glendronach-balvenie",
      "macallan-18-sherry-oak",
      "yamazaki-12",
      "kavalan-solist",
    ],
    relatedTip: "点击下方对比：从波本香草、重雪莉果干一路喝到水楢线香",
  },
  {
    id: "peat-ppm",
    shortTab: "泥煤 Peat 与 PPM 数值",
    kicker: "CONCEPT 03 · 烟熏与碘酒味的防踩雷指南",
    title: "泥煤（Peat）到底是什么？0 到 50+ PPM 喝起来各自像什么？",
    mythBuster:
      "别被“泥煤”两个字吓成喝泥巴！它是苏格兰沼泽里数千年苔藓、石楠与海藻堆积成的天然燃料；酒厂烧泥煤烘干发芽大麦时，烟雾里的酚类（用 PPM 衡量浓度）附着在麦粒上，才让杯里出现了篝火、海盐与药草香。",
    summary:
      "为什么有人第一次闻觉得像“消毒水、碘酒、烤培根”，后来却越喝越上瘾？因为泥煤酚类在舌尖会神奇地转化出咸鲜与甘甜对比！新手最忌一步到位，按 PPM 阶梯闯关最稳妥。",
    layout: "scale-list",
    columns: ["PPM 区间与级别", "体感烟熏等级", "真实闻香味道与新手建议"],
    rows: [
      {
        label: "0 PPM · 无泥煤清甜派",
        colA: "零烟熏 · 新手安全区",
        colB: "完全没有烟火气，全靠花果、蜂蜜、香草或雪莉果干挑大梁（如山崎 12、麦卡伦 18、知更鸟 12、布赫拉迪）。",
      },
      {
        label: "5–20 PPM · 清凉森林与轻海风",
        colA: "微烟熏 · 极佳试水区",
        colB: "像雨后松林的一缕柴火烟、或带花蜜甜香的柔和石楠烟，绝不刺鼻（白州 12 约 8 PPM、高原骑士 18 约 18 PPM、泰斯卡 10 约 20 PPM）。",
      },
      {
        label: "30–40 PPM · 醇厚壁炉烟潮",
        colA: "中重泥煤 · 进阶经典区",
        colB: "鲜明的海藻、烤肉与壁炉红炭气息开始占主导，配雪莉桶甜润极度迷人（如乐加维林 16 约 35 PPM）。",
      },
      {
        label: "45–55+ PPM · 艾雷硬核烟雾弹",
        colA: "极重泥煤 · 老饕狂欢区",
        colB: "正宗艾雷南岸风味——碘酒、创可贴、海边篝火与鲜明柠檬咸香直冲天灵盖（拉弗格 10 约 45 PPM、阿贝 10 约 55 PPM）。",
      },
    ],
    relatedSpiritIds: ["hakushu-12", "talisker-10", "lagavulin-16", "ardbeg-10"],
    relatedTip: "沿着 8 → 20 → 35 → 55 PPM 阶梯试读，轻松驯服泥煤风味",
  },
  {
    id: "brandy-cognac-grade",
    shortTab: "白兰地 / 干邑与 VSOP / XO",
    kicker: "CONCEPT 04 · 餐桌送礼必懂分级",
    title: "白兰地、干邑、雅文邑有什么区别？酒标 VS / VSOP / XO 代表多少年？",
    mythBuster:
      "一句话分清：白兰地（Brandy）是“一切水果蒸馏酒”的总称，干邑（Cognac）与雅文邑（Armagnac）则是法国两大法定核心产区的顶级葡萄白兰地——所以干邑一定是白兰地，但白兰地不一定是干邑！",
    summary:
      "干邑酒标上的英文字母不是品牌型号，而是法国法律强制规定的【调配中最年轻那滴基酒】在橡木桶里的最低陈年门槛。",
    layout: "table",
    columns: ["产区 / 等级缩写", "法定核心含义", "最低桶陈年份", "常见风味风格与代表场景"],
    rows: [
      {
        label: "干邑 Cognac vs 雅文邑",
        colA: "干邑铜壶双蒸优雅；雅文邑矮柱单蒸粗犷",
        colB: "两者皆须法国橡木桶",
        colC: "干邑主打多桶精准调和（如人头马、轩尼诗）；雅文邑盛产标明单一年份的 Vintage 孤本。",
      },
      {
        label: "苹果白兰地 Calvados",
        colA: "法国诺曼底多品种苹果蒸馏",
        colB: "至少 2 年以上橡木桶",
        colC: "闻起来像肉桂烤苹果派，果酸清新解腻，是除葡萄之外最出圈的顶级水果白兰地。",
      },
      {
        label: "VS / VSOP（干邑等级）",
        colA: "Very Special / Very Superior Old Pale",
        colB: "VS ≥ 2 年 · VSOP ≥ 4 年",
        colC: "VS 鲜果活泼适合调酒；VSOP 花果与橡木香草开始融合，日常纯饮或加冰性价比最高。",
      },
      {
        label: "XO / XXO（干邑等级）",
        colA: "Extra Old（2018 年起新规提标）",
        colB: "XO ≥ 10 年 · XXO ≥ 14 年",
        colC: "大牌 XO 实际常混入 15–30 年老酒，呈现杏脯、紫罗兰、可可与雪茄盒陈香，最宜室温纯饮。",
      },
    ],
    relatedSpiritIds: [
      "grande-champagne-xo-cognac",
      "remy-martin-xo",
      "bas-armagnac-vintage",
      "pays-auge-calvados",
    ],
    relatedTip: "对比馆藏四款法国白兰地：大香槟 XO、特优香槟、年份雅文邑与苹果白兰地",
  },
  {
    id: "age-statement-nas",
    shortTab: "12年 / 18年 / NAS 年份真相",
    kicker: "CONCEPT 05 · 别被年份数字牵着鼻子走",
    title: "12 年威士忌在家放 10 年会变成 22 年吗？无年份（NAS）一定更差吗？",
    mythBuster:
      "两个绝对常识：① 烈酒一旦装进玻璃瓶就彻底停止陈年，12 年放十年还是 12 年！② 酒标上的“12 年”遵循木桶短板法则——指调配里【最年轻】那一滴在橡木桶待满了 12 年。",
    summary:
      "年份只是记录橡木桶里的物理时间，而不是直接打分表。在寒冷的苏格兰需要 12 年完成的熟成，放到湿热的台湾宜兰或加勒比海岛可能 4–5 年就已浓烈醇熟！",
    layout: "compare-two",
    columns: ["常见疑问", "新手常见误解", "酿酒师与气候科学真相"],
    rows: [
      {
        label: "瓶中还会越放越老吗？",
        colA: "以为买瓶 12 年威士忌囤在家里 8 年，就能增值变成 20 年陈酿。",
        colB: "烈酒只有在透气的橡木桶里才会演化；装入惰性玻璃瓶后便定格在装瓶那一天，存放只须直立避光防漏。",
      },
      {
        label: "酒标年份怎么算？",
        colA: "以为 12 年就是平均年龄，或者只要混入一点 12 年老酒就能标 12 年。",
        colB: "苏格兰等严苛法规采用“木桶短板原则”：只要掺了一滴 8 年酒，哪怕其余全是 20 年，整瓶最多也只能标 8 年（注意部分索莱拉朗姆标示的是体系最高年限）。",
      },
      {
        label: "无年份 NAS 一定低端吗？",
        colA: "看见瓶身没写阿拉伯数字年份，就直觉认为是廉价勾兑年轻新酒。",
        colB: "许多大师级酒款（如布赫拉迪 Classic Laddie、噶玛兰独奏家）故意不标年份，让调酒师自由跨桶龄追逐风味巅峰。",
      },
      {
        label: "为什么宜兰 5 年 ≈ 苏格兰 15 年？",
        colA: "死盯苏格兰 18 年标尺，小看亚热带或热带产区的年轻单桶。",
        colB: "温度每升高 10℃ 化学反应加速近倍！台湾宜兰与巴巴多斯每年蒸发“天使分享”高达 8–12%（苏格兰仅 2%），酒液萃取木香快 3 倍！",
      },
    ],
    relatedSpiritIds: [
      "macallan-18-sherry-oak",
      "kavalan-solist",
      "bruichladdich-classic-laddie",
      "zacapa-23",
    ],
    relatedTip: "横向对比：寒带 18 年慢熟 vs 亚热带无年份桶强 vs 索莱拉混调",
  },
  {
    id: "how-to-drink-spirits",
    shortTab: "40–60° 怎么喝才不辣喉",
    kicker: "CONCEPT 06 · 告别一口闷与兑绿茶",
    title: "烈酒动辄 40–60 度，怎么喝才能避开酒精呛辣、尝出蜂蜜与花果？",
    mythBuster:
      "喝烈酒觉得“像吞火、只剩酒精味”，99% 不是你不能喝，而是喝法错了！用白酒一口闷的方式猛灌 46° 威士忌只会麻痹味蕾；学会小口润唇、滴 2 滴软水或配大冰与苏打，第一晚就能喝出满杯香气。",
    summary:
      "水、温度和入口分量就是驯服高度酒精的三大开关。以下四种全球侍酒师都认可的正统喝法，从完全零门槛到老饕细品全覆盖，完全不用觉得加水或加冰“不专业”！",
    layout: "table",
    columns: ["喝法名称", "操作要点", "为什么不呛喉", "最适合的酒款"],
    rows: [
      {
        label: "01 闻香纯饮（Neat）",
        colA: "收口闻香杯只倒 15–25ml，张微口远闻，第一口仅 2ml 润湿舌面",
        colB: "给口腔 10 秒适应高度酒精后，第二口灼烧感奇迹消失，甜香直显",
        colC: "40–46% 干邑 XO、雪莉桶威士忌、爱尔兰知更鸟、陈年朗姆。",
      },
      {
        label: "02 滴 1–3 滴常温软水",
        colA: "先净饮一口，再用吸管或茶匙滴入 1–3 滴纯净软水，轻摇静置 20 秒",
        colB: "削弱乙醇分子对香气的锁抱，让烟熏愈创木酚与花果酯浮上液面，同时柔化辣度",
        colC: "46–60% 桶强原酒（噶玛兰 Solist、Foursquare）及泥煤威士忌。",
      },
      {
        label: "03 手凿 55mm 大冰球",
        colA: "厚底古典杯放单颗无气泡透明大冰球，缓缓注入 30–40ml 烈酒",
        colB: "大冰比表面积小、融水极慢，低温立刻压住酒精挥发刺鼻感又不稀释成水",
        colC: "50% 肯塔基波本、高年份甜润朗姆、Añejo 龙舌兰、京都金酒。",
      },
      {
        label: "04 1:3 冰镇 Highball",
        colA: "高杯塞满硬冰，倒 1 份冰烈酒 + 3 份强气冰苏打，轻提一下不猛搅",
        colB: "将酒精度降至约 10%，细密气泡把白桃、青苹果、薄荷与微烟直接送上鼻尖",
        colC: "白州 12、山崎 12、金酒配汤力水、波本配姜汁汽水——怕辣新手首选！",
      },
    ],
    relatedSpiritIds: ["hakushu-12", "ardbeg-10", "buffalo-trace-wild-turkey", "ki-no-bi-gin"],
    relatedTip: "看看不同酒款对应的专属喝法：从高球、滴水、大冰到纯饮",
  },
];

export const SPIRITS_MOOD_CONCIERGE: SpiritsMoodGroup[] = [
  {
    id: "gentle-entry",
    label: "怕辣怕呛 · 清爽顺口入门",
    hint: "几乎无泥煤刺激、酒体柔滑清亮，平时不喝烈酒也能喝出白桃、奶油苹果与柚子清茶",
    picks: [
      {
        spiritId: "yamazaki-12",
        badge: "白桃东方檀香",
        plainReason: "43% 度数却柔顺如春水，满口白桃蜜韵与淡雅水楢线香，无论净饮还是做冰镇 Highball 都零负担。",
      },
      {
        spiritId: "redbreast-12",
        badge: "三次蒸馏奶油派",
        plainReason: "爱尔兰独有的三次铜壶蒸馏 + 生大麦配方，像液态烤苹果派配香草奶油，40% 顺滑得惊人。",
      },
      {
        spiritId: "ki-no-bi-gin",
        badge: "京都玉露柚子香",
        plainReason: "不靠橡木桶，靠宇治玉露绿茶、京都黄柚与绿山椒谱出清澈和风香气，兑冰苏打水一口入魂。",
      },
    ],
  },
  {
    id: "sweet-sherry-cognac",
    label: "甜润果干 · 雪莉桶与干邑党",
    hint: "告别清寡——葡萄干、无花果、黑巧克力与太妃焦糖层层包裹，越慢啜越温润丰腴",
    picks: [
      {
        spiritId: "glendronach-balvenie",
        badge: "雪莉双桶金钥匙",
        plainReason: "百富蜂蜜杏仁与格兰多纳黑樱桃黑巧并列对照，完全无泥煤，是爱上雪莉桶纯饮最稳妥的第一瓶。",
      },
      {
        spiritId: "remy-martin-xo",
        badge: "法式花果穹顶",
        plainReason: "数百年大、小香槟产区生命之水调和，茉莉、熟无花果与蜜渍橙皮丝滑如绸，40% 极度优雅顺喉。",
      },
      {
        spiritId: "zacapa-23",
        badge: "液态提拉米苏",
        plainReason: "海拔 2300 米云端熟成的高地朗姆，焦糖、可可、咖啡与葡萄干浓甜丝滑，餐后配黑巧绝妙无比。",
      },
    ],
  },
  {
    id: "smoky-peat",
    label: "烟熏猎奇 · 从海风到艾雷泥煤",
    hint: "沿着 8 → 20 → 35 PPM 循序渐进，解锁森林微烟、海盐黑胡椒与艾雷岛壁炉红炭",
    picks: [
      {
        spiritId: "hakushu-12",
        badge: "8 PPM 森系初探",
        plainReason: "完全没有消毒水味！像雨后日本松林里的脆青苹果、碎薄荷与一缕极温柔的柴火轻烟，最适合初尝烟熏。",
      },
      {
        spiritId: "talisker-10",
        badge: "20 PPM 海盐胡椒",
        plainReason: "斯凯岛狂风与海浪的代表作——海盐咸雾、中度炭火烟与招牌黑胡椒冲击感，喝完立刻记住它的脾气。",
      },
      {
        spiritId: "lagavulin-16",
        badge: "35 PPM 丝绒红炭",
        plainReason: "十六年雪莉桶把艾雷泥煤磨得油润圆融，正山小种红茶、海藻咸鲜与葡萄干甜烟在口腔绵延数分钟。",
      },
    ],
  },
  {
    id: "botanical-exotic",
    label: "草本与异域 · 金酒/朗姆/龙舌兰",
    hint: "跳出威士忌与干邑，去花园、加勒比甘蔗田与墨西哥红土里尝尝截然不同的植物风土",
    picks: [
      {
        spiritId: "hendricks-gin",
        badge: "玫瑰黄瓜花园",
        plainReason: "颠覆传统松木药味金酒，用大马士革玫瑰花瓣与鲜黄瓜入酒，配汤力水加两片鲜黄瓜清爽到上头。",
      },
      {
        spiritId: "clement-vsop",
        badge: "鲜榨甘蔗 AOC",
        plainReason: "马提尼克岛用鲜榨甘蔗汁而非糖蜜酿造，青草、现削甘蔗与香草杏仁清爽干脆，完全不黏甜。",
      },
      {
        spiritId: "highland-anejo-tequila",
        badge: "红土烤菠萝香草",
        plainReason: "100% 蓝龙舌兰入橡木桶陈年，彻底告别廉价舔盐一口闷，纯饮满口焦糖烤菠萝、香草与白胡椒回甘。",
      },
    ],
  },
];

export const SPIRITS_CHAPTER_GUIDES: SpiritsChapterGuide[] = [
  {
    code: "01",
    sub: "genealogy",
    title: "六大基酒谱",
    questionHook: "威士忌、白兰地、朗姆、金酒、龙舌兰、伏特加一网打尽",
    summary:
      "从原料农作物到陈年法规四步拆解六大基酒，附上新手友好星级与酒吧超市常见锚点，并特设「威士忌五大产国支脉卡」一眼分清苏威与波本。",
    highlights: ["六大基酒白话定位", "威士忌五大产国卡", "32 款世界风土坐标图"],
    ctaLabel: "进入六大基酒谱 →",
  },
  {
    code: "02",
    sub: "whisky-cask",
    title: "产区与桶陈",
    questionHook: "看懂九大威士忌产区、六种木桶前世，沿阶梯选下一瓶",
    summary:
      "逐一游览九片威士忌风土产区，在橡木桶染色实验室直看色泽变化，用泥煤 × 雪莉二维罗盘精准定位，再按 4 条选酒阶梯稳步升级。",
    highlights: ["六大橡木桶染色杯", "泥煤 × 雪莉二维罗盘", "4 条进阶选酒阶梯"],
    ctaLabel: "打开产区与桶陈 →",
  },
  {
    code: "03",
    sub: "monographs",
    title: "32款名酒",
    questionHook: "按入门友好度筛选，三秒白话译码 + 深度长文精读",
    summary:
      "收录 32 款世界烈酒地标，支持按「初饮柔顺 / 经典进阶 / 硬核重口」、基酒、产区、桶型与泥煤一键筛选，每瓶配三秒译码卡与品饮笔记护照。",
    highlights: ["初饮/进阶/硬核一键筛", "三秒白话译码卡", "32 篇完整侍酒长文"],
    ctaLabel: "翻开 32 款名酒 →",
  },
  {
    code: "04",
    sub: "distill-ritual",
    title: "蒸馏与喝法",
    questionHook: "搞懂四大风味开关、四种不辣喉喝法与一滴水科学",
    summary:
      "亲手切换四大风味开关，掌握净饮、滴水、大冰与 Highball 四种实操喝法，再互动体验天鹅颈回流对比、愈创木酚分子演示与 8 件专业杯器。",
    highlights: ["四大风味开关拆解", "四种正确喝法实操", "天鹅颈与滴水分子演示"],
    ctaLabel: "走进蒸馏工程室 →",
  },
];

export const SPIRIT_FAMILY_BEGINNER_META: Record<WorldSpiritCategory, SpiritFamilyBeginnerMeta> = {
  "single-malt-whisky": {
    tastesLike:
      "跨度最广的谷物橡木交响——从白桃蜂蜜、香草焦糖、葡萄干黑巧一路延伸到海盐胡椒与篝火烟熏，几乎每个人都能找到本命款。",
    familiarAnchors: ["麦卡伦 / 百富", "山崎 / 白州 / 响", "杰克丹尼 / 占边波本", "泰斯卡 / 阿贝", "尊尼获加"],
    neatVsMixRole: "纯饮慢品王者（单麦/高年份），同时是 Highball、古典与酸威士忌的灵魂基酒",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 必入第一主干",
    drinkingTip: "怕辣先从 40–43% 无泥煤款（山崎、知更鸟、百富）或 1:3 冰镇 Highball 起步，切忌一上来硬怼 55 PPM 重泥煤。",
  },
  "cognac-brandy": {
    tastesLike:
      "用葡萄或苹果浓缩出的温润琥珀：杏脯、无花果、紫罗兰、烤苹果派与烘焙榛子，果香柔滑甜美且极少烟熏压力。",
    familiarAnchors: ["轩尼诗 / 马爹利 / 人头马", "张裕可雅白兰地", "诺曼底苹果白兰地", "年份雅文邑"],
    neatVsMixRole: "VSOP 与 XO 极适合 18–22℃ 室温纯饮配餐；VS 则常用于边车 Sidecar 等经典调酒",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 怕辣党最友好",
    drinkingTip: "果酒底盘让白兰地天然圆润顺喉！用郁金香闻香杯室温小啜，千万别像老电影那样用打火机烤杯子。",
  },
  rum: {
    tastesLike:
      "阳光炙烤甘蔗的万千变化：西属派如焦糖提拉米苏，英属派像烤菠萝与焦糖香蕉，法属农业派则是清爽鲜甘蔗与青草。",
    familiarAnchors: ["百加得 / 摩根船长", "萨凯帕 23 / 外交官", "阿普尔顿 12", "马提尼克农业朗姆"],
    neatVsMixRole: "白朗姆是莫吉托、自由古巴等夏日鸡尾酒之王；高年份陈年朗姆纯饮媲美顶级威士忌",
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 甜润易饮宝藏",
    drinkingTip: "想纯饮别买透明白朗姆！认准陈年琥珀款（如萨凯帕 23、阿普尔顿 12、克莱蒙 VSOP），加一颗大冰球就极为享受。",
  },
  gin: {
    tastesLike:
      "透明无色的液态草本香水：清冽杜松子松针作骨，叠加鲜西柚、黄瓜玫瑰、野生薄荷或日本玉露茶与山椒。",
    familiarAnchors: ["添加利 / 孟买蓝宝石 / 哥顿", "亨利爵士黄瓜玫瑰", "季之美 / 六 ROKU", "植物学家"],
    neatVsMixRole: "调酒界百搭之王（金汤力、马天尼、尼格罗尼），当代工艺金酒也可加冰或兑纯苏打慢饮",
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 调酒居家首选",
    drinkingTip: "在家零失误喝法：满杯冰块 + 1 份金酒 + 3 份冰镇汤力水，西柚款配西柚皮，亨利爵士一定配两片鲜黄瓜！",
  },
  "agave-tequila-mezcal": {
    tastesLike:
      "阳光烤熟的沙漠多肉风土：烤菠萝、青橄榄、白胡椒与干净矿物感；桶陈款添香草太妃，瓦哈卡梅兹卡尔则带柴火地坑烟熏。",
    familiarAnchors: ["帕特农 Patrón / 唐胡里奥", "豪帅快活（混酿）", "福塔莱萨 / Ocho", "瓦哈卡梅兹卡尔"],
    neatVsMixRole: "100% 蓝龙舌兰适合室温慢啜或调玛格丽特、帕洛玛（西柚苏打）；梅兹卡尔适合像泥煤威士忌般细品",
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 打破偏见惊喜",
    drinkingTip: "买酒一定找瓶身“100% de Agave”字样！彻底扔掉盐巴柠檬一口闷的旧习，用小口闻香杯像干邑一样慢啜。",
  },
  vodka: {
    tastesLike:
      "高度提纯却绝非无味：优质黑麦或冬小麦伏特加带着干净面包、奶油滑感与淡淡白胡椒；北欧阿夸维特则充满葛缕子与雪莉木香。",
    familiarAnchors: ["绝对伏特加 / 灰雁 / 雪树", "斯米诺", "挪威 Linie 阿夸维特"],
    neatVsMixRole: "鸡尾酒万能画布（莫斯科骡子、血腥玛丽、浓缩马天尼），优质谷物款也可 6–8℃ 冷饮配海鲜",
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 清净百搭基底",
    drinkingTip: "优质黑麦伏特加别冻到 -20℃ 冻木舌头，6–8℃ 微冷小饮就能尝到迷人奶油触感；北欧阿夸维特则必须室温配餐。",
  },
};

export const WHISKY_FIVE_NATIONS: WhiskyNationBranch[] = [
  {
    id: "scotch",
    flagCode: "SCOTLAND",
    name: "苏格兰单一麦芽",
    englishName: "Scotch Single Malt",
    grainAndStill: "100% 发芽大麦 · 铜壶双蒸 · 至少桶陈 3 年",
    caskAndFlavor: "二手波本桶与雪莉桶主导，风味从斯佩塞花果蜜甜横跨到艾雷重泥煤海风",
    keyDifference: "产区风土分化最细、泥煤文化独步天下，是世界威士忌的参照坐标系。",
    accentHex: "#9C4F24",
    representativeIds: ["macallan-18-sherry-oak", "lagavulin-16", "talisker-10"],
  },
  {
    id: "ireland",
    flagCode: "IRELAND",
    name: "爱尔兰壶式三蒸",
    englishName: "Irish Single Pot Still",
    grainAndStill: "发芽 + 未发芽生大麦同锅 · 常见铜壶三次蒸馏",
    caskAndFlavor: "极少用泥煤，波本与雪莉桶交织出丝滑奶油、熟苹果与活泼绿辛香",
    keyDifference: "比苏威多蒸一次且混入生大麦，入口极其圆润顺滑，几乎零烟熏压力。",
    accentHex: "#2F6F4E",
    representativeIds: ["redbreast-12"],
  },
  {
    id: "usa",
    flagCode: "USA · KENTUCKY",
    name: "美国肯塔基波本与黑麦",
    englishName: "Bourbon & Rye Whiskey",
    grainAndStill: "玉米 ≥51%（波本）或黑麦 ≥51% · 柱式加复馏",
    caskAndFlavor: "法定必须用全新重焦美国白橡木桶，香草、焦糖、烤樱桃与肉桂奔放直给",
    keyDifference: "不是发芽大麦+二手桶！玉米配方与全新焦桶让它香气更浓郁甜辣、性价比极高。",
    accentHex: "#A95721",
    representativeIds: ["buffalo-trace-wild-turkey"],
  },
  {
    id: "japan",
    flagCode: "JAPAN",
    name: "日本精致调和与单麦",
    englishName: "Japanese Whisky",
    grainAndStill: "效仿苏格兰工艺，但单厂内常备十余种不同铜壶自产多风格原酒",
    caskAndFlavor: "白桃、脆苹果、森系微烟与独有的北海道水楢檀木线香，极度精致平衡",
    keyDifference: "极少厂际换酒，靠极软山泉水、精细勾调与水楢木讲出克制清雅的东方美学。",
    accentHex: "#B87822",
    representativeIds: ["yamazaki-12", "hakushu-12"],
  },
  {
    id: "china",
    flagCode: "GREATER CHINA",
    name: "中国台湾与大陆新兴产区",
    englishName: "Taiwan & Mainland China",
    grainAndStill: "发芽大麦铜壶双蒸，融合湿热亚热带与高原/盆地多元微气候",
    caskAndFlavor: "台湾宜兰快速熟成出爆发热带果干；川滇酒厂探索长白山蒙古栎与黄酒润桶",
    keyDifference: "打破寒带漫长熟成定式，正用东方木种与本土气候书写世界威士忌第六极。",
    accentHex: "#8B3E2F",
    representativeIds: ["kavalan-solist", "china-whisky-laizhou-diageo"],
  },
];

export const SPIRITS_PROGRESSION_LADDERS: SpiritsProgressionLadder[] = [
  {
    id: "smooth-entry-ladder",
    title: "阶梯 01 · 清爽顺口入门线",
    subtitle: "平时怕烈酒呛辣？从极净黑麦、苹果果香一路过渡到东方白桃单一麦芽",
    startAnchor: "起点：纯净易饮零门槛",
    accentHex: "#2F6F4E",
    steps: [
      {
        spiritId: "belvedere-rye-vodka",
        stageTag: "Step 1 · 纯净基准",
        whyNext: "先感受无木桶干扰的丝滑黑麦奶油质地，打破烈酒一定刺喉的偏见",
      },
      {
        spiritId: "pays-auge-calvados",
        stageTag: "Step 2 · 鲜活苹果香",
        whyNext: "踏入橡木桶世界！肉桂烤苹果香甜清爽、酸度轻快，极好适应纯饮",
      },
      {
        spiritId: "redbreast-12",
        stageTag: "Step 3 · 爱尔兰奶油麦芽",
        whyNext: "借三次蒸馏的极致顺滑认识大麦威士忌，奶油苹果派与温和辛香超讨喜",
      },
      {
        spiritId: "yamazaki-12",
        stageTag: "Step 4 · 东方单麦巅峰",
        whyNext: "在柔和白桃果香中捕捉一丝神秘水楢檀木线香，正式爱上威士忌纯饮",
      },
    ],
  },
  {
    id: "sherry-rich-ladder",
    title: "阶梯 02 · 雪莉甜润醇厚线",
    subtitle: "偏爱葡萄干、黑巧克力、坚果与焦糖暖意？一路迈向桶强果干天花板",
    startAnchor: "起点：果干甜香纯饮派",
    accentHex: "#9C4F24",
    steps: [
      {
        spiritId: "glendronach-balvenie",
        stageTag: "Step 1 · 雪莉入门对照",
        whyNext: "从蜂蜜轻盈过桶对比到浓郁果干雪莉，零泥煤压力建立雪莉桶认知",
      },
      {
        spiritId: "macallan-18-sherry-oak",
        stageTag: "Step 2 · 十八年雪莉图腾",
        whyNext: "体验全程西班牙欧洲橡木桶的抛光木香、蜜饯橙皮与深邃黑巧结构",
      },
      {
        spiritId: "grande-champagne-xo-cognac",
        stageTag: "Step 3 · 法式干邑兰西奥",
        whyNext: "横向跨界到葡萄蒸馏酒，品鉴杏脯、紫罗兰与利穆赞橡木丝绸陈香",
      },
      {
        spiritId: "kavalan-solist",
        stageTag: "Step 4 · 57% 桶强果干炸弹",
        whyNext: "滴水驯服亚热带单桶原酒，感受芒果干与浓缩黑巧的终极饱满张力",
      },
    ],
  },
  {
    id: "peat-smoke-ladder",
    title: "阶梯 03 · 烟熏泥煤闯关线",
    subtitle: "对传说中的“消毒水、海风与篝火”好奇又不敢乱买？从 8 PPM 稳步通关到 55 PPM",
    startAnchor: "起点：轻烟试水不踩雷",
    accentHex: "#6E4730",
    steps: [
      {
        spiritId: "hakushu-12",
        stageTag: "Step 1 · 8 PPM 森林轻烟",
        whyNext: "青苹果、薄荷配一缕干净柴火轻烟，毫无药味压迫感，轻松迈出第一步",
      },
      {
        spiritId: "highland-park-18",
        stageTag: "Step 2 · 18 PPM 石楠花蜜烟",
        whyNext: "甜润野花蜂蜜与雪莉果干把烟熏温柔包住，让你体会烟甜交织的妙处",
      },
      {
        spiritId: "talisker-10",
        stageTag: "Step 3 · 20 PPM 海盐黑胡椒",
        whyNext: "正式进入苏格兰岛屿海风区，感受鲜明咸雾、炭烟与胡椒的爽烈碰撞",
      },
      {
        spiritId: "lagavulin-16",
        stageTag: "Step 4 · 35 PPM 艾雷丝绒红炭",
        whyNext: "十六年慢陈把重泥煤磨成红茶与葡萄干烟潮，无数人的泥煤本命终点",
      },
      {
        spiritId: "ardbeg-10",
        stageTag: "Step 5 · 55 PPM 明亮篝火巅峰",
        whyNext: "直面高酚值波本桶艾雷烟雾，滴水解锁篝火背后的柠檬清香与香草甜",
      },
    ],
  },
  {
    id: "botanical-americas-ladder",
    title: "阶梯 04 · 草本与美洲风土线",
    subtitle: "不只看威士忌！从鲜西柚金酒穿越加勒比甘蔗庄园，直达墨西哥火山石龙舌兰",
    startAnchor: "起点：鲜柑橘与热带植物",
    accentHex: "#B87822",
    steps: [
      {
        spiritId: "tanqueray-no-ten",
        stageTag: "Step 1 · 鲜西柚草本骨架",
        whyNext: "感受无桶陈蒸馏酒如何仅凭鲜柑橘与杜松子撑起清爽立体结构",
      },
      {
        spiritId: "appleton-12",
        stageTag: "Step 2 · 牙买加高酯朗姆",
        whyNext: "步入加勒比甘蔗世界，熟透焦糖香蕉与十二年橡木暖香热烈奔放",
      },
      {
        spiritId: "highland-anejo-tequila",
        stageTag: "Step 3 · 高地桶陈蓝龙舌兰",
        whyNext: "100% 蓝龙舌兰经橡木桶圆润打磨，烤菠萝、香草与白胡椒极易纯饮",
      },
      {
        spiritId: "oaxaca-mezcal",
        stageTag: "Step 4 · 瓦哈卡地坑烟熏",
        whyNext: "抛开橡木桶，在透明酒液里直面火山岩土坑慢烤龙舌兰的野性烟火",
      },
    ],
  },
];

export const SPIRITS_FOUR_FLAVOR_SWITCHES: SpiritsFlavorSwitch[] = [
  {
    id: "raw-sugar",
    icon: "🌾",
    name: "糖源原料",
    englishName: "Raw Botanical & Grain · 风味底层骨架",
    shareNote: "先定六大基酒的灵魂底色",
    whatItIs: "凡是含淀粉或天然糖分的农作物，经糖化发酵后都能送进蒸馏器，但不同作物自带截然不同的先天香气基因。",
    flavorRole: "大麦出麦芽饼干，玉米出奔放焦糖，葡萄出花果酸韵，甘蔗出热带果酯，龙舌兰则带烤植物与矿感。",
    dialEffect:
      "麦芽若用泥煤烘干会烙下永久烟熏；甘蔗用鲜汁（农业朗姆）还是糖蜜（传统朗姆）直接劈出青草清爽与焦糖厚重两条路；金酒则在纯净谷物基底上用杜松与地方草本自由作画。",
    examples: ["发芽大麦 → 单一麦芽威士忌", "玉米≥51% → 肯塔基波本", "鲜甘蔗汁 → 马提尼克农业朗姆", "蓝龙舌兰 → 哈利斯科 Tequila"],
    accentHex: "#B87822",
  },
  {
    id: "still-type",
    icon: "⚗️",
    name: "壶式 vs 柱式蒸馏",
    englishName: "Pot Still vs Column Still · 决定酒体轻重",
    shareNote: "同一锅酒醪蒸出两种性格",
    whatItIs: "蒸馏器就像筛子：紫铜壶式（Pot Still）分批慢蒸、提纯较粗，留住大量风味酯类与油脂；连续柱式（Column Still）数十层塔板反复精馏，酒精度可达 95%，纯净轻盈。",
    flavorRole: "紫铜本身还能吸附发酵产生的臭鸡蛋含硫味，是蒸馏室里无可替代的天然净化师。",
    dialEffect:
      "追求浓郁脂感与风土个性的单麦威士忌、干邑、传统梅兹卡尔几乎离不开壶式蒸馏；追求轻快洁净的伏特加、谷物威士忌与轻朗姆则依靠柱式效率；高瘦壶颈比矮胖壶颈回流更多、酒体更花香轻盈。",
    examples: ["矮胖铜壶 → 麦卡伦/乐加维林厚重油润", "高颈铜壶 → 轻盈柑橘花香", "多柱精馏 → 雪树伏特加纯净顺滑"],
    accentHex: "#9C4F24",
  },
  {
    id: "heart-cut",
    icon: "✂️",
    name: "掐头去尾切酒心",
    englishName: "The Cut · 酿酒师的感官手术刀",
    shareNote: "只截取最精华的中段原酒",
    whatItIs: "第二次精馏流出的酒液按时间分为三段：最先涌出的“酒头”含刺鼻甲醇与丙酮（像指甲油），末段的“酒尾”充斥油腻酸涩的杂醇油，只有中间晶莹清澈的“酒心”才配入桶装瓶。",
    flavorRole: "在什么时候开闸收酒心、什么时候关闸弃酒尾，完全决定了新酒究竟是轻盈花果派还是厚重谷物派。",
    dialEffect:
      "切口越窄（只收高酒精度前中段），新酒越清甜雅致、满口梨子青苹果；切口越宽（多放进一点后段酒尾），酒体越油润有嚼劲，也把更深沉的泥煤酚类与烘烤谷物留下来供十几年橡木桶慢慢驯化。",
    examples: ["窄切酒心 → 清雅花果、适年轻饮用", "宽切酒心 → 艾雷重泥煤与长陈潜力", "带酒泥蒸馏 → 人头马浓稠果脂"],
    accentHex: "#7E4B28",
  },
  {
    id: "oak-climate",
    icon: "🛢️",
    name: "橡木桶前世与气候",
    englishName: "Cask Seasoning & Climate · 重绘 70% 风味",
    shareNote: "时间、木材与温湿度的三重魔术",
    whatItIs: "透明原酒进入烘烤或炙烤过的橡木桶，在四季冷热交替中反复钻进木纹又吐出，一边减法滤去酒精辛辣，一边加法萃取香草醛、单宁与桶壁残存的前世酒液。",
    flavorRole: "橡木桶负责绝大部分色泽与甜香骨架，而仓库气候则是调节熟成倍速的油门踏板。",
    dialEffect:
      "全新重焦美国桶带来直给香草焦糖，西班牙雪莉桶带来果干黑巧，日本水楢桶献上东方檀木；苏格兰高湿寒带一年仅蒸发约 2%（天使分享），适合 12–25 年细水长流，而台湾宜兰与加勒比海岛高热加速 3 倍，5–8 年便醇熟浓郁。",
    examples: ["波本桶 → 香草奶油太妃", "Oloroso 雪莉桶 → 葡萄干与黑巧", "寒带慢熟 18 年 vs 亚热带 5 年桶强"],
    accentHex: "#6E371B",
  },
];

export const SPIRITS_FOUR_DRINKING_METHODS: SpiritsDrinkingMethod[] = [
  {
    stepNo: "01",
    badge: "NEAT · 零稀释原貌",
    title: "闻香纯饮（Neat）",
    action: "收口闻香杯只倒 15–25ml，杯口离鼻尖 3 厘米轻嗅（切忌贴鼻猛吸），第一口仅含 2ml 润湿舌尖，等 10 秒后再正常小啜。",
    whyNoBurn: "第一口小量润口能瞬间唤醒唾液并让口腔神经适应 40%+ 酒精，第二口起刺辣感大幅退场，蜂蜜与果干甜味清晰浮现。",
    bestFor: "40–46% 干邑 XO、雪莉桶威士忌、爱尔兰知更鸟、陈年朗姆与 100% 蓝龙舌兰",
  },
  {
    stepNo: "02",
    badge: "1–3 DROPS · 破香黑科技",
    title: "滴 1–3 滴常温软水",
    action: "纯饮两口建立基准后，用吸管或小勺逐滴加入 1–3 滴常温低矿纯净水，轻轻晃杯静置 20 秒重新闻香。",
    whyNoBurn: "微量纯水会打破高浓度乙醇对芳香分子的“牢笼”，把愈创木酚烟香与花果酯推向液面，同时显著柔化喉间灼热感。",
    bestFor: "46–60% 桶强单桶（噶玛兰 Solist、Foursquare）及阿贝、拉弗格等泥煤威士忌",
  },
  {
    stepNo: "03",
    badge: "55MM ROCK · 慢融降温",
    title: "55mm 透明大冰球",
    action: "重底古典杯先放单颗密实透明大冰球回温 30 秒，再缓缓倒上 35–45ml 烈酒，随着冰球微融体会前中后三段风味。",
    whyNoBurn: "低温能显著抑制刺鼻乙醇蒸汽挥发，而超大透明冰比表面积小、融化极慢，绝不会像碎冰一样三分钟把好酒泡成刷锅水。",
    bestFor: "50% 肯塔基波本、高甜度索莱拉朗姆、Añejo 龙舌兰、京都季之美金酒",
  },
  {
    stepNo: "04",
    badge: "1:3 FIZZ · 新手最爱",
    title: "1:3 冰镇 Highball",
    action: "高杯塞满硬冰并先搅拌冰杯倒掉融水，注入 1 份冷藏烈酒（约 30ml）与 3 份超冰强气泡苏打水，吧勺垂直轻提一次即可。",
    whyNoBurn: "酒精度从 43% 瞬间降到轻松微醺的 10% 左右，密集二氧化碳把森林青苹果、柑橘、玉露茶与淡淡烟熏一路送上鼻腔，配餐绝佳。",
    bestFor: "白州 12、山崎 12、布赫拉迪、波本威士忌及所有金酒（配汤力水）",
  },
];

export function parseSpiritAbv(abv: string): number {
  const match = abv.match(/[\d.]+/);
  return match ? Number(match[0]) : 40;
}

const GENTLE_SPIRIT_IDS = new Set<string>([
  "yamazaki-12",
  "redbreast-12",
  "hakushu-12",
  "grande-champagne-xo-cognac",
  "remy-martin-xo",
  "pays-auge-calvados",
  "clement-vsop",
  "zacapa-23",
  "hendricks-gin",
  "ki-no-bi-gin",
  "highland-anejo-tequila",
  "belvedere-rye-vodka",
]);

export function getSpiritBeginnerLevel(spirit: WorldSpiritSpecimen): SpiritBeginnerLevel {
  const abv = parseSpiritAbv(spirit.abv);
  if ((spirit.peatPpm ?? 0) >= 35 || spirit.radar.peatOrSmoke >= 80 || abv >= 50) {
    return "bold";
  }
  if (GENTLE_SPIRIT_IDS.has(spirit.id)) {
    return "gentle";
  }
  return "classic";
}

/** 从双语烈酒名中提取新手易读的中文/核心简称 */
export function getSpiritShortChineseName(title: string, maxLen = 11): string {
  const customMap: Array<[string, string]> = [
    ["阿贝 Ardbeg 10yo", "阿贝 10 年"],
    ["乐加维林 Lagavulin 16yo", "乐加维林 16 年"],
    ["麦卡伦 Macallan 18yo", "麦卡伦 18 年"],
    ["山崎 Yamazaki 12yo", "山崎 12 年"],
    ["拉弗格 Laphroaig 10yo", "拉弗格 10 年"],
    ["泰斯卡 Talisker 10yo", "泰斯卡 10 年"],
    ["高原骑士 Highland Park 18yo", "高原骑士 18 年"],
    ["格兰多纳 15 / 百富 12", "格兰多纳15/百富12"],
    ["布赫拉迪 Classic Laddie", "布赫拉迪无泥煤"],
    ["知更鸟 Redbreast 12", "知更鸟 12 年"],
    ["水牛足迹 / Wild Turkey 101", "肯塔基波本 101"],
    ["白州 Hakushu 12yo", "白州 12 年"],
    ["噶玛兰 Kavalan Solist", "噶玛兰 Solist"],
    ["叠川 / 崃州", "叠川 / 崃州单麦"],
    ["大香槟区 Grande Champagne XO", "大香槟区 XO"],
    ["人头马 Rémy Martin XO", "人头马 XO"],
    ["Bas-Armagnac Vintage", "年份巴斯雅文邑"],
    ["Pays d’Auge Calvados", "奥日谷苹果白兰地"],
    ["Foursquare Barbados", "Foursquare 桶强"],
    ["Appleton Estate 12", "阿普尔顿 12 年"],
    ["Clément VSOP", "克莱蒙 VSOP"],
    ["Ron Zacapa 23", "萨凯帕 23"],
    ["Tanqueray No.TEN", "添加利十号金酒"],
    ["Hendrick’s", "亨利爵士金酒"],
    ["The Botanist Islay 22", "植物学家 22 草本"],
    ["季之美 Ki No Bi", "季之美京都金酒"],
    ["哈利斯科高地 100%", "高地 Añejo 龙舌兰"],
    ["Fortaleza Blanco", "福塔莱萨石轮"],
    ["瓦哈卡 Artisanal Mezcal", "瓦哈卡梅兹卡尔"],
    ["Tequila Ocho", "Ocho 单一庄园"],
    ["Belvedere 波兰黑麦", "雪树黑麦伏特加"],
    ["Linie Aquavit", "Linie 跨赤道酒"],
  ];
  for (const [prefix, shortName] of customMap) {
    if (title.startsWith(prefix)) {
      return shortName.length > maxLen ? `${shortName.slice(0, maxLen)}…` : shortName;
    }
  }
  return title.length > maxLen ? `${title.slice(0, maxLen)}…` : title;
}
