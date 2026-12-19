import { useEffect, useMemo, useRef, useState } from "react";
import { CraftStepDeck, type CraftStepItem } from "../../../core/CraftStepDeck";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import { coffeeBeanToFootprint, useDrinkFootprints } from "../../../core/drinkFootprints";
import { TerroirMapStage } from "../../../core/map/TerroirMapStage";
import { WorldTerroirBeltMap } from "../../../core/map/WorldTerroirBeltMap";
import type { CoffeeBeltZoneId, CoffeeCompendiumBundle, RoastLevelId } from "../types";

const ZONES: Array<{ id: CoffeeBeltZoneId; label: string; summary: string; flavorKey: string }> = [
  {
    id: "east-africa",
    label: "非洲高地（花果酸香之源）",
    summary: "人类阿拉比卡基因发源地。高海拔裂谷红壤孕育埃塞俄比亚原生种与肯尼亚 SL28，是柑橘、茉莉与莓果酸质的巅峰。",
    flavorKey: "茉莉白花 · 佛手柑柠檬 · 蓝莓草莓 · 黑加仑西柚",
  },
  {
    id: "central-south-america",
    label: "中南美洲（竞标瑰夏与坚果均衡）",
    summary: "安第斯火山带与巴西高原。既有巴拿马翡翠庄园瑰夏、哥伦比亚厌氧水蜜桃等高香竞标豆，也有巴西黄波旁等全球意式浓缩拼配基石。",
    flavorKey: "水蜜桃芭乐 · 蜂蜜柑橘 · 烤榛果太妃糖 · 牛奶巧克力",
  },
  {
    id: "island-terroir",
    label: "亚太海岛与古梯田（醇厚草本与海岛丝滑）",
    summary: "苏门答腊湿刨法塑造曼特宁低酸雪松醇厚感；牙买加蓝山、夏威夷科纳与也门摩卡则代表海岛铁皮卡与千年石梯田传奇。",
    flavorKey: "雪松草本 · 85%黑巧 · 红酒果干 · 丝滑烤杏仁",
  },
  {
    id: "yunnan-asia",
    label: "中国核心产区（云南/海南/台湾风土）",
    summary: "北回归线高黎贡山与澜沧江河谷。云南保山铁皮卡与普洱孟连红蜜/厌氧庄园豆呈现独特的九制话梅、红糖与东方茶韵。",
    flavorKey: "九制话梅 · 古法红糖 · 山楂红李 · 滇红与高山乌龙茶韵",
  },
];

const LINEAGE_LABELS: Record<string, string> = {
  "typica-bourbon": "铁皮卡与波旁古典贵族谱系",
  "ethiopian-landrace": "埃塞俄比亚原生与瑰夏高香谱系",
  "hybrid-introgressed": "抗病杂交与巨型象豆谱系",
};

const ROLE_LABELS: Record<string, string> = {
  "single-origin-filter": "手冲单品豆",
  "soe-espresso": "SOE 单一产地浓缩",
  "classic-blend": "经典意式拼配豆",
  decaf: "无化学脱因豆",
};

const ROLE_CHIPS: Array<[string, string]> = [
  ["all", "全部"],
  ["single-origin-filter", "手冲单品"],
  ["soe-espresso", "意式SOE"],
  ["classic-blend", "拼配"],
  ["decaf", "无因"],
];

const ZONE_CHIPS: Array<[string, string]> = [
  ["all", "全部"],
  ["east-africa", "非洲"],
  ["central-south-america", "中南美"],
  ["island-terroir", "海岛"],
  ["yunnan-asia", "中国"],
];

const ROAST_CHIPS: Array<[string, string]> = [
  ["all", "全部"],
  ["light", "浅"],
  ["light-medium", "中浅"],
  ["medium", "中"],
  ["medium-dark", "中深"],
  ["dark", "深"],
];

const STATUS_CHIPS: Array<[string, string]> = [
  ["all", "全部"],
  ["tasted", "已喝"],
  ["wish", "想喝"],
];

const ROAST_SPECTRUM = [
  {
    id: "light" as RoastLevelId,
    name: "浅度烘焙 (Light / Nordic)",
    agtron: "Agtron #75–85",
    crackStage: "一爆密集初期即下豆",
    colorHex: "#C47A40",
    acidityPct: 95,
    sweetnessPct: 82,
    bodyPct: 58,
    bitterPct: 12,
    flavorNote: "完整保留花香（茉莉/橙花）与明亮水果酸质（柠檬/莓果/水蜜桃），茶感清透。",
    bestFor: "巴拿马瑰夏、埃塞耶加雪菲、肯尼亚 SL28 手冲单品",
  },
  {
    id: "light-medium" as RoastLevelId,
    name: "中浅烘焙 (City Roast)",
    agtron: "Agtron #66–74",
    crackStage: "一爆结束滑行期下豆",
    colorHex: "#A85D32",
    acidityPct: 80,
    sweetnessPct: 92,
    bodyPct: 74,
    bitterPct: 24,
    flavorNote: "果酸变得圆润柔和，梅纳反应带出熟果脯、蜂蜜、红糖与红茶甜韵。",
    bestFor: "哥伦比亚粉红波旁、哥斯达黎加蜜处理、云南保山铁皮卡、果香 SOE",
  },
  {
    id: "medium" as RoastLevelId,
    name: "中度烘焙 (Full City)",
    agtron: "Agtron #56–65",
    crackStage: "一爆彻底结束、二爆前下豆",
    colorHex: "#7A4E31",
    acidityPct: 58,
    sweetnessPct: 94,
    bodyPct: 86,
    bitterPct: 45,
    flavorNote: "酸甜苦高度均衡，焦糖、烤榛果、杏仁与牛奶巧克力主导，几乎不显尖酸。",
    bestFor: "牙买加蓝山、巴西黄波旁、云南孟连红蜜、平衡型手冲与美式",
  },
  {
    id: "medium-dark" as RoastLevelId,
    name: "中深烘焙 (Full City+)",
    agtron: "Agtron #46–55",
    crackStage: "二爆初响零星声下豆",
    colorHex: "#552B17",
    acidityPct: 32,
    sweetnessPct: 84,
    bodyPct: 95,
    bitterPct: 72,
    flavorNote: "豆表微现油脂点，果酸隐退，转化为黑巧克力、太妃糖、雪松木与厚实脂体感。",
    bestFor: "印尼黄金曼特宁、经典意式浓缩与拿铁/澳白奶咖拼配",
  },
  {
    id: "dark" as RoastLevelId,
    name: "深度烘焙 (Espresso / French)",
    agtron: "Agtron #36–45",
    crackStage: "二爆进入密集期下豆",
    colorHex: "#361D12",
    acidityPct: 15,
    sweetnessPct: 72,
    bodyPct: 98,
    bitterPct: 90,
    flavorNote: "纤维高度膨胀富含二氧化碳，萃取时虎斑油脂极丰厚，带烟熏、黑可可与强烈穿透力。",
    bestFor: "传统南意式浓缩、海南兴隆炭烧、重度牛奶拿铁与冰博克基底",
  },
];

