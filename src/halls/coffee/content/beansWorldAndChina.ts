import { COFFEE_PREVIEW_SPECIMENS } from "../content";
import type {
  BrewMethodId,
  CoffeeBeanMonograph,
  CoffeeProcessId,
  CoffeePreviewSpecimen,
  CoffeeSensoryRadar,
  RoastLevelId,
} from "../types";

const ROAST_LABELS: Record<RoastLevelId, string> = {
  light: "浅烘 · 花果茶感",
  "light-medium": "中浅烘 · 酸甜均衡",
  medium: "中烘 · 焦糖坚果",
  "medium-dark": "中深烘 · 黑巧醇厚",
  dark: "深烘 · 浓烈油脂",
};

const AGTRON_BY_ROAST: Record<RoastLevelId, string> = {
  light: "Agtron #75–84（豆表）",
  "light-medium": "Agtron #66–74（豆表）",
  medium: "Agtron #56–65（豆表）",
  "medium-dark": "Agtron #46–55（豆表）",
  dark: "Agtron #38–45（豆表）",
};

const LIQUOR_HEX_BY_ROAST: Record<RoastLevelId, string> = {
  light: "#C2763E",
  "light-medium": "#A85D32",
  medium: "#874723",
  "medium-dark": "#5A2D18",
  dark: "#3B1D10",
};

const originForLegacy: Record<string, string> = {
  "coffee-panama-gesha-washed": "origin-panama-boquete",
  "coffee-ethiopia-gedeb-natural": "origin-ethiopia-yirgacheffe",
  "coffee-kenya-nyeri-sl28": "origin-kenya-nyeri",
  "coffee-yunnan-baoshan-typica": "origin-yunnan-baoshan",
  "coffee-yunnan-menglian-honey": "origin-yunnan-menglian",
  "coffee-colombia-pink-bourbon-anaerobic": "origin-colombia-huila",
  "coffee-sumatra-mandheling-wethulled": "origin-sumatra-lintong",
  "coffee-soe-espresso-benchmark": "origin-brazil-minas-cerrado",
};

const varietalForLegacy: Record<string, string> = {
  "coffee-panama-gesha-washed": "gesha",
  "coffee-ethiopia-gedeb-natural": "heirloom",
  "coffee-kenya-nyeri-sl28": "sl28-sl34",
  "coffee-yunnan-baoshan-typica": "typica",
  "coffee-yunnan-menglian-honey": "catimor",
  "coffee-colombia-pink-bourbon-anaerobic": "bourbon",
  "coffee-sumatra-mandheling-wethulled": "typica",
  "coffee-soe-espresso-benchmark": "bourbon",
};

const legacyDensityMap: Record<string, string> = {
  "coffee-panama-gesha-washed": "高海拔硬豆密度约 745g/L；含水率 10.6%，水活度 0.53",
  "coffee-ethiopia-gedeb-natural": "高海拔小粒密度约 760g/L；日晒含水率 10.8%，水活度 0.55",
  "coffee-kenya-nyeri-sl28": "AA 18目以上特硬豆约 775g/L；含水率 10.5%，水活度 0.52",
  "coffee-yunnan-baoshan-typica": "老品种修长豆密度约 725g/L；含水率 10.7%，水活度 0.54",
  "coffee-yunnan-menglian-honey": "高海拔红蜜密度约 735g/L；含水率 10.9%，水活度 0.55",
  "coffee-colombia-pink-bourbon-anaerobic": "厌氧多孔结构密度约 715g/L；含水率 10.4%，水活度 0.52",
  "coffee-sumatra-mandheling-wethulled": "湿刨蓝绿大粒约 695g/L；含水率 11.4%，水活度 0.58",
  "coffee-soe-espresso-benchmark": "拼配均值密度约 710g/L；含水率 10.6%，建议养豆 10–18 天",
};

const legacyEssays: Record<string, string> = {
  "coffee-panama-gesha-washed":
    "巴拿马波奎特哈拉米约地块终年被太平洋与大西洋水汽交汇而成的彩虹冷雾包裹，极慢的成熟周期让绿顶瑰夏在果芯中积蓄丰沛芳樟醇与柠檬酸。高山泉水洗剔除全部果胶干扰后，热杯绽放香水级茉莉与佛手柑，中温浮现白水蜜桃甜汁，放凉至 40℃ 依然如冷泡白茶般澄澈甘冽。",
  "coffee-ethiopia-gedeb-natural":
    "海拔两千米以上的洁蒂普果丁丁村拥有深厚裂谷红壤，当地埃塞原生小粒种在全红果高架床 21 天薄层翻晒中完成温和酶促转化。严苛的 G1 手挑标准抹去了早期日晒豆的杂酵味，入口热时是浓郁蓝莓与草莓果酱，降温后紫罗兰花香与丝滑可可奶糖甜尾层层展开。",
  "coffee-kenya-nyeri-sl28":
    "涅里郡肯尼亚山麓的富磷火山红土赋予 SL28 与 SL34 独步全球的鲜活酸质骨架，而标志性的 K72 双重干发酵与 24 小时山泉浸泡则将苹果酸与磷酸抛光得如宝石般闪耀。热饮呈饱满黑加仑汁与圣女果清鲜，中冷段逐渐收敛为洛神花茶与黑糖生津回甘。",
  "coffee-yunnan-baoshan-typica":
    "生长在北纬 25° 高黎贡山东麓与怒江干热河谷之间的 1950 年代传世老铁皮卡，在超过 16℃ 的昼夜温差中将大量蔗糖锁入修长豆体。48 小时微厌氧前置与河谷慢晒赋予其鲜明的九制话梅与古法红糖香气，温凉后展现出宛如滇红与高山乌龙般的清润东方茶韵。",
  "coffee-yunnan-menglian-honey":
    "孟连高海拔庄园以糖度计严格卡控全红果采收，再借保留七成果胶的遮阴棚红蜜慢干，彻底刷新了外界对卡蒂姆的传统印象。热杯呈现糖渍山楂与红李子酸甜，中温转化为烤布蕾与桂圆干般的绵密甜感，尾韵干净圆润、全无低海拔青涩木质味。",
  "coffee-colombia-pink-bourbon-anaerobic":
    "粉红波旁这一罕见隐性自然杂交种同时继承了黄波旁的高糖度与红波旁的优雅花香，经全果与带胶双阶段 96 小时控温厌氧及冷热冲击锁香后，芳香内酯大幅跃升。入口瞬间如粉色芭乐与水蜜桃气泡饮般跳跃，降温后则化作丝滑的百香果乳酸与奶油蜜瓜收尾。",
  "coffee-sumatra-mandheling-wethulled":
    "多巴湖林东高地的湿热雨林孕育出印尼独有的湿刨工艺，生豆在半湿态即刨去羊皮纸，再经三次人工手挑筛选出饱满 19 目黄金大粒。中深度烘焙下有机酸温和隐退，热啜是雪松木、烘焙草本与 85% 黑巧克力的沉稳醇厚，凉后仍保持糖浆般顺滑回甘。",
  "coffee-soe-espresso-benchmark":
    "以巴西喜拉多半日晒黄波旁奠定烤榛果与厚实油脂底盘，再拼入四成危地马拉安提瓜火山水洗波旁拉亮中段焦糖层次，达成专为 9 Bar 萃取设计的意式架构。纯饮时虎斑 Crema 绵密持久、苦甜收口利落，融入 60℃ 鲜奶或冰博克后立刻绽放海盐太妃糖与黑巧甘纳许甜核。",
};

