import { useMemo, useState, type CSSProperties } from "react";
import {
  COCKTAIL_FORMULA_FAMILIES,
  COCKTAIL_METHOD_LABELS,
  COCKTAIL_PROGRESSION_LADDERS,
  COCKTAIL_TIER_LABELS,
  getCocktailShortName,
} from "../../content/cocktailGuideData";
import type { CocktailFormulaFamily, CocktailRecipeSpecimen, CocktailSubView } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface CocktailFlavorMatrixViewProps {
  cocktails: CocktailRecipeSpecimen[];
  onSelectCocktail: (id: string) => void;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateSubView: (view: CocktailSubView, section?: string | null) => void;
}

/**
 * 纵轴坐标（0 = 鲜爽气泡 / 柑橘酸甜，100 = 苦甜草本 / 纯酒厚重）
 * 严格与真实风味体感对齐并避免 24 枚节点文字重叠
 */
const FLAVOR_TENSION_Y: Record<string, number> = {
  "whisky-highball": 16,
  mojito: 22,
  "gin-fizz": 30,
  "moscow-mule": 38,
  "gin-tonic": 44,
  "french-75": 42,
  "whiskey-sour": 32,
  "xinghua-osmanthus-fenjiu-sour": 20,
  "aperol-spritz": 62,
  americano: 78,
  "espresso-martini": 72,
  daiquiri: 26,
  "mai-tai": 38,
  "long-island-iced-tea": 18,
  margarita: 44,
  sidecar: 32,
  "mint-julep": 46,
  "classic-negroni": 83,
  "wuyi-dahongpao-gin-negroni": 93,
  boulevardier: 73,
  manhattan: 67,
  "dry-martini": 59,
  "old-fashioned": 82,
  sazerac: 92,
};

const FEATURED_LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: "start" | "middle" | "end" }
> = {
  "aperol-spritz": { dx: 11, dy: 4, anchor: "start" },
  americano: { dx: 11, dy: 4, anchor: "start" },
  "gin-tonic": { dx: 0, dy: -12, anchor: "middle" },
  mojito: { dx: 11, dy: 4, anchor: "start" },
  "whiskey-sour": { dx: -12, dy: 4, anchor: "end" },
  margarita: { dx: -11, dy: -2, anchor: "end" },
  "espresso-martini": { dx: 11, dy: 4, anchor: "start" },
  "classic-negroni": { dx: 11, dy: 4, anchor: "start" },
  "old-fashioned": { dx: -12, dy: 4, anchor: "end" },
  "dry-martini": { dx: 12, dy: 4, anchor: "start" },
};

const FEATURED_LABEL_IDS = new Set(Object.keys(FEATURED_LABEL_OFFSETS));

function getFlavorYScore(item: CocktailRecipeSpecimen): number {
  if (typeof FLAVOR_TENSION_Y[item.id] === "number") {
    return FLAVOR_TENSION_Y[item.id];
  }
  const chillPenalty = (100 - item.balanceAxis.dilutionChill) * 0.55;
  const spiritBoost = item.balanceAxis.spiritStrength * 0.45;
  return Math.max(10, Math.min(95, Math.round(chillPenalty + spiritBoost)));
}

