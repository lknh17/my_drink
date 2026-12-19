import { useMemo, useState } from "react";
import { beerMonographToFootprint, useDrinkFootprints } from "../../../../core/drinkFootprints";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import type {
  BeerFermentationFamily,
  BeerGlassId,
  BeerMonograph,
  BeerStyleCategoryId,
  WineCompendiumBundle,
} from "../../types";
import { BeerGlassIllustration } from "./BeerGlassIllustration";

interface Props {
  bundle: WineCompendiumBundle;
  selectedStyle: BeerStyleCategoryId | "all";
  selectedBeerId: string | null;
  onSelectStyle: (style: BeerStyleCategoryId | "all") => void;
  onSelectBeer: (id: string | null) => void;
}

type BeginnerLevel = "all" | "beginner" | "intermediate" | "bold";

const RADAR_KEYS = [
  ["hopBitterness", "酒花苦度"],
  ["hopAroma", "酒花果香"],
  ["maltSweetness", "麦芽甜润"],
  ["roastBody", "烘焙焦香"],
  ["crispnessOrSour", "杀口清爽度"],
] as const;

function FlavorRadar({ values }: { values: Record<(typeof RADAR_KEYS)[number][0], number> }) {
  const pts = RADAR_KEYS.map(([key], i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const r = (72 * values[key]) / 100;
    return `${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}`;
  }).join(" ");

  return (
    <svg className="beer-radar" viewBox="-38 -22 276 244" role="img" aria-label="五维风味雷达图">
      {[0.25, 0.5, 0.75, 1].map((r) => (
        <polygon
          key={r}
          points={RADAR_KEYS.map(
            (_, i) =>
              `${100 + Math.cos(-Math.PI / 2 + (i * Math.PI * 2) / 5) * 72 * r},${
                100 + Math.sin(-Math.PI / 2 + (i * Math.PI * 2) / 5) * 72 * r
              }`
          ).join(" ")}
        />
      ))}
      <polygon className="beer-radar__data" points={pts} />
      {RADAR_KEYS.map(([key, label], i) => (
        <text
          key={label}
          x={100 + Math.cos(-Math.PI / 2 + (i * Math.PI * 2) / 5) * 104}
          y={104 + Math.sin(-Math.PI / 2 + (i * Math.PI * 2) / 5) * 95}
          textAnchor="middle"
        >
          {label} {values[key]}
        </text>
      ))}
    </svg>
  );
}

const FAMILY_LABELS: Record<BeerFermentationFamily, string> = {
  lager: "低温清爽拉格",
  ale: "温暖果香艾尔",
  "wild-sour": "野生与乳酸酸啤",
};

const GLASS_LABELS: Record<BeerGlassId, string> = {
  "pilsner-flute": "皮尔森笛型杯",
  "weizen-vase": "德式小麦高杯",
  tulip: "郁金香聚香杯",
  "trappist-chalice": "比利时修道院圣杯",
  "nonic-pint": "英式无缺口品脱杯",
  "shaker-pint": "美式品脱杯",
  snifter: "斯尼夫特聚香杯",
  stange: "科隆直筒杯",
};

const LEVEL_LABELS: Record<Exclude<BeginnerLevel, "all">, string> = {
  beginner: "初饮友好",
  intermediate: "经典进阶",
  bold: "浓烈慢品",
};

function getBeerLevel(beer: BeerMonograph): Exclude<BeginnerLevel, "all"> {
  if (beer.abvNum <= 5.6 && beer.ibu <= 35) return "beginner";
  if (beer.abvNum >= 8 || beer.ibu >= 65) return "bold";
  return "intermediate";
}

