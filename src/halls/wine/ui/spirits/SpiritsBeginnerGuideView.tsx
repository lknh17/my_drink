import { useEffect, useMemo, useState } from "react";
import {
  SPIRITS_MOOD_CONCIERGE,
  SPIRITS_MYTH_CONCEPTS,
  getSpiritShortChineseName,
  type SpiritsConceptId,
  type SpiritsMoodId,
} from "../../content/spiritsGuideData";
import type { SpiritsSubView, WorldSpiritSpecimen } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface SpiritsBeginnerGuideViewProps {
  specimens: WorldSpiritSpecimen[];
  familyCount: number;
  regionCount: number;
  caskCount: number;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView: (view: SpiritsSubView, section?: string | null) => void;
  onSelectSpirit: (id: string) => void;
}

const peatTag = (spirit: WorldSpiritSpecimen) => {
  if (spirit.peatPpm !== undefined) {
    if (spirit.peatPpm === 0) return "0 PPM · 无泥煤";
    if (spirit.peatPpm <= 12) return `${spirit.peatPpm} PPM · 轻森林烟`;
    if (spirit.peatPpm <= 25) return `${spirit.peatPpm} PPM · 海风中烟`;
    return `${spirit.peatPpm} PPM · 艾雷重泥煤`;
  }
  if (spirit.radar.peatOrSmoke >= 60) return "火山土坑烟熏";
  if (spirit.radar.caskRichness <= 10) return "无桶陈 · 植物原香";
  return spirit.ageStatement ? `桶陈 · ${spirit.ageStatement}` : "橡木桶陈酿";
};

const caskTag = (spirit: WorldSpiritSpecimen) => {
  if (spirit.radar.caskRichness <= 10) return "清冽本味";
  if (spirit.caskTypeIds?.includes("mizunara")) return "水楢 × 雪莉美桶";
  if (spirit.caskTypeIds?.includes("px") || spirit.caskTypeIds?.includes("oloroso")) {
    return "雪莉果干丰腴";
  }
  if (spirit.caskTypeIds?.includes("limousin")) return "利穆赞法桶陈香";
  return "波本香草奶油";
};

