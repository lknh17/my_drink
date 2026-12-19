import { useMemo, useState } from "react";
import { cocktailToFootprint, useDrinkFootprints } from "../../../../core/drinkFootprints";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  COCKTAIL_BASE_SPIRITS,
  COCKTAIL_FORMULA_FAMILIES,
  COCKTAIL_METHOD_LABELS,
  COCKTAIL_ROLE_LABELS,
  COCKTAIL_TIER_LABELS,
} from "../../content/cocktailGuideData";
import type {
  CocktailBaseSpirit,
  CocktailFormulaFamily,
  CocktailMethod,
  CocktailRecipeSpecimen,
} from "../../types";
import { CocktailGlassIllustration } from "./CocktailGlassIllustration";

export interface CocktailMenuReaderProps {
  cocktails: CocktailRecipeSpecimen[];
  selectedCocktailId: string | null;
  selectedFormula: CocktailFormulaFamily | "all";
  selectedSpirit: CocktailBaseSpirit | "all";
  onSelectFormula: (formula: CocktailFormulaFamily | "all") => void;
  onSelectSpirit: (spirit: CocktailBaseSpirit | "all") => void;
  onSelectCocktail: (id: string | null) => void;
}

type BeginnerTierFilter = "all" | "easy" | "classic" | "advanced";

function strengthBodyPlain(abvNum: number): string {
  if (abvNum <= 13) return "低度清爽 · 像轻松长饮不易醉";
  if (abvNum <= 22) return "中度微醺 · 酸甜果香层次鲜明";
  return "高度纯酒 · 适合小口慢酌细品";
}

function tasteBiasPlain(item: CocktailRecipeSpecimen): string {
  const { sweetRichness, sourBitterTension, dilutionChill, spiritStrength } = item.balanceAxis;
  if (item.formulaFamily === "spritz-aperitivo" || item.id.includes("negroni") || item.id === "boulevardier") {
    return "苦甜草本交织 · 柑橘微苦后回甘";
  }
  if (item.id === "espresso-martini") {
    return "现萃咖啡微苦 × 焦糖丝绒甜润";
  }
  if (sourBitterTension >= 68 && dilutionChill >= 70) {
    return "鲜爽柑橘酸甜主导 · 几乎不苦";
  }
  if (dilutionChill >= 90) {
    return "冰凉气泡干爽 · 轻甜利落解腻";
  }
  if (spiritStrength >= 88 && sweetRichness <= 25) {
    return "极干冷峻纯酒 · 零甜度松柏草本";
  }
  return "橡木香草微甜 · 醇厚香料回甘";
}