const ROAST_MILESTONES: Array<{
  id: RoastLevelId;
  shortLabel: string;
  x: number;
  y: number;
  dropTemp: string;
  chemistryNote: string;
  segmentToHere: string;
}> = [
  {
    id: "light",
    shortLabel: "浅烘",
    x: 305,
    y: 96,
    dropTemp: "约 196–201℃",
    chemistryNote: "浅烘化学：一爆初期迅捷下豆（发展率 DTR 12–14%），完整保留柠檬酸、苹果酸与芳樟醇白花高香。",
    segmentToHere: "M 24 148 Q 48 172 72 165 C 110 154, 155 138, 210 124 C 252 113, 282 104, 305 96",
  },
  {
    id: "light-medium",
    shortLabel: "中浅烘",
    x: 352,
    y: 76,
    dropTemp: "约 203–207℃",
    chemistryNote: "中浅烘化学：一爆尾声滑行下豆（DTR 15–17%），蔗糖温和焦糖化柔化尖酸，放大熟果脯与蜂蜜茶甜。",
    segmentToHere:
      "M 24 148 Q 48 172 72 165 C 110 154, 155 138, 210 124 C 252 113, 282 104, 305 96 C 322 89, 336 82, 352 76",
  },
  {
    id: "medium",
    shortLabel: "中烘",
    x: 398,
    y: 58,
    dropTemp: "约 209–214℃",
    chemistryNote: "中烘化学：一爆结束、二爆前精准下豆（DTR 18–20%），梅纳与焦糖化并进，酸甜苦均衡并呈现榛果牛奶巧。",
    segmentToHere:
      "M 24 148 Q 48 172 72 165 C 110 154, 155 138, 210 124 C 252 113, 282 104, 305 96 C 322 89, 336 82, 352 76 C 368 70, 383 64, 398 58",
  },
  {
    id: "medium-dark",
    shortLabel: "中深烘",
    x: 442,
    y: 42,
    dropTemp: "约 216–221℃",
    chemistryNote: "中深烘化学：二爆初响零星下豆（DTR 21–24%），有机酸显著降解，咖啡脂质渗向豆表带来黑巧与厚实醇度。",
    segmentToHere:
      "M 24 148 Q 48 172 72 165 C 110 154, 155 138, 210 124 C 252 113, 282 104, 305 96 C 322 89, 336 82, 352 76 C 368 70, 383 64, 398 58 C 413 52, 428 47, 442 42",
  },
  {
    id: "dark",
    shortLabel: "深烘",
    x: 485,
    y: 28,
    dropTemp: "约 223–228℃",
    chemistryNote: "深烘化学：二爆密集期下豆（DTR 25%+），细胞壁高度膨胀储藏丰沛 CO₂，萃出浓密虎斑油脂与炭焙可可回甘。",
    segmentToHere:
      "M 24 148 Q 48 172 72 165 C 110 154, 155 138, 210 124 C 252 113, 282 104, 305 96 C 322 89, 336 82, 352 76 C 368 70, 383 64, 398 58 C 413 52, 428 47, 442 42 C 457 37, 471 32, 485 28",
  },
];

const FULL_ROAST_CURVE_PATH = ROAST_MILESTONES[ROAST_MILESTONES.length - 1].segmentToHere;

const RADAR_LABELS: Record<string, string> = {
  acidity: "酸质明亮",
  sweetness: "焦糖果甜",
  body: "醇厚脂感",
  floralFruity: "花果扬香",
  aftertaste: "回甘余韵",
};

const warmProcessHex = (hex?: string) => {
  if (!hex) return "#A85D32";
  if (hex.toUpperCase() === "#3B6E8C") return "#3D6B59";
  return hex;
};

export interface CoffeeBeansAndOriginsViewProps {
  bundle: CoffeeCompendiumBundle;
  selectedOriginId: string | null;
  selectedBeanId: string | null;
  onSelectOrigin: (id: string | null) => void;
  onSelectBean: (id: string | null) => void;
  onOpenBeverages: () => void;
  onOpenEspressoCraft: () => void;
}

