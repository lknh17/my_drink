import { useMemo, useState } from "react";
import type { CoffeeCompendiumBundle, CoffeeSubView } from "../types";

export interface CoffeeCafeLobbyViewProps {
  bundle: CoffeeCompendiumBundle;
  onNavigateSubView: (sub: CoffeeSubView) => void;
  onOpenDrink: (drinkId: string) => void;
  onOpenBean: (beanId: string) => void;
  onOpenBrand: (brandId: string) => void;
}

type MoodId = "floral-fruity" | "rich-nutty" | "velvet-milk" | "home-brew";

interface JourneyStep {
  no: string;
  title: string;
  weightLabel: string;
  desc: string;
  targetSub: CoffeeSubView;
  ctaLabel: string;
}

interface MoodTab {
  id: MoodId;
  label: string;
  hint: string;
}

interface MoodRecommendationCard {
  key: string;
  colorHex: string;
  badge: string;
  title: string;
  meta: string;
  reason: string;
  ctaLabel: string;
  onOpen: () => void;
}

interface ChapterGuideCard {
  code: string;
  sub: CoffeeSubView;
  title: string;
  questionHook: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    no: "01",
    title: "树种与品种",
    weightLabel: "基因上限 30%",
    desc: "阿拉比卡花果酸甜、罗布斯塔浓醇油脂；瑰夏、波旁、铁皮卡奠定风味底色。",
    targetSub: "beans-origins",
    ctaLabel: "看品种图谱 →",
  },
  {
    no: "02",
    title: "高海拔风土",
    weightLabel: "产区骨架 25%",
    desc: "非洲花果柑橘、中南美焦糖坚果、海岛雪松黑巧、云南话梅茶韵。",
    targetSub: "beans-origins",
    ctaLabel: "看风土产区 →",
  },
  {
    no: "03",
    title: "后制与烘焙",
    weightLabel: "转化定调 25%+20%",
    desc: "水洗清透、日晒熟果、厌氧酒香；浅烘留果酸，中深烘出焦糖黑巧。",
    targetSub: "beans-origins",
    ctaLabel: "看处理与烘焙 →",
  },
  {
    no: "04",
    title: "萃取与冲煮",
    weightLabel: "把风味请进杯",
    desc: "手冲/冷萃喝清透产区，9 Bar 意式浓缩与丝绒奶泡呈现浓醇张力。",
    targetSub: "espresso-craft",
    ctaLabel: "进冲煮吧台 →",
  },
  {
    no: "05",
    title: "菜单与咖啡馆",
    weightLabel: "落到日常一杯",
    desc: "分清美式/长黑/拿铁/澳白/Dirty，认清连锁与精品品牌怎么点、怎么买豆。",
    targetSub: "beverages",
    ctaLabel: "翻饮品菜单 →",
  },
];

const MOOD_TABS: MoodTab[] = [
  {
    id: "floral-fruity",
    label: "偏爱清爽花果茶感",
    hint: "高海拔浅烘手冲，茉莉白花、柑橘酸甜与澄澈茶韵",
  },
  {
    id: "rich-nutty",
    label: "偏爱黑巧坚果浓醇",
    hint: "中深烘厚实油脂，烤榛果、可可醇度与干净焦糖回甘",
  },
  {
    id: "velvet-milk",
    label: "想喝顺滑高甜奶咖",
    hint: "浓缩遇上绵密丝绒鲜奶或冰博克，圆润甜感零负担",
  },
  {
    id: "home-brew",
    label: "想在家轻松冲一杯",
    hint: "高容错口粮豆、口碑烘焙商与傻瓜式分段手冲计时台",
  },
];