export function CocktailFlavorMatrixView({
  cocktails,
  onSelectCocktail,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
}: CocktailFlavorMatrixViewProps) {
  const [formulaFilter, setFormulaFilter] = useState<CocktailFormulaFamily | "all">("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleCocktails = useMemo(
    () =>
      formulaFilter === "all"
        ? cocktails
        : cocktails.filter((c) => c.formulaFamily === formulaFilter),
    [cocktails, formulaFilter],
  );

  const active = cocktails.find((c) => c.id === hoveredId) ?? null;
  const activeFormulaMeta = active
    ? COCKTAIL_FORMULA_FAMILIES.find((f) => f.id === active.formulaFamily) ?? null
    : null;

  // x maps ABV 6%..36% -> 70..730 (divider at 19.5% => x = 367)
  const mapX = (abv: number) => 70 + (Math.max(0, Math.min(30, abv - 6)) / 30) * 660;
  // y maps Flavor Tension 0..100 -> 385..35 (divider at 50 => y = 210)
  const mapY = (score: number) => 385 - Math.max(0, Math.min(100, score)) * 3.5;

  const sections: VolumeSectionItem[] = [
    {
      id: "compass",
      code: "01",
      label: "ABV × 酸甜苦二维罗盘",
      hint: "公式筛选联动四维平衡读数",
      badge: "24 款",
      render: () => (
        <div className="cocktail-lab-block">
          <div className="cocktail-subsection-head">
            <div>
              <h3>酒精度（ABV %）× 酸甜苦爽倾向二维口味罗盘</h3>
              <small>横轴越右酒精度越高，纵轴越高越偏苦甜草本与纯酒醇厚；点颜色即为真实酒液色泽</small>
            </div>
            <span className="cocktail-count-pill">点击任意圆点直达配方精读</span>
          </div>

          <div className="cocktail-matrix-filter-row" role="tablist" aria-label="按公式筛选罗盘酒款">
            <button
              type="button"
              role="tab"
              aria-selected={formulaFilter === "all"}
              className={formulaFilter === "all" ? "on" : ""}
              onClick={() => setFormulaFilter("all")}
            >
              全部 {cocktails.length} 款
            </button>
            {COCKTAIL_FORMULA_FAMILIES.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={formulaFilter === f.id}
                className={formulaFilter === f.id ? "on" : ""}
                onClick={() => setFormulaFilter(formulaFilter === f.id ? "all" : f.id)}
              >
                <i style={{ background: f.accentHex }} aria-hidden="true" />
                {f.name}
              </button>
            ))}
          </div>

          <div className="cocktail-scatter-wrap">
            <svg
              className="cocktail-scatter"
              viewBox="0 0 760 448"
              role="img"
              aria-label="24 款鸡尾酒 ABV 与酸甜苦爽倾向二维散点罗盘"
            >
              {/* 4 Quadrant Backgrounds aligned to true axes:
                  x = 70 + ((abv - 6) / 30) * 660 => abv 19.5% is x = 367
                  y = 385 - score * 3.5           => score 50 is y = 210 */}
              <rect x="70" y="35" width="297" height="175" className="cquad cquad--bitter" />
              <rect x="367" y="35" width="363" height="175" className="cquad cquad--spirit" />
              <rect x="70" y="210" width="297" height="175" className="cquad cquad--bubbly" />
              <rect x="367" y="210" width="363" height="175" className="cquad cquad--sour" />

              {/* Midpoint Dividers */}
              <line x1="367" y1="35" x2="367" y2="385" className="quad-divider" />
              <line x1="70" y1="210" x2="730" y2="210" className="quad-divider" />

              {/* 4 Quadrant Watermarks */}
              <text className="quadrant-watermark" x="86" y="59">
                苦甜草本开胃区
              </text>
              <text className="quadrant-sub" x="86" y="77">
                低中度 × 意式苦橙 / 烘焙咖啡（开胃微苦）
              </text>

              <text className="quadrant-watermark" x="382" y="180">
                高度纯酒慢酌区
              </text>
              <text className="quadrant-sub" x="382" y="198">
                高度纯烈 × 搅拌大冰（慢酌典范）
              </text>

              <text className="quadrant-watermark" x="86" y="355">
                低度清爽气泡区
              </text>
              <text className="quadrant-sub" x="86" y="373">
                9%–19% × 气泡解渴 / 柔顺酸甜（长饮入门首选）
              </text>

              <text className="quadrant-watermark" x="714" y="355" textAnchor="end">
                酸甜果香易饮区
              </text>
              <text className="quadrant-sub" x="714" y="373" textAnchor="end">
                20%–26% × 鲜青柠橙酒 / 热带杏仁（风味浓郁）
              </text>

              {/* Gridlines & Axis Ticks */}
              {[0, 25, 50, 75, 100].map((v) => (
                <g key={v}>
                  <line x1="70" x2="730" y1={mapY(v)} y2={mapY(v)} />
                  <text className="axis-tick" x="34" y={mapY(v) + 4}>
                    {v === 0 ? "清爽" : v === 50 ? "均衡" : v === 100 ? "苦烈" : v}
                  </text>
                </g>
              ))}
              {[6, 12, 18, 24, 30, 36].map((v) => (
                <g key={v}>
                  <line y1="35" y2="385" x1={mapX(v)} x2={mapX(v)} />
                  <text className="axis-tick" x={mapX(v) - 10} y="409">
                    {v}%
                  </text>
                </g>
              ))}
              <text className="axis-title" x="345" y="434">
                酒精度 ABV (%) →
              </text>
              <text className="axis-title" transform="rotate(-90 18 250)" x="18" y="250">
                酸甜清爽 → 苦甜草本与纯酒张力 →
              </text>

              {/* Cocktail Nodes */}
              {visibleCocktails.map((item) => {
                const x = mapX(item.abvNum ?? 18);
                const y = mapY(getFlavorYScore(item));
                const isHovered = hoveredId === item.id;
                const showLabel =
                  isHovered || formulaFilter !== "all" || FEATURED_LABEL_IDS.has(item.id);
                const labelOnLeft = x > 605;
                const offset = FEATURED_LABEL_OFFSETS[item.id] ?? {
                  dx: labelOnLeft ? -12 : 11,
                  dy: -7,
                  anchor: labelOnLeft ? ("end" as const) : ("start" as const),
                };

                return (
                  <g
                    key={item.id}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(item.id)}
                    onClick={() => onSelectCocktail(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectCocktail(item.id);
                      }
                    }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isHovered ? 11 : 7.5}
                      fill={item.liquorColorHex}
                      stroke={isHovered ? "#155E58" : "#FFFFFF"}
                      strokeWidth={isHovered ? 3 : 2}
                    >
                      <title>
                        {item.title} ({item.abvEstimate} · {COCKTAIL_METHOD_LABELS[item.method]})
                      </title>
                    </circle>
                    {showLabel && (
                      <text
                        className={isHovered ? "node-label is-active" : "node-label"}
                        x={x + offset.dx}
                        y={y + offset.dy}
                        textAnchor={offset.anchor}
                      >
                        {getCocktailShortName(item.title, 8)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Live Readout Panel */}
            <aside className="cocktail-lab-readout" aria-live="polite">
              <span className="cocktail-kicker">LIVE TASTING READOUT · 悬停即时解码</span>
              {active ? (
                <>
                  <div className="cocktail-lab-readout__head">
                    <i style={{ background: active.liquorColorHex }} aria-hidden="true" />
                    <div>
                      <h3>{active.title}</h3>
                      <small>{active.englishTitle}</small>
                    </div>
                  </div>

                  {activeFormulaMeta && (
                    <span className="cocktail-mono-pill is-teal">{activeFormulaMeta.name}</span>
                  )}

                  <div className="cocktail-lab-metrics">
                    <span>
                      <small>酒精度</small>
                      <strong>{active.abvNum ?? "—"}% vol</strong>
                    </span>
                    <span>
                      <small>调酒技法</small>
                      <strong>{COCKTAIL_METHOD_LABELS[active.method].split(" ")[0]}</strong>
                    </span>
                    <span>
                      <small>门槛定位</small>
                      <strong>{COCKTAIL_TIER_LABELS[active.beginnerTier ?? "classic"]}</strong>
                    </span>
                  </div>

                  <div className="cocktail-mini-balance">
                    {(
                      [
                        ["烈度", active.balanceAxis.spiritStrength],
                        ["甜润", active.balanceAxis.sweetRichness],
                        ["酸苦张力", active.balanceAxis.sourBitterTension],
                        ["冰镇清爽", active.balanceAxis.dilutionChill],
                      ] as const
                    ).map(([label, val]) => (
                      <div key={label} className="cocktail-mini-balance__row">
                        <span>{label}</span>
                        <i>
                          <b style={{ width: `${val}%` }} />
                        </i>
                        <em>{val}</em>
                      </div>
                    ))}
                  </div>

                  {active.servingScene && (
                    <p className="cocktail-lab-explain">{active.servingScene}</p>
                  )}

                  <button
                    type="button"
                    className="cocktail-btn-primary"
                    onClick={() => onSelectCocktail(active.id)}
                  >
                    打开配方精读 →
                  </button>
                </>
              ) : (
                <>
                  <h3>悬停任意一枚酒液圆点</h3>
                  <p className="cocktail-lab-explain">
                    把鼠标移到左侧任意圆点上，即可即时查看它的四维风味平衡、所属黄金公式与适饮场景；点击圆点将直接翻开完整酒谱档案。
                  </p>
                  <ul className="cocktail-lab-legend">
                    <li>
                      <strong>左下区：</strong>低度气泡与柔和酸酒（金汤力、莫吉托、威士忌酸）
                    </li>
                    <li>
                      <strong>左上区：</strong>意式苦橙与现萃咖啡（阿佩罗、美式佬、浓缩马天尼）
                    </li>
                    <li>
                      <strong>右下区：</strong>风味饱满酸甜短饮（代基里、迈泰、玛格丽特、边车）
                    </li>
                    <li>
                      <strong>右上区：</strong>纯烈搅拌深夜慢酌（尼格罗尼、曼哈顿、古典、马天尼）
                    </li>
                  </ul>
                </>
              )}
            </aside>
          </div>
        </div>
      ),
    },
    {
      id: "ladders",
      code: "02",
      label: "酒吧点单四条进阶阶梯",
      hint: "从柠檬茶 / 冰美式 / 果茶出发",
      badge: "4 条路线",
      render: () => (
        <section
          className="cocktail-ladders-section"
          aria-label="从你平时爱喝的饮料出发 酒吧点单四条进阶阶梯"
        >
          <div className="cocktail-subsection-head">
            <div>
              <span className="cocktail-kicker">TASTE UPGRADE LADDERS · 酒吧点单进阶路线图</span>
              <h3>从你平时爱喝的饮料出发 → 酒吧点单 4 条进阶阶梯</h3>
              <small>找一条贴近你日常习惯的起点，循序渐进解锁经典鸡尾酒宇宙，点击任意一步直达配方精读</small>
            </div>
          </div>

          <div className="cocktail-ladders-stack">
            {COCKTAIL_PROGRESSION_LADDERS.map((ladder) => (
              <article
                key={ladder.id}
                className="cocktail-ladder-card"
                style={{ "--ladder-accent": ladder.accentHex } as CSSProperties}
              >
                <header className="cocktail-ladder-card__head">
                  <span className="cocktail-ladder-anchor">{ladder.startAnchor}</span>
                  <h4>{ladder.title}</h4>
                  <p>{ladder.subtitle}</p>
                </header>

                <ol className="cocktail-ladder-steps">
                  {ladder.steps.map((step, index) => {
                    const item = cocktails.find((c) => c.id === step.cocktailId);
                    if (!item) return null;
                    return (
                      <li key={step.cocktailId}>
                        <button
                          type="button"
                          className="cocktail-ladder-step-btn"
                          onClick={() => onSelectCocktail(item.id)}
                        >
                          <div className="cocktail-ladder-step__top">
                            <span className="cocktail-ladder-no">0{index + 1}</span>
                            <small>{step.stageTag}</small>
                            <i
                              className="cocktail-swatch-dot"
                              style={{ background: item.liquorColorHex }}
                              aria-hidden="true"
                            />
                          </div>
                          <strong>{item.title}</strong>
                          <div className="cocktail-ladder-badges">
                            <span>{item.abvEstimate}</span>
                            <span>{COCKTAIL_METHOD_LABELS[item.method].split(" ")[0]}</span>
                          </div>
                          <p>{step.whyNext}</p>
                          <span className="cocktail-ladder-cta">看这杯配方 →</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="cocktail-space cocktail-matrix">
      <VolumeSectionStage
        volumeCode="02"
        kicker="VOLUME 02 · 二维口味罗盘与饮品进阶阶梯"
        title="口味罗盘与进阶阶梯"
        summary="二维罗盘看酒精度与酸甜苦爽坐标，进阶阶梯从日常爱喝的饮料无缝切换到清吧点单。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={{
          label: "01 · 六大公式",
          onNavigate: () => onNavigateSubView("formulas"),
        }}
        nextVolume={{
          label: "03 · 24款酒单",
          onNavigate: () => onNavigateSubView("menu"),
        }}
        accentHex="#155E58"
        testId="cocktail-matrix-view"
      />
    </div>
  );
}
