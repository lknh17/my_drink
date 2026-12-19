import { useMemo, useState } from "react";
import {
  BEER_CHAPTER_GUIDES,
  BEER_JOURNEY_STEPS,
  BEER_MOOD_CONCIERGE,
  BEER_MYTH_CONCEPTS,
  getBeerShortChineseName,
  type BeerConceptId,
  type BeerMoodId,
} from "../../content/beerGuideData";
import type { BeerStyleCategoryId, BeerSubView, WineCompendiumBundle } from "../../types";

export interface BeerBeginnerGuideViewProps {
  bundle: WineCompendiumBundle;
  onNavigateSubView: (view: BeerSubView) => void;
  onSelectStyle: (style: BeerStyleCategoryId | "all") => void;
  onSelectBeer: (id: string) => void;
}

const bitternessTag = (ibu: number) =>
  ibu <= 18
    ? `几乎不苦 · ${ibu} IBU`
    : ibu <= 35
      ? `微苦回甘 · ${ibu} IBU`
      : ibu <= 55
        ? `明显爽苦 · ${ibu} IBU`
        : `重度酒花苦 · ${ibu} IBU`;

const strengthTag = (abv: number) =>
  abv >= 8 ? `烈性慢酌 · ${abv}%` : abv >= 5.6 ? `饱满有劲 · ${abv}%` : `轻盈易饮 · ${abv}%`;