export function CoffeeBeansAndOriginsView({
  bundle,
  selectedOriginId,
  selectedBeanId,
  onSelectOrigin,
  onSelectBean,
  onOpenBeverages,
  onOpenEspressoCraft,
}: CoffeeBeansAndOriginsViewProps) {
  const fp = useDrinkFootprints();

  const [subTab, setSubTab] = useState<"species-varietals" | "process-roast" | "origins" | "beans">(() => {
    if (selectedBeanId) return "beans";
    if (selectedOriginId) return "origins";
    return "species-varietals";
  });

  const prevSelectedBeanIdRef = useRef<string | null>(selectedBeanId);
  const prevSelectedOriginIdRef = useRef<string | null>(selectedOriginId);

  useEffect(() => {
    if (selectedBeanId && selectedBeanId !== prevSelectedBeanIdRef.current) {
      setSubTab("beans");
    }
    prevSelectedBeanIdRef.current = selectedBeanId;
  }, [selectedBeanId]);

  useEffect(() => {
    if (selectedOriginId && selectedOriginId !== prevSelectedOriginIdRef.current) {
      setSubTab("origins");
    }
    prevSelectedOriginIdRef.current = selectedOriginId;
  }, [selectedOriginId]);

  const [lineageFilter, setLineageFilter] = useState<string>("all");
  const [selectedVarietalId, setSelectedVarietalId] = useState<string>(bundle.varietals[0]?.id ?? "gesha");
  const [processId, setProcessId] = useState(bundle.processes[0]?.id ?? "washed");
  const [zone, setZone] = useState<CoffeeBeltZoneId | "all">("all");

  // Bean monograph reader filters
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [beanZone, setBeanZone] = useState<string>("all");
  const [roast, setRoast] = useState("all");
  const [status, setStatus] = useState("all");

  const activeProcess = bundle.processes.find((item) => item.id === processId) ?? bundle.processes[0];
  const activeProcessColor = warmProcessHex(activeProcess?.accentHex);
  const cherryLayers = [
    "Skin 外果皮",
    "Pulp 甜果肉",
    "Mucilage 高糖果胶黏膜",
    "Parchment 羊皮纸内果皮",
    "Silver-skin & Green Bean 银皮与生豆胚乳",
  ];
  const retainedLayers = new Set(activeProcess?.retainedFruitLayers ?? []);

  const processSteps = useMemo<CraftStepItem[]>(
    () =>
      bundle.processes.map((item, index) => ({
        stepNo: index + 1,
        id: item.id,
        title: item.name,
        subtitle: item.englishName,
        plainAction: item.mucilageHandling,
        scienceNote: item.fermentationMechanism,
        flavorImpact: item.flavorSignature,
        keyMetrics: [item.typicalDays ?? "依批次监测", item.cupClarityVsFunk],
        diagramKind: "coffee-cherry-five-layers",
        photoUrl: `/photos/craft-coffee-proc-${item.id}.jpg`,
        photoCaption: `${item.name} · 生豆后制工艺实拍`,
      })),
    [bundle.processes],
  );

  const visibleVarietals = useMemo(
    () =>
      lineageFilter === "all"
        ? bundle.varietals
        : bundle.varietals.filter((v) => v.lineageGroup === lineageFilter),
    [bundle.varietals, lineageFilter],
  );

  const visibleOrigins = useMemo(
    () => (zone === "all" ? bundle.origins : bundle.origins.filter((item) => item.zone === zone)),
    [bundle.origins, zone],
  );

  const chinaOrigins = useMemo(
    () => bundle.origins.filter((item) => item.isChinaTerroir && item.coord),
    [bundle.origins],
  );

  const activeOrigin = useMemo(
    () => bundle.origins.find((item) => item.id === selectedOriginId) ?? visibleOrigins[0] ?? bundle.origins[0],
    [bundle.origins, selectedOriginId, visibleOrigins],
  );

  const filteredBeans = useMemo(
    () =>
      bundle.beans.filter(
        (b) =>
          (role === "all" || b.categoryRole === role) &&
          (beanZone === "all" || b.beltZone === beanZone) &&
          (roast === "all" || b.roastLevel === roast) &&
          (status === "all" ||
            (status === "tasted" && fp.isTasted(b.id)) ||
            (status === "wish" && fp.isWishlisted(b.id))) &&
          `${b.title}${b.originLabel}${b.varietal}${b.processLabel}${b.flavorNotes.join("")}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [bundle.beans, role, beanZone, roast, status, query, fp],
  );

  const hasBeanFilter =
    query.trim() !== "" || role !== "all" || beanZone !== "all" || roast !== "all" || status !== "all";

  const resetBeanFilters = () => {
    setQuery("");
    setRole("all");
    setBeanZone("all");
    setRoast("all");
    setStatus("all");
  };

  const activeBean =
    bundle.beans.find((b) => b.id === selectedBeanId) ?? filteredBeans[0] ?? bundle.beans[0];

  const [note, setNote] = useState("");
  useEffect(() => {
    setNote(activeBean ? fp.getNote(activeBean.id) : "");
  }, [activeBean?.id, fp]);

  const jumpToBeanDossier = (beanId: string) => {
    onSelectBean(beanId);
    setSubTab("beans");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const jumpToOrigin = (originId: string) => {
    onSelectOrigin(originId);
    setSubTab("origins");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!activeProcess || !activeBean) return null;

  const activeMilestone =
    ROAST_MILESTONES.find((m) => m.id === activeBean.roastLevel) ?? ROAST_MILESTONES[2];

  const radarEntries = Object.entries(activeBean.sensoryRadar);
  const radarCoords = radarEntries.map(([, v], i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / radarEntries.length;
    const r = (Number(v) / 100) * 82;
    return {
      x: 100 + Math.cos(a) * r,
      y: 100 + Math.sin(a) * r,
      axisX: 100 + Math.cos(a) * 86,
      axisY: 100 + Math.sin(a) * 86,
    };
  });
  const radarPoints = radarCoords.map((pt) => `${pt.x},${pt.y}`).join(" ");

  return (
    <div className="coffee-volume">
      {/* 顶部总纲与认知顺序四分段切换 */}
      <header className="coffee-title">
        <span>CHAPTER 02 · BEAN GENETICS, TERROIR &amp; ROASTING</span>
        <h1>豆种、产区与烘焙寻豆志</h1>
        <p>
          按「先看懂豆袋上的风味密码 → 再懂处理法与烘焙深浅 → 再逛全球与中国产区地图 → 最后挑选{" "}
          {bundle.beans.length} 款代表豆」的顺序，把一颗生豆的来龙去脉一次讲清。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="豆种、产区与寻豆分段导航">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "species-varietals"}
          className={subTab === "species-varietals" ? "active" : ""}
          onClick={() => setSubTab("species-varietals")}
        >
          ① 看懂一颗豆：树种与品种 ({bundle.varietals.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "process-roast"}
          className={subTab === "process-roast" ? "active" : ""}
          onClick={() => setSubTab("process-roast")}
        >
          ② 处理法与五阶烘焙光谱
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "origins"}
          className={subTab === "origins" ? "active" : ""}
          onClick={() => setSubTab("origins")}
        >
          ③ 全球咖啡带与中国产区 ({bundle.origins.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "beans"}
          className={subTab === "beans" ? "active" : ""}
          onClick={() => setSubTab("beans")}
        >
          ④ 代表豆寻豆册 ({bundle.beans.length})
        </button>
      </nav>

      {/* ① 看懂一颗豆：四维风味公式 + 三大树种 + 十大品种 */}
      {subTab === "species-varietals" && (
        <>
          <section className="coffee-swiss-kpis" aria-label="决定一杯咖啡风味的四大核心维度">
            <div className="coffee-kpi-cell">
              <span className="coffee-kpi-code">DIMENSION 01 · 树种与品种</span>
              <strong>决定基因上限 (30%)</strong>
              <small>阿拉比卡花果酸甜，罗布斯塔油脂醇厚；瑰夏高扬花香、波旁圆润甜美。</small>
            </div>
            <div className="coffee-kpi-cell">
              <span className="coffee-kpi-code">DIMENSION 02 · 产区风土</span>
              <strong>决定酸甜骨架 (25%)</strong>
              <small>非洲偏花果柑橘；中南美偏坚果焦糖；印尼偏草本黑巧；云南偏话梅茶感。</small>
            </div>
            <div className="coffee-kpi-cell">
              <span className="coffee-kpi-code">DIMENSION 03 · 生豆处理法</span>
              <strong>决定果香浓淡 (25%)</strong>
              <small>水洗澄澈如茶；日晒熟果甜强；蜜处理焦糖绵密；厌氧果香与酒感浓郁。</small>
            </div>
            <div className="coffee-kpi-cell">
              <span className="coffee-kpi-code">DIMENSION 04 · 烘焙深浅</span>
              <strong>决定酸苦天平 (20%)</strong>
              <small>浅烘留果酸花香（手冲）；中烘平衡；中深烘化酸为黑巧坚果（意式奶咖）。</small>
            </div>
          </section>

          <section id="coffee-sec-species">
            <div className="coffee-sec-head">
              <div>
                <span className="coffee-sec-kicker">STEP 1 · THREE COMMERCIAL SPECIES</span>
                <h2>先认三大底子：阿拉比卡 vs 罗布斯塔 vs 利比里卡</h2>
              </div>
              <span className="coffee-sec-sub">全球 99% 的咖啡豆来自阿拉比卡与罗布斯塔两大物种</span>
            </div>

            <div className="coffee-species-grid">
              {bundle.species.map((item) => (
                <article className="coffee-sheet" key={item.id}>
                  <EditorialDrinkPhoto
                    src={item.photoUrl ?? `/photos/craft-coffee-species-${item.id}.jpg`}
                    alt={item.name}
                    aspectRatio="16/9"
                    badge={`全球占比 ${item.globalSharePct}%`}
                    caption={`${item.latinName} · ${item.chromosomes}`}
                    fallbackKind="coffee-cherry"
                  />
                  <small>{item.latinName}</small>
                  <h3>{item.name}</h3>
                  <dl>
                    <dt>生长海拔</dt>
                    <dd>{item.elevationBand}</dd>
                    <dt>咖啡因</dt>
                    <dd>{item.caffeinePct}</dd>
                    <dt>豆形糖脂</dt>
                    <dd>{item.sugarAndLipidNote}</dd>
                    <dt>主要用途</dt>
                    <dd>{item.typicalRole}</dd>
                  </dl>
                  <p style={{ marginTop: "0.5rem" }}>{item.flavorCharacter}</p>
                  {item.representativeOrigins && (
                    <div className="coffee-tags">
                      {item.representativeOrigins.map((origin) => (
                        <span key={origin}>{origin}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="coffee-sec-varietals">
            <div className="coffee-sec-head">
              <div>
                <span className="coffee-sec-kicker">STEP 2 · TEN CORE COFFEE VARIETALS</span>
                <h2>豆袋上常见哪些咖啡品种？十大核心品种图鉴</h2>
              </div>
              <span className="coffee-sec-sub">就像葡萄酒分赤霞珠与黑皮诺，精品咖啡豆的风味密码首先看品种</span>
            </div>

            <div className="coffee-filterbar">
              <button
                type="button"
                className={lineageFilter === "all" ? "active" : ""}
                onClick={() => setLineageFilter("all")}
              >
                全部主流品种 ({bundle.varietals.length})
              </button>
              {Object.entries(LINEAGE_LABELS).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={lineageFilter === key ? "active" : ""}
                  onClick={() => setLineageFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="coffee-species-grid">
              {visibleVarietals.map((item) => {
                const repBean = bundle.beans.find((b) => item.representativeBeanIds.includes(b.id));
                const isSelected = selectedVarietalId === item.id;
                return (
                  <article
                    className={`coffee-sheet ${isSelected ? "coffee-card-highlight" : ""}`}
                    key={item.id}
                    onClick={() => setSelectedVarietalId(item.id)}
                  >
                    {repBean?.photoUrl && (
                      <EditorialDrinkPhoto
                        src={repBean.photoUrl}
                        alt={item.name}
                        aspectRatio="16/9"
                        badge={item.englishName}
                        caption={`代表豆款 · ${repBean.title}`}
                        fallbackKind="coffee-cherry"
                      />
                    )}
                    <small>{LINEAGE_LABELS[item.lineageGroup] ?? item.lineageGroup}</small>
                    <h3>
                      {item.name} <i>{item.englishName}</i>
                    </h3>
                    <dl>
                      <dt>血统来源</dt>
                      <dd>{item.geneticOrigin}</dd>
                      <dt>适宜海拔</dt>
                      <dd>{item.elevationRequirement}</dd>
                      {item.keyRegions && (
                        <>
                          <dt>核心产区</dt>
                          <dd>{item.keyRegions.join(" · ")}</dd>
                        </>
                      )}
                    </dl>
                    <div className="coffee-tags">
                      {item.signatureNotes.map((n) => (
                        <span key={n}>✦ {n}</span>
                      ))}
                    </div>
                    <p>{item.storySummary}</p>
                    {item.buyingTip && (
                      <blockquote className="coffee-tagline-quote" style={{ marginTop: "0.45rem", fontSize: "0.82rem" }}>
                        <strong>选购建议：</strong>
                        {item.buyingTip}
                      </blockquote>
                    )}
                    <div className="coffee-tags" style={{ marginTop: "0.6rem" }}>
                      {item.representativeBeanIds.map((id) => {
                        const b = bundle.beans.find((x) => x.id === id);
                        if (!b) return null;
                        return (
                          <button
                            type="button"
                            className="coffee-link"
                            key={id}
                            onClick={(e) => {
                              e.stopPropagation();
                              jumpToBeanDossier(id);
                            }}
                          >
                            代表豆：{b.title} ↗
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* ② 处理法与五阶烘焙光谱 */}
      {subTab === "process-roast" && (
        <section id="coffee-sec-process-roast">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">STEP 3 · POST-HARVEST PROCESSING &amp; ROAST SPECTRUM</span>
              <h2>生豆处理法与烘焙度：为什么同一产区的豆子味道截然不同？</h2>
            </div>
            <span className="coffee-sec-sub">处理法决定果胶糖分渗透，烘焙度决定果酸与焦糖苦醇的转化</span>
          </div>

          <div className="coffee-process-tabs">
            {bundle.processes.map((item) => (
              <button
                type="button"
                className={`coffee-proc-tab ${item.id === activeProcess.id ? "active" : ""}`}
                key={item.id}
                onClick={() => setProcessId(item.id)}
              >
                <strong>{item.name}</strong>
                <small>{item.englishName}</small>
              </button>
            ))}
          </div>

          <div className="coffee-cutaway-layout">
            <svg viewBox="0 0 560 300" className="coffee-cutaway" role="img" aria-label="咖啡樱桃五层剖面">
              {cherryLayers.map((layer, index) => {
                const active =
                  retainedLayers.size === 0 ||
                  [...retainedLayers].some(
                    (x) =>
                      layer.toLowerCase().includes(x.toLowerCase()) ||
                      x.toLowerCase().includes(layer.split(" ")[0].toLowerCase()),
                  );
                return (
                  <g key={layer}>
                    <ellipse
                      cx="185"
                      cy="150"
                      rx={145 - index * 24}
                      ry={112 - index * 18}
                      fill={active ? activeProcessColor : "#EAE0D2"}
                      opacity={active ? 0.92 - index * 0.08 : 0.72}
                      stroke="#2B1D16"
                      strokeWidth="1.8"
                    />
                    <text
                      x="355"
                      y={58 + index * 46}
                      fill={active ? "#2B1D16" : "#9C8A7E"}
                      fontSize="13"
                      fontWeight={active ? "700" : "400"}
                    >
                      {layer}
                    </text>
                    <line
                      x1={185 + (145 - index * 24)}
                      y1={95 + index * 20}
                      x2="345"
                      y2={54 + index * 46}
                      stroke={active ? "#7C685C" : "#C8B9A6"}
                      strokeWidth={active ? "1.4" : "1"}
                    />
                  </g>
                );
              })}
            </svg>

            <article className="coffee-sheet">
              <small>
                {activeProcess.typicalDays} · {activeProcess.cupClarityVsFunk}
              </small>
              <h3>
                {activeProcess.name} · {activeProcess.englishName}
              </h3>
              <p>
                <strong>核心工序：</strong>
                {activeProcess.mucilageHandling}
              </p>
              <p>
                <strong>风味特征：</strong>
                {activeProcess.flavorSignature}
              </p>
              {[
                ["干净清透度", activeProcess.clarityScore],
                ["发酵果香张力", activeProcess.fermentationFunkScore],
                ["熟果焦糖甜感", activeProcess.sweetnessScore],
              ].map(([label, value]) => (
                <div className="coffee-meter" key={String(label)}>
                  <span>{label}</span>
                  <i>
                    <b style={{ width: `${Number(value ?? 50)}%`, background: activeProcessColor }} />
                  </i>
                </div>
              ))}
            </article>
          </div>

          <CraftStepDeck
            className="coffee-craft-deck"
            steps={processSteps}
            initialStepId={activeProcess.id}
            heading="八大后制处理法实景对比台"
            subheading="切换步骤，查看水洗槽、非洲高架日晒床、红蜜晾晒与不锈钢厌氧发酵罐的现场差异。"
            accentHex={activeProcessColor}
          />

          <div className="coffee-sec-head" style={{ marginTop: "2rem" }}>
            <div>
              <span className="coffee-sec-kicker">ROAST LEVEL SPECTRUM · AGTRON #85 TO #36</span>
              <h2>五阶烘焙度光谱：从浅烘花果茶感到深烘黑巧油脂</h2>
            </div>
            <span className="coffee-sec-sub">买豆时看包装上的烘焙度（Roast Level），就能预判酸度与苦度</span>
          </div>

          <div className="coffee-species-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {ROAST_SPECTRUM.map((r) => (
              <article className="coffee-sheet" key={r.id} style={{ borderTop: `5px solid ${r.colorHex}` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                  <span
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: r.colorHex,
                      border: "2px solid #2B1D16",
                      display: "inline-block",
                    }}
                  />
                  <small>{r.agtron}</small>
                </div>
                <h3>{r.name}</h3>
                <small style={{ color: "#7C685C", display: "block", marginBottom: "0.45rem" }}>
                  下豆节点：{r.crackStage}
                </small>
                {[
                  ["果酸保留", r.acidityPct, "#3D6B59"],
                  ["焦糖甜感", r.sweetnessPct, "#A85D32"],
                  ["醇厚脂感", r.bodyPct, "#7A4E31"],
                  ["烘焙苦感", r.bitterPct, "#2B1D16"],
                ].map(([lbl, pct, hex]) => (
                  <div className="coffee-meter" key={String(lbl)}>
                    <span>{lbl}</span>
                    <i>
                      <b style={{ width: `${pct}%`, background: String(hex) }} />
                    </i>
                  </div>
                ))}
                <p style={{ fontSize: "0.82rem", marginTop: "0.45rem" }}>{r.flavorNote}</p>
                <p style={{ fontSize: "0.78rem", color: "#A85D32", fontWeight: 700, marginTop: "0.35rem" }}>
                  代表应用：{r.bestFor}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ③ 全球咖啡带与中国产区 */}
      {subTab === "origins" && (
        <section id="coffee-sec-origins">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">STEP 4 · GLOBAL COFFEE BELT &amp; CHINA ORIGINS</span>
              <h2>全球四大产区带与中国核心产区：各自有什么风土与代表豆？</h2>
            </div>
            <span className="coffee-sec-sub">南北纬 25° 之间的热带高地（Coffee Belt）与北回归线上的中国云南庄园</span>
          </div>

          <div className="coffee-card-grid" style={{ marginBottom: "1.2rem" }}>
            {ZONES.map((z) => (
              <article
                key={z.id}
                className={`coffee-sheet ${zone === z.id ? "coffee-card-highlight" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => setZone((prev) => (prev === z.id ? "all" : z.id))}
              >
                <small>TERROIR ZONE · 点击筛选下方产区</small>
                <h3>{z.label}</h3>
                <p>{z.summary}</p>
                <div className="coffee-tags">
                  {z.flavorKey.split(" · ").map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="coffee-filterbar">
            <button type="button" className={zone === "all" ? "active" : ""} onClick={() => setZone("all")}>
              全部全球与中国产区 ({bundle.origins.length})
            </button>
            {ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                className={zone === z.id ? "active" : ""}
                onClick={() => setZone(z.id)}
              >
                {z.label.split("（")[0]}
              </button>
            ))}
          </div>

          <WorldTerroirBeltMap
            className="coffee-world-map"
            title="全球精品咖啡带 (25°N – 30°S) 产区坐标图"
            subtitle="点击地图坐标点或下方产区卡片，查看微气候与代表庄园豆"
            markers={visibleOrigins
              .filter((o) => o.coord)
              .map((o) => ({
                id: o.id,
                label: o.name,
                subLabel: o.elevationRange,
                coord: o.coord!,
                colorHex: o.isChinaTerroir ? "#A93E31" : "#3D6B59",
              }))}
            belts={[
              {
                id: "coffee",
                label: "COFFEE BELT 黄金咖啡带",
                northLat: 25,
                southLat: -30,
                colorHex: "#A85D32",
                opacity: 0.12,
              },
            ]}
            selectedMarkerId={activeOrigin?.id ?? null}
            onSelectMarker={onSelectOrigin}
            accentHex="#A85D32"
          />

          <div className="coffee-origin-grid">
            {visibleOrigins.map((item) => (
              <article
                className={`coffee-origin-card ${item.isChinaTerroir ? "yunnan" : ""} ${activeOrigin?.id === item.id ? "active" : ""}`}
                key={item.id}
                onClick={() => onSelectOrigin(item.id)}
              >
                <EditorialDrinkPhoto
                  src={item.photoUrl}
                  alt={item.name}
                  badge={item.countryOrProvince}
                  caption={`海拔 ${item.elevationRange} · 采收期 ${item.harvestMonths}`}
                  fallbackKind="coffee-cherry"
                />
                <h3>{item.name}</h3>
                <div className="coffee-origin-meta">
                  <span>{item.latitudeBand}</span>
                  <span>{item.elevationRange}</span>
                </div>
                <p className="coffee-origin-desc">
                  <strong>典型风味：</strong>
                  {item.flavorProfile}
                </p>
                {item.soilAndMicroclimate && (
                  <p className="coffee-origin-desc">
                    <strong>风土与后制：</strong>
                    {item.soilAndMicroclimate}（{item.processingTradition}）
                  </p>
                )}
                <div className="coffee-tags">
                  {item.dominantVarietals.map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </div>
                <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  {item.representativeBeanIds?.map((id) => {
                    const beanObj = bundle.beans.find((b) => b.id === id);
                    return (
                      <button
                        type="button"
                        className="coffee-link"
                        key={id}
                        onClick={(e) => {
                          e.stopPropagation();
                          jumpToBeanDossier(id);
                        }}
                      >
                        代表豆：{beanObj?.title ?? id} ↗
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          <div className="coffee-sec-head" style={{ marginTop: "2.2rem" }}>
            <div>
              <span className="coffee-sec-kicker">CHINA SPECIALTY COFFEE SANDBOX</span>
              <h2>中国精品咖啡风土沙盘（云南六大产区 · 海南兴隆 · 台湾阿里山）</h2>
            </div>
            <span className="coffee-sec-sub">从1892年大理朱苦拉古林、保山高黎贡山老铁皮卡，到孟连/澜沧精品庄园</span>
          </div>

          <TerroirMapStage
            markers={chinaOrigins.map((o) => ({
              id: o.id,
              kind: "estate",
              title: o.name,
              subtitle: o.soilAndMicroclimate,
              badge: o.countryOrProvince,
              elevation: o.elevationRange,
              coord: o.coord!,
              defaultZoom: o.defaultZoom,
              colorHex: "#A93E31",
            }))}
            selectedMarkerId={chinaOrigins.some((o) => o.id === selectedOriginId) ? selectedOriginId : null}
            onSelectMarker={onSelectOrigin}
            center={chinaOrigins.find((o) => o.id === selectedOriginId)?.coord ?? [101.3, 24.2]}
            zoom={chinaOrigins.find((o) => o.id === selectedOriginId)?.defaultZoom ?? 5.6}
            defaultBasemap="topo"
            title="中国咖啡风土沙盘"
            subtitle="点击坐标查看云南 · 海南 · 台湾各大产区海拔、主栽豆种与代表庄园豆"
            height={420}
            renderOverlayCard={(marker) => {
              const item = chinaOrigins.find((o) => o.id === marker.id);
              return item ? (
                <article className="coffee-map-dossier">
                  <h3>{item.name}</h3>
                  <b>
                    海拔 {item.elevationRange} · {item.dominantVarietals.join(" / ")}
                  </b>
                  <p>
                    <strong>核心风味：</strong>
                    {item.flavorProfile}
                  </p>
                  <p>{item.soilAndMicroclimate}</p>
                  {item.representativeBeanIds?.[0] && (
                    <button
                      type="button"
                      className="coffee-link"
                      onClick={() => jumpToBeanDossier(item.representativeBeanIds![0])}
                    >
                      查阅该产区代表豆档案 →
                    </button>
                  )}
                </article>
              ) : null;
            }}
          />
        </section>
      )}

      {/* ④ 代表豆寻豆册与动态烘焙/杯测档案 */}
      {subTab === "beans" && (
        <section id="coffee-sec-bean-reader">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">STEP 5 · REPRESENTATIVE BEAN MONOGRAPHS ({bundle.beans.length} LOTS)</span>
              <h2>代表豆寻豆册与杯测冲煮档案</h2>
            </div>
            <span className="coffee-sec-sub">按用途、产区或烘焙度筛选豆款，右侧实时呈现对应烘焙落点、五维雷达与金杯参数</span>
          </div>

          <div className="coffee-reader">
            <aside className="coffee-directory">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索豆名、产区、品种或风味（如：瑰夏、耶加、曼特宁、保山）…"
              />

              <div className="coffee-dir-chips" role="group" aria-label="按用途筛选">
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#7C685C", alignSelf: "center", marginRight: "0.15rem" }}>
                  用途
                </span>
                {ROLE_CHIPS.map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={role === val ? "active" : ""}
                    onClick={() => setRole(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="coffee-dir-chips" role="group" aria-label="按产区带筛选">
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#7C685C", alignSelf: "center", marginRight: "0.15rem" }}>
                  产区
                </span>
                {ZONE_CHIPS.map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={beanZone === val ? "active" : ""}
                    onClick={() => setBeanZone(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="coffee-dir-chips" role="group" aria-label="按烘焙度筛选">
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#7C685C", alignSelf: "center", marginRight: "0.15rem" }}>
                  烘焙
                </span>
                {ROAST_CHIPS.map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={roast === val ? "active" : ""}
                    onClick={() => setRoast(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="coffee-dir-chips" role="group" aria-label="按打卡状态筛选">
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#7C685C", alignSelf: "center", marginRight: "0.15rem" }}>
                  打卡
                </span>
                {STATUS_CHIPS.map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={status === val ? "active" : ""}
                    onClick={() => setStatus(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.2rem 0.1rem",
                }}
              >
                <b style={{ fontSize: "0.76rem", color: "#2B1D16" }}>
                  共匹配{" "}
                  <span
                    style={{
                      display: "inline-block",
                      padding: "0.05rem 0.42rem",
                      borderRadius: "999px",
                      background: "#F4ECE0",
                      color: "#A85D32",
                      margin: "0 0.12rem",
                    }}
                  >
                    {filteredBeans.length}
                  </span>{" "}
                  款代表豆
                </b>
                {hasBeanFilter && (
                  <button
                    type="button"
                    className="coffee-link"
                    style={{ fontSize: "0.74rem", padding: 0 }}
                    onClick={resetBeanFilters}
                  >
                    重置筛选
                  </button>
                )}
              </div>

              <div className="coffee-dir-list">
                {filteredBeans.length === 0 ? (
                  <div
                    style={{
                      padding: "1rem",
                      background: "#F4ECE0",
                      color: "#7C685C",
                      fontSize: "0.8rem",
                      textAlign: "center",
                      borderRadius: "8px",
                    }}
                  >
                    <p style={{ margin: "0 0 0.45rem" }}>暂无符合当前组合条件的豆款。</p>
                    <button type="button" className="coffee-mini-btn" onClick={resetBeanFilters}>
                      查看全部 {bundle.beans.length} 款代表豆
                    </button>
                  </div>
                ) : (
                  filteredBeans.map((b) => (
                    <button
                      type="button"
                      className={activeBean.id === b.id ? "active" : ""}
                      key={b.id}
                      onClick={() => onSelectBean(b.id)}
                    >
                      <small>
                        {b.lotCode} · {b.varietal}
                      </small>
                      <strong>{b.title}</strong>
                      <span>
                        {b.originLabel} · {b.flavorNotes.slice(0, 3).join(" / ")}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </aside>

            <article className="coffee-dossier">
              <div className="coffee-perforated">
                <span>
                  {activeBean.lotCode} · {activeBean.varietal}
                </span>
                <b>{ROLE_LABELS[activeBean.categoryRole] ?? activeBean.categoryRole}</b>
              </div>

              <div className="coffee-dossier-grid">
                <EditorialDrinkPhoto
                  src={activeBean.photoUrl}
                  alt={activeBean.title}
                  aspectRatio="4/3"
                  badge={activeBean.roastLabel}
                  caption={`${activeBean.originLabel} (${activeBean.elevationMeters})`}
                  fallbackKind="coffee-cherry"
                />
                <div>
                  <small>{activeBean.tagline}</small>
                  <h2>{activeBean.title}</h2>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", margin: "0.5rem 0" }}>
                    <button
                      type="button"
                      className="coffee-origin-badge"
                      onClick={() => jumpToOrigin(activeBean.originId)}
                    >
                      ⌖ 所属产区：{activeBean.originLabel} ↗
                    </button>
                    <span
                      className="coffee-origin-badge"
                      style={{ background: "#F4ECE0", borderColor: "#DFD3C2", color: "#2B1D16", cursor: "default" }}
                    >
                      海拔：{activeBean.elevationMeters}
                    </span>
                    <span
                      className="coffee-origin-badge"
                      style={{ background: "#F4ECE0", borderColor: "#DFD3C2", color: "#2B1D16", cursor: "default" }}
                    >
                      品种：{activeBean.varietal}
                    </span>
                    <span
                      className="coffee-origin-badge"
                      style={{ background: "#F4ECE0", borderColor: "#DFD3C2", color: "#2B1D16", cursor: "default" }}
                    >
                      处理法：{activeBean.processLabel}
                    </span>
                  </div>
                  <p>{activeBean.previewNote}</p>
                  <p style={{ marginTop: "0.5rem" }}>{activeBean.essay}</p>
                  <div className="coffee-tags">
                    {activeBean.flavorNotes.map((n) => (
                      <span key={n}>✦ {n}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="coffee-science-grid">
                <section className="coffee-sheet">
                  <h3>烘焙曲线与下豆落点 · {activeBean.agtronScore ?? activeBean.roastLabel}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", margin: "0.5rem 0" }}>
                    <div className="coffee-agtron" style={{ background: activeBean.cremaOrLiquorHex }} />
                    <div>
                      <strong>
                        {activeBean.roastLabel} · {activeMilestone.dropTemp}
                      </strong>
                      <p style={{ fontSize: "0.8rem", margin: "0.2rem 0 0", color: "#7C685C" }}>
                        {activeBean.densityAndMoisture ?? "高海拔硬豆（SHB），生豆含水率 10.5%–11.2%"}
                      </p>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 520 205"
                    className="coffee-roast-curve"
                    role="img"
                    aria-label={`${activeBean.title}动态烘焙温度曲线，下豆落点为${activeMilestone.shortLabel}`}
                  >
                    <rect x="16" y="10" width="488" height="164" rx="8" fill="#FAF5EC" stroke="#E5D9C7" strokeWidth="1.2" />
                    {[48, 88, 128].map((gy) => (
                      <line
                        key={gy}
                        x1="22"
                        y1={gy}
                        x2="498"
                        y2={gy}
                        stroke="#E9DFCF"
                        strokeDasharray="3 4"
                      />
                    ))}

                    {/* First Crack & Active Drop vertical reference lines */}
                    <line x1="292" y1="16" x2="292" y2="170" stroke="#C8B9A6" strokeDasharray="3 3" />
                    <text x="286" y="26" textAnchor="end" fill="#7C685C" fontSize="10" fontWeight="600">
                      一爆 1st Crack
                    </text>

                    <line
                      x1={activeMilestone.x}
                      y1={activeMilestone.y + 8}
                      x2={activeMilestone.x}
                      y2="170"
                      stroke="#A85D32"
                      strokeDasharray="3 3"
                      strokeOpacity="0.65"
                    />

                    {/* Full ghost curve up to Dark */}
                    <path
                      d={FULL_ROAST_CURVE_PATH}
                      fill="none"
                      stroke="#D8CBB8"
                      strokeWidth="3.5"
                      strokeDasharray="5 4"
                      strokeLinecap="round"
                    />

                    {/* Active bean's curve up to its exact roast milestone */}
                    <path
                      d={activeMilestone.segmentToHere}
                      fill="none"
                      stroke="#A85D32"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />

                    {/* Phase labels along curve & baseline */}
                    <circle cx="118" cy="148" r="4" fill="#7C685C" />
                    <text x="118" y="137" textAnchor="middle" fill="#7C685C" fontSize="10.5">
                      脱水期 Drying
                    </text>

                    <circle cx="212" cy="123" r="4" fill="#7C685C" />
                    <text x="212" y="112" textAnchor="middle" fill="#7C685C" fontSize="10.5">
                      梅纳反应 Maillard
                    </text>

                    {/* Five Roast Milestones */}
                    {ROAST_MILESTONES.map((m) => {
                      const isActive = m.id === activeBean.roastLevel;
                      const placeLeftOfDot = m.y < 46;
                      const labelAnchor = placeLeftOfDot || m.x > 420 ? "end" : "middle";
                      const labelX = placeLeftOfDot ? m.x - 18 : m.x > 420 ? m.x - 14 : m.x;
                      const labelY = placeLeftOfDot ? m.y + 4 : Math.max(26, m.y - 18);
                      return (
                        <g key={m.id}>
                          {isActive ? (
                            <>
                              <circle cx={m.x} cy={m.y} r="15" fill="rgba(168, 93, 50, 0.16)" />
                              <circle
                                cx={m.x}
                                cy={m.y}
                                r="9.5"
                                fill="rgba(168, 93, 50, 0.3)"
                                stroke="#A85D32"
                                strokeWidth="1.6"
                              />
                              <circle cx={m.x} cy={m.y} r="5" fill="#A85D32" stroke="#FAF5EC" strokeWidth="2" />
                              <text
                                x={labelX}
                                y={labelY}
                                textAnchor={labelAnchor}
                                fill="#A85D32"
                                fontSize="11"
                                fontWeight="800"
                              >
                                Drop 出豆 · {m.shortLabel}
                              </text>
                            </>
                          ) : (
                            <>
                              <circle cx={m.x} cy={m.y} r="4.5" fill="#FAF5EC" stroke="#9C8A7E" strokeWidth="1.8" />
                              <text x={m.x} y={m.y + 18} textAnchor="middle" fill="#9C8A7E" fontSize="10">
                                {m.shortLabel}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}

                    <text x="26" y="193" fill="#7C685C" fontSize="10">
                      入豆 0 min
                    </text>
                    <text x="200" y="193" fill="#7C685C" fontSize="10">
                      转黄点 · 焦糖化升温
                    </text>
                    <text x="498" y="193" textAnchor="end" fill="#7C685C" fontSize="10">
                      烘焙发展与冷却下豆 Drop
                    </text>
                  </svg>

                  <p
                    style={{
                      marginTop: "0.55rem",
                      padding: "0.5rem 0.7rem",
                      background: "#F4ECE0",
                      borderLeft: "3px solid #A85D32",
                      borderRadius: "4px",
                      fontSize: "0.78rem",
                      color: "#2B1D16",
                      lineHeight: 1.55,
                    }}
                  >
                    {activeMilestone.chemistryNote}
                  </p>
                </section>

                <section className="coffee-sheet">
                  <h3>五维杯测感官雷达</h3>
                  <svg viewBox="0 0 200 200" className="coffee-radar" role="img" aria-label={`${activeBean.title}五维感官雷达图`}>
                    <polygon points="100,14 182,73 151,169 49,169 18,73" fill="#FAF5EC" stroke="#D8CBB8" strokeWidth="1.2" />
                    <polygon
                      points="100,42 155,82 134,146 66,146 45,82"
                      fill="none"
                      stroke="#D8CBB8"
                      strokeDasharray="3 3"
                    />
                    {radarCoords.map((pt, idx) => (
                      <line key={idx} x1="100" y1="100" x2={pt.axisX} y2={pt.axisY} stroke="#E8DEC9" strokeWidth="1" />
                    ))}
                    <polygon
                      points={radarPoints}
                      fill="rgba(168, 93, 50, 0.24)"
                      stroke="#A85D32"
                      strokeWidth="2.8"
                    />
                    {radarCoords.map((pt, idx) => (
                      <circle key={idx} cx={pt.x} cy={pt.y} r="3.4" fill="#A85D32" stroke="#FAF5EC" strokeWidth="1.2" />
                    ))}
                  </svg>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", justifyContent: "center" }}>
                    {radarEntries.map(([k, v]) => (
                      <span className="coffee-radar-label" key={k}>
                        <strong>{RADAR_LABELS[k] ?? k}</strong>: {v}/100
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              <section className="coffee-golden">
                <h3>Golden Cup 推荐冲煮 / 萃取处方（{activeBean.goldenCup.brewMethod}）</h3>
                <div className="coffee-recipe-matrix">
                  {[
                    ["建议粉量", `${activeBean.goldenCup.doseGrams}g`],
                    ["粉液/粉水比", activeBean.goldenCup.ratioLabel],
                    ["萃取水温", `${activeBean.goldenCup.waterTempCelsius}℃`],
                    ["研磨粒径", activeBean.goldenCup.grindSizeLabel],
                    ["目标总时长", `${activeBean.goldenCup.totalTimeSec}s`],
                    ["目标液量", `${activeBean.goldenCup.yieldMlOrGrams}g/ml`],
                  ].map(([k, v]) => (
                    <div className="coffee-param-box" key={k}>
                      <small>{k}</small>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
                <ol>
                  {activeBean.goldenCup.pourStages.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ol>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
                  <button type="button" className="coffee-primary" onClick={onOpenEspressoCraft}>
                    前往「冲煮吧台 · 手冲与意式萃取」实操计时 →
                  </button>
                  <button type="button" className="coffee-nav-btn" onClick={onOpenBeverages}>
                    前往「咖啡饮品菜单全谱」查看饮品配方 →
                  </button>
                </div>
              </section>

              <div className="coffee-footprint">
                <button
                  type="button"
                  className={fp.isTasted(activeBean.id) ? "on" : ""}
                  onClick={() => fp.toggleTasted(coffeeBeanToFootprint(activeBean, note))}
                >
                  {fp.isTasted(activeBean.id) ? "✓ 已品饮打卡" : "+ 标记喝过"}
                </button>
                <button
                  type="button"
                  className={fp.isWishlisted(activeBean.id) ? "wish" : ""}
                  onClick={() => fp.toggleWishlist(coffeeBeanToFootprint(activeBean, note))}
                >
                  {fp.isWishlisted(activeBean.id) ? "★ 已在心愿单" : "♡ 加入想喝"}
                </button>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onBlur={() => fp.updateNote(activeBean.id, note, coffeeBeanToFootprint(activeBean, note))}
                  placeholder="记录个人杯测手记：干香、湿香、热中冷三段酸甜变化与冲煮参数…"
                />
              </div>
            </article>
          </div>
        </section>
      )}
    </div>
  );
}
