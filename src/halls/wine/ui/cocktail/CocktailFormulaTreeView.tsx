import { useMemo, useState, type CSSProperties } from "react";
import {
  COCKTAIL_BASE_SPIRITS,
  COCKTAIL_FORMULA_FAMILIES,
  COCKTAIL_METHOD_LABELS,
} from "../../content/cocktailGuideData";
import type {
  CocktailBaseSpirit,
  CocktailFormulaFamily,
  CocktailRecipeSpecimen,
  CocktailSubView,
} from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface CocktailFormulaTreeViewProps {
  cocktails: CocktailRecipeSpecimen[];
  selectedSpirit: CocktailBaseSpirit | "all";
  onSelectSpirit: (spirit: CocktailBaseSpirit | "all") => void;
  onSelectCocktail: (id: string) => void;
  onOpenFormulaInMenu?: (formula: CocktailFormulaFamily) => void;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateSubView: (view: CocktailSubView, section?: string | null) => void;
}

export function CocktailFormulaTreeView({
  cocktails,
  selectedSpirit,
  onSelectSpirit,
  onSelectCocktail,
  onOpenFormulaInMenu,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
}: CocktailFormulaTreeViewProps) {
  const [activeFormulaId, setActiveFormulaId] = useState<CocktailFormulaFamily>(
    COCKTAIL_FORMULA_FAMILIES[0].id,
  );

  const activeFormula =
    COCKTAIL_FORMULA_FAMILIES.find((f) => f.id === activeFormulaId) ?? COCKTAIL_FORMULA_FAMILIES[0];

  const activeFormulaMembers = useMemo(
    () => cocktails.filter((c) => c.formulaFamily === activeFormula.id),
    [cocktails, activeFormula.id],
  );

  const focusedSpiritId: CocktailBaseSpirit =
    selectedSpirit === "all" ? COCKTAIL_BASE_SPIRITS[0].id : selectedSpirit;

  const activeSpiritMeta =
    COCKTAIL_BASE_SPIRITS.find((s) => s.id === focusedSpiritId) ?? COCKTAIL_BASE_SPIRITS[0];

  const activeSpiritCocktails = useMemo(
    () => cocktails.filter((c) => c.baseSpirit === activeSpiritMeta.id),
    [cocktails, activeSpiritMeta.id],
  );

  const spiritFormulaGroups = useMemo(
    () =>
      COCKTAIL_FORMULA_FAMILIES.map((formula) => ({
        formula,
        items: activeSpiritCocktails.filter((c) => c.formulaFamily === formula.id),
      })).filter((group) => group.items.length > 0),
    [activeSpiritCocktails],
  );

  const litFormulaIds = useMemo(
    () => new Set(spiritFormulaGroups.map((g) => g.formula.id)),
    [spiritFormulaGroups],
  );

  const sections: VolumeSectionItem[] = [
    {
      id: "formulas",
      code: "01",
      label: "六大黄金公式精读",
      hint: "选中 1 套公式聚焦查看比例与酒款",
      badge: "6 公式",
      render: () => (
        <div className="cocktail-formula-stage">
          <div className="cocktail-formula-selector" role="tablist" aria-label="切换六大黄金公式">
            {COCKTAIL_FORMULA_FAMILIES.map((formula) => {
              const memberCount = cocktails.filter((c) => c.formulaFamily === formula.id).length;
              const isSelected = formula.id === activeFormula.id;
              return (
                <button
                  key={formula.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={isSelected ? "cocktail-formula-pill on" : "cocktail-formula-pill"}
                  style={{ "--formula-accent": formula.accentHex } as CSSProperties}
                  onClick={() => setActiveFormulaId(formula.id)}
                >
                  <div className="cocktail-formula-pill__top">
                    <span className="cocktail-formula-pill__code">{formula.code}</span>
                    <small className="cocktail-mono-pill">{memberCount} 款</small>
                  </div>
                  <strong>{formula.name}</strong>
                  <em className="cocktail-formula-pill__ratio">{formula.ratioFormula}</em>
                </button>
              );
            })}
          </div>

          <article
            key={activeFormula.id}
            className="cocktail-formula-card is-focused"
            style={{ "--formula-accent": activeFormula.accentHex } as CSSProperties}
          >
            <header className="cocktail-formula-card__head">
              <div className="cocktail-formula-card__badges">
                <span className="cocktail-formula-code">{activeFormula.code}</span>
                <span className="cocktail-formula-archetype">{activeFormula.archetype}</span>
                <span className="cocktail-friendliness-badge">
                  {activeFormula.friendlinessLabel}
                </span>
              </div>

              <div className="cocktail-formula-card__title-row">
                <h3>{activeFormula.name}</h3>
                <em>{activeFormula.englishName}</em>
              </div>

              <div className="cocktail-ratio-ribbon" aria-label="黄金比例公式">
                <small>GOLDEN RATIO</small>
                <strong>{activeFormula.ratioFormula}</strong>
              </div>
            </header>

            <div className="cocktail-formula-card__logic">
              <div className="cocktail-formula-box">
                <b>为什么好喝 · 风味逻辑</b>
                <p>{activeFormula.whyItWorks}</p>
              </div>
              <div className="cocktail-formula-box is-taste">
                <b>喝起来像什么</b>
                <p>{activeFormula.tastesLike}</p>
              </div>
            </div>

            <p className="cocktail-formula-tip">💡 {activeFormula.signatureTip}</p>

            <div className="cocktail-formula-members">
              <div className="cocktail-formula-members__head">
                <span>旗下经典馆藏（共 {activeFormulaMembers.length} 款）</span>
                {onOpenFormulaInMenu && (
                  <button
                    type="button"
                    className="cocktail-formula-open-link"
                    onClick={() => onOpenFormulaInMenu(activeFormula.id)}
                  >
                    在 24 款酒单中筛看 →
                  </button>
                )}
              </div>

              <div className="cocktail-member-list is-wide">
                {activeFormulaMembers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="cocktail-member-btn"
                    onClick={() => onSelectCocktail(item.id)}
                  >
                    <i
                      className="cocktail-member-ring"
                      style={{ "--liq": item.liquorColorHex } as CSSProperties}
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{item.title}</strong>
                      <small>
                        {item.englishTitle} · {COCKTAIL_METHOD_LABELS[item.method].split(" ")[0]}
                      </small>
                    </span>
                    <b>{item.abvNum ?? "—"}%</b>
                  </button>
                ))}
              </div>
            </div>
          </article>
        </div>
      ),
    },
    {
      id: "spirits",
      code: "02",
      label: "按六大基酒逛公式",
      hint: "看同一基酒点亮哪些公式",
      badge: "6 基酒",
      render: () => (
        <div className="cocktail-spirit-stage">
          <div className="cocktail-spirit-grid" role="tablist" aria-label="切换六大基酒">
            {COCKTAIL_BASE_SPIRITS.map((spirit) => {
              const count = cocktails.filter((c) => c.baseSpirit === spirit.id).length;
              const isSelected = activeSpiritMeta.id === spirit.id;
              return (
                <button
                  key={spirit.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={isSelected ? "cocktail-spirit-card on" : "cocktail-spirit-card"}
                  style={{ "--spirit-accent": spirit.accentHex } as CSSProperties}
                  onClick={() => onSelectSpirit(spirit.id)}
                >
                  <div className="cocktail-spirit-card__top">
                    <span className="cocktail-spirit-dot" aria-hidden="true" />
                    <strong>{spirit.name}</strong>
                    <small className="cocktail-mono-pill">{count} 款</small>
                  </div>
                  <em className="cocktail-spirit-en">{spirit.englishName}</em>
                  <p>{spirit.flavorBackbone}</p>
                </button>
              );
            })}
          </div>

          <aside
            className="cocktail-spirit-spotlight"
            style={{ "--spirit-accent": activeSpiritMeta.accentHex } as CSSProperties}
          >
            <div className="cocktail-spirit-spotlight__body">
              <div className="cocktail-spirit-spotlight__head">
                <strong>
                  {activeSpiritMeta.name}
                  <em>{activeSpiritMeta.englishName}</em>
                </strong>
                <span className="cocktail-mono-pill is-teal">
                  点亮 {spiritFormulaGroups.length} / {COCKTAIL_FORMULA_FAMILIES.length} 套公式 ·{" "}
                  {activeSpiritCocktails.length} 款代表经典
                </span>
              </div>
              <div className="cocktail-spirit-spotlight__facts">
                <p>
                  <b>原料底色：</b>
                  {activeSpiritMeta.rawSource}
                </p>
                <p>
                  <b>风味骨架：</b>
                  {activeSpiritMeta.flavorBackbone}
                </p>
                <p>
                  <b>新手贴士：</b>
                  {activeSpiritMeta.beginnerNote}
                </p>
              </div>
              <div className="cocktail-spirit-lit-bar" aria-label="该基酒点亮的黄金公式">
                <span>点亮公式：</span>
                {COCKTAIL_FORMULA_FAMILIES.map((f) => {
                  const isLit = litFormulaIds.has(f.id);
                  return (
                    <span
                      key={f.id}
                      className={
                        isLit ? "cocktail-spirit-lit-pill is-lit" : "cocktail-spirit-lit-pill"
                      }
                      style={{ "--formula-accent": f.accentHex } as CSSProperties}
                    >
                      {isLit ? "● " : "○ "}
                      {f.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="cocktail-spirit-groups">
            {spiritFormulaGroups.map(({ formula, items }) => (
              <section
                key={formula.id}
                className="cocktail-spirit-group"
                style={{ "--formula-accent": formula.accentHex } as CSSProperties}
              >
                <header className="cocktail-spirit-group__head">
                  <div className="cocktail-spirit-group__title">
                    <span className="cocktail-spirit-formula-badge">{formula.name}</span>
                    <small>{formula.ratioFormula}</small>
                  </div>
                  {onOpenFormulaInMenu && (
                    <button
                      type="button"
                      className="cocktail-formula-open-link"
                      onClick={() => onOpenFormulaInMenu(formula.id)}
                    >
                      在酒单中看该公式全部 →
                    </button>
                  )}
                </header>

                <div className="cocktail-spirit-cocktail-grid">
                  {items.map((item) => (
                    <article key={item.id} className="cocktail-spirit-cocktail-card">
                      <div className="cocktail-spirit-cocktail-card__top">
                        <i
                          className="cocktail-member-ring"
                          style={{ "--liq": item.liquorColorHex } as CSSProperties}
                          aria-hidden="true"
                        />
                        <div>
                          <h4>{item.title}</h4>
                          <small>{item.englishTitle}</small>
                        </div>
                      </div>

                      <div className="cocktail-spirit-cocktail-card__meta">
                        <span className="cocktail-spirit-formula-badge is-subtle">
                          {formula.name}
                        </span>
                        <span className="cocktail-mono-pill is-teal">
                          {item.abvEstimate || `${item.abvNum ?? "—"}%`}
                        </span>
                        <span className="cocktail-mono-pill is-brass">
                          {COCKTAIL_METHOD_LABELS[item.method]}
                        </span>
                      </div>

                      <p>{item.tagline}</p>

                      <button
                        type="button"
                        className="cocktail-card-cta"
                        onClick={() => onSelectCocktail(item.id)}
                      >
                        打开酒单精读 →
                      </button>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="cocktail-space cocktail-formulas">
      <VolumeSectionStage
        volumeCode="01"
        kicker="VOLUME 01 · 六大黄金公式 × 六大基酒树"
        title="六大黄金公式与基酒树"
        summary="按公式逐一精读黄金比例，或按六大基酒横向浏览它在不同公式下的代表酒款。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={{
          label: "总览 · 入门地图",
          onNavigate: () => onNavigateSubView("guide"),
        }}
        nextVolume={{
          label: "02 · 口味罗盘",
          onNavigate: () => onNavigateSubView("matrix"),
        }}
        accentHex="#155E58"
        testId="cocktail-formulas-view"
      />
    </div>
  );
}
