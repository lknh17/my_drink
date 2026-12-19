import { useMemo, useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { useDrinkFootprints, worldSpiritToFootprint } from "../../../../core/drinkFootprints";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  SPIRIT_LEVEL_LABELS,
  getSpiritBeginnerLevel,
  parseSpiritAbv,
  type SpiritBeginnerLevel,
} from "../../content/spiritsGuideData";
import type {
  SpiritCaskTypeSpec,
  WhiskyRegionSpec,
  WorldSpiritCategory,
  WorldSpiritSpecimen,
} from "../../types";

interface Props {
  specimens: WorldSpiritSpecimen[];
  regions: WhiskyRegionSpec[];
  casks: SpiritCaskTypeSpec[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const CATEGORY_OPTIONS: Array<[WorldSpiritCategory | "all", string]> = [
  ["all", "全部六大基酒"],
  ["single-malt-whisky", "威士忌"],
  ["cognac-brandy", "白兰地与干邑"],
  ["rum", "朗姆酒"],
  ["gin", "金酒"],
  ["agave-tequila-mezcal", "龙舌兰与梅兹卡尔"],
  ["vodka", "伏特加与阿夸维特"],
];

const CATEGORY_LABELS: Record<WorldSpiritCategory, string> = {
  "single-malt-whisky": "威士忌",
  "cognac-brandy": "白兰地与干邑",
  rum: "朗姆酒",
  gin: "金酒",
  "agave-tequila-mezcal": "龙舌兰 / 梅兹卡尔",
  vodka: "伏特加 / 阿夸维特",
};

const RADAR_LABELS: Record<keyof WorldSpiritSpecimen["radar"], string> = {
  peatOrSmoke: "烟熏泥煤",
  caskRichness: "桶脂甜润",
  floralFruity: "花果草本",
  spiceWarmth: "香辛暖度",
  finishLength: "余韵长度",
};

function decodeSpiritInThreeSeconds(spirit: WorldSpiritSpecimen) {
  const abv = parseSpiritAbv(spirit.abv);
  const level = getSpiritBeginnerLevel(spirit);

  const heatFeel =
    abv >= 50
      ? `强劲桶强（${spirit.abv}）· 须小口或滴水`
      : abv >= 45
        ? `饱满有劲（${spirit.abv}）· 油脂立体`
        : `柔顺亲切（${spirit.abv}）· 极少呛喉`;

  let smokeFeel = "0 烟熏 · 纯净零压力";
  if (spirit.peatPpm !== undefined) {
    if (spirit.peatPpm === 0) smokeFeel = "0 PPM · 无泥煤清雅";
    else if (spirit.peatPpm <= 10) smokeFeel = `${spirit.peatPpm} PPM · 森林清凉微烟`;
    else if (spirit.peatPpm <= 25) smokeFeel = `${spirit.peatPpm} PPM · 海风中度烟熏`;
    else smokeFeel = `${spirit.peatPpm} PPM · 艾雷硬核重泥煤`;
  } else if (spirit.radar.peatOrSmoke >= 60) {
    smokeFeel = "地坑柴火烟熏（非泥煤）";
  }

  let caskSweetness = "无桶陈 · 透明植物本味";
  if (spirit.radar.caskRichness >= 85) {
    caskSweetness = "重桶丰腴 · 果干黑巧焦糖";
  } else if (spirit.radar.caskRichness >= 60) {
    caskSweetness = "中厚桶陈 · 香草蜂蜜坚果";
  } else if (spirit.radar.caskRichness >= 15) {
    caskSweetness = "轻桶微陈 · 淡淡木香托底";
  }

  let quickServe = "闻香杯纯饮小啜";
  if (abv >= 50) quickServe = "分次滴 2–5 滴软水或配透明大冰球";
  else if (spirit.category === "gin") quickServe = "1:3 冰镇汤力水 / 苏打高球";
  else if (spirit.category === "vodka" && spirit.radar.caskRichness < 10) {
    quickServe = "冷藏至 6–8℃ 小杯纯饮或配冰苏打";
  } else if ((spirit.peatPpm ?? 0) >= 35) {
    quickServe = "闻香杯醒酒后滴 1–2 滴软水破香";
  } else if (spirit.id === "hakushu-12") {
    quickServe = "1:3 超冰苏打做森林 Highball 或纯饮";
  }

  const audience =
    level === "gentle"
      ? "怕辣新手、果香甜润党、第一瓶纯饮入门"
      : level === "bold"
        ? "桶强原酒爱好者、泥煤烟熏老饕、猎奇进阶者"
        : "想从基础款跨向产区特色与复杂桶陈的进阶饮者";

  return { heatFeel, smokeFeel, caskSweetness, quickServe, audience, level };
}

export function SpiritsMonographReader({
  specimens,
  regions,
  casks,
  selectedId,
  onSelect,
}: Props) {
  const [levelFilter, setLevelFilter] = useState<SpiritBeginnerLevel | "all">("all");
  const [category, setCategory] = useState<WorldSpiritCategory | "all">("all");
  const [region, setRegion] = useState("all");
  const [cask, setCask] = useState("all");
  const [peat, setPeat] = useState<"all" | "peat" | "no">("all");
  const [status, setStatus] = useState<"all" | "tasted" | "wish">("all");
  const [q, setQ] = useState("");

  const fp = useDrinkFootprints();

  const list = useMemo(
    () =>
      specimens.filter(
        (x) =>
          (levelFilter === "all" || getSpiritBeginnerLevel(x) === levelFilter) &&
          (category === "all" || x.category === category) &&
          (region === "all" || x.whiskyRegionId === region) &&
          (cask === "all" || x.caskTypeIds?.includes(cask)) &&
          (peat === "all" ||
            (peat === "peat"
              ? (x.peatPpm ?? 0) > 0 || x.radar.peatOrSmoke >= 40
              : (x.peatPpm ?? 0) === 0 && x.radar.peatOrSmoke < 40)) &&
          (status === "all" ||
            (status === "tasted" ? fp.isTasted(x.id) : fp.isWishlisted(x.id))) &&
          `${x.title}${x.originRegion}${x.baseMaterial}${x.caskAndAging}${x.nosesAndPalate.join("")}`
            .toLowerCase()
            .includes(q.toLowerCase())
      ),
    [specimens, levelFilter, category, region, cask, peat, status, q, fp]
  );

  const active = specimens.find((x) => x.id === selectedId) ?? list[0] ?? specimens[0];
  if (!active) return null;

  const record = worldSpiritToFootprint(active, fp.getNote(active.id));
  const decoded = decodeSpiritInThreeSeconds(active);

  const resetAllFilters = () => {
    setLevelFilter("all");
    setCategory("all");
    setRegion("all");
    setCask("all");
    setPeat("all");
    setStatus("all");
    setQ("");
  };

  return (
    <section className="spirit-volume spirits-monographs" data-testid="spirits-monographs-view">
      <header className="spirits-section-head">
        <span className="spirit-kicker">VOLUME 03 · 32 款殿堂名酒本纪</span>
        <h2>32 款名酒 · 先看三秒白话译码，再读完整侍酒长文</h2>
        <p>
          左侧酒架支持按「初饮柔顺 / 经典进阶 / 硬核重口」、六大基酒、产区、橡木桶与泥煤自由筛选；右侧每瓶先用五张直白体感卡帮你在三秒内预判口感，再附上买酒与不辣喉喝法。
        </p>
      </header>

      <div className="monograph-layout">
        {/* Left Rack Board */}
        <aside className="rack-index" aria-label="32 款烈酒筛选酒架">
          <header className="rack-index__head">
            <div>
              <small>CELLAR LIBRARY RACK</small>
              <h3>32 款典藏酒架</h3>
            </div>
            <span className="rack-index__count">
              {list.length} / {specimens.length}
            </span>
          </header>

          <div className="rack-controls">
            <input
              aria-label="搜索烈酒"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜酒名 / 产区 / 原料 / 桶型或香气…"
            />

            <div className="rack-filter-block">
              <span className="rack-filter-label">入门友好度</span>
              <div className="rack-filter-row" role="group" aria-label="按入门友好度筛选">
                {(["all", "gentle", "classic", "bold"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={levelFilter === lvl ? "on" : ""}
                    data-testid={`spirits-level-${lvl}`}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl === "all" ? "全部" : SPIRIT_LEVEL_LABELS[lvl]}
                  </button>
                ))}
              </div>
            </div>

            <div className="rack-select-grid">
              <select
                aria-label="按六大基酒筛选"
                value={category}
                onChange={(e) => setCategory(e.target.value as WorldSpiritCategory | "all")}
              >
                {CATEGORY_OPTIONS.map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>

              <select
                aria-label="按威士忌产区筛选"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                <option value="all">全部产区</option>
                {regions.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="按橡木桶型筛选"
                value={cask}
                onChange={(e) => setCask(e.target.value)}
              >
                <option value="all">全部桶型</option>
                {casks.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="按泥煤烟熏筛选"
                value={peat}
                onChange={(e) => setPeat(e.target.value as "all" | "peat" | "no")}
              >
                <option value="all">烟熏不限</option>
                <option value="peat">带泥煤 / 烟熏</option>
                <option value="no">无泥煤纯净</option>
              </select>
            </div>

            <div className="rack-filter-row" role="group" aria-label="按品饮足迹筛选">
              {(["all", "tasted", "wish"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={status === st ? "on" : ""}
                  onClick={() => setStatus(st)}
                >
                  {st === "all" ? "全部馆藏" : st === "tasted" ? "✓ 喝过" : "☆ 想喝"}
                </button>
              ))}
            </div>
          </div>

          <nav className="rack-index__list" aria-label="匹配烈酒列表">
            {list.length === 0 ? (
              <div className="rack-empty">
                <p>当前筛选组合下暂无匹配酒款。</p>
                <button type="button" onClick={resetAllFilters}>
                  重置全部筛选
                </button>
              </div>
            ) : (
              list.map((x) => {
                const lvl = getSpiritBeginnerLevel(x);
                return (
                  <button
                    key={x.id}
                    type="button"
                    className={active.id === x.id ? "rack-line on" : "rack-line"}
                    onClick={() => onSelect(x.id)}
                  >
                    <EditorialDrinkPhoto
                      src={assetUrl(x.photoUrl ?? "")}
                      alt={x.title}
                      aspectRatio="1/1"
                      fit="contain"
                      fallbackKind="bottle"
                    />
                    <span>
                      <strong>{x.title}</strong>
                      <small>
                        {SPIRIT_LEVEL_LABELS[lvl]} · {x.abv} · {x.originRegion}
                      </small>
                    </span>
                    <i
                      className="rack-line__swatch"
                      style={{ background: x.liquorColorHex }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })
            )}
          </nav>
        </aside>

        {/* Right Dossier */}
        <article className="dossier">
          <header className="dossier-top-header">
            <div className="dossier-top-header__badges">
              <span className="spirits-mono-pill is-copper">
                {CATEGORY_LABELS[active.category]}
              </span>
              <span className={`spirits-level-pill is-${decoded.level}`}>
                {SPIRIT_LEVEL_LABELS[decoded.level]}
              </span>
              {active.ageStatement && (
                <span className="spirits-mono-pill is-amber">{active.ageStatement}</span>
              )}
              {active.peatPpm !== undefined && (
                <span className="spirits-mono-pill">PEAT {active.peatPpm} PPM</span>
              )}
            </div>
            <h2>{active.title}</h2>
            <p className="dossier-origin-line">
              {active.originRegion} · {active.abv} · 原料：{active.baseMaterial}
            </p>
          </header>

          {/* 「三秒读懂这瓶烈酒」白话译码卡 */}
          <section
            className="spirits-beginner-card"
            aria-label="三秒读懂这瓶烈酒 白话译码卡"
            data-testid="spirits-beginner-decoder"
          >
            <header>
              <small>3-SECOND DECODER · 新手白话译码</small>
              <h3>三秒读懂这瓶烈酒</h3>
            </header>
            <div className="spirits-beginner-card__grid">
              <article>
                <b>酒精烈度体感</b>
                <strong>{decoded.heatFeel}</strong>
              </article>
              <article>
                <b>泥煤烟熏等级</b>
                <strong>{decoded.smokeFeel}</strong>
              </article>
              <article>
                <b>橡木桶甜润感</b>
                <strong>{decoded.caskSweetness}</strong>
              </article>
              <article>
                <b>推荐喝法</b>
                <strong>{decoded.quickServe}</strong>
              </article>
              <article className="is-wide">
                <b>适合人群</b>
                <strong>{decoded.audience}</strong>
              </article>
            </div>
          </section>

          <div className="dossier-hero">
            <EditorialDrinkPhoto
              src={assetUrl(active.photoUrl ?? "")}
              alt={active.title}
              aspectRatio="3/4"
              fit="contain"
              badge="CELLAR DOSSIER"
              accentHex="#9C4F24"
              fallbackKind="bottle"
            />
            <div className="dossier-hero__meta">
              <div className="dossier-swatch-block">
                <small>酒液自然琥珀色阶</small>
                <div
                  className="liquor-swatch"
                  style={{ "--swatch": active.liquorColorHex } as CSSProperties}
                />
              </div>

              <blockquote className="dossier-tagline">“{active.tagline}”</blockquote>

              <div className="dossier-aromas">
                <small>核心闻香与入口风味</small>
                <div className="spirits-chip-list">
                  {active.nosesAndPalate.map((note) => (
                    <span key={note}>{note}</span>
                  ))}
                </div>
              </div>

              <div className="still-cask-grid">
                <section className="cellar-card">
                  <small>POT / COLUMN STILL</small>
                  <h3>蒸馏器形制</h3>
                  <p>{active.stillType}</p>
                </section>
                <section className="cellar-card">
                  <small>CASK MATURATION</small>
                  <h3>橡木桶与熟成</h3>
                  <p>{active.caskAndAging}</p>
                </section>
              </div>
            </div>
          </div>

          {/* Five-Dimension Sensory Bars */}
          <div className="radar-bars" aria-label="五维感官强度">
            {(Object.entries(active.radar) as Array<[keyof WorldSpiritSpecimen["radar"], number]>).map(
              ([k, v]) => (
                <div key={k} className="radar-bar-col">
                  <b>{v}</b>
                  <span className="radar-bar-track" aria-hidden="true">
                    <i style={{ "--score": `${Math.max(4, v)}%` } as CSSProperties} />
                  </span>
                  <span className="radar-bar-label">{RADAR_LABELS[k]}</span>
                </div>
              )
            )}
          </div>

          {/* Practical Serving Advice */}
          <aside className="spirits-serving-box">
            <span className="spirit-kicker">SERVING RITUAL · 侍酒与不辣喉喝法</span>
            <p>{active.servingNote}</p>
          </aside>

          {/* Full 150-210 char Monograph Essay */}
          <div className="dossier-essay-block">
            <h3>品鉴与选购长文精读</h3>
            <p className="dossier-essay">{active.essay}</p>
          </div>

          {/* Passport Actions */}
          <div className="passport-panel">
            <div className="passport-row">
              <button
                type="button"
                className={fp.isTasted(active.id) ? "on" : ""}
                onClick={() => fp.toggleTasted(record)}
              >
                ✓ 喝过
              </button>
              <button
                type="button"
                className={fp.isWishlisted(active.id) ? "on is-wish" : ""}
                onClick={() => fp.toggleWishlist(record)}
              >
                ☆ 想喝
              </button>
            </div>
            <textarea
              className="note-box"
              aria-label="品饮笔记"
              value={fp.getNote(active.id)}
              onChange={(e) => fp.updateNote(active.id, e.target.value, record)}
              placeholder="记下你的闻香层次、滴水前后的变化、配餐心得或想买的下一瓶…"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