function getPouringTips(beer: BeerMonograph): {
  headline: string;
  pourMethod: string;
  freshOrTempNote: string;
} {
  if (beer.id === "guinness-draught") {
    return {
      headline: "氮气瀑布冲杯法 · 静待 90 秒奶盖成形",
      pourMethod:
        "氮气干世涛不要小心翼翼斜着慢倒！请将酒杯微倾后大胆快速倒入（罐装听到氮气球‘嘶’声后几乎垂直冲入），静置约 90 秒欣赏经典的乳白‘瀑布下沉’再饮。",
      freshOrTempNote: `最佳温度 ${beer.servingTempCelsius}，搭配${GLASS_LABELS[beer.glassware]}，切忌冰到接近 0℃ 以免压住咖啡与焦麦柔滑感。`,
    };
  }
  if (
    beer.glassware === "weizen-vase" ||
    beer.styleCategory === "wheat-wit" ||
    beer.id === "fengshou-hanyuan-pepper-wit" ||
    beer.id === "dajiu-osmanthus-wheat"
  ) {
    return {
      headline: "两段斜倒 + 旋摇瓶底唤醒酵母云雾",
      pourMethod:
        "先将杯子倾斜 45° 缓缓倒入约三分之二酒液，留下瓶底最后 1–2 厘米轻轻打圈摇匀，再扶正高举冲入杯中——把沉底的活性酵母与香料一并注入，打出高耸云雾泡冠。",
      freshOrTempNote: `小麦与白啤极其讲究新鲜度，建议全程冷藏在 ${beer.servingTempCelsius} 趁鲜饮用，使用${GLASS_LABELS[beer.glassware]}最能锁住高泡与果香。`,
    };
  }
  if (
    beer.abvNum >= 8 ||
    beer.glassware === "snifter" ||
    beer.glassware === "trappist-chalice"
  ) {
    return {
      headline: "小份缓注 · 切忌过冰，用掌温唤醒层次",
      pourMethod:
        "倒入宽口杯至一半左右即可，留出充足聚香空间；高酒精度修道院啤酒（如有瓶底酒泥）可按喜好留最后一口在瓶中保持酒液清透。",
      freshOrTempNote: `从冰箱取出后建议静置 5–10 分钟，在 ${beer.servingTempCelsius} 饮用最香；使用${GLASS_LABELS[beer.glassware]}，随着杯温微升能喝到焦糖、果干与桶香层层展开。`,
    };
  }
  if (beer.styleCategory === "hoppy-ipa" || beer.id === "master-ga-baby-fat") {
    return {
      headline: "冷链趁鲜 + 两指泡沫锁住酒花顶香",
      pourMethod:
        "先用冷水润净酒杯去油，45° 沿杯壁注入七分满后扶正拉高，打出约两指厚绵密泡沫，让泡冠像盖子一样把柑橘、芒果与松针挥发油留在杯口。",
      freshOrTempNote: `酒花香极怕高温与氧化，优先挑选近 3 个月灌装且全程冷链的批次；在 ${beer.servingTempCelsius} 倒入${GLASS_LABELS[beer.glassware]}，趁鲜一口感受鲜活果香。`,
    };
  }
  if (beer.fermentationFamily === "wild-sour") {
    return {
      headline: "贴壁轻注护细泡 · 开胃解腻绝佳拍档",
      pourMethod:
        "酸啤与兰比克通常气泡活跃如香槟，倒酒时保持杯身倾斜、贴壁平稳注入，避免剧烈撞击一次性冲散细腻碳酸。",
      freshOrTempNote: `建议在 ${beer.servingTempCelsius} 倒入${GLASS_LABELS[beer.glassware]}；传统瓶内二发古兹（如康帝龙）也可直立阴凉窖藏，感受酸度与木桶香的演化。`,
    };
  }
  return {
    headline: "经典 45° 斜倒 → 扶正打出两指雪白泡冠",
    pourMethod:
      "先将酒杯洗净无油并提前冰杯，倾斜 45° 沿杯壁平稳注至七分满，再将杯子扶正抬高酒瓶朝杯心收尾，打出约两指厚洁白泡沫——既提麦香又提前释放多余气体不胀肚。",
    freshOrTempNote: `清爽拉格与经典平衡艾尔建议在 ${beer.servingTempCelsius} 饮用，选用${GLASS_LABELS[beer.glassware]}最能呈现洁净碳酸与挂杯蕾丝。`,
  };
}

const splitChips = (value: string) =>
  value
    .split(/[、，,/]/)
    .map((item) => item.trim())
    .filter(Boolean);

const bitterness = (ibu: number) =>
  ibu <= 18
    ? "几乎不苦 · 清甜柔和"
    : ibu <= 35
      ? "微苦回甘 · 清爽平衡"
      : ibu <= 55
        ? "明显柑橘松针爽苦"
        : "重度酒花苦味冲击";

const body = (plato: string, abv: number) =>
  Number(plato.match(/[\d.]+/)?.[0] ?? 0) >= 18 || abv >= 8
    ? "浓稠醇厚 · 小口慢品"
    : Number(plato.match(/[\d.]+/)?.[0] ?? 0) >= 13 || abv >= 5.5
      ? "中等麦香饱满"
      : "轻盈畅饮";

