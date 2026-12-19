import { useState, type CSSProperties } from "react";
import {
  BEGINNER_MYTHS,
  FIRST_BOTTLE_SCENARIOS,
  FIVE_TASTE_PILLARS,
  SWEETNESS_SCALE,
  WINE_BASE_STYLES,
} from "../../content/grapeGuideData";
import type { GrapeSubView, GrapeWineSpecimen } from "../../types";

export interface GrapeBeginnerGuideViewProps {
  wines: GrapeWineSpecimen[];
  varietalCount: number;
  regionCount: number;
  onNavigateSubView: (sub: GrapeSubView) => void;
  onSelectWine: (wineId: string) => void;
}

const FOUR_CHAPTER_GUIDES: Array<{
  code: string;
  sub: GrapeSubView;
  title: string;
  hook: string;
  summary: string;
  highlights: string[];
  cta: string;
}> = [
  {
    code: "01",
    sub: "varietals",
    title: "品种阶梯",
    hook: "从轻到浓认 12 葡萄",
    summary: "先看一维「从轻盈到浓郁」品种阶梯，再对照二维单宁/酸度矩阵，一分钟摸清哪种葡萄顺口、哪种更有骨感。",
    highlights: ["红葡萄 7 阶 · 白葡萄 5 阶", "涩感与酸度白话评级", "无馆藏品种附日常买瓶指南"],
    cta: "进入品种阶梯 →",
  },
  {
    code: "02",
    sub: "terroir",
    title: "产区与酒标",
    hook: "旧新世界 · 酒标解码",
    summary: "交互式拆解旧世界与新世界真实酒标每一行字，再巡礼南北纬 30°–50° 黄金酒带与中国四大精品风土区。",
    highlights: ["交互式波尔多 / 纳帕酒标解码", "旧世界地名 vs 新世界品种", "宁夏 · 云南 · 蓬莱 · 新疆"],
    cta: "解码产区与酒标 →",
  },
  {
    code: "03",
    sub: "monographs",
    title: "名庄本纪",
    hook: "32 款酒标白话精读",
    summary: "按新手友好度、产区、酒型与品种筛选 32 款世界与中国坐标酒标，每支配备「三秒白话译码」与中餐配伍。",
    highlights: ["新手友好 / 经典 / 进阶筛选", "三秒读懂干甜、涩感与醒酒", "支持喝过/想喝酒账笔记"],
    cta: "翻开名庄本纪 →",
  },
  {
    code: "04",
    sub: "sommelier",
    title: "酿造与侍酒",
    hook: "开瓶醒酒 · 中餐配酒",
    summary: "红白起泡甜酒工艺分流、橡木桶与六大水晶杯流体力学，加赠温度醒酒速查与川粤烤鸭火锅 6 大中餐配酒表。",
    highlights: ["6 条工艺路径 + 橡木/杯型实验室", "四档温度与 3–5 天开瓶保存法", "中餐 6 大场景实战配酒表"],
    cta: "掌握侍酒与配餐 →",
  },
];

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

  return (
    <div className="grape-volume grape-guide-volume" data-testid="grape-beginner-guide-view">
      {/* Section 1: Hero + 馆藏导览牌 */}
      <section className="grape-guide-hero" aria-label="葡萄酒馆零基础总览">
        <div className="grape-guide-hero-copy">
          <span className="grape-kicker">ZERO TO CELLAR · 葡萄酒零基础总览</span>
          <h2>红酒不玄学：先搞懂五种酒型、五维口感与酒标逻辑</h2>
          <p>
            日常口中常说的「红酒」，其实是整座「葡萄酒」世界的统称。真正读懂它不必死记法语名词，只需要按顺序走通四步：先分清
            <strong>酒型与干甜</strong>，再从轻到浓认清<strong>核心葡萄品种</strong>，接着看懂
            <strong>产区与酒标</strong>，最后用对<strong>温度、醒酒和中餐搭配</strong>。
          </p>
          <div className="grape-hero-actions">
            <button
              type="button"
              className="grape-btn-primary"
              onClick={() => onNavigateSubView("varietals")}
            >
              从轻到浓认 12 种葡萄 →
            </button>
            <button
              type="button"
              className="grape-btn-ghost"
              onClick={() => onNavigateSubView("monographs")}
            >
              直接翻 32 款名庄白话精读 →
            </button>
          </div>
          <div className="grape-step-pills" aria-label="四步学习路径">
            <span>① 酒型与干甜</span>
            <span>② 12 品种阶梯</span>
            <span>③ 产区与酒标解码</span>
            <span>④ 温度醒酒配中餐</span>
          </div>
        </div>

        <aside className="grape-hero-ledger" aria-label="五卷馆藏导览牌">
          <span className="grape-kicker">ESTATE GUIDE · 馆藏五卷一览</span>
          <h3>一座为新手也能轻松逛懂的庄园酒窖</h3>
          <ul>
            <li>
              <b>总览</b>
              <div>
                <strong>入门总览 · 框架与避坑速配</strong>
                <span>5 种酒型 · 残糖标尺 · 5 维口感 · 5 大误区</span>
              </div>
            </li>
            <li>
              <b>01</b>
              <div>
                <strong>品种阶梯 · {varietalCount} 种贵族葡萄</strong>
                <span>从轻盈到浓郁一维阶梯 + 单宁/酸度二维图</span>
              </div>
            </li>
            <li>
              <b>02</b>
              <div>
                <strong>产区与酒标 · {regionCount} 座风土坐标</strong>
                <span>波尔多/纳帕交互式酒标解码 + 中国四大产区</span>
              </div>
            </li>
            <li>
              <b>03</b>
              <div>
                <strong>名庄本纪 · {wines.length} 款酒标白话精读</strong>
                <span>按新手难度筛选 · 三秒口感译码 · 中餐配伍</span>
              </div>
            </li>
            <li>
              <b>04</b>
              <div>
                <strong>酿造与侍酒 · 温度醒酒与餐桌实战</strong>
                <span>6 步工艺分流 · 橡木杯型柜 · 中餐 6 景配酒</span>
              </div>
            </li>
          </ul>
        </aside>
      </section>

      {/* Section 2: 五大基础酒型 + 干/甜残糖标尺 */}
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

        {/* Residual Sugar Ruler */}
        <div className="grape-sugar-box">
          <div className="grape-sugar-head">
            <div>
              <span className="grape-kicker">RESIDUAL SUGAR SCALE · 干 / 半干 / 半甜 / 甜 残糖标尺</span>
              <h4>一图看懂葡萄酒的甜度分级</h4>
            </div>
            <div className="grape-dry-callout" role="note">
              <strong>核心辟谣：</strong>「干红」不是喝起来让人“口干”，而是发酵时酵母把葡萄汁里的糖几乎全部转化成了酒精（残糖 ≤ 4g/L），所以<strong>喝起来不甜</strong>！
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

      {/* Section 3: 五维味觉骨架白话译码器 */}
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

      {/* Section 4: 新手买酒与喝红酒 5 大误区避坑卡 */}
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

      {/* Section 5: 按口味与场景挑第一瓶 速配台 */}
      <section className="grape-guide-section grape-concierge-box" aria-label="按口味与场景挑第一瓶速配台">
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
                <span>搭配：{(wine.chineseFoodPairings ?? wine.sommelierService.pairings).slice(0, 2).join(" / ")}</span>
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

      {/* Section 6: 四大进阶分卷导览卡 */}
      <section className="grape-guide-section" aria-label="四大进阶分卷导览">
        <header className="grape-section-head">
          <div>
            <span className="grape-kicker">FOUR VOLUMES ROADMAP · 四大进阶分卷导览</span>
            <h3>框架已搭好，下一步你想先推开哪一卷？</h3>
          </div>
          <p>按 01 → 04 顺序通读最成体系，也可直奔最关心的专题。</p>
        </header>

        <div className="grape-roadmap-grid">
          {FOUR_CHAPTER_GUIDES.map((ch) => (
            <button
              key={ch.sub}
              type="button"
              className="grape-roadmap-card"
              onClick={() => onNavigateSubView(ch.sub)}
            >
              <div className="grape-roadmap-top">
                <b>{ch.code}</b>
                <small>{ch.hook}</small>
              </div>
              <h4>
                {ch.code} · {ch.title}
              </h4>
              <p>{ch.summary}</p>
              <div className="grape-roadmap-tags">
                {ch.highlights.map((hl) => (
                  <span key={hl}>{hl}</span>
                ))}
              </div>
              <span className="grape-inline-link">{ch.cta}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
