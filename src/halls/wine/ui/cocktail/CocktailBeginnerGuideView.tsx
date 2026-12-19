import { useMemo, useState } from "react";
import {
  COCKTAIL_METHOD_LABELS,
  COCKTAIL_MOOD_CONCIERGE,
  COCKTAIL_MYTH_CONCEPTS,
  getCocktailShortName,
  type CocktailConceptId,
  type CocktailMoodId,
} from "../../content/cocktailGuideData";
import type { CocktailRecipeSpecimen, CocktailSubView } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface CocktailBeginnerGuideViewProps {
  cocktails: CocktailRecipeSpecimen[];
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateSubView: (view: CocktailSubView, section?: string | null) => void;
  onSelectCocktail: (id: string) => void;
}

const abvPlainTag = (abvNum: number) =>
  abvNum <= 13
    ? `低度轻松 · ${abvNum}%`
    : abvNum <= 22
      ? `中度微醺 · ${abvNum}%`
      : `纯酒烈口 · ${abvNum}%`;

export function CocktailBeginnerGuideView({
  cocktails,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectCocktail,
}: CocktailBeginnerGuideViewProps) {
  const [activeConceptId, setActiveConceptId] = useState<CocktailConceptId>("long-vs-short");
  const [activeMoodId, setActiveMoodId] = useState<CocktailMoodId>("light-bubbly");
  const [fallbackSectionId, setFallbackSectionId] = useState<string | null>(null);

  const effectiveSectionId = activeSectionId ?? fallbackSectionId;

  const jumpToSection = (sectionId: string) => {
    if (onSectionChange) {
      onSectionChange(sectionId);
    } else {
      setFallbackSectionId(sectionId);
    }
  };

  const activeConcept =
    COCKTAIL_MYTH_CONCEPTS.find((c) => c.id === activeConceptId) ?? COCKTAIL_MYTH_CONCEPTS[0];
  const activeMood =
    COCKTAIL_MOOD_CONCIERGE.find((m) => m.id === activeMoodId) ?? COCKTAIL_MOOD_CONCIERGE[0];

  const conceptRelatedCocktails = useMemo(
    () =>
      activeConcept.relatedCocktailIds
        .map((id) => cocktails.find((c) => c.id === id))
        .filter((c): c is CocktailRecipeSpecimen => Boolean(c)),
    [activeConcept.relatedCocktailIds, cocktails],
  );

  const moodCards = useMemo(
    () =>
      activeMood.picks
        .map((pick) => {
          const item = cocktails.find((c) => c.id === pick.cocktailId);
          return item ? { ...pick, cocktail: item } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [activeMood.picks, cocktails],
  );

  const sections: VolumeSectionItem[] = [
    {
      id: "overview",
      code: "01",
      label: "开篇速览",
      hint: "本馆结构与快速入口",
      badge: "全景",
      render: () => (
        <section className="cocktail-guide-hero" aria-label="鸡尾酒入门地图首屏">
          <div className="cocktail-guide-hero__copy">
            <span className="cocktail-kicker">APERITIVO TERRACE · 意式午后露台调酒馆</span>
            <h1>酒吧酒单几百个英文名，其实全从 6 个黄金公式变出来</h1>
            <p>
              长岛冰茶里一滴茶也没有，大高杯往往比小三角杯度数低得多，满杯大冰块更不是偷工减料——弄懂 4 个液态零件与 6 套黄金比例，十分钟就能把任何一家清吧的百页酒单看得清清楚楚。
            </p>
            <div className="cocktail-guide-hero__actions">
              <button
                type="button"
                className="cocktail-btn-primary"
                data-testid="cocktail-guide-cta-concepts"
                onClick={() => jumpToSection("concepts")}
              >
                先扫清 6 大酒吧误区与话术 →
              </button>
              <button
                type="button"
                className="cocktail-btn-secondary"
                data-testid="cocktail-guide-cta-mood"
                onClick={() => jumpToSection("mood")}
              >
                直接按口味选今晚第一杯 →
              </button>
            </div>
            <div className="cocktail-guide-quick-links">
              <span>想直接看框架？</span>
              <button type="button" onClick={() => onNavigateSubView("formulas")}>
                进入 6 大黄金公式树 →
              </button>
              <button type="button" onClick={() => onNavigateSubView("matrix")}>
                打开 ABV × 口味罗盘 →
              </button>
            </div>
          </div>

          <aside className="cocktail-guide-hero__board" aria-label="本馆五卷全景">
            <span className="cocktail-kicker">TERRACE BAR GUIDE · 本馆五卷全景</span>
            <h2>一图看懂本馆带你掌握什么</h2>
            <ul>
              <li>
                <button
                  type="button"
                  className="cocktail-board-link"
                  onClick={() => onNavigateSubView("craft", "parts")}
                >
                  <div>
                    <strong>4 大液态建筑零件</strong>
                    <span>基酒骨架 · 修饰甜源 · 酸苦张力 · 冰块融水</span>
                  </div>
                  <em aria-hidden="true">→</em>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="cocktail-board-link"
                  onClick={() => onNavigateSubView("formulas", "formulas")}
                >
                  <div>
                    <strong>6 套世界黄金公式</strong>
                    <span>古典 · 马天尼苦甜 · 2:1:1 酸酒 · 高球 · 意式气泡 · 东方茶酒</span>
                  </div>
                  <em aria-hidden="true">→</em>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="cocktail-board-link"
                  onClick={() => onNavigateSubView("menu")}
                >
                  <div>
                    <strong>{cocktails.length} 款经典与东方特调全谱</strong>
                    <span>涵盖 6 大基酒与 6 大杯型，附分层酒杯与酒吧定制贴士</span>
                  </div>
                  <em aria-hidden="true">→</em>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="cocktail-board-link"
                  onClick={() => onNavigateSubView("craft", "homebar")}
                >
                  <div>
                    <strong>零社恐点单 + 居家 3 瓶开吧</strong>
                    <span>3 句直接能抄的吧台点单话术，买 3 瓶酒在家摇出 8+ 经典</span>
                  </div>
                  <em aria-hidden="true">→</em>
                </button>
              </li>
            </ul>
          </aside>
        </section>
      ),
    },
    {
      id: "concepts",
      code: "02",
      label: "6 组酒吧误区与话术",
      hint: "长短饮 · 冰块 · 直接能抄的点单词",
      badge: "6 组",
      render: () => (
        <section
          id="cocktail-concepts-section"
          className="cocktail-guide-section cocktail-concepts-box"
          aria-label="日常必懂 6 组鸡尾酒易混概念"
        >
          <div className="cocktail-sec-head">
            <div>
              <span className="cocktail-kicker">MYTH BUSTER · 日常必懂 6 组鸡尾酒易混概念</span>
              <h2>把酒吧最容易搞混的词、冰、技法与话术一次讲透</h2>
            </div>
            <span className="cocktail-sec-sub">点选下方任意话题，30 秒扫雷变身松弛点单行家</span>
          </div>

          <div className="cocktail-concept-tabs" role="tablist" aria-label="鸡尾酒易混概念切换">
            {COCKTAIL_MYTH_CONCEPTS.map((concept, idx) => (
              <button
                key={concept.id}
                type="button"
                role="tab"
                aria-selected={activeConcept.id === concept.id}
                className={activeConcept.id === concept.id ? "active" : ""}
                data-testid={`cocktail-concept-tab-${concept.id}`}
                onClick={() => setActiveConceptId(concept.id)}
              >
                <b>0{idx + 1}</b>
                <span>{concept.shortTab}</span>
              </button>
            ))}
          </div>

          <article className="cocktail-concept-panel" key={activeConcept.id}>
            <header className="cocktail-concept-panel__head">
              <span className="cocktail-kicker">{activeConcept.kicker}</span>
              <h3>{activeConcept.title}</h3>
              <p>{activeConcept.summary}</p>
            </header>

            <div className="cocktail-myth-callout" role="note">
              <strong>💡 核心结论</strong>
              <p>{activeConcept.mythBuster}</p>
            </div>

            {activeConcept.layout === "compare-two" && activeConcept.columns && (
              <div className="cocktail-compare-cards">
                <div className="cocktail-compare-header-row">
                  <span>{activeConcept.columns[0]}</span>
                  <span>{activeConcept.columns[1]}</span>
                  <span>{activeConcept.columns[2]}</span>
                </div>
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="cocktail-compare-row">
                    <strong>{row.label}</strong>
                    <p>{row.colA}</p>
                    <p className="is-accent">{row.colB}</p>
                  </div>
                ))}
              </div>
            )}

            {activeConcept.layout === "table" && activeConcept.columns && (
              <div className="cocktail-concept-table-wrap">
                <table className="cocktail-concept-table">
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
                                ? "cocktail-table-pill is-teal"
                                : "cocktail-table-pill"
                            }
                          >
                            {row.colA}
                          </span>
                        </td>
                        <td>{row.colB}</td>
                        {row.colC && <td>{row.colC}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeConcept.layout === "scale-list" && (
              <div className="cocktail-scale-list">
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="cocktail-scale-item">
                    <div className="cocktail-scale-item__head">
                      <strong>{row.label}</strong>
                      <span className="cocktail-mono-pill is-coral">{row.colA}</span>
                    </div>
                    <p>{row.colB}</p>
                  </div>
                ))}
              </div>
            )}

            {activeConcept.layout === "script-cards" && (
              <div className="cocktail-script-grid">
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="cocktail-script-card">
                    <span className="cocktail-mono-pill is-teal">{row.label}</span>
                    <blockquote>{row.colA}</blockquote>
                    <p>
                      <b>调酒师常为你端上：</b>
                      {row.colB}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {conceptRelatedCocktails.length > 0 && (
              <footer className="cocktail-concept-examples">
                <span>{activeConcept.relatedTip}：</span>
                <div className="cocktail-concept-examples__list">
                  {conceptRelatedCocktails.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="cocktail-mini-btn"
                      onClick={() => onSelectCocktail(item.id)}
                    >
                      <i style={{ background: item.liquorColorHex }} aria-hidden="true" />
                      <span>{getCocktailShortName(item.title, 10)}</span>
                      <small>
                        {item.abvEstimate} · {COCKTAIL_METHOD_LABELS[item.method].split(" ")[0]}
                      </small>
                    </button>
                  ))}
                </div>
              </footer>
            )}
          </article>
        </section>
      ),
    },
    {
      id: "mood",
      code: "03",
      label: "今晚想喝哪一杯",
      hint: "按此刻心情三秒速配",
      badge: "4 场景",
      render: () => (
        <section
          id="cocktail-mood-section"
          className="cocktail-guide-section cocktail-mood-bar"
          aria-label="今晚想喝哪一杯 新手口味速配台"
        >
          <div className="cocktail-sec-head">
            <div>
              <span className="cocktail-kicker">TONIGHT&apos;S FIRST GLASS · 新手口味速配吧台</span>
              <h2>今晚想喝哪一杯？按此刻心情三秒匹配</h2>
            </div>
            <span className="cocktail-sec-sub">{activeMood.hint}</span>
          </div>

          <div className="cocktail-mood-pills" role="tablist" aria-label="今晚口味偏好">
            {COCKTAIL_MOOD_CONCIERGE.map((mood) => (
              <button
                key={mood.id}
                type="button"
                role="tab"
                aria-selected={activeMood.id === mood.id}
                className={activeMood.id === mood.id ? "active" : ""}
                data-testid={`cocktail-mood-tab-${mood.id}`}
                onClick={() => setActiveMoodId(mood.id)}
              >
                {mood.label}
              </button>
            ))}
          </div>

          <div className="cocktail-mood-grid">
            {moodCards.map(({ cocktail, badge, plainReason }) => (
              <article key={cocktail.id} className="cocktail-mood-card">
                <div className="cocktail-mood-card__top">
                  <span
                    className="cocktail-swatch-orb"
                    style={{ background: cocktail.liquorColorHex }}
                    aria-hidden="true"
                  />
                  <span className="cocktail-mood-badge">{badge}</span>
                  <small className="cocktail-en-tag">{cocktail.englishTitle}</small>
                </div>

                <h3>{cocktail.title}</h3>
                <span className="cocktail-mood-origin">{cocktail.eraOrOrigin}</span>

                <div className="cocktail-mood-metrics">
                  <span className="cocktail-mono-pill is-teal">
                    {abvPlainTag(cocktail.abvNum ?? 15)}
                  </span>
                  <span className="cocktail-mono-pill is-brass">
                    {COCKTAIL_METHOD_LABELS[cocktail.method]}
                  </span>
                </div>

                <p>{plainReason}</p>

                <button
                  type="button"
                  className="cocktail-card-cta"
                  onClick={() => onSelectCocktail(cocktail.id)}
                >
                  打开配方精读 →
                </button>
              </article>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="cocktail-space cocktail-guide">
      <VolumeSectionStage
        volumeCode="总览"
        kicker="APERITIVO TERRACE · 入门地图"
        title="鸡尾酒入门地图"
        summary="十分钟看懂清吧百页酒单：开篇全景、酒吧误区与话术、今晚第一杯速配三节清晰分呈。"
        sections={sections}
        activeSectionId={effectiveSectionId}
        onSectionChange={jumpToSection}
        nextVolume={{
          label: "01 · 六大公式",
          onNavigate: () => onNavigateSubView("formulas"),
        }}
        accentHex="#155E58"
        testId="cocktail-guide-view"
      />
    </div>
  );
}