const legacyBeans: CoffeeBeanMonograph[] = COFFEE_PREVIEW_SPECIMENS.map((specimen) => ({
  ...specimen,
  roastLabel: ROAST_LABELS[specimen.roastLevel],
  originId: originForLegacy[specimen.id],
  varietalId: varietalForLegacy[specimen.id],
  categoryRole: specimen.id === "coffee-soe-espresso-benchmark" ? "classic-blend" : "single-origin-filter",
  densityAndMoisture:
    legacyDensityMap[specimen.id] ?? "生豆密度约 700–760g/L；入仓含水率 10.4%–11.2%，水活度 0.50–0.56",
  recommendedBrewMethodIds:
    specimen.id === "coffee-soe-espresso-benchmark" ? ["moka-pot", "aeropress"] : ["hario-v60", "kalita-wave"],
  essay: legacyEssays[specimen.id] ?? specimen.previewNote,
}));

type BeanSeed = {
  id: string;
  title: string;
  originId: string;
  originLabel: string;
  coord: [number, number];
  elevationMeters: string;
  varietalId: string;
  varietal: string;
  process: CoffeeProcessId;
  processLabel: string;
  roast: RoastLevelId;
  notes: string[];
  radar: CoffeeSensoryRadar;
  densityAndMoisture: string;
  tagline: string;
  previewNote: string;
  essay: string;
  category?: CoffeeBeanMonograph["categoryRole"];
  methods?: BrewMethodId[];
  wiki?: string;
  query: string;
};