const scene = (ibu: number, abv: number) =>
  abv >= 8
    ? "适合进阶饮者、餐后慢饮或配浓味菜"
    : ibu >= 36
      ? "适合喜欢柑橘酒花的人，配烧烤与辛香菜"
      : "适合初饮者、聚餐开场与夏日畅饮";

const balance = (ibu: number, abv: number) =>
  Math.max(5, Math.min(95, 50 + (ibu - abv * 6) * 1.2));

export function BeerTaplistReader({
  bundle,
  selectedStyle,
  selectedBeerId,
  onSelectStyle,
  onSelectBeer,
}: Props) {
  const [origin, setOrigin] = useState<"all" | "world" | "china">("all");
  const [level, setLevel] = useState<BeginnerLevel>("all");
  const [family, setFamily] = useState<BeerFermentationFamily | "all">("all");
  const [passport, setPassport] = useState<"all" | "tasted" | "wish">("all");
  const [query, setQuery] = useState("");
  const { isTasted, isWishlisted, toggleTasted, toggleWishlist, getNote, updateNote } =
    useDrinkFootprints();

  const beers = useMemo(
    () =>
      bundle.beerMonographs.filter(
        (b) =>
          (origin === "all" || (origin === "china") === !!b.isChineseRepresentative) &&
          (level === "all" || getBeerLevel(b) === level) &&
          (family === "all" || b.fermentationFamily === family) &&
          (selectedStyle === "all" || b.styleCategory === selectedStyle) &&
          (passport === "all" ||
            (passport === "tasted" ? isTasted(b.id) : isWishlisted(b.id))) &&
          (!query ||
            `${b.title}${b.brewery}${b.countryOrRegion}${b.bjcpStyleLabel}${b.aromaTags.join("")}${b.maltBill}${b.hopsUsed}`
              .toLowerCase()
              .includes(query.toLowerCase()))
      ),
    [
      bundle.beerMonographs,
      family,
      isTasted,
      isWishlisted,
      level,
      origin,
      passport,
      query,
      selectedStyle,
    ]
  );

  const beer =
    bundle.beerMonographs.find((b) => b.id === selectedBeerId) ??
    beers[0] ??
    bundle.beerMonographs[0];

  if (!beer) return <section className="beer-empty">酒头正在接管中。</section>;

  const footprint = beerMonographToFootprint(beer, getNote(beer.id));
  const beerLevel = getBeerLevel(beer);
  const pouringTips = getPouringTips(beer);
  const closestSrm = bundle.beerSrmScale.reduce((a, s) =>
    Math.abs(s.srm - beer.srm) < Math.abs(a.srm - beer.srm) ? s : a
  );

  const resetAllFilters = () => {
    setOrigin("all");
    setLevel("all");
    setFamily("all");
    setPassport("all");
    setQuery("");
    onSelectStyle("all");
  };

  return (
    <section className="beer-taplist" data-testid="beer-taplist-view">
      {/* Bright Artisanal Taproom Menu Board */}
      <aside className="tap-board" aria-label="32 款酒头筛选与水牌目录">
        <header className="tap-board__head">
          <div>
            <small>TONIGHT&apos;S TAPROOM BOARD</small>
            <h2>32 款酒头水牌</h2>
          </div>
          <span className="tap-board__count">
            {beers.length} / {bundle.beerMonographs.length}
          </span>
        </header>

        <div className="tap-board__controls">
          <input
            aria-label="搜索啤酒"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜酒名 / 酒厂 / 风格 / 原料香气…"
          />

          <div className="tap-filter-block">
            <span className="tap-filter-label">入门友好度</span>
            <div className="tap-filter-row" role="group" aria-label="按入门友好度筛选">
              {(["all", "beginner", "intermediate", "bold"] as const).map((v) => (
                <button
                  type="button"
                  className={level === v ? "on" : ""}
                  key={v}
                  data-testid={`tap-level-${v}`}
                  onClick={() => setLevel(v)}
                >
                  {v === "all" ? "全部" : LEVEL_LABELS[v]}
                </button>
              ))}
            </div>
          </div>

          <div className="tap-filter-block">
            <span className="tap-filter-label">产区归属</span>
            <div className="tap-filter-row">
              {(["all", "world", "china"] as const).map((v) => (
                <button
                  type="button"
                  className={origin === v ? "on" : ""}
                  key={v}
                  onClick={() => setOrigin(v)}
                >
                  {v === "all" ? "全部酒头" : v === "world" ? "世界经典" : "中国风土"}
                </button>
              ))}
            </div>
          </div>

          <div className="tap-filter-block">
            <span className="tap-filter-label">发酵派系</span>
            <div className="tap-filter-row">
              {(["all", "lager", "ale", "wild-sour"] as const).map((v) => (
                <button
                  type="button"
                  className={family === v ? "on" : ""}
                  key={v}
                  onClick={() => setFamily(v)}
                >
                  {v === "all"
                    ? "全部"
                    : v === "lager"
                      ? "拉格"
                      : v === "ale"
                        ? "艾尔"
                        : "酸啤"}
                </button>
              ))}
            </div>
          </div>

          <select
            aria-label="风格筛选"
            value={selectedStyle}
            onChange={(e) => onSelectStyle(e.target.value as BeerStyleCategoryId | "all")}
          >
            <option value="all">全部风格分类</option>
            {bundle.beerStyles.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <div className="tap-filter-row">
            {(["all", "tasted", "wish"] as const).map((v) => (
              <button
                type="button"
                className={passport === v ? "on" : ""}
                key={v}
                onClick={() => setPassport(v)}
              >
                {v === "all" ? "全部馆藏" : v === "tasted" ? "✓ 喝过" : "☆ 想喝"}
              </button>
            ))}
          </div>
        </div>

        <nav className="tap-board__list" aria-label="匹配酒头列表">
          {beers.length === 0 ? (
            <div className="tap-board__empty">
              <p>当前组合下没有匹配酒款。</p>
              <button type="button" onClick={resetAllFilters}>
                重置全部筛选
              </button>
            </div>
          ) : (
            beers.map((b) => (
              <button
                type="button"
                key={b.id}
                className={b.id === beer.id ? "tap-line on" : "tap-line"}
                onClick={() => onSelectBeer(b.id)}
              >
                <b>{b.tapNumber.replace("TAP ", "")}</b>
                <span>
                  <strong>{b.title}</strong>
                  <small>
                    {LEVEL_LABELS[getBeerLevel(b)]} · {b.abv} · {b.ibu} IBU
                  </small>
                </span>
                <i style={{ background: b.srmColorHex }} aria-hidden="true" />
              </button>
            ))
          )}
        </nav>
      </aside>

      {/* Sunlit Tap Dossier */}
      <article className="tap-dossier">
        <header className="tap-dossier__head">
          <span className="tap-brass">{beer.tapNumber.replace("TAP ", "")}</span>
          <div className="tap-dossier__title">
            <div className="tap-dossier__badges">
              <span className="beer-mono-pill is-hop">
                {FAMILY_LABELS[beer.fermentationFamily]}
              </span>
              <span className={`beer-level-pill is-${beerLevel}`}>
                {LEVEL_LABELS[beerLevel]}
              </span>
              {beer.isChineseRepresentative && (
                <span className="china-badge">中国风土酒头</span>
              )}
            </div>
            <h2>{beer.title}</h2>
            <p>
              {beer.brewery} · {beer.countryOrRegion}
            </p>
          </div>
        </header>

        <section className="beer-beginner-card">
          <header>
            <small>BEGINNER TRANSLATOR</small>
            <h3>三秒读懂这杯啤酒</h3>
          </header>
          <div>
            <article>
              <b>苦感体感</b>
              <strong>{bitterness(beer.ibu)}</strong>
              <span>{beer.ibu} IBU</span>
            </article>
            <article>
              <b>酒体浓淡</b>
              <strong>{body(beer.originalGravityPlato, beer.abvNum)}</strong>
              <span>{beer.abv}</span>
            </article>
            <article>
              <b>酒液色泽</b>
              <div className="beer-srm-inline">
                <i style={{ background: beer.srmColorHex }} aria-hidden="true" />
                <strong>{closestSrm.name}</strong>
              </div>
              <span>SRM {beer.srm}</span>
            </article>
            <article>
              <b>适饮人群与场景</b>
              <strong>{scene(beer.ibu, beer.abvNum)}</strong>
            </article>
          </div>
        </section>

        <div className="tap-hero">
          <div className="beer-dual-showcase">
            <EditorialDrinkPhoto
              src={assetUrl(beer.photoUrl ?? "")}
              alt={`${beer.title}实拍`}
              aspectRatio="4/3"
              badge="真实酒款实拍"
              fallbackKind="beer-glass"
            />
            <div className="beer-glass-stage">
              <BeerGlassIllustration
                glassware={beer.glassware}
                srmColorHex={beer.srmColorHex}
                beerName={GLASS_LABELS[beer.glassware]}
              />
              <p>{beer.foamHeadNote}</p>
            </div>
          </div>

          <div className="tap-hero__meta">
            <div className="tap-specs">
              <span>
                <small>酒精度 ABV</small>
                {beer.abv}
              </span>
              <span>
                <small>最佳饮用温度</small>
                {beer.servingTempCelsius}
              </span>
            </div>

            <div className="pro-brewer-row">
              <b>专业酿造师参数</b>
              <span>{beer.bjcpStyleLabel}</span>
              <span>{beer.originalGravityPlato}</span>
              <span>IBU {beer.ibu}</span>
              <span>SRM {beer.srm}</span>
            </div>

            <section className="balance-bar">
              <h3>苦甜天平条</h3>
              <div>
                <i style={{ left: `${balance(beer.ibu, beer.abvNum)}%` }} />
              </div>
              <p>
                <span>偏麦芽甜润</span>
                <span>黄金平衡</span>
                <span>锐利干苦</span>
              </p>
              <small>
                把酒花苦度与麦汁浓郁度放在同一把尺上：滑块越靠右，入口越干脆爽苦；靠左则麦芽甜润更柔顺。
              </small>
            </section>
          </div>
        </div>

        {/* Practical Pouring & Serving Tips Box */}
        <section className="beer-pouring-tips" aria-label="倒酒与饮用贴士">
          <header>
            <span className="beer-kicker">POURING &amp; SERVING TIPS · 倒酒与饮用贴士</span>
            <h3>{pouringTips.headline}</h3>
          </header>
          <div className="beer-pouring-tips__grid">
            <p>
              <strong>怎么倒更好喝：</strong>
              {pouringTips.pourMethod}
            </p>
            <p>
              <strong>温度与鲜度提醒：</strong>
              {pouringTips.freshOrTempNote}
            </p>
          </div>
          <div className="beer-pouring-tips__pills">
            <span>🥃 推荐杯型：{GLASS_LABELS[beer.glassware]}</span>
            <span>🌡️ 适饮温度：{beer.servingTempCelsius}</span>
            <span>🍽️ 推荐配菜：{beer.foodPairings.join(" · ")}</span>
          </div>
        </section>

        <blockquote className="tap-tagline">“{beer.tagline}”</blockquote>

        <div className="tap-recipe">
          {(
            [
              ["🌾 麦芽与谷物基底", beer.maltBill],
              ["🌿 啤酒花香气与苦味", beer.hopsUsed],
              ["🫧 酵母与特殊工艺", beer.yeastAndProcess],
            ] as const
          ).map(([title, value]) => (
            <section key={title}>
              <h3>{title}</h3>
              <div className="ingredient-chips">
                {splitChips(value).map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="tap-sensory">
          <FlavorRadar values={beer.flavorRadar} />
          <div className="tap-sensory__copy">
            <h3>风味香气坐标</h3>
            <div className="beer-chip-list">
              {beer.aromaTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <h3>侍饮与餐酒搭配</h3>
            <p>
              以 <strong>{GLASS_LABELS[beer.glassware]}</strong> 在{" "}
              <strong>{beer.servingTempCelsius}</strong> 享用，最搭{" "}
              <strong>{beer.foodPairings.join(" / ")}</strong>。
            </p>
          </div>
        </div>

        <p className="tap-essay">{beer.essay}</p>

        <div className="tap-passport">
          <button
            type="button"
            className={isTasted(beer.id) ? "on" : ""}
            onClick={() => toggleTasted(footprint)}
          >
            ✓ 喝过
          </button>
          <button
            type="button"
            className={isWishlisted(beer.id) ? "on is-wish" : ""}
            onClick={() => toggleWishlist(footprint)}
          >
            ☆ 想喝
          </button>
          <textarea
            aria-label="品饮笔记"
            value={getNote(beer.id)}
            onChange={(e) => updateNote(beer.id, e.target.value, footprint)}
            placeholder="记下这杯酒的泡沫、香气、苦甜体感与配菜心得…"
          />
        </div>
      </article>
    </section>
  );
}