export function SpiritsBeginnerGuideView({
  specimens,
  familyCount,
  regionCount,
  caskCount,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectSpirit,
}: SpiritsBeginnerGuideViewProps) {
  const [activeConceptId, setActiveConceptId] =
    useState<SpiritsConceptId>("single-malt-vs-blended");
  const [activeMoodId, setActiveMoodId] = useState<SpiritsMoodId>("gentle-entry");
  const [localSectionId, setLocalSectionId] = useState<string | null>(activeSectionId ?? null);

  useEffect(() => {
    setLocalSectionId(activeSectionId ?? null);
  }, [activeSectionId]);

  const effectiveSectionId = activeSectionId ?? localSectionId;
  const handleSectionChange = (sectionId: string) => {
    setLocalSectionId(sectionId);
    onSectionChange?.(sectionId);
  };

  const activeConcept =
    SPIRITS_MYTH_CONCEPTS.find((c) => c.id === activeConceptId) ?? SPIRITS_MYTH_CONCEPTS[0];
  const activeMood =
    SPIRITS_MOOD_CONCIERGE.find((m) => m.id === activeMoodId) ?? SPIRITS_MOOD_CONCIERGE[0];

  const conceptRelatedSpirits = useMemo(
    () =>
      activeConcept.relatedSpiritIds
        .map((id) => specimens.find((s) => s.id === id))
        .filter((s): s is WorldSpiritSpecimen => Boolean(s)),
    [activeConcept.relatedSpiritIds, specimens]
  );

  const moodCards = useMemo(
    () =>
      activeMood.picks
        .map((pick) => {
          const spirit = specimens.find((s) => s.id === pick.spiritId);
          return spirit ? { ...pick, spirit } : null;
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [activeMood.picks, specimens]
  );

  const sections: VolumeSectionItem[] = [
    {
      id: "overview",
      code: "01",
      label: "开篇速览",
      hint: "本馆结构与快速入口",
      badge: "全景",
      render: () => (
        <section className="spirits-guide-hero" aria-label="烈酒入门地图首屏">
          <div className="spirits-guide-hero__copy">
            <span className="spirit-kicker">OAK STUDY · 世界蒸馏烈酒入门地图</span>
            <h1>为什么烈酒都是 40 度以上，却能喝出蜂蜜、烟熏、青草与东方檀香？</h1>
            <p>
              单一麦芽不是单桶，刚蒸出的威士忌其实像水一样透明，40–60° 高度烈酒更不必靠“一口闷”硬扛——这一馆把酒标术语、橡木桶前世与不辣喉喝法全部翻译成直白体感，十分钟帮你建立完整的世界烈酒坐标。
            </p>

            <div className="spirits-guide-hero__actions">
              <button
                type="button"
                className="spirits-btn-primary"
                data-testid="spirits-guide-cta-concepts"
                onClick={() => handleSectionChange("concepts")}
              >
                先拆解最容易搞混的烈酒词 →
              </button>
              <button
                type="button"
                className="spirits-btn-secondary"
                data-testid="spirits-guide-cta-mood"
                onClick={() => handleSectionChange("mood")}
              >
                直接按口味选今晚第一瓶 →
              </button>
            </div>

            <div className="spirits-guide-quick-links">
              <span>想直接看体系？</span>
              <button type="button" onClick={() => onNavigateSubView("genealogy", null)}>
                进入 {familyCount} 大基酒谱 →
              </button>
              <button type="button" onClick={() => onNavigateSubView("whisky-cask", "ladders")}>
                打开 4 条进阶阶梯 →
              </button>
            </div>
          </div>

          <aside className="spirits-guide-hero__board" aria-label="本馆五卷内容一览">
            <span className="spirit-kicker">CELLAR COMPENDIUM · 本馆五卷全景</span>
            <h2>一图看懂本馆带你掌握什么</h2>
            <ul>
              <li>
                <button
                  type="button"
                  className="spirits-board-item"
                  onClick={() => onNavigateSubView("genealogy", null)}
                >
                  <span className="spirits-board-item__code">01</span>
                  <div className="spirits-board-item__body">
                    <strong>{familyCount} 大基酒家族</strong>
                    <span>威士忌、白兰地与干邑、朗姆、金酒、龙舌兰、伏特加底色一图认清</span>
                  </div>
                  <span className="spirits-board-item__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="spirits-board-item"
                  onClick={() => onNavigateSubView("whisky-cask", null)}
                >
                  <span className="spirits-board-item__code">02</span>
                  <div className="spirits-board-item__body">
                    <strong>
                      {regionCount} 大威士忌风土与 {caskCount} 种橡木桶
                    </strong>
                    <span>泥煤 × 雪莉二维罗盘、桶前世染色实验室与 4 条进阶阶梯</span>
                  </div>
                  <span className="spirits-board-item__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="spirits-board-item"
                  onClick={() => onNavigateSubView("monographs", null)}
                >
                  <span className="spirits-board-item__code">03</span>
                  <div className="spirits-board-item__body">
                    <strong>{specimens.length} 款殿堂原酒长文精读</strong>
                    <span>每瓶配「三秒白话译码卡」、真实侍酒贴士与品饮笔记护照</span>
                  </div>
                  <span className="spirits-board-item__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="spirits-board-item"
                  onClick={() => onNavigateSubView("distill-ritual", null)}
                >
                  <span className="spirits-board-item__code">04</span>
                  <div className="spirits-board-item__body">
                    <strong>4 大风味开关与 4 种正确喝法</strong>
                    <span>紫铜天鹅颈回流对比、一滴水唤醒愈创木酚与 8 件专业杯器</span>
                  </div>
                  <span className="spirits-board-item__arrow" aria-hidden="true">
                    →
                  </span>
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
      label: "6 组烈酒易混概念破冰",
      hint: "单一麦芽 · 年份 · 颜色 · 泥煤",
      badge: "6 组",
      render: () => (
        <section
          id="spirits-concepts-section"
          className="spirits-guide-section spirits-concepts-box"
          aria-label="日常必懂 6 组烈酒易混概念"
        >
          <div className="spirits-sec-head">
            <div>
              <span className="spirit-kicker">MYTH BUSTER · 日常必懂 6 组烈酒易混概念</span>
              <h2>把酒标上最容易搞混的烈酒词，一次全部讲透</h2>
            </div>
            <span className="spirits-sec-sub">点选下方任意话题，30 秒扫清选酒与喝法误区</span>
          </div>

          <div className="spirits-concept-tabs" role="tablist" aria-label="烈酒易混概念切换">
            {SPIRITS_MYTH_CONCEPTS.map((concept, idx) => (
              <button
                key={concept.id}
                type="button"
                role="tab"
                aria-selected={activeConcept.id === concept.id}
                className={activeConcept.id === concept.id ? "active" : ""}
                data-testid={`spirits-concept-tab-${concept.id}`}
                onClick={() => setActiveConceptId(concept.id)}
              >
                <b>0{idx + 1}</b>
                <span>{concept.shortTab}</span>
              </button>
            ))}
          </div>

          <article className="spirits-concept-panel" key={activeConcept.id}>
            <header className="spirits-concept-panel__head">
              <span className="spirit-kicker">{activeConcept.kicker}</span>
              <h3>{activeConcept.title}</h3>
              <p>{activeConcept.summary}</p>
            </header>

            <div className="spirits-myth-callout" role="note">
              <strong>💡 核心结论</strong>
              <p>{activeConcept.mythBuster}</p>
            </div>

            {activeConcept.layout === "table" && (
              <div className="spirits-concept-table-wrap">
                <table className="spirits-concept-table">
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
                          <span className="spirits-table-pill is-copper">{row.colA}</span>
                        </td>
                        <td>
                          <span className="spirits-table-pill is-amber">{row.colB}</span>
                        </td>
                        {row.colC !== undefined && <td>{row.colC}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeConcept.layout === "compare-two" && (
              <div className="spirits-compare-cards">
                <div className="spirits-compare-header-row">
                  <span>{activeConcept.columns[0]}</span>
                  <span>{activeConcept.columns[1]}</span>
                  <span>{activeConcept.columns[2]}</span>
                </div>
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="spirits-compare-row">
                    <strong>{row.label}</strong>
                    <p>{row.colA}</p>
                    <p className="is-truth">{row.colB}</p>
                  </div>
                ))}
              </div>
            )}

            {activeConcept.layout === "color-map" && (
              <div className="spirits-color-map-grid">
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="spirits-color-map-card">
                    <div className="spirits-color-map-card__top">
                      <i
                        className="spirits-swatch-orb"
                        style={{ background: row.swatchHex ?? "#B87822" }}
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
              <div className="spirits-scale-list">
                {activeConcept.rows.map((row) => (
                  <div key={row.label} className="spirits-scale-item">
                    <div className="spirits-scale-item__head">
                      <strong>{row.label}</strong>
                      <span className="spirits-mono-pill is-amber">{row.colA}</span>
                    </div>
                    <p>{row.colB}</p>
                  </div>
                ))}
              </div>
            )}

            {conceptRelatedSpirits.length > 0 && (
              <footer className="spirits-concept-examples">
                <span>{activeConcept.relatedTip}：</span>
                <div className="spirits-concept-examples__list">
                  {conceptRelatedSpirits.map((spirit) => (
                    <button
                      key={spirit.id}
                      type="button"
                      className="spirits-mini-bottle-btn"
                      onClick={() => onSelectSpirit(spirit.id)}
                    >
                      <i style={{ background: spirit.liquorColorHex }} aria-hidden="true" />
                      <span>{getSpiritShortChineseName(spirit.title, 12)}</span>
                      <small>
                        {spirit.abv}
                        {spirit.peatPpm !== undefined && spirit.peatPpm > 0
                          ? ` · ${spirit.peatPpm} PPM`
                          : spirit.ageStatement
                            ? ` · ${spirit.ageStatement}`
                            : ""}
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
      label: "今晚想喝哪一瓶",
      hint: "按此刻口味三秒速配",
      badge: "4 场景",
      render: () => (
        <section
          id="spirits-mood-section"
          className="spirits-guide-section spirits-mood-bar"
          aria-label="今晚想喝哪一瓶 新手口味速配台"
        >
          <div className="spirits-sec-head">
            <div>
              <span className="spirit-kicker">TONIGHT&apos;S FIRST DRAM · 新手口味速配台</span>
              <h2>今晚想喝哪一瓶？按此刻口味三秒匹配</h2>
            </div>
            <span className="spirits-sec-sub">{activeMood.hint}</span>
          </div>

          <div className="spirits-mood-pills" role="tablist" aria-label="今晚烈酒口味偏好">
            {SPIRITS_MOOD_CONCIERGE.map((mood) => (
              <button
                key={mood.id}
                type="button"
                role="tab"
                aria-selected={activeMood.id === mood.id}
                className={activeMood.id === mood.id ? "active" : ""}
                data-testid={`spirits-mood-tab-${mood.id}`}
                onClick={() => setActiveMoodId(mood.id)}
              >
                {mood.label}
              </button>
            ))}
          </div>

          <div className="spirits-mood-grid">
            {moodCards.map(({ spirit, badge, plainReason }) => (
              <article key={spirit.id} className="spirits-mood-card">
                <div className="spirits-mood-card__top">
                  <span
                    className="spirits-swatch-orb"
                    style={{ background: spirit.liquorColorHex }}
                    aria-hidden="true"
                  />
                  <span className="spirits-mood-badge">{badge}</span>
                  <small className="spirits-abv-tag">{spirit.abv}</small>
                </div>

                <h3>{spirit.title}</h3>
                <span className="spirits-mood-origin">
                  {spirit.originRegion} · {spirit.baseMaterial}
                </span>

                <div className="spirits-mood-metrics">
                  <span className="spirits-mono-pill is-copper">{peatTag(spirit)}</span>
                  <span className="spirits-mono-pill is-amber">{caskTag(spirit)}</span>
                </div>

                <p>{plainReason}</p>

                <button
                  type="button"
                  className="spirits-card-cta"
                  onClick={() => onSelectSpirit(spirit.id)}
                >
                  打开本纪精读 →
                </button>
              </article>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <VolumeSectionStage
      volumeCode="总览"
      kicker="OAK STUDY · 世界蒸馏烈酒入门地图"
      title="烈酒入门地图"
      summary="十分钟建立世界蒸馏烈酒坐标：开篇全景、易混概念破冰与今晚第一瓶速配分节呈现。"
      sections={sections}
      activeSectionId={effectiveSectionId}
      onSectionChange={handleSectionChange}
      nextVolume={{
        label: "01 · 六大基酒谱",
        onNavigate: () => onNavigateSubView("genealogy", null),
      }}
      accentHex="#9C4F24"
      className="spirit-volume spirits-guide"
      testId="spirits-guide-view"
    />
  );
}