const seeds: BeanSeed[] = [
  {
    id: "coffee-panama-esmeralda-natural",
    title: "巴拿马翡翠庄园红标日晒瑰夏",
    originId: "origin-panama-boquete",
    originLabel: "巴拿马波奎特·哈拉米约",
    coord: [-82.42, 8.79],
    elevationMeters: "1600–1800m",
    varietalId: "gesha",
    varietal: "绿顶瑰夏 Gesha",
    process: "natural",
    processLabel: "全熟果高架床慢晒",
    roast: "light",
    notes: ["茉莉", "草莓", "白桃", "佛手柑"],
    radar: { acidity: 93, sweetness: 96, body: 74, floralFruity: 98, aftertaste: 96 },
    densityAndMoisture: "高海拔红标地块密度约 748g/L；含水率 10.5%，水活度 0.52",
    tagline: "红标高地块慢晒放大了绿顶瑰夏的香甜张力，将茉莉花香与草莓白桃果汁融为一体。",
    previewNote: "建议用 91–92℃ 软水配 V60 分三段轻柔萃取，1:15.5 粉水比即可避开日晒尾段杂酵，把草莓蜜桃甜汁拉满。",
    essay:
      "哈拉米约核心红标地块常年受巴鲁火山冷雾润泽，绿顶瑰夏在枝头缓慢累积出惊人的蔗糖与萜烯香气。带果肉在通风高架床整果慢晒 22 天后，既保留了水洗瑰夏标志性的佛手柑与白茉莉骨架，又叠加出成熟草莓与白水蜜桃的饱满甜汁，冷热三段始终洁净如蜜。",
    query: "Esmeralda Natural Geisha coffee",
  },
  {
    id: "coffee-elida-torre-typica",
    title: "巴拿马艾丽达庄园 Torre 高海拔铁皮卡",
    originId: "origin-panama-boquete",
    originLabel: "巴拿马沃肯·巴鲁火山",
    coord: [-82.61, 8.81],
    elevationMeters: "1800–1950m",
    varietalId: "typica",
    varietal: "铁皮卡 Typica",
    process: "natural",
    processLabel: "云雾林整果日晒",
    roast: "light",
    notes: ["橙花", "红莓", "可可碎", "红茶"],
    radar: { acidity: 90, sweetness: 92, body: 76, floralFruity: 93, aftertaste: 92 },
    densityAndMoisture: "超高海拔硬豆密度约 765g/L；含水率 10.6%，水活度 0.53",
    tagline: "沃肯云雾林 1900 米极限海拔上的古典铁皮卡，绽放不逊于瑰夏的橙花与红莓茶感。",
    previewNote: "豆体坚硬致密，手冲宜用 92–93℃ 水温与 35 秒充分闷蒸，让紧实细胞壁中的红莓与伯爵红茶尾韵舒展释放。",
    essay:
      "拉马斯特斯家族的艾丽达庄园坐落于巴鲁火山国家公园边缘，Torre 塔楼地块接近巴拿马阿拉比卡种植海拔极限，果实成熟期比低海拔多出近一个月。古老铁皮卡在此通过低温日晒孕育出澄澈的橙花、覆盆子酸甜与细腻可可碎，放凉后呈现极为优雅的丝滑红茶回甘。",
    query: "Elida Estate Torre Typica coffee",
  },
  {
    id: "coffee-yirgacheffe-konga-washed",
    title: "耶加雪菲孔加合作社水洗 G1",
    originId: "origin-ethiopia-yirgacheffe",
    originLabel: "埃塞俄比亚盖德奥·孔加",
    coord: [38.21, 6.13],
    elevationMeters: "1900–2150m",
    varietalId: "heirloom",
    varietal: "74110/74158 原生种",
    process: "washed",
    processLabel: "传统水洗与高架床干燥",
    roast: "light",
    notes: ["茉莉", "柠檬", "白茶", "蜂蜜"],
    radar: { acidity: 95, sweetness: 89, body: 66, floralFruity: 96, aftertaste: 93 },
    densityAndMoisture: "埃塞小粒硬豆密度约 768g/L；含水率 10.4%，水活度 0.51",
    tagline: "教科书级的水洗耶加雪菲原型——一口澄澈的茉莉柠檬白茶与清甜柑橘花蜜。",
    previewNote: "埃塞小粒细粉略多，建议略调粗研磨并使用高流速 V60 滤纸，以 93℃、1:16 快速萃取保留鲜活柑橘花香。",
    essay:
      "孔加微产区汇聚数百户海拔两千米上下的庭院小农，以 74110 与 74158 等高香原生种经 48 小时高山水池发酵彻底脱胶。浅烘下几乎不带任何烘焙焦苦，热饮时柠檬皮与白茉莉直击鼻腔，中温呈现温润百花蜜甜，冷杯利落收束如冷泡寿眉白茶。",
    query: "Yirgacheffe Konga washed G1",
  },
  {
    id: "coffee-guji-hambela-huakuai-8",
    title: "古吉罕贝拉「花魁」8.0 日晒批次",
    originId: "origin-ethiopia-sidamo-guji",
    originLabel: "埃塞俄比亚古吉·罕贝拉",
    coord: [38.58, 5.76],
    elevationMeters: "2050–2250m",
    varietalId: "heirloom",
    varietal: "古吉原生种",
    process: "natural",
    processLabel: "全红果非洲床精制日晒",
    roast: "light",
    notes: ["草莓", "百香果", "紫罗兰", "芒果"],
    radar: { acidity: 89, sweetness: 95, body: 79, floralFruity: 97, aftertaste: 91 },
    densityAndMoisture: "超两千米原生种约 758g/L；含水率 10.8%，水活度 0.55",
    tagline: "海拔两千二百米罕贝拉阳光酿出的热带莓果甜弹，草莓与百香果香气一冲满室。",
    previewNote: "高甜日晒批次萃取率上升快，手冲建议水温控制在 90–91℃、两分钟左右截流，冰手冲表现尤为惊艳。",
    essay:
      "产自古吉产区最高海拔核心村落瓦美纳，自 2017 年在非洲生豆大赛夺冠后，「花魁」便成为埃塞精制日晒的代名词。全红果在冷凉稀薄的高原空气中慢晒近四周，将紫罗兰花香与熟草莓、芒果、百香果的奔放果甜紧密锁入豆芯，热饮丰沛多汁，凉后甜感依旧清亮不腻。",
    query: "Guji Hambela Hua Kui coffee",
  },
  {
    id: "coffee-rwanda-huye-bourbon",
    title: "卢旺达 Huye Mountain 红波旁水洗",
    originId: "origin-rwanda-huye",
    originLabel: "卢旺达南部·Huye 山区",
    coord: [29.74, -2.6],
    elevationMeters: "1750–2100m",
    varietalId: "bourbon",
    varietal: "红波旁",
    process: "washed",
    processLabel: "合作社分级水洗",
    roast: "light-medium",
    notes: ["红李", "橙花", "焦糖", "红茶"],
    radar: { acidity: 85, sweetness: 90, body: 81, floralFruity: 87, aftertaste: 89 },
    densityAndMoisture: "高地红波旁密度约 745g/L；含水率 10.7%，水活度 0.54",
    tagline: "千丘之国火山丘陵孕育的醇甜红波旁，熟红李果汁感与焦糖红茶余韵平衡迷人。",
    previewNote: "选用平底蛋糕滤杯（Kalita Wave）配 91℃ 水温可更好呈现红波旁的顺滑糖浆体与成熟核果酸甜。",
    essay:
      "胡耶山处理站坚持小农当日送果、浮选分筛与高山泉水分级水洗，再于遮阴高架床上完成慢速干燥，彻底杜绝东非部分产区的生土豆瑕疵。中浅烘焙既保留了东非标志性的血橙花与红李明快果酸，又发展出波旁血统特有的琥珀焦糖与锡兰红茶甜韵。",
    query: "Rwanda Huye Mountain Bourbon",
  },
  {
    id: "coffee-colombia-el-paraiso-peach",
    title: "哥伦比亚天堂庄园双重厌氧水蜜桃",
    originId: "origin-colombia-huila",
    originLabel: "哥伦比亚考卡·El Paraíso",
    coord: [-76.75, 2.45],
    elevationMeters: "1900–2050m",
    varietalId: "caturra-catuai",
    varietal: "卡杜拉",
    process: "thermal-shock",
    processLabel: "双重厌氧与冷热冲击",
    roast: "light",
    notes: ["水蜜桃", "乌龙", "荔枝", "酸奶"],
    radar: { acidity: 88, sweetness: 95, body: 83, floralFruity: 98, aftertaste: 92 },
    densityAndMoisture: "厌氧热冲击疏松豆体约 705g/L；含水率 10.3%，水活度 0.51",
    tagline: "以精密微生物控温与冷热冲击封存香气，喝起来宛如一杯丝滑的水蜜桃乌龙酸奶。",
    previewNote: "双重厌氧豆细胞壁多孔极易释放风味，水温务必降至 88–90℃、研磨略粗且总时控在 2 分钟内，避免过萃发涩。",
    essay:
      "考卡省天堂庄园主 Diego Bermúdez 将食品工程思维引入咖啡后制：全果与去皮带胶分阶段密闭控温发酵，再以 40℃ 温水扩孔、12℃ 冰水急冷锁香。卡杜拉致密的果肉因此转化出极具辨识度的白桃、荔枝与冻顶乌龙茶香，中低温时乳酸菌般的顺滑奶香尤为突出。",
    query: "El Paraiso double anaerobic peach coffee",
  },
  {
    id: "coffee-costa-rica-musician-honey",
    title: "哥斯达黎加音乐家系列巴赫／莫扎特葡萄干蜜处理",
    originId: "origin-costa-rica-tarrazu",
    originLabel: "哥斯达黎加塔拉珠微型处理厂",
    coord: [-84.12, 9.65],
    elevationMeters: "1700–1900m",
    varietalId: "caturra-catuai",
    varietal: "卡杜拉／卡杜艾",
    process: "honey",
    processLabel: "葡萄干式厌氧红蜜",
    roast: "light-medium",
    notes: ["葡萄干", "玫瑰", "蜂蜜", "可可"],
    radar: { acidity: 77, sweetness: 94, body: 85, floralFruity: 89, aftertaste: 90 },
    densityAndMoisture: "高糖蜜处理硬豆约 738g/L；含水率 10.9%，水活度 0.55",
    tagline: "将咖啡樱桃先晒成半干『葡萄干』再脱皮留蜜，甜感奔放得像玫瑰葡萄干蜂蜜糖。",
    previewNote: "极适合新手入门手冲或制作冰手冲：90℃、1:15 即可冲出如丝绒般甜润的酒心可可与玫瑰果脯香气。",
    essay:
      "塔拉珠微型处理厂首创的葡萄干蜜处理法，先让全熟果在非洲床上脱水至褶皱状富集糖分，再脱除果皮保留厚实高糖果胶慢干。中浅烘焙将卡杜拉与卡杜艾的柔和果酸包裹在浓郁蜂蜜、红玫瑰与甜葡萄干之中，降温后散发出细腻的牛奶可可甜尾。",
    query: "Costa Rica Musician Bach Mozart coffee",
  },
  {
    id: "coffee-guatemala-el-injerto-pacamara",
    title: "危地马拉茵赫特庄园帕卡马拉",
    originId: "origin-guatemala-antigua",
    originLabel: "危地马拉韦韦特南果·El Injerto",
    coord: [-91.49, 15.48],
    elevationMeters: "1550–1900m",
    varietalId: "pacamara",
    varietal: "帕卡马拉",
    process: "washed",
    processLabel: "完全水洗与棚架慢干",
    roast: "light-medium",
    notes: ["橙花", "菠萝", "黑巧", "奶油"],
    radar: { acidity: 84, sweetness: 91, body: 88, floralFruity: 88, aftertaste: 92 },
    densityAndMoisture: "19–21目巨型象豆约 720g/L；含水率 10.8%，水活度 0.54",
    tagline: "COE 卓越杯常胜传奇庄园的巨型象豆，兼具热带菠萝亮酸与丝绸般的奶油黑巧厚度。",
    previewNote: "帕卡马拉豆粒硕大但内部结构偏疏松，手冲建议略微调细半格并以 91℃ 稳定三段注水，完整带出厚实奶油脂感。",
    essay:
      "韦韦特南果高地受墨西哥干燥暖风眷顾，令非火山石灰岩山区能种植高达 1900 米的珍稀品种。茵赫特庄园以精细水洗与山谷凉风棚架慢干驯服了体型魁梧的帕卡马拉，热饮呈现橙花与熟菠萝的华丽果香，中冷段逐渐浮现浓郁奶油与黑巧克力的绵长结构。",
    query: "El Injerto Pacamara coffee",
  },
  {
    id: "coffee-brazil-rainha-yellow-bourbon",
    title: "巴西皇后庄园黄波旁日晒",
    originId: "origin-brazil-minas-cerrado",
    originLabel: "巴西南米纳斯·Fazenda Rainha",
    coord: [-46.61, -21.9],
    elevationMeters: "1150–1400m",
    varietalId: "bourbon",
    varietal: "黄波旁",
    process: "natural",
    processLabel: "庄园露台整果日晒",
    roast: "medium",
    notes: ["榛果", "黄糖", "杏脯", "牛奶巧克力"],
    radar: { acidity: 62, sweetness: 91, body: 85, floralFruity: 66, aftertaste: 86 },
    densityAndMoisture: "巴西高原硬豆约 705g/L；含水率 10.9%，水活度 0.55",
    tagline: "怕酸星人的宝藏单品——南米纳斯高原黄波旁，满口烘烤榛果、黄糖与牛奶巧克力甜。",
    previewNote: "手冲用 88–90℃ 即可避免焦苦，既适合单饮感受圆润坚果甜，也非常适合用摩卡壶或法压壶加奶饮用。",
    essay:
      "位于米纳斯吉拉斯与圣保罗交界山脊的皇后庄园是巴西少数坚持陡坡手工采摘的百年名园，薄皮黄波旁在采收季干燥充沛的阳光下于砖石露台整果日晒。中度烘焙精准落在一爆尾至二爆前，果酸极度柔和，热中冷三段皆由烤榛果、熟杏脯与融化牛奶巧克力稳健主导。",
    query: "Fazenda Rainha Yellow Bourbon",
  },
  {
    id: "coffee-yemen-mocha-matari",
    title: "也门摩卡马塔里古老梯田日晒",
    originId: "origin-yemen-haraz-matari",
    originLabel: "也门巴尼马塔尔石砌梯田",
    coord: [44.01, 15.22],
    elevationMeters: "2000–2400m",
    varietalId: "typica",
    varietal: "也门古老地方种",
    process: "natural",
    processLabel: "屋顶整果传统日晒",
    roast: "medium",
    notes: ["葡萄干", "可可", "红酒", "小豆蔻"],
    radar: { acidity: 73, sweetness: 89, body: 91, floralFruity: 84, aftertaste: 93 },
    densityAndMoisture: "干旱古梯田小粒异形豆约 728g/L；含水率 10.2%，水活度 0.50",
    tagline: "世界咖啡贸易的活化石——两千多米石梯田旱作日晒出的红酒果干与古老香料深韵。",
    previewNote: "也门豆粒大小略不均匀，建议用 89–90℃ 水温搭配平底滤杯或法兰绒冲煮，能柔化狂野度并托出红酒黑可可层次。",
    essay:
      "巴尼马塔尔山区终年少雨，百年古老地方种深扎石砌梯田岩缝汲取矿物质，采收后按五百年古法摊铺在石屋平顶自然日晒风干。其独特风土赋予了黑咖啡如陈年波特酒、无花果葡萄干、生可可与绿色小豆蔻般的迷人野性，冷却后的甘甜回韵尤为绵长。",
    query: "Yemen Mocha Matari coffee",
  },
  {
    id: "coffee-sumatra-aged-mandheling",
    title: "苏门答腊陈年曼特宁",
    originId: "origin-sumatra-lintong",
    originLabel: "印尼林东·仓储熟成批次",
    coord: [98.86, 2.27],
    elevationMeters: "1300–1600m",
    varietalId: "typica",
    varietal: "Ateng／S795",
    process: "wet-hulled",
    processLabel: "湿刨后恒湿陈年三年",
    roast: "medium-dark",
    notes: ["雪松", "烟草", "黑可可", "香料"],
    radar: { acidity: 32, sweetness: 80, body: 96, floralFruity: 46, aftertaste: 93 },
    densityAndMoisture: "三年陈年熟成豆约 675g/L；含水率 11.2%，豆色呈温暖琥珀黄",
    tagline: "历经三年恒湿翻仓熟成的东方古典厚酒，酸度近乎归零，尽是雪松、黑可可与绸缎油脂。",
    previewNote: "务必采用 84–86℃ 低温与中粗研磨（850μm+），以法兰绒或 Kono 点滴浓萃（1:12），避开深烘焦苦只留甘醇。",
    essay:
      "优质林东湿刨曼特宁在高山恒湿麻袋仓中历经三年定期翻仓陈化，青草杂味与刺激酸质随岁月彻底褪去，生豆由蓝绿蜕变为温润琥珀金。中深烘焙赋予它丝绒般浓稠的糖浆质地，热饮涌出雪松木、雪茄叶与丁香辛香，温凉后沉淀为悠长甘甜的黑可可回韵。",
    query: "Aged Sumatra Mandheling coffee",
  },
  {
    id: "coffee-jamaica-blue-mountain",
    title: "牙买加蓝山一号水洗铁皮卡",
    originId: "origin-jamaica-kona-island",
    originLabel: "牙买加蓝山法定产区",
    coord: [-76.58, 18.04],
    elevationMeters: "1000–1700m",
    varietalId: "typica",
    varietal: "蓝山铁皮卡",
    process: "washed",
    processLabel: "洁净水洗与木桶装运",
    roast: "medium",
    notes: ["榛果", "柑橘", "牛奶巧克力", "蔗糖"],
    radar: { acidity: 68, sweetness: 90, body: 82, floralFruity: 74, aftertaste: 91 },
    densityAndMoisture: "No.1 17–18目海岛硬豆约 735g/L；传统 70kg 白木桶恒湿储运",
    tagline: "酸、甜、苦、醇四极近乎完美等边的海岛贵族，每一口都是零杂涩的丝滑蔗糖甘韵。",
    previewNote: "忌用高温猛冲破坏精致平衡，建议 88–90℃、1:15 使用虹吸壶或陶瓷 V60 稳定慢萃，以骨瓷杯温热品啜。",
    essay:
      "加勒比海贸易信风在蓝山山脉化作终年不散的冷雾，延缓了蓝山铁皮卡的成熟节奏，经法定产区洁净水洗与标志性白木桶熟成装运后，成就了全球公认的均衡标杆。它不以张扬怪香取胜，而是以纤细柔和的柑橘酸、烤榛果、牛奶巧克力与清透蔗糖余韵让人百喝不厌。",
    query: "Jamaica Blue Mountain No 1 coffee",
  },
  {
    id: "coffee-hawaii-kona",
    title: "夏威夷科纳 Extra Fancy 铁皮卡",
    originId: "origin-jamaica-kona-island",
    originLabel: "夏威夷大岛科纳火山坡",
    coord: [-155.93, 19.54],
    elevationMeters: "450–750m（海岛火山微气候）",
    varietalId: "typica",
    varietal: "科纳铁皮卡",
    process: "washed",
    processLabel: "手采水洗 Extra Fancy 分级",
    roast: "medium",
    notes: ["橙皮", "杏仁", "焦糖", "可可"],
    radar: { acidity: 66, sweetness: 89, body: 81, floralFruity: 75, aftertaste: 88 },
    densityAndMoisture: "19目以上 Extra Fancy 特级大粒约 715g/L；含水率 10.7%",
    tagline: "上午晴阳、午后火山云遮阴的海洋微气候奇迹，缔造洁净甜滑的橙皮杏仁焦糖海岛风味。",
    previewNote: "中烘科纳结构细腻圆润，89℃ 水温配 Kalita 平底滤杯冲煮 1:15，最能展现甜杏仁与夏威夷焦糖的纯净余味。",
    essay:
      "尽管海拔仅 450–750 米，夏威夷大岛胡阿拉莱火山西坡凭借独特的『上午充足日照 + 午后海风聚云降雨』微气候与多孔富矿火山岩土，让科纳铁皮卡发育出堪比高海拔的优雅细腻。最高级别 Extra Fancy 严选 19 目以上饱满大粒，入口是清亮糖渍橙皮、烤杏仁与温柔奶油可可。",
    query: "Hawaii Kona Extra Fancy coffee",
  },
  {
    id: "coffee-yunnan-baoshan-gesha",
    title: "保山百花岭水洗瑰夏",
    originId: "origin-yunnan-baoshan",
    originLabel: "云南保山·高黎贡山百花岭",
    coord: [98.89, 24.92],
    elevationMeters: "1500–1750m",
    varietalId: "gesha",
    varietal: "瑰夏",
    process: "washed",
    processLabel: "山泉水洗与遮阴慢干",
    roast: "light",
    notes: ["栀子花", "柚子", "青梅", "滇绿茶"],
    radar: { acidity: 91, sweetness: 90, body: 70, floralFruity: 94, aftertaste: 91 },
    densityAndMoisture: "高黎贡山硬豆密度约 742g/L；含水率 10.6%，水活度 0.53",
    tagline: "当巴拿马瑰夏扎根高黎贡山百花岭，开出了极具东方神韵的栀子花、青梅与滇绿茶香。",
    previewNote: "使用 92℃ 软水与 V60 锥形杯 1:16 快速三段注水，能将高黎贡山泉水洗的青梅甜酸与白花清韵推到巅峰。",
    essay:
      "百花岭地处高黎贡山国家级自然保护区边缘，雪山融水冷风与怒江河谷暖流交汇出超过 15℃ 的昼夜温差。引种于此的瑰夏在高海拔山泉水洗与通风遮阴慢干下，跳脱出传统中美洲调性，热杯洋溢东方栀子白花与黄金柚香，降温后化作清冽生津的青梅与高山滇绿茶回甘。",
    query: "保山 百花岭 水洗 瑰夏 咖啡",
  },
  {
    id: "coffee-yunnan-lancang-double-anaerobic",
    title: "普洱澜沧双重厌氧日晒",
    originId: "origin-yunnan-simao-lancang",
    originLabel: "云南普洱·澜沧林下庄园",
    coord: [100.97, 22.78],
    elevationMeters: "1350–1650m",
    varietalId: "catimor",
    varietal: "精品卡蒂姆",
    process: "anaerobic",
    processLabel: "双阶段厌氧整果日晒",
    roast: "light-medium",
    notes: ["黑李", "酒酿", "菠萝", "黑糖"],
    radar: { acidity: 78, sweetness: 92, body: 87, floralFruity: 90, aftertaste: 88 },
    densityAndMoisture: "林下厌氧日晒豆约 722g/L；含水率 10.8%，水活度 0.54",
    tagline: "澜沧林下生态园的现代发酵典范，将熟黑李、微醺酒酿与古法黑糖融成饱满热带果汁。",
    previewNote: "厌氧日晒释香迅速，手冲宜用 89–90℃ 与中粗研磨（740μm）避免酒感过重；做成冰手冲或冷萃果香极为讨喜。",
    essay:
      "生长在澜沧江流域樟树与澳洲坚果复合遮荫林中的精品卡蒂姆，成熟度统一且病虫害少，经全红果双阶段密封控温厌氧发酵后再行高架床慢晒。中浅烘焙令果香与甜醇达到极佳平衡，热饮爆发熟菠萝与黑李酒酿香气，降温后转入丝滑醇厚的古法黑糖与淡淡普洱茶韵。",
    query: "云南 澜沧 双重厌氧 日晒 咖啡",
  },
  {
    id: "coffee-yunnan-lincang-sarchimor",
    title: "临沧秋珀庄园萨奇姆水洗",
    originId: "origin-yunnan-lincang",
    originLabel: "云南临沧·镇康云雾庄园",
    coord: [99.21, 23.88],
    elevationMeters: "1450–1750m",
    varietalId: "sarchimor",
    varietal: "萨奇姆",
    process: "washed",
    processLabel: "低温水洗与棚架干燥",
    roast: "light-medium",
    notes: ["蜜橘", "可可", "红糖", "肉桂"],
    radar: { acidity: 81, sweetness: 88, body: 82, floralFruity: 83, aftertaste: 87 },
    densityAndMoisture: "云雾高地萨奇姆约 736g/L；含水率 10.6%，水活度 0.53",
    tagline: "云南新一代精品抗病良种代表——比传统卡蒂姆更清亮透彻的蜜橘果酸与红糖肉桂甜。",
    previewNote: "百搭且容错率高，91℃ 搭配 V60 或蛋糕杯均可稳定冲出干净多汁的蜜橘甜感，亦可作清爽型单品美式。",
    essay:
      "临沧镇康高海拔云雾带漫射光充足，非常适合萨奇姆这类兼具抗病力与优雅风味的新一代品种缓慢积糖。经过低温水洗发酵与透风棚架干燥后，杯中呈现出干净明亮的砂糖橘酸甜，中温伴随柔和肉桂香料与牛奶可可，尾韵如云南红糖般清甜利落。",
    query: "临沧 秋珀庄园 萨奇姆 咖啡",
  },
  {
    id: "coffee-yunnan-zhukula-1892",
    title: "大理朱苦拉 1892 百年古树铁皮卡",
    originId: "origin-yunnan-zhukula",
    originLabel: "云南大理宾川·朱苦拉古咖啡林",
    coord: [100.89, 26.15],
    elevationMeters: "1400–1500m",
    varietalId: "typica",
    varietal: "百年铁皮卡",
    process: "natural",
    processLabel: "林下手采与传统日晒",
    roast: "medium",
    notes: ["核桃", "橘皮", "红糖", "老树茶"],
    radar: { acidity: 69, sweetness: 88, body: 84, floralFruity: 74, aftertaste: 92 },
    densityAndMoisture: "古树稀缺微批次约 718g/L；含水率 10.7%，天然干热河谷慢晒",
    tagline: "中国大陆咖啡的活化石——1892 年传世古林长出的烤核桃、陈年橘皮与老树茶幽韵。",
    previewNote: "建议采用 89℃ 水温、1:15 中度研磨慢冲，放慢流速细细品读它如古树普洱般的沉稳木质与红糖生津。",
    essay:
      "1892 年法国传教士田德能神父在宾川朱苦拉村栽下中国大陆最早成片的咖啡林，百余年来这些老铁皮卡在金沙江支流干热河谷中与村民共生繁衍。传统手采日晒与中度烘焙完美衬托出它历经时光沉淀的古朴气质：烤核桃仁、晒陈橘皮与土红糖层层铺展，余韵自带悠长老树茶甘。",
    query: "朱苦拉 1892 古树咖啡",
  },
  {
    id: "coffee-hainan-xinglong-robusta",
    title: "海南兴隆传统炭烧风味中粒种",
    originId: "origin-hainan-xinglong",
    originLabel: "海南万宁·兴隆华侨农场",
    coord: [110.2, 18.75],
    elevationMeters: "50–220m（热带低地）",
    varietalId: "catimor",
    varietal: "卡内弗拉中粒种",
    process: "natural",
    processLabel: "整果日晒与传统深烘",
    roast: "dark",
    notes: ["烤谷物", "焦糖", "可可", "烟香"],
    radar: { acidity: 26, sweetness: 72, body: 97, floralFruity: 34, aftertaste: 85 },
    densityAndMoisture: "热带低地饱满圆粒约 665g/L；咖啡因含量约 2.1%–2.6%",
    tagline: "1950 年代东南亚归侨留下的海岛集体味觉记忆——极低酸度、浓烈焦糖烟香与厚重油脂。",
    previewNote: "以 85–86℃ 热水用拉茶布袋、法兰绒或摩卡壶浓萃，再依传统海南喝法调入一勺炼乳或淡奶，香滑浓醇无可替代。",
    essay:
      "北纬 18° 兴隆华侨农场拥有肥沃火山砖红壤与丰沛海风湿气，孕育出中国最具历史底蕴的罗布斯塔中粒种产区。传统整果日晒配合深度焙炒，使绿原酸完全转化为浓烈烤谷物、焦糖黑可可与淡淡松木烟香，汤体厚重挂杯、提神力极强，是南洋与海南咖啡馆的灵魂风味。",
    query: "海南 兴隆 咖啡 中粒种",
  },
  {
    id: "coffee-taiwan-alishan-gesha",
    title: "台湾阿里山邹筑园日晒艺伎",
    originId: "origin-taiwan-alishan",
    originLabel: "台湾嘉义·阿里山邹筑园",
    coord: [120.75, 23.47],
    elevationMeters: "1200–1400m",
    varietalId: "gesha",
    varietal: "艺伎 Gesha",
    process: "natural",
    processLabel: "高山全熟果精制日晒",
    roast: "light",
    notes: ["白花", "乌龙", "柑橘", "蜂蜜"],
    radar: { acidity: 92, sweetness: 94, body: 72, floralFruity: 96, aftertaste: 95 },
    densityAndMoisture: "高山茶园精管批次约 745g/L；恒温除湿干燥含水率 10.5%",
    tagline: "以阿里山高山乌龙茶园级精致农法照料的顶级艺伎，白花蜜香与高山茶气浑然天成。",
    previewNote: "92℃ 软水搭配锥形滤杯 1:16 分段手冲，刻意放慢品饮节奏，从热杯的白花柑橘一路喝到凉杯的阿里山金萱乌龙甘甜。",
    essay:
      "阿里山乐野部落邹筑园虽处北回归线 1200–1400 米，却坐拥终年缭绕的高山云海与极大昼夜温差，更承袭了台湾顶级的茶叶田间管理与恒温除湿后制工艺。全熟果精制日晒让艺伎既保有细腻白花与鲜甜蜜柑，又透出别具一格的高山乌龙茶汤感与绵密龙眼蜜尾韵。",
    query: "阿里山 邹筑园 日晒 艺伎",
  },
  {
    id: "coffee-yunnan-dehong-bourbon",
    title: "德宏芒市雨林黄波旁蜜处理",
    originId: "origin-yunnan-dehong",
    originLabel: "云南德宏·芒市雨林坡地",
    coord: [98.58, 24.44],
    elevationMeters: "1100–1450m",
    varietalId: "bourbon",
    varietal: "黄波旁",
    process: "honey",
    processLabel: "黄蜜遮阴棚慢干",
    roast: "light-medium",
    notes: ["黄桃", "蜂蜜", "坚果", "红茶"],
    radar: { acidity: 75, sweetness: 91, body: 83, floralFruity: 84, aftertaste: 88 },
    densityAndMoisture: "季风雨林黄波旁约 726g/L；含水率 10.8%，水活度 0.54",
    tagline: "滇西雨林坡地阳光晒出的温润黄蜜，熟黄桃、百花蜜与烤坚果交织出极高日常适饮度。",
    previewNote: "手冲用 90℃、1:15 即可呈现讨喜的黄桃蜜甜与红茶收尾，也可磨细用于爱乐压或制作清爽冰美式。",
    essay:
      "德宏芒市冬季无霜、季风日照充沛，令果皮纤薄的黄波旁在枝头迅速累积明亮果糖。脱皮后保留适度果胶于遮阴通风棚慢速干燥的黄蜜工艺，守住了杯中洁净度，热饮散发熟黄桃与洋槐蜜甜香，冷却后转化为烤扁桃仁与温和滇红茶感，是极为亲和的中国精品日常豆。",
    query: "德宏 芒市 黄波旁 蜜处理 咖啡",
  },
  {
    id: "coffee-espresso-classic-dark-blend",
    title: "经典意式黑巧榛果拼配",
    originId: "origin-brazil-minas-cerrado",
    originLabel: "巴西黄波旁×危地马拉波旁",
    coord: [-46.99, -18.95],
    elevationMeters: "1100–1650m（双产区拼配）",
    varietalId: "bourbon",
    varietal: "波旁系拼配",
    process: "natural",
    processLabel: "日晒与水洗后拼配",
    roast: "medium-dark",
    notes: ["黑巧", "榛果", "焦糖", "厚油脂"],
    radar: { acidity: 44, sweetness: 90, body: 96, floralFruity: 52, aftertaste: 90 },
    densityAndMoisture: "熟豆后拼配均质度高；建议养豆 8–15 天以稳定 9 Bar 流速",
    tagline: "为拿铁、澳白与 Dirty 而生的吧台定海神针——深厚虎斑油脂裹挟黑巧烤榛果甜核。",
    previewNote: "18g 粉以 91℃ 萃取 34–36g 耗时 27–30 秒；融入 60℃ 鲜奶立刻化作丝滑融化黑巧与烤榛果太妃糖风味。",
    essay:
      "采用巴西日晒黄波旁提供低酸高甜的厚重油脂底盘，再与危地马拉高海拔水洗波旁分烘后拼配，既保证每颗豆按自身密度精准发展，又让浓缩具备立体焦糖层次。纯饮口感醇厚绵密、尾韵零尖酸，兑入牛奶或燕麦奶后坚果黑巧穿透力十足，是精品咖啡馆最稳妥的日常拼配。",
    category: "classic-blend",
    methods: ["moka-pot", "aeropress"],
    query: "classic Italian espresso blend beans",
  },
  {
    id: "coffee-espresso-milan-floral-blend",
    title: "北意米兰花香中烘拼配",
    originId: "origin-brazil-minas-cerrado",
    originLabel: "巴西×埃塞×中美洲",
    coord: [9.19, 45.46],
    elevationMeters: "1200–2000m（三产区拼配）",
    varietalId: "bourbon",
    varietal: "波旁与埃塞原生种拼配",
    process: "washed",
    processLabel: "多产区烘后拼配",
    roast: "medium",
    notes: ["橙花", "杏仁", "牛奶巧克力", "柑橘"],
    radar: { acidity: 70, sweetness: 91, body: 89, floralFruity: 82, aftertaste: 90 },
    densityAndMoisture: "三产区精准烘后拼配；含水率 10.6%，适合全天候美式与奶咖",
    tagline: "致敬米兰优雅现代派吧台——在坚果牛奶巧克力骨架上缀以一抹明亮的埃塞橙花柑橘。",
    previewNote: "以 92℃ 萃取 1:2.0–1:2.1（18g→37g），做冰美式或澳式长黑香气高扬，做卡布奇诺则呈甜橙杏仁曲奇感。",
    essay:
      "不同于南意浓烈焦苦的炭烧传统，北意米兰现代拼配以巴西与中美洲水洗波旁稳住牛奶巧克力与甜杏仁中段，再巧妙拼入两成埃塞水洗高海拔豆点亮前段橙花与甜柑橘。中度烘焙精准衔接了酸甜苦三端，一杯兼顾优雅黑咖香气与顺滑奶咖甜度。",
    category: "classic-blend",
    methods: ["aeropress", "moka-pot"],
    query: "Milan medium roast floral espresso blend",
  },
  {
    id: "coffee-melbourne-fruity-soe",
    title: "墨尔本花果奶咖 SOE 标杆",
    originId: "origin-colombia-huila",
    originLabel: "哥伦比亚慧兰单一产地浓缩",
    coord: [144.96, -37.81],
    elevationMeters: "1700–1900m",
    varietalId: "bourbon",
    varietal: "粉红波旁",
    process: "washed",
    processLabel: "水洗单一产地浓缩",
    roast: "light-medium",
    notes: ["红莓", "焦糖", "橙花", "奶油"],
    radar: { acidity: 86, sweetness: 93, body: 85, floralFruity: 92, aftertaste: 91 },
    densityAndMoisture: "高海拔单一产地硬豆约 748g/L；建议充分养豆 14–21 天再做浓缩",
    tagline: "墨尔本巷弄独立咖啡馆的招牌风味密码——与冰鲜奶碰撞出草莓奶油蛋糕般的梦幻奶咖。",
    previewNote: "中浅烘 SOE 需略调细研磨、提高水温至 93–94℃ 并拉长至 1:2.2（18g→40g），彻底萃甜后再做澳白或短笛。",
    essay:
      "专为澳白（Flat White）与短笛（Piccolo）设计的单一产地浓缩批次，精选慧兰高海拔水洗粉红波旁，通过延长梅纳反应的中浅烘曲线，在保留红莓与橙花活力的同时大幅提升溶解度。纯饮酸甜如浓缩覆盆子果浆，融合微甜蒸汽鲜奶后宛如咬下一口现烤莓果奶油塔。",
    category: "soe-espresso",
    methods: ["aeropress"],
    query: "Melbourne fruity SOE espresso milk coffee",
  },
  {
    id: "coffee-colombia-swiss-water-decaf",
    title: "哥伦比亚瑞士水处理无因精品豆",
    originId: "origin-colombia-huila",
    originLabel: "哥伦比亚慧兰·瑞士水脱因",
    coord: [-75.98, 1.99],
    elevationMeters: "1650–1850m",
    varietalId: "caturra-catuai",
    varietal: "卡杜拉",
    process: "swiss-water-decaf",
    processLabel: "Swiss Water 无溶剂脱因",
    roast: "medium",
    notes: ["焦糖", "苹果", "杏仁", "可可"],
    radar: { acidity: 65, sweetness: 88, body: 80, floralFruity: 72, aftertaste: 84 },
    densityAndMoisture: "水处理脱因多孔豆体约 685g/L；脱因率 99.9%，无任何化学溶剂残留",
    tagline: "深夜也能安心慢享的一杯精品甜咖——零化学溶剂脱因，完整守住苹果焦糖与杏仁可可。",
    previewNote: "脱因豆纤维较为疏松、吸热与溶出都更快，手冲建议将水温降至 88–89℃、研磨略粗，避免尾段出现木质杂感。",
    essay:
      "慧兰高海拔卡杜拉采用加拿大 Swiss Water 物理渗透法，仅借助富含原豆风味分子的绿咖啡萃取液与纳米碳网选择性滤除 99.9% 咖啡因。中度烘焙精准绕过脱因豆易焦化的临界点，热饮展现柔和红苹果酸甜与焦糖香气，凉后仍有干净的烤杏仁与可可余韵，适合晚间或孕期饮用。",
    category: "decaf",
    methods: ["hario-v60", "aeropress"],
    query: "Colombia Swiss Water decaf specialty coffee",
  },
];

