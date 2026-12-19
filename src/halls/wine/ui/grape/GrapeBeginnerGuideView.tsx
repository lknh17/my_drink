import { useState, type CSSProperties } from "react";
import {
  BEGINNER_MYTHS,
  FIRST_BOTTLE_SCENARIOS,
  FIVE_TASTE_PILLARS,
  SWEETNESS_SCALE,
  WINE_BASE_STYLES,
} from "../../content/grapeGuideData";
import type { GrapeSubView, GrapeWineSpecimen } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface GrapeBeginnerGuideViewProps {
  wines: GrapeWineSpecimen[];
  varietalCount: number;
  regionCount: number;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView: (sub: GrapeSubView, section?: string | null) => void;
  onSelectWine: (wineId: string) => void;
}

function quickTasteTag(wine: GrapeWineSpecimen): string {
  const { sweetness, tannin, acidity } = wine.structureBars;
  const sweetText =
    sweetness >= 70 ? "浓甜高酸" : sweetness >= 35 ? "清甜微酸" : "干型不甜";
  const bodyText =
    wine.styleType === "white" || wine.styleType === "sparkling"
      ? acidity >= 85
        ? "脆爽零涩"
        : "圆润零涩"
      : tannin <= 48
        ? "低涩丝滑"
        : tannin <= 75
          ? "柔顺饱满"
          : "单宁坚实";
  return `${sweetText} · ${bodyText}`;
}

