import type { BeerStyleCategoryId, BeerSubView } from "../types";

export interface BeerJourneyStep {
  no: string;
  title: string;
  badge: string;
  desc: string;
  targetSub: BeerSubView;
  ctaLabel: string;
}

export type BeerConceptId =
  | "industrial-vs-craft"
  | "draft-terms"
  | "color-vs-style"
  | "plato-vs-abv"
  | "ibu-balance"
  | "fresh-vs-age";

export interface BeerConceptRow {
  label: string;
  colA: string;
  colB: string;
  colC?: string;
  colD?: string;
  swatchHex?: string;
  highlight?: string;
}

export interface BeerConceptCard {
  id: BeerConceptId;
  shortTab: string;
  kicker: string;
  title: string;
  mythBuster: string;
  summary: string;
  layout: "compare-two" | "table" | "color-map" | "scale-list";
  columns?: string[];
  rows: BeerConceptRow[];
  relatedBeerIds: string[];
  relatedTip: string;
}

export type BeerMoodId =
  | "fruity-light"
  | "bbq-hotpot"
  | "ipa-stout-intro"
  | "slow-sipping";

export interface BeerMoodPick {
  beerId: string;
  badge: string;
  plainReason: string;
}

export interface BeerMoodGroup {
  id: BeerMoodId;
  label: string;
  hint: string;
  picks: BeerMoodPick[];
}