const buildGoldenCup = (seed: BeanSeed) => {
  const isEspresso = seed.category === "classic-blend" || seed.category === "soe-espresso";
  if (isEspresso) {
    const isSoe = seed.category === "soe-espresso";
    const ratioNum = isSoe ? 2.2 : seed.roast === "medium-dark" ? 1.95 : 2.0;
    const dose = 18;
    const yieldGrams = Math.round(dose * ratioNum);
    return {
      brewMethod: isSoe ? "9 bar 浅中烘 SOE 延展萃取" : "9 bar 商用/家用双份意式浓缩",
      doseGrams: dose,
      yieldMlOrGrams: yieldGrams,
      ratioLabel: `1 : ${ratioNum.toFixed(1)}`,
      waterTempCelsius: isSoe ? 93 : seed.roast === "medium-dark" ? 91 : 92,
      grindSizeLabel: isSoe ? "意式极细研磨约 230μm" : "意式细研磨约 250μm",
      totalTimeSec: isSoe ? 30 : 28,
      pourStages: isSoe
        ? [
            "0–8秒以 2–3 Bar 低压充分预浸软化高密度浅中烘粉饼",
            "8–25秒稳定 9 Bar 萃取，带出明亮红莓与焦糖甜感",
            `约 30 秒达 ${yieldGrams}g 精准截流，直饮或配 120ml 丝绒鲜奶做澳白`,
          ]
        : [
            "0–6秒低压预浸泡润湿粉饼，消除边缘穿孔通道",
            "6–24秒稳定 9 Bar 乳化萃取，观察红棕虎斑油脂凝聚成鼠尾",
            `约 28 秒达 ${yieldGrams}g 提前 1g 按停截流，保留厚实黑巧坚果核`,
          ],
    };
  }

  const isLowTempDark = seed.roast === "dark" || seed.roast === "medium-dark";
  const isFermentSensitive =
    seed.process === "anaerobic" ||
    seed.process === "thermal-shock" ||
    seed.process === "swiss-water-decaf";
  const dose = isLowTempDark ? 18 : 15;
  const ratioNum = isLowTempDark ? 12 : seed.roast === "light" ? 16 : 15;
  const yieldGrams = dose * ratioNum;
  const temp = isLowTempDark
    ? 86
    : isFermentSensitive
      ? 89
      : seed.roast === "light"
        ? 92
        : seed.roast === "light-medium"
          ? 91
          : 89;

  return {
    brewMethod: isLowTempDark
      ? "法兰绒或 Kono 点滴浓萃"
      : seed.roast === "medium" || seed.process === "honey"
        ? "Kalita Wave 平底三段式"
        : "Hario V60 锥形三段式",
    doseGrams: dose,
    yieldMlOrGrams: yieldGrams,
    ratioLabel: `1 : ${ratioNum}`,
    waterTempCelsius: temp,
    grindSizeLabel: isLowTempDark
      ? "中粗研磨约 850–900μm（避开焦苦）"
      : isFermentSensitive
        ? "中度略粗研磨约 720–760μm"
        : "中细研磨约 650–720μm",
    totalTimeSec: isLowTempDark ? 160 : isFermentSensitive ? 125 : 140,
    pourStages: isLowTempDark
      ? [
          `0–40秒以 ${Math.round(dose * 1.8)}g 低温点滴浸润粉层，待粉床充分膨胀`,
          `40–115秒极细水柱中心慢绕至 ${Math.round(yieldGrams * 0.65)}g，浓缩醇厚脂质`,
          `115–160秒柔和水流补至 ${yieldGrams}g，在泡沫塌陷前利落移杯`,
        ]
      : [
          `0–30秒以 ${dose * 2}g 热水均匀闷蒸排气，唤醒前段干香`,
          `30–80秒稳定绕圈注至 ${Math.round(yieldGrams * 0.6)}g，拉出清晰主体酸甜`,
          `80–${isFermentSensitive ? 125 : 140}秒中心低水位注至 ${yieldGrams}g 收尾，守住纯净甜感`,
        ],
  };
};