export function GrapeBeginnerGuideView({
  wines,
  varietalCount,
  regionCount,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectWine,
}: GrapeBeginnerGuideViewProps) {
  const [activeStyleId, setActiveStyleId] = useState(WINE_BASE_STYLES[0].id);
  const [activeMythId, setActiveMythId] = useState(BEGINNER_MYTHS[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState(FIRST_BOTTLE_SCENARIOS[0].id);

  const activeStyle =
    WINE_BASE_STYLES.find((item) => item.id === activeStyleId) ?? WINE_BASE_STYLES[0];
  const activeMyth =
    BEGINNER_MYTHS.find((item) => item.id === activeMythId) ?? BEGINNER_MYTHS[0];
  const activeScenario =
    FIRST_BOTTLE_SCENARIOS.find((item) => item.id === activeScenarioId) ??
    FIRST_BOTTLE_SCENARIOS[0];

  const scenarioWines = activeScenario.wineIds
    .map((id) => wines.find((w) => w.id === id))
    .filter((w): w is GrapeWineSpecimen => Boolean(w));

  const sections: VolumeSectionItem[] = [
    {
      id: "styles-sugar",
      code: "01",
      label: "五大酒型与干甜残糖",
      hint: "红白起泡甜酒 · 干红辟谣",
      badge: "5 酒型",
      render: () => (
        <div className="grape-stage-stack">
          <div className="grape-guide-intro-strip" aria-label="葡萄酒入门框架导读与快捷跳转">
            <div className="grape-guide-intro-copy">
              <span className="grape-kicker">ZERO TO CELLAR · 红酒不玄学</span>
              <p>
                日常口中的「红酒」其实是整座葡萄酒世界的统称。先分清<strong>五大酒型与干甜残糖</strong>，再沿四卷直达品种阶梯、真实酒标、名庄精读与中餐配酒。
              </p>
            </div>
            <div className="grape-quick-jump-pills" aria-label="四卷快捷入口">
              <button type="button" onClick={() => onNavigateSubView("varietals")}>
                <b>01</b> 品种阶梯 <small>{varietalCount} 葡萄</small>
              </button>
              <button type="button" onClick={() => onNavigateSubView("terroir")}>
                <b>02</b> 酒标解码 <small>{regionCount} 产区</small>
              </button>
              <button type="button" onClick={() => onNavigateSubView("monographs")}>
                <b>03</b> 名庄本纪 <small>{wines.length} 款</small>
              </button>
              <button type="button" onClick={() => onNavigateSubView("sommelier")}>
                <b>04</b> 侍酒配餐 <small>中餐实战</small>
              </button>
            </div>
          </div>

          <section className="grape-guide-section" aria-label="五大基础酒型与干甜残糖标尺">
            <header className="grape-section-head">
              <div>
                <span className="grape-kicker">STEP 01 · FIVE STYLES &amp; SWEETNESS RULER</span>
                <h3>先分清五大基础酒型，再彻底搞懂什么是「干红 / 干白」</h3>
              </div>
              <p>点击任一酒型，看清颜色和口感究竟是怎么酿出来的。</p>
            </header>

            <div className="grape-style-tabs" role="tablist" aria-label="五大基础葡萄酒类型">
              {WINE_BASE_STYLES.map((style) => {
                const active = style.id === activeStyle.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={active ? "on" : ""}
                    onClick={() => setActiveStyleId(style.id)}
                  >
                    <span
                      className="grape-swatch-dot"
                      style={{
                        background: `radial-gradient(circle at 35% 32%, ${style.rimHex}, ${style.swatchHex})`,
                      }}
                      aria-hidden="true"
                    />
                    <strong>{style.name}</strong>
                    <small>{style.englishName}</small>
                  </button>
                );
              })}
            </div>

            <article className="grape-style-detail">
              <div className="grape-style-visual">
                <div
                  className="grape-style-orb"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, ${activeStyle.rimHex} 0%, ${activeStyle.swatchHex} 66%, color-mix(in srgb, ${activeStyle.swatchHex} 70%, #1d0c10) 100%)`,
                  }}
                />
                <span className="grape-temp-pill">最佳侍饮 · {activeStyle.servingTemp}</span>
              </div>
              <div className="grape-style-body">
                <small>{activeStyle.englishName}</small>
                <h4>{activeStyle.name}</h4>
                <dl>
                  <div>
                    <dt>怎么酿出来的</dt>
                    <dd>{activeStyle.craftSecret}</dd>
                  </div>
                  <div>
                    <dt>喝起来像什么</dt>
                    <dd>{activeStyle.tasteProfile}</dd>
                  </div>
                </dl>
                <div className="grape-starter-tags">
                  <span>新手必认关键词：</span>
                  {activeStyle.starterKeywords.map((kw) => (
                    <em key={kw}>{kw}</em>
                  ))}
                </div>
                {activeStyle.recommendedWineId && (
                  <button
                    type="button"
                    className="grape-inline-link"
                    onClick={() => onSelectWine(activeStyle.recommendedWineId!)}
                  >
                    去名庄本纪看代表酒标 →
                  </button>
                )}
              </div>
            </article>

            <div className="grape-sugar-box">
              <div className="grape-sugar-head">
                <div>
                  <span className="grape-kicker">
                    RESIDUAL SUGAR SCALE · 干 / 半干 / 半甜 / 甜 残糖标尺
                  </span>
                  <h4>一图看懂葡萄酒的甜度分级</h4>
                </div>
                <div className="grape-dry-callout" role="note">
                  <strong>核心辟谣：</strong>
                  「干红」不是喝起来让人“口干”，而是发酵时酵母把葡萄汁里的糖几乎全部转化成了酒精（残糖 ≤ 4g/L），所以
                  <strong>喝起来不甜</strong>！
                </div>
              </div>

              <div className="grape-sugar-track" aria-hidden="true">
                <span style={{ background: "#7B1E32" }} />
                <span style={{ background: "#9E4D36" }} />
                <span style={{ background: "#B5792B" }} />
                <span style={{ background: "#C78B27" }} />
              </div>

              <div className="grape-sugar-grid">
                {SWEETNESS_SCALE.map((step) => (
                  <article key={step.id} style={{ "--tone": step.toneHex } as CSSProperties}>
                    <header>
                      <strong>{step.label}</strong>
                      <small>{step.englishLabel}</small>
                    </header>
                    <span className="grape-sugar-metaphor">{step.everydayMetaphor}</span>
                    <p>{step.tasteNote}</p>
                    <footer>
                      {step.examples.map((ex) => (
                        <span key={ex}>{ex}</span>
                      ))}
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      id: "palate",
      code: "02",
      label: "五维味觉骨架译码",
      hint: "单宁 · 酸度 · 酒体 · 甜度 · 桶香",
      badge: "5 维",
      render: () => (
        <section className="grape-guide-section" aria-label="五维味觉骨架白话译码器">
          <header className="grape-section-head">
            <div>
              <span className="grape-kicker">STEP 02 · FIVE-AXIS PALATE DECODER</span>
              <h3>读懂一杯葡萄酒的「五维味觉骨架」白话译码器</h3>
            </div>
            <p>酒评里常说的专业词，全都能翻译成你每天吃喝过的日常体感。</p>
          </header>

          <div className="grape-pillars-grid">
            {FIVE_TASTE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="grape-pillar-card"
                style={{ "--pillar": pillar.accentHex } as CSSProperties}
              >
                <header>
                  <span className="grape-pillar-no">{pillar.no}</span>
                  <div>
                    <h4>{pillar.name}</h4>
                    <small>{pillar.englishName}</small>
                  </div>
                </header>
                <p className="grape-pillar-metaphor">{pillar.metaphor}</p>
                <dl>
                  <div>
                    <dt>从哪儿来</dt>
                    <dd>{pillar.originSource}</dd>
                  </div>
                  <div>
                    <dt>别搞混了</dt>
                    <dd>{pillar.commonConfusion}</dd>
                  </div>
                </dl>
                <div className="grape-pillar-tip">
                  <b>实操口诀：</b>
                  {pillar.quickTip}
                </div>
              </article>
            ))}
          </div>
        </section>
      ),
    },
    {
      id: "myths",
      code: "03",
      label: "买酒与喝红酒 5 大误区",
      hint: "避开常见流言与货架陷阱",
      badge: "5 避坑",
      render: () => (
        <section className="grape-guide-section" aria-label="新手买酒与喝红酒五大误区避坑卡">
          <header className="grape-section-head">
            <div>
              <span className="grape-kicker">STEP 03 · MYTH BUSTER &amp; BUYING GUARDRAILS</span>
              <h3>新手买酒与喝红酒 5 大误区避坑卡</h3>
            </div>
            <p>避开这五条最常见的餐桌流言与货架陷阱，第一瓶就喝得明明白白。</p>
          </header>

          <div className="grape-myths-shell">
            <nav className="grape-myth-tabs" role="tablist" aria-label="五大红酒误区列表">
              {BEGINNER_MYTHS.map((myth) => {
                const active = myth.id === activeMyth.id;
                return (
                  <button
                    key={myth.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={active ? "on" : ""}
                    onClick={() => setActiveMythId(myth.id)}
                  >
                    <div>
                      <small>{myth.no}</small>
                      <em>{myth.verdictBadge}</em>
                    </div>
                    <strong>{myth.mythTitle}</strong>
                  </button>
                );
              })}
            </nav>

            <article className="grape-myth-panel">
              <div className="grape-myth-panel-head">
                <span>{activeMyth.no}</span>
                <em>{activeMyth.verdictBadge}</em>
              </div>
              <h4>{activeMyth.mythTitle}</h4>
              <p className="grape-myth-truth">
                <strong>一句话真相：</strong>
                {activeMyth.shortTruth}
              </p>
              <p className="grape-myth-body">{activeMyth.explanation}</p>
              <div className="grape-myth-action">
                <b>照这样做最稳：</b>
                <span>{activeMyth.actionableTip}</span>
              </div>
            </article>
          </div>
        </section>
      ),
    },
    {
      id: "concierge",
      code: "04",
      label: "按场景挑第一瓶速配",
      hint: "按口味与场合快速匹配",
      badge: "速配台",
      render: () => (
        <section
          className="grape-guide-section grape-concierge-box"
          aria-label="按口味与场景挑第一瓶速配台"
        >
          <header className="grape-section-head">
            <div>
              <span className="grape-kicker">STEP 04 · FIRST BOTTLE CONCIERGE</span>
              <h3>按口味与场景挑第一瓶 · 速配台</h3>
            </div>
            <p>{activeScenario.subtitle}</p>
          </header>

          <div className="grape-scenario-pills" role="tablist" aria-label="挑酒场景选择">
            {FIRST_BOTTLE_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={sc.id === activeScenario.id}
                className={sc.id === activeScenario.id ? "on" : ""}
                onClick={() => setActiveScenarioId(sc.id)}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <p className="grape-scenario-why">{activeScenario.whyThisFits}</p>

          <div className="grape-scenario-grid">
            {scenarioWines.map((wine) => (
              <article key={wine.id} className="grape-pick-card">
                <div className="grape-pick-top">
                  <span
                    className="grape-swatch-dot"
                    style={{ background: wine.liquorColorHex }}
                    aria-hidden="true"
                  />
                  <small>
                    {wine.country} · {wine.classificationBadge ?? wine.originAppellation}
                  </small>
                </div>
                <h4>{wine.title}</h4>
                <span className="grape-pick-tag">{quickTasteTag(wine)}</span>
                <p>{wine.tagline}</p>
                <div className="grape-pick-meta">
                  <span>适饮温度：{wine.sommelierService.tempCelsius}</span>
                  <span>
                    搭配：
                    {(wine.chineseFoodPairings ?? wine.sommelierService.pairings)
                      .slice(0, 2)
                      .join(" / ")}
                  </span>
                </div>
                <button
                  type="button"
                  className="grape-inline-link"
                  onClick={() => onSelectWine(wine.id)}
                >
                  打开精读档案 →
                </button>
              </article>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="grape-volume grape-guide-volume">
      <VolumeSectionStage
        volumeCode="总览"
        kicker="ZERO TO CELLAR · 葡萄酒零基础总览"
        title="葡萄酒入门总览"
        summary="拆分为四节逐步建立红酒框架：酒型残糖、五维口感、五大误区与第一瓶速配。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        nextVolume={{
          label: "01 · 品种阶梯",
          onNavigate: () => onNavigateSubView("varietals"),
        }}
        accentHex="#7B1E32"
        testId="grape-beginner-guide-view"
      />
    </div>
  );
}