export interface BeerChapterGuide {
  code: string;
  sub: BeerSubView;
  title: string;
  questionHook: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export interface BeerStyleBeginnerMeta {
  tastesLike: string;
  familiarAnchors: string[];
  friendlinessStars: number;
  friendlinessLabel: string;
  familyPlainBadge: string;
  drinkingTip: string;
}

export interface BeerLadderStep {
  beerId: string;
  stageTag: string;
  whyNext: string;
}

export interface BeerProgressionLadder {
  id: string;
  title: string;
  subtitle: string;
  startAnchor: string;
  accentHex: string;
  steps: BeerLadderStep[];
}

export interface BeerIngredientSwitch {
  id: "water" | "malt" | "hops" | "yeast";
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

export interface BeerPouringStep {
  stepNo: string;
  title: string;
  action: string;
  whyItMatters: string;
}

export const BEER_JOURNEY_STEPS: BeerJourneyStep[] = [
  {
    no: "01",
    title: "四大原料定味",
    badge: "风味底层开关",
    desc: "水定软硬触感，麦芽定颜色与甜醇焦香，酒花定苦度与柑橘松针，酵母定发酵路线与香蕉丁香。",
    targetSub: "craft",
    ctaLabel: "看原料与酿造 →",
  },
  {
    no: "02",
    title: "发酵分出三大派",
    badge: "认知主干骨架",
    desc: "低温慢酵的清爽拉格、温暖果香的艾尔、自然与乳酸发酵的野生酸啤——全世界百种风格皆由此生发。",
    targetSub: "styles",
    ctaLabel: "看风格谱系 →",
  },
  {
    no: "03",
    title: "读懂瓶标四个数",
    badge: "买酒不踩雷",
    desc: "原麦汁浓度 °P 看酒体厚薄、ABV 看醉不醉人、IBU 看苦度、SRM 看深浅，三秒预判入口风味。",
    targetSub: "lab",
    ctaLabel: "进色苦罗盘 →",
  },
  {
    no: "04",
    title: "怎么点、倒、配菜",
    badge: "落到今晚一杯",
    desc: "按口味与门槛挑对酒头，倒出两指泡沫锁香防胀气，把啤酒从夜宵解渴喝出餐酒搭配的层次感。",
    targetSub: "taplist",
    ctaLabel: "翻 32 款酒单 →",
  },
];

export const BEER_MYTH_CONCEPTS: BeerConceptCard[] = [
  {
    id: "industrial-vs-craft",
    shortTab: "工业拉格 vs 精酿",
    kicker: "CONCEPT 01 · 5元与45元的真相",
    title: "工业拉格 vs 精酿啤酒：为什么价格和味道差这么多？",
    mythBuster:
      "先纠偏：工业拉格不是“假酒”或“勾兑水”，而是追求极度清爽、稳定与低成本的工业杰作；精酿则像风味鲜明的手工私房菜——看场合选，两者各有不可替代的价值。",
    summary:
      "超市 5 元的青岛、雪花、百威、乌苏大多属于“美式/国际淡拉格”；酒吧 45 元一杯的 IPA、小麦、世涛与酸啤则属于精酿啤酒。差别不在真假，而在原料配比、发酵时间与风味目标。",
    layout: "compare-two",
    columns: ["对比维度", "超市常见工业拉格（约 3–8 元）", "独立/精酿啤酒（约 15–55 元）"],
    rows: [
      {
        label: "原料与谷物",
        colA: "大麦芽 + 较高比例大米、玉米或淀粉糖浆，让酒体更轻快、降成本",
        colB: "100% 全麦芽为主，常加小麦、燕麦、焦糖/黑麦芽，以及茶、橙皮、花椒等风土辅料",
      },
      {
        label: "酒花与香气",
        colA: "极少量酒花或酒花浸膏，只给极轻收口，不抢任何菜的味道",
        colB: "大量投放芳香酒花（热端给苦、冷端干投给芒果/柑橘/松针爆香）",
      },
      {
        label: "风味与体验",
        colA: "冰镇后大口畅饮，极速解渴、百搭夜宵，追求每一瓶味道完全一致",
        colB: "风格横跨香蕉小麦、黑巧咖啡、柑橘苦香到酸爽果啤，讲究闻香与慢品层次",
      },
      {
        label: "最适合的场景",
        colA: "盛夏冰镇炫串、大排档痛饮、人多聚餐干杯",
        colB: "下班微醺独酌、三五好友品聊、按菜系精准配酒",
      },
    ],
    relatedBeerIds: ["tsingtao-1903", "wusu-red", "sierra-nevada-pale-ale", "jing-a-flying-fist"],
    relatedTip: "点击下方对比：从经典国产拉格跨越到全麦美式酒花艾尔",
  },
  {
    id: "draft-terms",
    shortTab: "生/熟/纯生/原浆/扎啤",
    kicker: "CONCEPT 02 · 超市瓶标高频词",
    title: "生啤、熟啤、纯生、原浆、扎啤——三个维度一次彻底分清",
    mythBuster:
      "别被营销词绕晕！这五个词其实不是“五个不同品种”，而是围绕【有没有加热杀菌】【有没有滤掉酵母】【是不是桶装现打】三个工艺开关的组合。",
    summary:
      "只要记住“熟啤经巴氏加热杀菌，纯生用膜冷过滤替代加热，原浆既不杀菌也不过滤酵母，扎啤指的是从酒桶现场加压打出来”，以后在超市和烧烤店一眼就能看穿。",
    layout: "table",
    columns: ["名称", "是否巴氏热杀菌", "是否过滤酵母", "包装/出酒与口感特点"],
    rows: [
      {
        label: "熟啤",
        colA: "✓ 巴氏热杀菌",
        colB: "✓ 过滤澄清",
        colC: "瓶装/罐装为主；保质期长达 6–12 个月，运输方便，风味极稳但略带一丝“熟麦/熬煮味”。",
      },
      {
        label: "生啤（鲜啤）",
        colA: "✗ 不热杀菌",
        colB: "多为过滤澄清",
        colC: "未加热杀菌啤酒的统称；避开了受热熟味，入口更鲜爽，但保质期短，需要低温避光保存。",
      },
      {
        label: "纯生",
        colA: "✗ 无菌膜冷滤替代",
        colB: "✓ 超精密过滤",
        colC: "“能装瓶久放的生啤”——靠无菌冷过滤除菌不靠加热，既保留清爽鲜活又比普通生啤耐放。",
      },
      {
        label: "原浆",
        colA: "✗ 不热杀菌",
        colB: "✗ 保留活性酵母",
        colC: "直接取自发酵罐的“鲜活原液”：酒液微浑、麦香与泡沫最丰满，通常仅 7–28 天短保且须冷链。",
      },
      {
        label: "扎啤（Draught）",
        colA: "多为未杀菌生啤",
        colB: "视风格而定",
        colC: "来自英文 Draught 音译，核心指“密封酒桶 + CO₂/氮气加压现场从酒头现打”，胜在冰凉新鲜与绵密泡冠。",
      },
    ],
    relatedBeerIds: ["tsingtao-1903", "pearl-river-draft", "harbin-1900"],
    relatedTip: "对照馆藏：原浆与纯生工艺的代表酒款",
  },
  {
    id: "color-vs-style",
    shortTab: "白黄红黑啤 vs 专业风格",
    kicker: "CONCEPT 03 · 破除“以貌取酒”",
    title: "超市里的白啤 / 黄啤 / 红啤 / 黑啤，对应哪些专业风格？",
    mythBuster:
      "新手最大误区：以为“酒越黑越苦、酒精度越高”！其实漆黑如墨的健力士干世涛只有 4.2% 酒精、喝起来丝滑轻盈；而清亮淡金的西马勒三料却高达 9.5% 酒精！",
    summary:
      "日常按颜色叫白黄红黑很顺口，但颜色只取决于“麦芽烘烤有多焦”（就像白吐司烤成焦糖吐司或黑咖啡豆），并不能直接说明它是什么发酵派系、苦不苦、烈不烈。",
    layout: "color-map",
    columns: ["日常俗称", "常见对应真实风格", "风味与度数真相"],
    rows: [
      {
        label: "白啤",
        swatchHex: "#F1D66C",
        colA: "德式小麦啤（Weissbier）/ 比利时白啤（Witbier）",
        colB: "其实不是白色，而是淡金带酵母云雾。主打香蕉丁香或橙皮果香，苦度极低，对新手最友好。",
      },
      {
        label: "黄啤",
        swatchHex: "#EDC643",
        colA: "跨度极大：工业拉格、捷克皮尔森、美式 IPA、比利时黄金烈艾尔",
        colB: "同样金黄透亮，可以是 4.3% 清爽哈啤，也可以是 8.5% 的“魔鬼”督威或 100 IBU 双倍 IPA。",
      },
      {
        label: "红啤 / 琥珀",
        swatchHex: "#B85A18",
        colA: "英式苦啤、琥珀艾尔、三月拉格、红色爱尔兰艾尔、樱桃果味酸啤",
        colB: "中度焦糖麦芽带来铜红色泽与饼干、太妃糖、焦糖面包香（也有红果酿出的宝石红酸啤）。",
      },
      {
        label: "黑啤",
        swatchHex: "#1E110C",
        colA: "德式黑拉格、爱尔兰干世涛、燕麦世涛、波本桶帝国世涛",
        colB: "颜色来自深焙麦芽的咖啡与黑巧香，度数横跨 4.2%（轻松畅饮）到 12%+（慢酌浓稠）。",
      },
    ],
    relatedBeerIds: ["hoegaarden-wit", "pilsner-urquell", "westmalle-tripel", "guinness-draught", "founders-kbs"],
    relatedTip: "对比看看：金色的 9.5% 三料 vs 漆黑的 4.2% 健力士",
  },
  {
    id: "plato-vs-abv",
    shortTab: "原麦汁 °P ≠ 酒精度",
    kicker: "CONCEPT 04 · 瓶标上的神秘度数",
    title: "酒瓶上的“原麦汁浓度 12°P”是什么意思？它不是酒精度！",
    mythBuster:
      "常有人把 12°P 看成“12 度酒”吓得不敢喝——错！12°P 指发酵前麦汁里含 12% 糖分，酵母发酵后大约只变成 4.5%–5.0% 的酒精度（ABV），刚好是日常啤酒的黄金浓度。",
    summary:
      "可以把 °P（柏拉图度）理解成“煲汤前放了多少料”：°P 越高，麦芽用料越足、酒体越饱满浓稠，酵母能转化的酒精上限也越高。",
    layout: "scale-list",
    columns: ["原麦汁浓度区间", "大致酒精度", "口感厚薄与常见代表"],
    rows: [
      {
        label: "8–10 °P · 极轻快型",
        colA: "约 3.2%–4.3% vol",
        colB: "水润爽口、几乎零负担，冰镇畅饮极快（如珠江纯生 10°P、哈尔滨纯生 10°P）。",
      },
      {
        label: "11–13 °P · 经典口粮型",
        colA: "约 4.5%–5.6% vol",
        colB: "麦香完整、平衡耐饮，是世界经典拉格、小麦、白啤与淡艾尔的核心区间（如比尔森之源、唯森、青岛 1903）。",
      },
      {
        label: "15–20 °P · 饱满进阶型",
        colA: "约 6.0%–9.5% vol",
        colB: "酒体明显更有厚度与风味冲击力，常见于美式 IPA、双倍 IPA、小麦博克与修道院三料。",
      },
      {
        label: "22–26 °P+ · 浓稠慢品型",
        colA: "约 10%–13%+ vol",
        colB: "挂杯如液态丝绒或黑巧糖浆，必须用小杯慢酌细品（如罗斯福 10 号 24.5°P、KBS 25.5°P）。",
      },
    ],
    relatedBeerIds: ["pearl-river-draft", "augustiner-helles", "westmalle-tripel", "rochefort-10"],
    relatedTip: "从 10°P 喝到 24.5°P，体会酒体厚度的阶梯变化",
  },
  {
    id: "ibu-balance",
    shortTab: "IBU 苦度为什么不能只看数字",
    kicker: "CONCEPT 05 · 苦甜天平法则",
    title: "同样标着 35–40 IBU，为什么这杯很苦，那杯几乎喝不出苦？",
    mythBuster:
      "就像往清茶里加一勺苦瓜汁会很苦，但往浓热巧克力里加同样一勺几乎尝不出来——体感苦度取决于【酒花苦度 IBU】和【麦芽甜润厚度 °P】的拔河结果！",
    summary:
      "IBU（国际苦度单位）只测量酒液里异构化 α-酸的绝对含量，却不管杯里有多少焦糖麦芽和残糖来缓冲它。看懂“苦甜平衡”，比死盯 IBU 数字靠谱得多。",
    layout: "scale-list",
    columns: ["酒款与数据对照", "理论 IBU", "真实入口体感揭秘"],
    rows: [
      {
        label: "比尔森之源（11.8°P · 清瘦拉格）",
        colA: "40 IBU",
        colB: "麦汁清瘦、收口极干，没有残糖遮挡，所以 40 IBU 显得草本苦味清晰锐利。",
      },
      {
        label: "智美蓝帽四料（20.5°P · 深色修道院）",
        colA: "35 IBU",
        colB: "数值接近皮尔森，但焦糖、无花果与厚实酒体把苦味完全托住，喝起来满口甘甜醇香。",
      },
      {
        label: "燕麦世涛（13.5°P · 丝绒黑啤）",
        colA: "32 IBU",
        colB: "燕麦胶质与巧克力麦芽柔化了苦感，呈现的是像拿铁可可一样的顺滑微苦回甘。",
      },
      {
        label: "普林尼双倍 IPA（18.8°P · 西海岸标杆）",
        colA: "100 IBU",
        colB: "极干发酵配超高苦花投放，同时伴随着爆发式葡萄柚与松针香气，是苦爽爱好者的狂欢。",
      },
    ],
    relatedBeerIds: ["pilsner-urquell", "chimay-blue", "samuel-smith-oatmeal-stout", "russian-river-pliny-elder"],
    relatedTip: "去色苦罗盘里用「苦甜天平」亲眼看懂每款酒的平衡点",
  },
  {
    id: "fresh-vs-age",
    shortTab: "趁鲜喝 vs 适合陈年",
    kicker: "CONCEPT 06 · 啤酒的“黄金赏味期”",
    title: "啤酒是越新鲜越好，还是也能像红酒一样越放越香？",
    mythBuster:
      "90% 的啤酒都应该像鲜花一样“趁鲜冷藏喝完”！尤其是 IPA 和原浆，常温放三个月酒花香气就会断崖式衰减；只有少数高酒精度或野生菌啤酒，才能在时间里演化出新魅力。",
    summary:
      "买精酿养成看“灌装日期”和“是否冷链”的习惯，比纠结品牌更重要：酒花鲜香怕光、怕热、怕时间；而深色糖蜜、橡木桶与野菌却喜欢在暗处慢慢沉淀。",
    layout: "compare-two",
    columns: ["时间维度", "必须冷链趁鲜喝（越新越香）", "可以窖藏陈年（时间出新香）"],
    rows: [
      {
        label: "代表风格",
        colA: "IPA / 浑浊 IPA、淡艾尔、原浆生啤、德式小麦、比利时白啤、清爽拉格",
        colB: "比利时修道院四料（≥8%）、波本桶帝国世涛、传统瓶内二发兰比克/古兹、奥威",
      },
      {
        label: "为什么会变化",
        colA: "芳香酒花挥发油与新鲜麦芽酯极其娇贵，遇热与氧化几周内就会变闷、发纸板味",
        colB: "高酒精抑菌，氧化让锐利酒精感柔和，衍生出雪莉酒、太妃糖、皮革与蜜饯陈香",
      },
      {
        label: "选购与保存铁律",
        colA: "优先挑灌装 1–3 个月内、放在冰柜里的酒，买回家立刻进冰箱尽快喝完",
        colB: "直立存放在 10–14℃ 避光阴凉处，买两瓶：一瓶今年喝，一瓶留到两三年后对比",
      },
    ],
    relatedBeerIds: ["alchemist-heady-topper", "jing-a-flying-fist", "rochefort-10", "orval", "cantillon-gueuze"],
    relatedTip: "看看哪些标杆强调“鲜饮即生命”，哪些主打“瓶内陈化”",
  },
];

export const BEER_MOOD_CONCIERGE: BeerMoodGroup[] = [
  {
    id: "fruity-light",
    label: "怕苦爱果香清爽",
    hint: "苦度极低、果香花香轻盈讨喜，平时不爱喝啤酒也能一饮倾心",
    picks: [
      {
        beerId: "hoegaarden-wit",
        badge: "白啤零苦门槛",
        plainReason: "苦橙皮与淡淡芫荽带来柑橘清香，酒体柔和如云雾，几乎喝不出苦味，初尝精酿最稳妥的第一杯。",
      },
      {
        beerId: "weihenstephaner-hefeweissbier",
        badge: "香蕉面包云雾",
        plainReason: "千年修道院德式小麦标杆，靠酵母自然长出熟香蕉和淡淡香草面包香，泡沫绵密细腻，冰凉超好入口。",
      },
      {
        beerId: "dajiu-osmanthus-wheat",
        badge: "东方桂花清甜",
        plainReason: "秋日金桂在冷端融入柔和小麦酒体，像端起一杯自带细密气泡的鲜桂花茶，清甜自然不香精化。",
      },
    ],
  },
  {
    id: "bbq-hotpot",
    label: "烧烤火锅解腻畅饮",
    hint: "气泡脆爽、收口利落，瞬间切开炭火油脂与麻辣咸香",
    picks: [
      {
        beerId: "tsingtao-1903",
        badge: "百年德式拉格",
        plainReason: "比普通工业水啤更有鲜活麦香与细腻泡冠，冰镇后配辣炒蛤蜊、烤鱿鱼和炭火烤串就是最经典的夜宵拍档。",
      },
      {
        beerId: "pilsner-urquell",
        badge: "世界皮尔森原点",
        plainReason: "干净的蜂蜜面包底香接一笔利落草本微苦，解腻能力拉满，喝完一口烤肉立刻口腔归零、越吃越香。",
      },
      {
        beerId: "niupitang-imperial-gose",
        badge: "海盐柠檬解腻王",
        plainReason: "不用靠苦味解腻——明亮柠檬乳酸配一抹淡淡海盐，像加了微醺气泡的咸柠七，配涮羊肉与牛油火锅惊艳到拍桌。",
      },
    ],
  },
  {
    id: "ipa-stout-intro",
    label: "好奇 IPA 与黑啤入门",
    hint: "既能尝到鲜明酒花柑橘或咖啡黑巧，又不会被重苦、高烈度劝退",
    picks: [
      {
        beerId: "sierra-nevada-pale-ale",
        badge: "美式酒花教科书",
        plainReason: "不敢直接冲高苦度双倍 IPA？从这款美式淡艾尔起步，葡萄柚与松针香气迷人，焦糖麦芽稳稳托住苦度。",
      },
      {
        beerId: "guinness-draught",
        badge: "打破黑啤偏见",
        plainReason: "别被纯黑外表吓到！只有 4.2% 酒精，氮气打出的象牙白泡沫如咖啡奶盖般丝滑，带淡淡烘焙咖啡干爽尾韵。",
      },
      {
        beerId: "samuel-smith-oatmeal-stout",
        badge: "丝绒可可拿铁感",
        plainReason: "加入燕麦让酒体柔滑如丝绒，满口牛奶巧克力、烤坚果与温和咖啡香，甜苦温柔平衡，是爱上深色啤酒的捷径。",
      },
    ],
  },
  {
    id: "slow-sipping",
    label: "高酒精度慢酌微醺",
    hint: "9%–11%+ 烈性慢品，像喝葡萄酒或威士忌一样摇杯闻香",
    picks: [
      {
        beerId: "westmalle-tripel",
        badge: "金色修道院鼻祖",
        plainReason: "看似明亮清透，实则藏着 9.5% 强劲力量，熟梨、蜂蜜与白胡椒香气奔涌，收口干爽不黏甜。",
      },
      {
        beerId: "chimay-blue",
        badge: "经典修道院四料",
        plainReason: "无花果、焦糖、李子干与可可层层展开，9% 酒精被醇厚酒体温柔包裹，随着杯温微升越喝越香。",
      },
      {
        beerId: "chumen-chenpi-puer-stout",
        badge: "中式陈韵天花板",
        plainReason: "11% 浓稠帝国世涛融入新会陈皮柑橘药香与云南熟普木质陈韵，东方茶韵与重烘焙黑巧在圣杯里缓缓化开。",
      },
    ],
  },
];

export const BEER_CHAPTER_GUIDES: BeerChapterGuide[] = [
  {
    code: "01",
    sub: "styles",
    title: "风格谱系",
    questionHook: "拉格、艾尔、酸啤与 7 大风味一网打尽",
    summary:
      "先懂三大发酵路线，再逐一拆解 7 大世界风味家族「喝起来像什么」与常见超市锚点，并单独呈现中国百年拉格与本土风土精酿。",
    highlights: ["三大发酵白话对比", "7 大风味新手友好度", "中国风土特别单元"],
    ctaLabel: "进入风格谱系 →",
  },
  {
    code: "02",
    sub: "lab",
    title: "色苦罗盘",
    questionHook: "看懂颜色、苦度、度数，按阶梯升级下一杯",
    summary:
      "点亮 SRM 透光色尺观察酒液从稻草金到帝国黑的变化，在 ABV×IBU 坐标定位苦甜天平，并按 4 条升级路线从熟悉的酒进阶。",
    highlights: ["SRM 透光色阶尺", "ABV × IBU 苦甜罗盘", "4 条新手进阶阶梯"],
    ctaLabel: "打开色苦罗盘 →",
  },
  {
    code: "03",
    sub: "taplist",
    title: "32款酒单",
    questionHook: "世界地标与国产代表，按门槛随心筛读",
    summary:
      "收录 20 款世界经典与 12 款中国代表，支持按「初饮友好 / 经典进阶 / 浓烈慢品」与风格筛选，附倒酒贴士、配方与香气雷达。",
    highlights: ["入门友好度一键筛", "倒酒与饮用贴士", "品饮护照随手记录"],
    ctaLabel: "翻开 32 款酒单 →",
  },
  {
    code: "04",
    sub: "craft",
    title: "酿造与杯型",
    questionHook: "搞懂原料风味开关、冷热端工艺与两指泡沫",
    summary:
      "拆解水、麦芽、酒花、酵母如何决定风味，学会“45°斜倒再扶正”的两指泡沫法则，再走进 5 步酿造长卷与 8 大流体酒杯柜。",
    highlights: ["四大原料风味开关", "两指泡沫倒酒指南", "5 步工艺与 8 款杯型"],
    ctaLabel: "走进酿造工坊 →",
  },
];

export const BEER_STYLE_BEGINNER_META: Record<BeerStyleCategoryId, BeerStyleBeginnerMeta> = {
  "crisp-lager": {
    tastesLike: "清脆干净的谷物面包香 + 冰爽杀口气泡，收口干脆利落，最像“理想中极度清爽的那一杯啤酒”。",
    familiarAnchors: ["青岛 1903", "哈尔滨啤酒", "新疆大乌苏", "喜力 / 百威 / 嘉士伯", "比尔森之源"],
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 零门槛入门",
    familyPlainBadge: "低温清爽拉格",
    drinkingTip: "冰至 3–7℃ 口感最爽脆，配烧烤、海鲜、油炸小食绝不出错。",
  },
  "wheat-wit": {
    tastesLike: "绵密蓬松的云雾气泡，带着熟香蕉、丁香面包（德式）或苦橙皮、淡淡柑橘香料（比利时式），柔和少苦。",
    familiarAnchors: ["福佳白", "1664 白啤", "柏龙 / 教士小麦", "唯森小麦", "金桂花小麦"],
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 零门槛入门",
    familyPlainBadge: "温暖果香艾尔",
    drinkingTip: "怕苦人群的首选！倒德式小麦最后记得轻摇瓶底，把酵母云雾一并倒入杯中。",
  },
  "malty-bock-amber": {
    tastesLike: "烤面包皮、太妃焦糖、坚果与淡淡果干的温润麦甜，酒花苦味退居配角，喝起来圆融耐品。",
    familiarAnchors: ["富乐伦敦骄傲", "红啤 / 琥珀拉格", "慕尼黑三月啤", "施奈德小麦博克"],
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 经典温和",
    familyPlainBadge: "拉格博克 × 琥珀艾尔",
    drinkingTip: "不必冰到刺骨，7–12℃ 最能释放烤面包与太妃焦糖的温暖麦香。",
  },
  "hoppy-ipa": {
    tastesLike: "一开瓶就扑面而来的葡萄柚、芒果、百香果或松针森林香气，随后带来清晰提神的柑橘草本爽苦。",
    familiarAnchors: ["鹅岛 IPA", "内华达淡艾尔", "京A飞拳 IPA", "拾捌跳东湖", "浑浊果汁 IPA"],
    friendlinessStars: 3,
    friendlinessLabel: "★★★☆☆ 进阶代表",
    familyPlainBadge: "温暖果香艾尔",
    drinkingTip: "务必挑灌装日期新鲜且冷链保存的酒！想降低苦度冲击，可先从美式淡艾尔或浑浊 IPA 入门。",
  },
  "belgian-abbey": {
    tastesLike: "看似温柔实则藏劲：熟梨、香蕉、白胡椒与焦糖无花果交织，酒精虽高（6–12%）却收口意外干爽。",
    familiarAnchors: ["智美蓝帽 / 红帽", "罗斯福 8 / 10 号", "督威", "西马勒三料", "修道院啤酒"],
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 进阶经典",
    familyPlainBadge: "温暖果香艾尔",
    drinkingTip: "倒入宽口修道院圣杯或郁金香杯，8–14℃ 慢饮，别像清爽拉格一样大口干杯。",
  },
  "dark-stout-porter": {
    tastesLike: "像液态意式浓缩、黑巧克力与烤焦麦芽面包：从 4.2% 轻盈奶盖感一路延伸到 12% 浓稠甜点桶陈。",
    familiarAnchors: ["健力士黑啤", "燕麦世涛", "牛奶世涛", "波本桶帝国世涛"],
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 破见惊喜",
    familyPlainBadge: "温暖果香艾尔",
    drinkingTip: "别被颜色吓倒！先从 4.2% 健力士或 5% 燕麦世涛入手，丝滑咖啡可可极易圈粉。",
  },
  "wild-sour-fruit": {
    tastesLike: "明亮如鲜柠檬、酸樱桃、话梅或咸柠七的清爽酸度，几乎不苦；传统野菌款还会带香槟细泡与木桶干草香。",
    familiarAnchors: ["林德曼果味啤", "海盐古斯", "覆盆子 / 百香果酸啤", "康帝龙古兹"],
    friendlinessStars: 4,
    friendlinessLabel: "★★★★☆ 酸爽解腻",
    familyPlainBadge: "野生与乳酸酸啤",
    drinkingTip: "不爱苦味又想尝鲜的宝藏门类！从樱桃兰比克或海盐古斯起步，极度开胃解腻。",
  },
  "chinese-terroir-craft": {
    tastesLike: "以世界 7 大精酿风格为骨架，融入茉莉花茶、汉源红花椒、金桂、新会陈皮与云南熟普等熟悉东方味觉。",
    familiarAnchors: ["高大师婴儿肥", "京A / 牛啤堂 / 拾捌", "丰收道酿花椒白啤", "大九桂花小麦"],
    friendlinessStars: 5,
    friendlinessLabel: "★★★★★ 风土亲切",
    familyPlainBadge: "世界骨架 × 中国风土",
    drinkingTip: "看它的“底盘风格”就能预判口感：桂花/花椒白啤轻柔易饮，茶 IPA 偏香苦，陈皮熟普世涛适合慢品。",
  },
};

export const BEER_PROGRESSION_LADDERS: BeerProgressionLadder[] = [
  {
    id: "lager-to-ipa",
    title: "路线 01 · 从日常黄啤走近美式 IPA",
    subtitle: "平时常喝青岛、雪花、百威、乌苏？一步步打开麦香与酒花柑橘世界",
    startAnchor: "起点：超市清爽黄啤",
    accentHex: "#2D6A3E",
    steps: [
      { beerId: "tsingtao-1903", stageTag: "Step 1 · 熟悉起点", whyNext: "比普通水啤更有麦香与绵密泡冠，建立好拉格基准线" },
      { beerId: "augustiner-helles", stageTag: "Step 2 · 全麦升级", whyNext: "去掉大米辅料，感受纯大麦芽的鲜面包与干净蜂蜜甜" },
      { beerId: "pilsner-urquell", stageTag: "Step 3 · 初识苦香", whyNext: "第一次正面体验捷克贵族酒花利落干爽的草本苦韵" },
      { beerId: "sierra-nevada-pale-ale", stageTag: "Step 4 · 步入美式酒花", whyNext: "柑橘、葡萄柚与松针香气爆发，苦度仍被焦糖麦芽稳托" },
      { beerId: "jing-a-flying-fist", stageTag: "Step 5 · 进阶西海岸 IPA", whyNext: "清亮干爽的一记酒花直拳，正式解锁经典 IPA 畅快感" },
    ],
  },
  {
    id: "wit-to-abbey",
    title: "路线 02 · 从福佳白迈向修道院殿堂",
    subtitle: "怕苦、爱喝福佳白或 1664 白啤？沿着果香与酵母辛香一路进阶",
    startAnchor: "起点：清爽果香白啤",
    accentHex: "#D99B2B",
    steps: [
      { beerId: "hoegaarden-wit", stageTag: "Step 1 · 零苦原点", whyNext: "橙皮与芫荽的柑橘清爽感，让怕苦星人零门槛入坑" },
      { beerId: "weihenstephaner-hefeweissbier", stageTag: "Step 2 · 德式酵母香", whyNext: "不靠加香料，体验小麦酵母自然发酵出的香蕉与丁香" },
      { beerId: "fengshou-hanyuan-pepper-wit", stageTag: "Step 3 · 东方香料变奏", whyNext: "在白啤底盘上融入四川汉源红花椒，柑橘清麻耳目一新" },
      { beerId: "duvel", stageTag: "Step 4 · 轻盈高酒精度", whyNext: "外表同样金黄起泡，却悄然跃升至 8.5% 强劲干爽体验" },
      { beerId: "westmalle-tripel", stageTag: "Step 5 · 修道院三料鼻祖", whyNext: "熟梨、白胡椒与 9.5% 暖意完美收束，领略比利时精髓" },
    ],
  },
  {
    id: "stout-journey",
    title: "路线 03 · 打破偏见，从轻盈黑啤到帝国世涛",
    subtitle: "以为黑啤又苦又重口？从 4.2% 氮气奶盖感轻松过渡到波本桶甜点",
    startAnchor: "起点：怕苦但好奇黑啤",
    accentHex: "#7A4320",
    steps: [
      { beerId: "guinness-draught", stageTag: "Step 1 · 打破偏见", whyNext: "仅 4.2% 酒精！氮气瀑布泡沫丝滑如拿铁，毫无厚重负担" },
      { beerId: "samuel-smith-oatmeal-stout", stageTag: "Step 2 · 丝绒巧克力", whyNext: "燕麦柔化深焙麦芽，喝出牛奶巧克力与烤坚果的温柔甜感" },
      { beerId: "chimay-blue", stageTag: "Step 3 · 深色修道院", whyNext: "转向 9% 深褐焦糖与无花果干，开始适应烈性深色慢饮" },
      { beerId: "founders-kbs", stageTag: "Step 4 · 波本桶标杆", whyNext: "12% 浓缩咖啡、黑巧与肯塔基橡木香草，如液态提拉米苏" },
      { beerId: "chumen-chenpi-puer-stout", stageTag: "Step 5 · 中式茶韵收官", whyNext: "新会陈皮与云南熟普沉入浓稠黑啤，品出东方陈味境界" },
    ],
  },
  {
    id: "fruity-to-wild",
    title: "路线 04 · 从果味汽水走向自然野生酸啤",
    subtitle: "喜欢果茶、话梅、气泡酒？从微甜樱桃啤一路解锁“啤酒香槟”",
    startAnchor: "起点：酸甜果味微醺",
    accentHex: "#B84237",
    steps: [
      { beerId: "lindemans-kriek", stageTag: "Step 1 · 甜酸果香入门", whyNext: "3.5% 低度宝石红樱桃酸啤，酸甜易饮像高级果味气泡饮" },
      { beerId: "niupitang-imperial-gose", stageTag: "Step 2 · 咸酸解腻神器", whyNext: "减糖提酸再加一抹海盐，体验中式餐桌最爽口的咸柠风味" },
      { beerId: "ritterguts-gose", stageTag: "Step 3 · 德国历史原典", whyNext: "尝尝莱比锡百年古风，体会纯粹乳酸、芫荽与小麦的轻盈骨架" },
      { beerId: "cantillon-gueuze", stageTag: "Step 4 · 野生兰比克巅峰", whyNext: "纯自然空气野菌与旧木桶混调，干爽尖酸宛如矿感香槟" },
    ],
  },
];

export const BEER_FOUR_INGREDIENTS: BeerIngredientSwitch[] = [
  {
    id: "water",
    icon: "💧",
    name: "水",
    englishName: "Water · 占酒液 90%+",
    shareNote: "决定软硬触感与苦味边界",
    whatItIs: "啤酒里占比最高的隐形画布，水中的钙、镁、硫酸盐与碳酸氢盐悄悄改写整杯酒的质地。",
    flavorRole: "本身无味，却像调音台里的均衡器——放大或柔化麦甜与酒花苦度。",
    dialEffect:
      "偏软水（如捷克皮尔森）让贵族酒花苦味温柔细腻；偏硫酸盐硬水（如西海岸 IPA）让苦度更干爽锐利；偏碳酸盐水则帮深焙黑啤中和烘焙酸感。",
    examples: ["捷克软水 → 皮尔森", "高硫酸盐水 → 西海岸 IPA", "都柏林水质 → 爱尔兰干世涛"],
    accentHex: "#2F7A8F",
  },
  {
    id: "malt",
    icon: "🌾",
    name: "麦芽",
    englishName: "Malt · 酒体、颜色与甜醇骨架",
    shareNote: "大麦为主，常搭小麦与燕麦",
    whatItIs: "让大麦发芽释放酶，再用不同温度烘干或烘烤。它不仅给酵母提供糖分，更直接决定啤酒颜色深浅。",
    flavorRole: "浅焙像鲜面包、蜂蜜饼干；中焙出太妃糖、焦糖坚果；深焙直接迈向浓缩咖啡与黑巧克力。",
    dialEffect:
      "多加小麦麦芽会更云雾顺滑、泡沫高耸；加燕麦质感如丝绒奶油；提高焦糖/黑麦芽比例，酒色就一路从稻草金走向不透光的帝国黑。",
    examples: ["皮尔森浅麦芽 → 稻草金面包香", "焦糖麦芽 → 琥珀太妃糖", "巧克力/黑麦芽 → 世涛咖啡香"],
    accentHex: "#C46D1B",
  },
  {
    id: "hops",
    icon: "🌿",
    name: "啤酒花",
    englishName: "Hops · 苦味、防腐与芳香引擎",
    shareNote: "投得早出苦，投得晚出香",
    whatItIs: "葎草属植物的雌性球花，花蕊里的蛇麻腺富含 α-酸（苦味来源）和芳香精油（果香松脂来源）。",
    flavorRole: "平衡麦芽甜腻、延长保鲜，并贡献欧洲贵族花草香或美式/澳新热带果香、葡萄柚与松针香。",
    dialEffect:
      "煮沸早期投入（热端）主要产生稳定苦味；熄火旋沉或发酵低温阶段投入（冷端干投）几乎不增苦，而是把芒果、柑橘、百香果顶香牢牢锁进杯中。",
    examples: ["捷克萨兹 → 细腻草本微辣", "美式卡斯卡特/西姆科 → 葡萄柚松脂", "冷端干投 → 果汁般浑浊 IPA"],
    accentHex: "#2D6A3E",
  },
  {
    id: "yeast",
    icon: "🫧",
    name: "酵母",
    englishName: "Yeast · 造酒精、气泡与发酵派系",
    shareNote: "酿酒师造麦汁，酵母造啤酒",
    whatItIs: "把麦汁中的麦芽糖吃掉，吐出酒精、二氧化碳气泡以及数百种决定风格灵魂的芳香酯类与酚类。",
    flavorRole: "决定一杯啤酒到底属于清爽拉格、果香艾尔，还是复杂野菌酸啤。",
    dialEffect:
      "拉格酵母在 7–13℃ 慢慢干活，产出极干净的麦香；艾尔酵母在 16–24℃ 热情发酵，生成香蕉、熟梨、丁香与胡椒香；乳酸菌与酒香酵母则带来柠檬酸、干草与皮革陈韵。",
    examples: ["拉格低温慢酵 → 清爽干净", "小麦/比利时酵母 → 香蕉丁香与熟梨", "野菌乳酸 → 古斯与兰比克"],
    accentHex: "#9C5B2B",
  },
];

export const BEER_POURING_STEPS: BeerPouringStep[] = [
  {
    stepNo: "01",
    title: "冷杯润壁 · 45° 斜倒七分",
    action: "先用冷水冲净酒杯油渍（油脂会瞬间杀死泡沫），将酒杯倾斜 45°，贴着杯壁平稳注入至约七分满。",
    whyItMatters: "前段贴壁慢倒可避免一开始就剧烈翻涌出满杯粗泡，让酒液稳稳落底。",
  },
  {
    stepNo: "02",
    title: "扶正拉高 · 打出两指厚泡冠",
    action: "倒至七分满时慢慢把杯子扶正，略微抬高酒瓶朝杯心注入，精准打出 2–3 厘米（约两指厚）的绵密雪白泡冠。",
    whyItMatters: "细腻泡冠就像一顶“香气盖子”，既持续释放酒花与麦芽顶香，又隔绝空气防止酒液迅速氧化变平。",
  },
  {
    stepNo: "03",
    title: "为什么不带泡反而更容易胀气？",
    action: "如果小心翼翼“零泡沫”倒满，或者直接对瓶狂灌，溶解在酒里的大量二氧化碳全被喝进了胃里。",
    whyItMatters: "酒液遇体温在胃里剧烈释气，立刻觉得撑肚打嗝；提前在杯中打出两指泡沫，等于先释放掉多余刺喉气体，入口更顺滑不胀肚！",
  },
];

/** 从双语酒名中提取新手最易一眼读懂的中文简称 */
export function getBeerShortChineseName(title: string, maxLen = 11): string {
  const stripped = title.replace(/^[A-Za-z0-9'’.\s-]+/, "").trim();
  const base = stripped || title;
  const focused = base.includes("·") ? base.split("·").slice(1).join("·").trim() || base : base;
  const clean = focused.split("/")[0]?.trim() || focused;
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

