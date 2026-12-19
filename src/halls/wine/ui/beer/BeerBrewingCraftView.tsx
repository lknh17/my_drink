import { useState, type CSSProperties } from "react";
import { CraftStepDeck, type CraftStepItem } from "../../../../core/CraftStepDeck";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  BEER_FOUR_INGREDIENTS,
  BEER_POURING_STEPS,
  type BeerIngredientSwitch,
} from "../../content/beerGuideData";
import type { BeerGlassId, BeerSubView, WineCompendiumBundle } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";
import { BeerGlassIllustration } from "./BeerGlassIllustration";

interface Props {
  bundle: WineCompendiumBundle;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: BeerSubView, section?: string | null) => void;
}

const STEPS: CraftStepItem[] = [
  {
    stepNo: 1,
    id: "malt",
    title: "制麦焙烤色度演变",
    subtitle: "从稻草金到帝国黑",
    plainAction: "让大麦发芽唤醒酶，再用不同火力焙干或烘烤。",
    scienceNote: "萌发制造淀粉酶；升温触发美拉德反应与焦糖化，颜色逐级加深。",
    flavorImpact: "浅焙像饼干蜂蜜，深焙走向咖啡、可可与焦香。",
    keyMetrics: ["萌发 3–5 天", "焙燥 45–85℃", "特种麦芽最高 220℃"],
    diagramKind: "beer-hot-cold-brewing",
    photoUrl: assetUrl("/photos/craft-beer-step1.jpg"),
  },
  {
    stepNo: 2,
    id: "mash",
    title: "糖化酶解麦汁过滤",
    subtitle: "把淀粉剪成可发酵糖",
    plainAction: "把粉碎麦芽与热水混合，分段保温后过滤出清亮麦汁。",
    scienceNote: "α/β 淀粉酶像剪刀，把长链淀粉切成麦芽糖与糊精。",
    flavorImpact: "低温糖化更干爽，高温糖化留下更多饱满甜润酒体。",
    keyMetrics: ["62–72℃", "pH 5.2–5.6", "约 60–90 分钟"],
    diagramKind: "beer-hot-cold-brewing",
    photoUrl: assetUrl("/photos/craft-beer-step2.jpg"),
  },
  {
    stepNo: 3,
    id: "boil",
    title: "铜釜煮沸热端异构化苦花",
    subtitle: "热端制造稳定苦味",
    plainAction: "麦汁滚沸时分批投入苦花、风味花和香气花。",
    scienceNote: "酒花 α-酸受热异构化变得可溶，同时蛋白凝固、杂菌被杀灭。",
    flavorImpact: "投得早偏苦，投得晚保留柑橘、草本与松针香。",
    keyMetrics: ["100℃", "60–90 分钟", "苦花早投"],
    diagramKind: "beer-hot-cold-brewing",
    photoUrl: assetUrl("/photos/craft-beer-step3.jpg"),
  },
  {
    stepNo: 4,
    id: "ferment",
    title: "锥形罐控温发酵与冷端 Dry-Hopping 锁果香",
    subtitle: "酵母造酒，冷投留香",
    plainAction: "迅速冷却麦汁、接种酵母；主酵后在冷端投入芳香酒花。",
    scienceNote: "酵母把糖变成酒精与 CO₂；低温干投减少挥发油受热损失。",
    flavorImpact: "温度决定果酯与洁净度，干投决定芒果、柑橘和松脂顶香。",
    keyMetrics: ["拉格 7–13℃", "艾尔 16–24℃", "干投 2–5 天"],
    diagramKind: "beer-hot-cold-brewing",
    photoUrl: assetUrl("/photos/craft-beer-step4.jpg"),
  },
  {
    stepNo: 5,
    id: "mature",
    title: "熟成碳化与氮气/瓶内二发",
    subtitle: "决定泡沫与入口触感",
    plainAction: "冷贮澄清，再选择强制充 CO₂、氮气打酒或瓶内加糖二发。",
    scienceNote: "低温让蛋白与酵母沉降；溶解气体形成不同大小和速度的气泡。",
    flavorImpact: "CO₂ 脆爽，氮气绵密，瓶内二发则带细泡与继续陈化能力。",
    keyMetrics: ["冷贮 0–4℃", "瓶内二发 1–4 周", "氮气泡更细"],
    diagramKind: "beer-hot-cold-brewing",
    photoUrl: assetUrl("/photos/craft-beer-step5.jpg"),
  },
];