const createBean = (seed: BeanSeed, index: number): CoffeeBeanMonograph => {
  const specimen: CoffeePreviewSpecimen = {
    id: seed.id,
    lotCode: `LOT #FULL-${String(index + 9).padStart(2, "0")}`,
    title: seed.title,
    originLabel: seed.originLabel,
    beltZone:
      seed.originId.startsWith("origin-yunnan") ||
      seed.originId.startsWith("origin-hainan") ||
      seed.originId.startsWith("origin-taiwan")
        ? "yunnan-asia"
        : seed.originId.includes("ethiopia") ||
            seed.originId.includes("kenya") ||
            seed.originId.includes("rwanda")
          ? "east-africa"
          : seed.originId.includes("sumatra") ||
              seed.originId.includes("yemen") ||
              seed.originId.includes("jamaica")
            ? "island-terroir"
            : "central-south-america",
    coord: seed.coord,
    elevationMeters: seed.elevationMeters,
    varietal: seed.varietal,
    process: seed.process,
    processLabel: seed.processLabel,
    roastLevel: seed.roast,
    roastLabel: ROAST_LABELS[seed.roast],
    agtronScore: AGTRON_BY_ROAST[seed.roast],
    cremaOrLiquorHex: LIQUOR_HEX_BY_ROAST[seed.roast],
    flavorNotes: seed.notes,
    sensoryRadar: seed.radar,
    goldenCup: buildGoldenCup(seed),
    tagline: seed.tagline,
    previewNote: seed.previewNote,
    wiki: seed.wiki ?? seed.title,
    query: seed.query,
    photoUrl: `/photos/${seed.id}.jpg`,
  };
  return {
    ...specimen,
    originId: seed.originId,
    varietalId: seed.varietalId,
    categoryRole: seed.category ?? "single-origin-filter",
    densityAndMoisture: seed.densityAndMoisture,
    recommendedBrewMethodIds: seed.methods ?? ["hario-v60", "kalita-wave"],
    essay: seed.essay,
  };
};

export const coffeeBeans: CoffeeBeanMonograph[] = [
  ...legacyBeans,
  ...seeds.map(createBean),
];