export function CoffeeCafeLobbyView({
  bundle,
  onNavigateSubView,
  onOpenDrink,
  onOpenBean,
  onOpenBrand,
}: CoffeeCafeLobbyViewProps) {
  const [activeMood, setActiveMood] = useState<MoodId>("floral-fruity");

  const activeMoodMeta = MOOD_TABS.find((m) => m.id === activeMood) ?? MOOD_TABS[0];

  const moodCards = useMemo<MoodRecommendationCard[]>(() => {
    const findDrink = (id: string, fallbackIndex = 0) =>
      bundle.beverages.find((d) => d.id === id) ?? bundle.beverages[fallbackIndex] ?? bundle.beverages[0];

    const findBean = (id: string, fallbackIndex = 0) =>
      bundle.beans.find((b) => b.id === id) ?? bundle.beans[fallbackIndex] ?? bundle.beans[0];

    const findBrand = (id: string, fallbackIndex = 0) =>
      bundle.brands.find((b) => b.id === id) ?? bundle.brands[fallbackIndex] ?? bundle.brands[0];

    const makeDrinkCard = (id: string, badge: string, fallbackIndex = 0): MoodRecommendationCard | null => {
      const d = findDrink(id, fallbackIndex);
      if (!d) return null;
      return {
        key: `drink-${d.id}`,
        colorHex: d.layers[0]?.colorHex ?? "#A85D32",
        badge,
        title: d.title,
        meta: `${d.totalVolumeMl}ml · ${d.servingTemp}`,
        reason: d.tagline,
        ctaLabel: "查看杯中分层配方 →",
        onOpen: () => onOpenDrink(d.id),
      };
    };

    const makeBeanCard = (id: string, badge: string, fallbackIndex = 0): MoodRecommendationCard | null => {
      const b = findBean(id, fallbackIndex);
      if (!b) return null;
      return {
        key: `bean-${b.id}`,
        colorHex: b.cremaOrLiquorHex || "#B86B35",
        badge,
        title: b.title,
        meta: `${b.originLabel} · ${b.roastLabel.split(" · ")[0]}`,
        reason: `${b.tagline} 风味指向：${b.flavorNotes.slice(0, 3).join("、")}。`,
        ctaLabel: "展开豆袋与手冲参数 →",
        onOpen: () => onOpenBean(b.id),
      };
    };

    const makeBrandCard = (id: string, badge: string, fallbackIndex = 0): MoodRecommendationCard | null => {
      const br = findBrand(id, fallbackIndex);
      if (!br) return null;
      return {
        key: `brand-${br.id}`,
        colorHex: br.accentHex || "#8C4A27",
        badge,
        title: br.name,
        meta: `${br.originCityAndCountry} · ${br.signatureItems.length} 款招牌推荐`,
        reason: br.corePositioning,
        ctaLabel: "查看门店点单与买豆指南 →",
        onOpen: () => onOpenBrand(br.id),
      };
    };

    const cards: Array<MoodRecommendationCard | null> =
      activeMood === "floral-fruity"
        ? [
            makeDrinkCard("drink-pourover-filter", "单品手冲 · 澄澈茶感", 15),
            makeBeanCard("coffee-panama-gesha-washed", "顶级花果标杆豆", 0),
            makeBeanCard("coffee-yirgacheffe-konga-washed", "东非茉莉柑橘水洗", 2),
          ]
        : activeMood === "rich-nutty"
          ? [
              makeDrinkCard("drink-espresso", "高压浓缩 · 黄金油脂", 0),
              makeDrinkCard("drink-long-black", "澳式长黑 · 保留脂香", 3),
              makeBeanCard("coffee-brazil-rainha-yellow-bourbon", "经典坚果黑巧豆", 8),
            ]
          : activeMood === "velvet-milk"
            ? [
                makeDrinkCard("drink-flat-white", "精品澳白 · 浓醇丝绒", 7),
                makeDrinkCard("drink-dirty", "冰博克 Dirty · 冷热爆甜", 12),
                makeDrinkCard("drink-coconut-latte", "生椰拿铁 · 清爽植基", 14),
              ]
            : [
                makeBrandCard("brand-beamtimer-mingqian", "居家精品烘豆代表", 13),
                makeBeanCard("coffee-yunnan-baoshan-typica", "云南高性价比口粮豆", 3),
                {
                  key: "brew-workbench-shortcut",
                  colorHex: "#A85D32",
                  badge: "居家冲煮计时台",
                  title: "V60 手冲 · 摩卡壶 · 冷萃实战计时",
                  meta: `${bundle.brewMethods.length} 种居家器具 · 自动换算粉水比`,
                  reason:
                    "输入咖啡豆克重即刻给出注水克数、水温与分段秒表节奏，哪怕第一次手冲也能轻松冲出甘甜明亮的一杯。",
                  ctaLabel: "直接打开手冲计时台 →",
                  onOpen: () => onNavigateSubView("espresso-craft"),
                },
              ];

    return cards.filter((c): c is MoodRecommendationCard => c !== null);
  }, [activeMood, bundle, onNavigateSubView, onOpenBean, onOpenBrand, onOpenDrink]);

  const chapterGuides: ChapterGuideCard[] = [
    {
      code: "01",
      sub: "beverages",
      title: "饮品菜单",
      questionHook: "咖啡厅点单不迷路",
      summary: `${bundle.beverages.length} 款纸质菜单总览 · 易混饮品三秒辨析 · 杯中液态分层解剖`,
      highlights: ["美式 vs 澳式长黑", "拿铁 / 澳白 / 卡布辨析", "Dirty 与中式特调"],
      ctaLabel: "翻开饮品菜单 →",
    },
    {
      code: "02",
      sub: "beans-origins",
      title: "豆种与风土",
      questionHook: "看懂豆袋选对豆",
      summary: `风味四要素与十大品种 · 处理法与五阶烘焙 · 全球与中国地图 · ${bundle.beans.length} 款代表豆`,
      highlights: ["三大树种与十大品种", "水洗 / 日晒 / 蜜 / 厌氧", `${bundle.origins.length} 大全球与云南产区`],
      ctaLabel: "走进豆种与风土 →",
    },
    {
      code: "03",
      sub: "espresso-craft",
      title: "冲煮吧台",
      questionHook: "居家手冲与意式全通",
      summary: `V60 / 摩卡壶 / 冷萃计时台 · 意式 7 步 SOP · 调磨排错诊所 · 咖啡机与磨豆机`,
      highlights: [`${bundle.brewMethods.length} 种居家手冲计时`, "意式 7 步 SOP 与排错", `${bundle.equipment.length} 件核心器具解析`],
      ctaLabel: "进入冲煮吧台 →",
    },
    {
      code: "04",
      sub: "brands",
      title: "品牌与文化",
      questionHook: "门店必点与买豆指南",
      summary: `四大品牌阵营速选 · ${bundle.brands.length} 大品牌招牌饮品/当家豆 · 三次浪潮与咖啡之城`,
      highlights: ["连锁与精品门店怎么点", "国内外烘豆商买豆指南", "三次浪潮与世界咖啡之城"],
      ctaLabel: "逛遍中外品牌 →",
    },
  ];

  return (
    <div className="coffee-volume" data-testid="coffee-lobby-view">
      {/* Section 1: 暖木吧台进店首屏 */}
      <section className="coffee-lobby-hero" aria-label="暖木吧台进店首屏">
        <div className="coffee-lobby-hero-copy">
          <span className="coffee-sec-kicker">KADIAN CAFÉ · 暖木精品咖啡馆</span>
          <h1>推门而入，从一杯咖啡读懂整座风土吧台</h1>
          <p>
            不必被专业术语劝退——从「看懂点单菜单」出发，再溯源「豆种风土与烘焙」、动手「手冲与意式冲煮」，最后逛遍「中外咖啡品牌」。
          </p>
          <div
            className="coffee-lobby-actions"
            style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.15rem" }}
          >
            <button
              type="button"
              className="coffee-primary"
              data-testid="lobby-cta-beverages"
              onClick={() => onNavigateSubView("beverages")}
            >
              先翻今日饮品菜单 →
            </button>
            <button
              type="button"
              className="coffee-nav-btn"
              data-testid="lobby-cta-beans"
              onClick={() => onNavigateSubView("beans-origins")}
            >
              从看懂一颗豆开始 →
            </button>
          </div>
        </div>

        <aside className="coffee-lobby-hero-card" aria-label="今日吧台馆藏一览">
          <span className="coffee-sec-kicker">TODAY&apos;S BAR MENU · 馆藏导览牌</span>
          <h3>今日吧台馆藏一览</h3>
          <ul>
            <li>
              <strong>{bundle.beverages.length} 款饮品分层菜单</strong>
              <span>纯黑浓缩 · 丝绒奶咖 · 冷热特调</span>
            </li>
            <li>
              <strong>
                {bundle.origins.length} 大全球与中国产区 · {bundle.beans.length} 支代表豆
              </strong>
              <span>花果东非 · 坚果拉美 · 云南风土</span>
            </li>
            <li>
              <strong>
                {bundle.brewMethods.length} 种居家手冲 + 意式 7 步 SOP · {bundle.equipment.length} 件器具
              </strong>
              <span>分段计时台 · 刀盘与咖啡机图谱</span>
            </li>
            <li>
              <strong>{bundle.brands.length} 大中外咖啡品牌与招牌款</strong>
              <span>门店必点菜单 · 居家买豆攻略</span>
            </li>
          </ul>
        </aside>
      </section>

      {/* Section 2: 五步建立咖啡认知主线 */}
      <section aria-label="五步建立咖啡认知主线">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">FROM SEED TO CUP · 五步建立咖啡认知主线</span>
            <h2>决定杯中风味的五个关键环节</h2>
          </div>
          <span className="coffee-sec-sub">
            按因果顺序理解：为什么同是黑咖啡，有的像茉莉花茶，有的像黑巧克力？
          </span>
        </div>

        <div className="coffee-journey-strip">
          {JOURNEY_STEPS.map((step) => (
            <button
              key={step.no}
              type="button"
              className="coffee-journey-step"
              style={{ textAlign: "left" }}
              onClick={() => onNavigateSubView(step.targetSub)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                  width: "100%",
                }}
              >
                <span className="coffee-vol-code">{step.no}</span>
                <small>{step.weightLabel}</small>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="coffee-link">{step.ctaLabel}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: 此刻想喝哪一杯？口味偏好速配吧台 */}
      <section className="coffee-mood-bar" aria-label="口味偏好速配吧台">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">BARISTA CONCIERGE · 此刻想喝哪一杯？</span>
            <h2>按你此刻的口味心情，三秒找到对的那一杯</h2>
          </div>
          <span className="coffee-sec-sub">{activeMoodMeta.hint}</span>
        </div>

        <div className="coffee-mood-pills" role="tablist" aria-label="口味偏好选择">
          {MOOD_TABS.map((mood) => (
            <button
              key={mood.id}
              type="button"
              role="tab"
              aria-selected={activeMood === mood.id}
              className={activeMood === mood.id ? "active" : ""}
              data-testid={`lobby-mood-${mood.id}`}
              onClick={() => setActiveMood(mood.id)}
            >
              {mood.label}
            </button>
          ))}
        </div>

        <div className="coffee-mood-grid coffee-species-grid">
          {moodCards.map((card) => (
            <article key={card.key} className="coffee-mood-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.55rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <span
                    className="zw-liquor-ring"
                    style={{ background: card.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="coffee-sec-kicker" style={{ margin: 0 }}>
                    {card.badge}
                  </span>
                </div>
              </div>

              <h3>{card.title}</h3>
              <small>{card.meta}</small>
              <p>{card.reason}</p>

              <button
                type="button"
                className="coffee-link"
                style={{ marginTop: "auto" }}
                onClick={card.onOpen}
              >
                {card.ctaLabel}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: 四大篇章清晰导览 */}
      <section aria-label="四大篇章清晰导览">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">FOUR CHAPTERS · 四大篇章导览</span>
            <h2>这一章能帮你解决什么问题？</h2>
          </div>
          <span className="coffee-sec-sub">可按顺序系统通读，也可直奔当下最想搞懂的那一卷</span>
        </div>

        <div className="coffee-chapter-grid">
          {chapterGuides.map((chapter) => (
            <button
              key={chapter.sub}
              type="button"
              className="coffee-chapter-card"
              style={{ textAlign: "left" }}
              data-testid={`lobby-chapter-${chapter.sub}`}
              onClick={() => onNavigateSubView(chapter.sub)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.6rem",
                  width: "100%",
                }}
              >
                <span className="coffee-vol-code">{chapter.code}</span>
                <small>{chapter.questionHook}</small>
              </div>

              <h3>
                {chapter.code} {chapter.title}
              </h3>
              <p>{chapter.summary}</p>

              <div className="coffee-tags">
                {chapter.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <span className="coffee-link" style={{ marginTop: "auto" }}>
                {chapter.ctaLabel}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