export function BeerBrewingCraftView({
  bundle,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
}: Props) {
  const [activeIngredientId, setActiveIngredientId] =
    useState<BeerIngredientSwitch["id"]>("malt");
  const [glassId, setGlassId] = useState<BeerGlassId>(
    bundle.beerGlassware[0]?.id ?? "pilsner-flute"
  );

  const activeIngredient =
    BEER_FOUR_INGREDIENTS.find((item) => item.id === activeIngredientId) ??
    BEER_FOUR_INGREDIENTS[0];
  const glass =
    bundle.beerGlassware.find((g) => g.id === glassId) ?? bundle.beerGlassware[0];

  const sections: VolumeSectionItem[] = [
    {
      id: "ingredients",
      code: "01",
      label: "四大原料风味开关",
      hint: "水 · 麦芽 · 酒花 · 酵母",
      badge: "4 大开关",
      render: () => (
        <section className="beer-ingredients-panel" aria-label="四大原料风味开关">
          <div className="beer-subsection-head">
            <div>
              <span className="beer-kicker">FOUR FLAVOR DIALS · 四大原料风味开关</span>
              <h3>拧动哪一个原料开关，杯中风味就会怎么变？</h3>
            </div>
            <span className="beer-sec-sub">点击四张原料卡片切换风味拆解</span>
          </div>

          <div className="beer-ingredient-grid" role="tablist" aria-label="啤酒四大原料">
            {BEER_FOUR_INGREDIENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIngredient.id === item.id}
                className={
                  activeIngredient.id === item.id
                    ? "beer-ingredient-card active"
                    : "beer-ingredient-card"
                }
                style={{ "--ing-accent": item.accentHex } as CSSProperties}
                onClick={() => setActiveIngredientId(item.id)}
              >
                <div className="beer-ingredient-card__top">
                  <span className="beer-ingredient-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <small>{item.shareNote}</small>
                </div>
                <h4>{item.name}</h4>
                <em>{item.englishName}</em>
                <p>{item.flavorRole}</p>
              </button>
            ))}
          </div>

          <article
            className="beer-ingredient-detail"
            style={{ "--ing-accent": activeIngredient.accentHex } as CSSProperties}
          >
            <div className="beer-ingredient-detail__cols">
              <div>
                <small>01 · 它是什么</small>
                <h4>
                  {activeIngredient.icon} {activeIngredient.name}（{activeIngredient.englishName}）
                </h4>
                <p>{activeIngredient.whatItIs}</p>
              </div>
              <div>
                <small>02 · 拧动开关会怎样</small>
                <h4>酿酒师如何靠它调出不同风格</h4>
                <p>{activeIngredient.dialEffect}</p>
              </div>
            </div>
            <div className="beer-ingredient-detail__examples">
              <span>典型风味印记：</span>
              {activeIngredient.examples.map((ex) => (
                <b key={ex}>{ex}</b>
              ))}
            </div>
          </article>
        </section>
      ),
    },
    {
      id: "brewing",
      code: "02",
      label: "五步冷热端酿造长卷",
      hint: "设备剖面 × 工坊实拍",
      badge: "5 步",
      render: () => (
        <div className="beer-craft-deck-wrap">
          <CraftStepDeck
            steps={STEPS}
            heading="啤酒五步冷热端科学长卷"
            subheading="一边看设备剖面，一边看真实工坊：从麦粒焙烤、糖化、铜釜热端到锥罐冷端干投。"
            accentHex="#2D6A3E"
          />
        </div>
      ),
    },
    {
      id: "pouring",
      code: "03",
      label: "两指泡沫倒酒指南",
      hint: "三步法 + 特殊风格小抄",
      badge: "实战",
      render: () => (
        <section className="beer-pouring-guide" aria-label="为什么一定要倒出两指泡沫">
          <div className="beer-subsection-head">
            <div>
              <span className="beer-kicker">THE TWO-FINGER FOAM RULE · 实用倒酒指南</span>
              <h3>为什么喝啤酒一定要倒出「两指泡沫」？</h3>
            </div>
            <span className="beer-sec-sub">告别“没泡才划算”的误区，三步喝出酒吧现打质感</span>
          </div>

          <div className="beer-pouring-steps-grid">
            {BEER_POURING_STEPS.map((step) => (
              <article key={step.stepNo} className="beer-pouring-step-card">
                <span className="beer-step-badge">{step.stepNo}</span>
                <h4>{step.title}</h4>
                <p>{step.action}</p>
                <small>💡 {step.whyItMatters}</small>
              </article>
            ))}
          </div>

          <div className="beer-pouring-cheatsheet">
            <span>三种特殊风格的倒酒小抄：</span>
            <div>
              <b>德式小麦啤</b>：剩最后一口摇匀瓶底酵母再倒入
            </div>
            <div>
              <b>健力士氮气黑啤</b>：不要斜倒，垂直冲入静置 90 秒看瀑布
            </div>
            <div>
              <b>修道院 / 帝国世涛</b>：只倒半杯，留出宽口聚香空间
            </div>
          </div>
        </section>
      ),
    },
    {
      id: "glassware",
      code: "04",
      label: "八大杯型流体力学柜",
      hint: "锁泡与聚香对比",
      badge: "8 款杯型",
      render: () =>
        glass ? (
          <section className="glass-cabinet" aria-label="八大啤酒杯型流体力学柜">
            <div className="beer-subsection-head">
              <div>
                <span className="beer-kicker">GLASS FLUID DYNAMICS · 八大经典啤酒杯型柜</span>
                <h3>换一只杯子，泡沫厚度与扑鼻香气立刻不一样</h3>
              </div>
              <span className="beer-sec-sub">点选下方 8 款酒杯对比锁泡与聚香原理</span>
            </div>

            <div className="glass-cabinet__stage">
              <BeerGlassIllustration
                glassware={glass.id}
                srmColorHex="#C46D1B"
                beerName={glass.name}
              />
              <div className="glass-cabinet__info">
                <div className="glass-cabinet__title-row">
                  <h3>{glass.name}</h3>
                  <span className="beer-mono-pill is-copper">{glass.volumeMl} ml</span>
                </div>
                <em className="glass-cabinet__en">{glass.englishName}</em>
                <p>
                  <strong>锁泡力学：</strong>
                  {glass.headRetentionMechanics}
                </p>
                <p>
                  <strong>聚香结构：</strong>
                  {glass.aromaFocusingNote}
                </p>
                <div className="beer-chip-list">
                  {glass.bestForStyles.map((st) => (
                    <span key={st}>{st}</span>
                  ))}
                </div>
              </div>
            </div>

            <nav aria-label="切换酒杯类型">
              {bundle.beerGlassware.map((g) => (
                <button
                  type="button"
                  key={g.id}
                  className={g.id === glass.id ? "on" : ""}
                  onClick={() => setGlassId(g.id)}
                >
                  <BeerGlassIllustration
                    glassware={g.id}
                    srmColorHex="#C46D1B"
                    beerName={g.name}
                  />
                  <b>{g.name}</b>
                </button>
              ))}
            </nav>
          </section>
        ) : null,
    },
  ];

  return (
    <div className="beer-space beer-craft">
      <VolumeSectionStage
        volumeCode="04"
        kicker="VOLUME 04 · 原料开关 · 酿造冷热端 · 倒酒与杯型"
        title="酿造与杯型"
        summary="从四大原料、五步冷热端工艺，走到两指泡沫倒酒法与八大经典酒杯力学。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={
          onNavigateSubView
            ? {
                label: "03 · 32款酒单",
                onNavigate: () => onNavigateSubView("taplist", null),
              }
            : undefined
        }
        accentHex="#2D6A3E"
        testId="beer-craft-view"
      />
    </div>
  );
}