export function CocktailMenuReader({
  cocktails,
  selectedCocktailId,
  selectedFormula,
  selectedSpirit,
  onSelectFormula,
  onSelectSpirit,
  onSelectCocktail,
}: CocktailMenuReaderProps) {
  const [tier, setTier] = useState<BeginnerTierFilter>("all");
  const [method, setMethod] = useState<CocktailMethod | "all">("all");
  const [passport, setPassport] = useState<"all" | "tasted" | "wish">("all");
  const [query, setQuery] = useState("");

  const { isTasted, isWishlisted, toggleTasted, toggleWishlist, getNote, updateNote } =
    useDrinkFootprints();

  const filtered = useMemo(
    () =>
      cocktails.filter((c) => {
        const cTier = c.beginnerTier ?? "classic";
        if (tier !== "all" && cTier !== tier) return false;
        if (method !== "all" && c.method !== method) return false;
        if (selectedFormula !== "all" && c.formulaFamily !== selectedFormula) return false;
        if (selectedSpirit !== "all" && c.baseSpirit !== selectedSpirit) return false;
        if (passport === "tasted" && !isTasted(c.id)) return false;
        if (passport === "wish" && !isWishlisted(c.id)) return false;
        if (query.trim()) {
          const haystack = [
            c.title,
            c.englishTitle,
            c.eraOrOrigin,
            c.flavorTags.join(" "),
            c.ingredients.map((i) => i.name).join(" "),
            c.howToOrderTip ?? "",
            c.servingScene ?? "",
          ]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(query.trim().toLowerCase())) return false;
        }
        return true;
      }),
    [
      cocktails,
      tier,
      method,
      selectedFormula,
      selectedSpirit,
      passport,
      query,
      isTasted,
      isWishlisted,
    ]
  );

  const active =
    cocktails.find((c) => c.id === selectedCocktailId) ?? filtered[0] ?? cocktails[0];

  if (!active) {
    return <section className="cocktail-empty">酒单正在整理中。</section>;
  }

  const activeIndex = cocktails.findIndex((c) => c.id === active.id) + 1;
  const activeFormulaMeta = COCKTAIL_FORMULA_FAMILIES.find(
    (f) => f.id === active.formulaFamily
  );
  const activeSpiritMeta = COCKTAIL_BASE_SPIRITS.find((s) => s.id === active.baseSpirit);
  const activeTier = active.beginnerTier ?? "classic";
  const maxMl = Math.max(...active.ingredients.map((i) => i.amountMl), 1);
  const totalMl = active.ingredients.reduce((sum, i) => sum + i.amountMl, 0);
  const footprint = cocktailToFootprint(active, getNote(active.id));
  const hasRealPhoto = Boolean(active.hasLocalPhoto && active.photoUrl);

  const resetAllFilters = () => {
    setTier("all");
    setMethod("all");
    setPassport("all");
    setQuery("");
    onSelectFormula("all");
    onSelectSpirit("all");
  };

  return (
    <section className="cocktail-menu-layout" data-testid="cocktail-menu-view">
      {/* Left Artisanal Terrace Menu Board */}
      <aside className="cocktail-board" aria-label="24 款经典鸡尾酒筛选目录">
        <header className="cocktail-board__head">
          <div>
            <small>TONIGHT&apos;S TERRACE LIST</small>
            <h2>24 款经典酒单</h2>
          </div>
          <span className="cocktail-board__count">
            {filtered.length} / {cocktails.length}
          </span>
        </header>

        <div className="cocktail-board__controls">
          <input
            aria-label="搜索鸡尾酒"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜中英文名 / 基酒 / 原料 / 口感…"
          />

          <div className="cocktail-filter-block">
            <span className="cocktail-filter-label">入门友好度</span>
            <div className="cocktail-filter-row" role="group" aria-label="按入门友好度筛选">
              {(["all", "easy", "classic", "advanced"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={tier === v ? "on" : ""}
                  data-testid={`cocktail-tier-${v}`}
                  onClick={() => setTier(v)}
                >
                  {v === "all" ? "全部" : COCKTAIL_TIER_LABELS[v]}
                </button>
              ))}
            </div>
          </div>

          <div className="cocktail-filter-block">
            <span className="cocktail-filter-label">调酒技法</span>
            <div className="cocktail-filter-row" role="group" aria-label="按调酒技法筛选">
              {(["all", "stirred", "shaken", "built"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={method === v ? "on" : ""}
                  onClick={() => setMethod(v)}
                >
                  {v === "all" ? "全部" : COCKTAIL_METHOD_LABELS[v].split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <select
            aria-label="按六大公式筛选"
            value={selectedFormula}
            onChange={(e) =>
              onSelectFormula(e.target.value as CocktailFormulaFamily | "all")
            }
          >
            <option value="all">全部六大黄金公式</option>
            {COCKTAIL_FORMULA_FAMILIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <select
            aria-label="按六大基酒筛选"
            value={selectedSpirit}
            onChange={(e) =>
              onSelectSpirit(e.target.value as CocktailBaseSpirit | "all")
            }
          >
            <option value="all">全部六大基酒</option>
            {COCKTAIL_BASE_SPIRITS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <div className="cocktail-filter-row">
            {(["all", "tasted", "wish"] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={passport === v ? "on" : ""}
                onClick={() => setPassport(v)}
              >
                {v === "all" ? "全部馆藏" : v === "tasted" ? "✓ 喝过" : "☆ 想喝"}
              </button>
            ))}
          </div>
        </div>

        <nav className="cocktail-board__list" aria-label="匹配鸡尾酒列表">
          {filtered.length === 0 ? (
            <div className="cocktail-board__empty">
              <p>当前筛选组合下暂无匹配鸡尾酒。</p>
              <button type="button" onClick={resetAllFilters}>
                重置全部筛选
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const no = cocktails.findIndex((c) => c.id === item.id) + 1;
              const itemTier = item.beginnerTier ?? "classic";
              return (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === active.id ? "cocktail-line on" : "cocktail-line"}
                  onClick={() => onSelectCocktail(item.id)}
                >
                  <b>{String(no).padStart(2, "0")}</b>
                  <span>
                    <strong>{item.title}</strong>
                    <small>
                      {COCKTAIL_TIER_LABELS[itemTier]} · {item.abvNum ?? "—"}% ·{" "}
                      {COCKTAIL_METHOD_LABELS[item.method].split(" ")[0]}
                    </small>
                  </span>
                  <i style={{ background: item.liquorColorHex }} aria-hidden="true" />
                </button>
              );
            })
          )}
        </nav>
      </aside>

      {/* Right Sunlit Terrace Dossier */}
      <article className="cocktail-dossier">
        <header className="cocktail-dossier__head">
          <span className="cocktail-brass-index">{String(activeIndex).padStart(2, "0")}</span>
          <div className="cocktail-dossier__title">
            <div className="cocktail-dossier__badges">
              {activeFormulaMeta && (
                <span className="cocktail-mono-pill is-teal">{activeFormulaMeta.name}</span>
              )}
              <span className={`cocktail-tier-pill is-${activeTier}`}>
                {COCKTAIL_TIER_LABELS[activeTier]}
              </span>
              {activeSpiritMeta && (
                <span className="cocktail-mono-pill is-brass">
                  基酒 · {activeSpiritMeta.name.replace(/\s+[A-Za-z].*$/, "")}
                </span>
              )}
              {active.isEasternFusion && (
                <span className="cocktail-eastern-badge">东方风土融合</span>
              )}
            </div>
            <h2>{active.title}</h2>
            <p>
              <em>{active.englishTitle}</em> · {active.eraOrOrigin}
            </p>
          </div>
        </header>

        {/* Top "3 Seconds to Understand This Cocktail" Card */}
        <section className="cocktail-beginner-card" aria-label="三秒读懂这杯鸡尾酒">
          <header>
            <small>3-SECOND DECODER</small>
            <h3>三秒读懂这杯鸡尾酒</h3>
          </header>
          <div>
            <article>
              <b>微醺烈度体感</b>
              <strong>{strengthBodyPlain(active.abvNum ?? 18)}</strong>
              <span>{active.abvEstimate}</span>
            </article>
            <article>
              <b>酸甜苦偏向</b>
              <strong>{tasteBiasPlain(active)}</strong>
              <span>{active.flavorTags.slice(0, 2).join(" · ")}</span>
            </article>
            <article>
              <b>质感与杯冰特征</b>
              <strong>{COCKTAIL_METHOD_LABELS[active.method]}</strong>
              <span>
                {active.glassware.split("（")[0]} · {active.iceSpec}
              </span>
            </article>
            <article>
              <b>酒吧怎么点 / 定制</b>
              <strong>{active.howToOrderTip ?? "按经典原版点单，先品平衡再微调甜酸。"}</strong>
            </article>
          </div>
        </section>

        {/* Visual Showcase: Dual Photo+SVG for the 8 local-photo classics, Sleek SVG+Ratio Anatomy for the 16 newly added */}
        <div className={hasRealPhoto ? "cocktail-hero-dual" : "cocktail-hero-vector"}>
          {hasRealPhoto ? (
            <div className="cocktail-dual-media">
              <EditorialDrinkPhoto
                src={assetUrl(active.photoUrl ?? "")}
                alt={`${active.title}实拍`}
                aspectRatio="4/3"
                accentHex="#155E58"
                badge="馆藏成品实拍"
                fallbackKind="wine-decanter"
              />
              <div className="cocktail-glass-panel">
                <CocktailGlassIllustration
                  glassKind={active.glassKind ?? "rocks"}
                  ingredients={active.ingredients}
                  liquorColorHex={active.liquorColorHex}
                  glassLabel={active.glassware.split("（")[0]}
                  iceSpec={active.iceSpec}
                  garnish={active.garnish}
                />
              </div>
            </div>
          ) : (
            <div className="cocktail-vector-stage">
              <CocktailGlassIllustration
                glassKind={active.glassKind ?? "rocks"}
                ingredients={active.ingredients}
                liquorColorHex={active.liquorColorHex}
                glassLabel={active.glassware}
                iceSpec={active.iceSpec}
                garnish={active.garnish}
              />
              <p className="cocktail-vector-caption">
                杯中色带按配方真实毫升比例自下而上堆叠，呈现 <strong>{totalMl} ml</strong> 液态建筑构造
              </p>
            </div>
          )}

          {/* Right/Bottom Ratio Anatomy & Specs */}
          <div className="cocktail-anatomy-box">
            <div className="cocktail-anatomy-head">
              <span className="cocktail-kicker">LIQUID ARCHITECTURE · 配方比例解剖</span>
              <span className="cocktail-mono-pill">总原液 {totalMl} ml</span>
            </div>

            <div className="cocktail-ingredient-bars">
              {active.ingredients.map((part) => (
                <div key={part.name} className="cocktail-ing-row">
                  <div className="cocktail-ing-row__top">
                    <span className="cocktail-ing-name">
                      <i style={{ background: part.colorHex }} aria-hidden="true" />
                      <strong>{part.name}</strong>
                    </span>
                    <span className="cocktail-ing-meta">
                      <small>{COCKTAIL_ROLE_LABELS[part.role]}</small>
                      <b>{part.amountMl} ml</b>
                    </span>
                  </div>
                  <div className="cocktail-ing-track">
                    <span
                      style={{
                        width: `${Math.max(8, Math.round((part.amountMl / maxMl) * 100))}%`,
                        background: part.colorHex,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="cocktail-bar-specs">
              <span>
                <small>调酒技法</small>
                <b>{COCKTAIL_METHOD_LABELS[active.method]}</b>
              </span>
              <span>
                <small>标准杯型</small>
                <b>{active.glassware}</b>
              </span>
              <span>
                <small>冰块规格</small>
                <b>{active.iceSpec}</b>
              </span>
              <span>
                <small>装饰与顶香</small>
                <b>{active.garnish}</b>
              </span>
            </div>
          </div>
        </div>

        {/* 4-Axis Balance Meter */}
        <section className="cocktail-balance-panel" aria-label="四维风味平衡仪">
          <header>
            <span className="cocktail-kicker">FOUR-AXIS BALANCE · 四维平衡计量条</span>
            <small>满分 100，快速读懂酒精力量、甜润厚度、酸苦张力与冰镇清爽度</small>
          </header>
          <div className="cocktail-balance-grid">
            {(
              [
                ["烈度", "酒精骨架力量", active.balanceAxis.spiritStrength, "#155E58"],
                ["甜润", "糖分与果香圆润度", active.balanceAxis.sweetRichness, "#B0822D"],
                ["酸苦张力", "柑橘鲜酸或苦精药草", active.balanceAxis.sourBitterTension, "#C73E3A"],
                ["冰镇清爽度", "融水稀释与碳酸解渴感", active.balanceAxis.dilutionChill, "#2F7D85"],
              ] as const
            ).map(([label, desc, value, barColor]) => (
              <div key={label} className="cocktail-balance-item">
                <div className="cocktail-balance-item__top">
                  <strong>{label}</strong>
                  <small>{desc}</small>
                  <b>{value}</b>
                </div>
                <div className="cocktail-balance-track">
                  <span style={{ width: `${value}%`, background: barColor }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Serving Scene & How to Order Box */}
        <section className="cocktail-scene-box" aria-label="侍饮场景与点单贴士">
          <header>
            <span className="cocktail-kicker">SERVING SCENE &amp; ORDERING · 侍饮场景与点单贴士</span>
          </header>
          <div className="cocktail-scene-grid">
            <p>
              <strong>什么场合喝最搭：</strong>
              {active.servingScene ?? "适合作为经典清吧微醺体验，按个人酒量慢饮感受层次。"}
            </p>
            <p>
              <strong>吧台定制贴士：</strong>
              {active.howToOrderTip ?? "可以告诉调酒师偏好稍干或稍甜，现场微调糖浆与鲜酸比例。"}
            </p>
          </div>
        </section>

        <blockquote className="cocktail-tagline">“{active.tagline}”</blockquote>

        {/* Numbered Bartender's Sequence */}
        <section className="cocktail-steps-panel" aria-label="调酒师制作步骤">
          <header>
            <span className="cocktail-kicker">BARTENDER&apos;S SEQUENCE · 调酒师四步节拍</span>
            <h3>在家也能照着做的标准出品步骤</h3>
          </header>
          <ol className="cocktail-steps-grid">
            {active.preparationSteps.map((step, i) => (
              <li key={step}>
                <span className="cocktail-step-badge">0{i + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Flavor Tags + Essay */}
        <div className="cocktail-tags-row">
          {active.flavorTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <p className="cocktail-essay">{active.essay}</p>

        {/* Passport Check-in & Tasting Notes */}
        <div className="cocktail-passport">
          <button
            type="button"
            className={isTasted(active.id) ? "on" : ""}
            onClick={() => toggleTasted(footprint)}
          >
            ✓ 喝过
          </button>
          <button
            type="button"
            className={isWishlisted(active.id) ? "on is-wish" : ""}
            onClick={() => toggleWishlist(footprint)}
          >
            ☆ 想喝
          </button>
          <textarea
            aria-label="鸡尾酒品饮笔记"
            value={getNote(active.id)}
            onChange={(e) => updateNote(active.id, e.target.value, footprint)}
            placeholder="记下你在哪家清吧喝到这杯酒，它的冰块融水、甜酸平衡或自调微调比例…"
          />
        </div>
      </article>
    </section>
  );
}