export function BeerBeginnerGuideView({
  bundle,
  onNavigateSubView,
  onSelectStyle,
  onSelectBeer,
}: BeerBeginnerGuideViewProps) {
  const [activeConceptId, setActiveConceptId] = useState<BeerConceptId>("industrial-vs-craft");
  const [activeMoodId, setActiveMoodId] = useState<BeerMoodId>("fruity-light");

  const activeConcept =
    BEER_MYTH_CONCEPTS.find((c) => c.id === activeConceptId) ?? BEER_MYTH_CONCEPTS[0];
  const activeMood =
    BEER_MOOD_CONCIERGE.find((m) => m.id === activeMoodId) ?? BEER_MOOD_CONCIERGE[0];

  const conceptRelatedBeers = useMemo(
    () =>
      activeConcept.relatedBeerIds
        .map((id) => bundle.beerMonographs.find((b) => b.id === id))
        .filter((b): b is NonNullable<typeof b> => Boolean(b)),
    [activeConcept.relatedBeerIds, bundle.beerMonographs]
  );

  const moodCards = useMemo(
    () =>
      activeMood.picks
        .map((pick) => {
          const beer = bundle.beerMonographs.find((b) => b.id === pick.beerId);
          return beer ? { ...pick, beer } : null;
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [activeMood.picks, bundle.beerMonographs]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="beer-space beer-guide" data-testid="beer-guide-view">
      {/* Section 1: Hero + 馆藏导览牌 */}
      <section className="beer-guide-hero" aria-label="啤酒入门地图首屏">
        <div className="beer-guide-hero__copy">
          <span className="beer-kicker">MÀI LǛ BREWHOUSE · 日光麦芽工坊</span>
          <h1>别被满屏英文酒标吓住：十分钟建立你的啤酒全景图</h1>
          <p>
            白啤不是白色，黑啤不一定更苦，12°P 更不是 12 度酒精度——这一馆把晦涩的精酿术语全部翻译成直白的生活体感，带你在十分钟内打通原料、发酵、酒标数字与点单选酒。
          </p>
          <div className="beer-guide-hero__actions">
            <button
              type="button"
              className="beer-btn-primary"
              data-testid="beer-guide-cta-concepts"
              onClick={() => scrollToSection("beer-concepts-section")}
            >
              从看懂常见啤酒概念开始 ↓
            </button>
            <button
              type="button"
              className="beer-btn-secondary"
              data-testid="beer-guide-cta-mood"
              onClick={() => scrollToSection("beer-mood-section")}
            >
              直接按口味选今晚第一杯 →
            </button>
          </div>
          <div className="beer-guide-quick-links">
            <span>想直接看体系？</span>
            <button type="button" onClick={() => onSelectStyle("all")}>
              进入 7 大风味谱系 →
            </button>
            <button type="button" onClick={() => onNavigateSubView("lab")}>
              打开进阶选酒阶梯 →
            </button>
          </div>
        </div>

        <aside className="beer-guide-hero__board" aria-label="本馆五卷内容一览">
          <span className="beer-kicker">BREWHOUSE GUIDE · 本馆五卷全景</span>
          <h2>一图看懂本馆带你掌握什么</h2>
          <ul>
            <li>
              <strong>4 大核心酿造原料</strong>
              <span>水、麦芽、啤酒花、酵母——四个风味开关全透明</span>
            </li>
            <li>
              <strong>3 大发酵路线</strong>
              <span>低温清爽拉格 · 温暖果香艾尔 · 自然/乳酸野生酸啤</span>
            </li>
            <li>
              <strong>7 大世界风味体系 + 中国本土风土</strong>
              <span>按风味而非按颜色分类，茶、花椒、桂花、陈皮独立成章</span>
            </li>
            <li>
              <strong>{bundle.beerMonographs.length} 款代表酒头档案</strong>
              <span>20 款世界地标名酒 · 12 款中国百年拉格与精酿名作</span>
            </li>
          </ul>
        </aside>
      </section>

      {/* Section 2: 四步建立啤酒认知主线 */}
      <section className="beer-guide-section" aria-label="四步建立啤酒认知主线">
        <div className="beer-sec-head">
          <div>
            <span className="beer-kicker">COGNITIVE PATHWAY · 四步建立啤酒认知主线</span>
            <h2>按这四步走，超市货架和精酿酒单再也不眼花</h2>
          </div>
          <span className="beer-sec-sub">从一杯啤酒怎么来，一路落到今晚怎么点、怎么倒</span>
        </div>

        <div className="beer-journey-strip">
          {BEER_JOURNEY_STEPS.map((step) => (
            <button
              key={step.no}
              type="button"
              className="beer-journey-step"
              onClick={() => onNavigateSubView(step.targetSub)}
            >
              <div className="beer-journey-step__top">
                <span className="beer-step-badge">{step.no}</span>
                <small>{step.badge}</small>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="beer-inline-link">{step.ctaLabel}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: 日常必懂 6 组易混概念交互拆解器 */}
      <section
        id="beer-concepts-section"
        className="beer-guide-section beer-concepts-box"
        aria-label="日常必懂 6 组易混概念"
      >
        <div className="beer-sec-head">
          <div>
            <span className="beer-kicker">MYTH BUSTER · 日常必懂 6 组易混概念</span>
            <h2>把平时最容易搞混的啤酒词，一次全部讲透</h2>
          </div>
          <span className="beer-sec-sub">点选下方任意话题，30 秒扫清常见误区</span>
        </div>

        <div className="beer-concept-tabs" role="tablist" aria-label="易混概念切换">
          {BEER_MYTH_CONCEPTS.map((concept, idx) => (
            <button
              key={concept.id}
              type="button"
              role="tab"
              aria-selected={activeConcept.id === concept.id}
              className={activeConcept.id === concept.id ? "active" : ""}
              data-testid={`beer-concept-tab-${concept.id}`}
              onClick={() => setActiveConceptId(concept.id)}
            >
              <b>0{idx + 1}</b>
              <span>{concept.shortTab}</span>
            </button>
          ))}
        </div>

        <article className="beer-concept-panel" key={activeConcept.id}>
          <header className="beer-concept-panel__head">
            <span className="beer-kicker">{activeConcept.kicker}</span>
            <h3>{activeConcept.title}</h3>
            <p>{activeConcept.summary}</p>
          </header>

          <div className="beer-myth-callout" role="note">
            <strong>💡 核心结论</strong>
            <p>{activeConcept.mythBuster}</p>
          </div>

          {activeConcept.layout === "table" && activeConcept.columns && (
            <div className="beer-concept-table-wrap">
              <table className="beer-concept-table">
                <thead>
                  <tr>
                    {activeConcept.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeConcept.rows.map((row) => (
                    <tr key={row.label}>
                      <td>
                        <strong>{row.label}</strong>
                      </td>
                      <td>
                        <span
                          className={
                            row.colA.startsWith("✓")
                              ? "beer-table-pill is-yes"
                              : row.colA.startsWith("✗")
                                ? "beer-table-pill is-no"
                                : "beer-table-pill"
                          }
                        >
                          {row.colA}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            row.colB.startsWith("✓")
                              ? "beer-table-pill is-yes"
                              : row.colB.startsWith("✗")
                                ? "beer-table-pill is-no"
                                : "beer-table-pill"
                          }
                        >
                          {row.colB}
                        </span>
                      </td>
                      <td>{row.colC}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeConcept.layout === "compare-two" && activeConcept.columns && (
            <div className="beer-compare-cards">
              <div className="beer-compare-header-row">
                <span>{activeConcept.columns[0]}</span>
                <span>{activeConcept.columns[1]}</span>
                <span>{activeConcept.columns[2]}</span>
              </div>
              {activeConcept.rows.map((row) => (
                <div key={row.label} className="beer-compare-row">
                  <strong>{row.label}</strong>
                  <p>{row.colA}</p>
                  <p className="is-craft">{row.colB}</p>
                </div>
              ))}
            </div>
          )}

          {activeConcept.layout === "color-map" && (
            <div className="beer-color-map-grid">
              {activeConcept.rows.map((row) => (
                <div key={row.label} className="beer-color-map-card">
                  <div className="beer-color-map-card__top">
                    <i
                      className="beer-swatch-orb"
                      style={{ background: row.swatchHex ?? "#D99B2B" }}
                      aria-hidden="true"
                    />
                    <div>
                      <strong>{row.label}</strong>
                      <small>{row.colA}</small>
                    </div>
                  </div>
                  <p>{row.colB}</p>
                </div>
              ))}
            </div>
          )}

          {activeConcept.layout === "scale-list" && (
            <div className="beer-scale-list">
              {activeConcept.rows.map((row) => (
                <div key={row.label} className="beer-scale-item">
                  <div className="beer-scale-item__head">
                    <strong>{row.label}</strong>
                    <span className="beer-mono-pill">{row.colA}</span>
                  </div>
                  <p>{row.colB}</p>
                </div>
              ))}
            </div>
          )}

          {conceptRelatedBeers.length > 0 && (
            <footer className="beer-concept-examples">
              <span>{activeConcept.relatedTip}：</span>
              <div className="beer-concept-examples__list">
                {conceptRelatedBeers.map((beer) => (
                  <button
                    key={beer.id}
                    type="button"
                    className="beer-mini-beer-btn"
                    onClick={() => onSelectBeer(beer.id)}
                  >
                    <i style={{ background: beer.srmColorHex }} aria-hidden="true" />
                    <span>{getBeerShortChineseName(beer.title, 12)}</span>
                    <small>
                      {beer.abv} · {beer.ibu} IBU
                    </small>
                  </button>
                ))}
              </div>
            </footer>
          )}
        </article>
      </section>

      {/* Section 4: 「今晚想喝哪一杯？」新手口味速配吧台 */}
      <section
        id="beer-mood-section"
        className="beer-guide-section beer-mood-bar"
        aria-label="今晚想喝哪一杯 新手口味速配吧台"
      >
        <div className="beer-sec-head">
          <div>
            <span className="beer-kicker">TONIGHT&apos;S FIRST POUR · 新手口味速配吧台</span>
            <h2>今晚想喝哪一杯？按此刻心情三秒匹配</h2>
          </div>
          <span className="beer-sec-sub">{activeMood.hint}</span>
        </div>

        <div className="beer-mood-pills" role="tablist" aria-label="今晚口味偏好">
          {BEER_MOOD_CONCIERGE.map((mood) => (
            <button
              key={mood.id}
              type="button"
              role="tab"
              aria-selected={activeMood.id === mood.id}
              className={activeMood.id === mood.id ? "active" : ""}
              data-testid={`beer-mood-tab-${mood.id}`}
              onClick={() => setActiveMoodId(mood.id)}
            >
              {mood.label}
            </button>
          ))}
        </div>

        <div className="beer-mood-grid">
          {moodCards.map(({ beer, badge, plainReason }) => (
            <article key={beer.id} className="beer-mood-card">
              <div className="beer-mood-card__top">
                <span
                  className="beer-swatch-orb"
                  style={{ background: beer.srmColorHex }}
                  aria-hidden="true"
                />
                <span className="beer-mood-badge">{badge}</span>
                <small className="beer-tap-tag">{beer.tapNumber}</small>
              </div>

              <h3>{beer.title}</h3>
              <span className="beer-mood-origin">
                {beer.brewery} · {beer.countryOrRegion}
              </span>

              <div className="beer-mood-metrics">
                <span className="beer-mono-pill is-hop">{bitternessTag(beer.ibu)}</span>
                <span className="beer-mono-pill is-copper">{strengthTag(beer.abvNum)}</span>
              </div>

              <p>{plainReason}</p>

              <button
                type="button"
                className="beer-card-cta"
                onClick={() => onSelectBeer(beer.id)}
              >
                打开酒头精读 →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Section 5: 四大分卷导览卡 */}
      <section className="beer-guide-section" aria-label="四大分卷导览">
        <div className="beer-sec-head">
          <div>
            <span className="beer-kicker">FOUR VOLUMES · 四大分卷导览</span>
            <h2>这一卷帮你解决什么问题？</h2>
          </div>
          <span className="beer-sec-sub">可按顺序系统通读，也可直奔最感兴趣的那一卷</span>
        </div>

        <div className="beer-chapter-grid">
          {BEER_CHAPTER_GUIDES.map((chapter) => (
            <button
              key={chapter.sub}
              type="button"
              className="beer-chapter-card"
              data-testid={`beer-chapter-card-${chapter.sub}`}
              onClick={() => onNavigateSubView(chapter.sub)}
            >
              <div className="beer-chapter-card__top">
                <span className="beer-step-badge">{chapter.code}</span>
                <small>{chapter.questionHook}</small>
              </div>
              <h3>
                {chapter.code} · {chapter.title}
              </h3>
              <p>{chapter.summary}</p>
              <div className="beer-chip-list">
                {chapter.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <span className="beer-inline-link">{chapter.ctaLabel}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
