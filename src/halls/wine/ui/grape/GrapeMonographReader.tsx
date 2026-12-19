import { useMemo, useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { grapeWineToFootprint, useDrinkFootprints } from "../../../../core/drinkFootprints";
import { assetUrl } from "../../../../lib/assetUrl";
import type { GrapeVarietalMeta, GrapeWineSpecimen, GrapeWineStyleType } from "../../types";

export interface GrapeMonographReaderProps {
  wines: GrapeWineSpecimen[];
  varietals: GrapeVarietalMeta[];
  selectedWineId: string | null;
  onSelectWine: (id: string) => void;
}

type DifficultyTier = "beginner" | "classic" | "collector";

const WORLD = {
  all: "全部产区",
  "old-world": "旧世界",
  "new-world": "新世界",
  "china-terroir": "中国精品",
} as const;

const STYLE: Record<GrapeWineStyleType, string> = {
  red: "红",
  white: "白",
  sparkling: "起泡",
  "sweet-fortified": "甜/加强",
};

const TIER_LABELS: Record<"all" | DifficultyTier, string> = {
  all: "全难度",
  beginner: "新手友好",
  classic: "经典标杆",
  collector: "进阶收藏",
};

const STRUCTURE = {
  tannin: "单宁涩感",
  acidity: "清爽酸度",
  body: "酒体厚度",
  sweetness: "残糖甜度",
  oak: "橡木桶味",
};

function parseAbv(abv: string): number {
  const match = abv.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 13.5;
}

function getWineTier(wine: GrapeWineSpecimen): DifficultyTier {
  const abvNum = parseAbv(wine.abv);
  const { tannin, sweetness } = wine.structureBars;
  if (abvNum >= 15.5 || tannin >= 84) return "collector";
  if (tannin <= 48 || (sweetness >= 45 && tannin <= 15)) return "beginner";
  return "classic";
}

function buildThreeSecondDecode(wine: GrapeWineSpecimen) {
  const { tannin, acidity, body, sweetness, oak } = wine.structureBars;
  const abvNum = parseAbv(wine.abv);

  const sweetnessText =
    sweetness >= 75
      ? "浓甜蜜润（高酸托底不齁腻）"
      : sweetness >= 35
        ? "半甜清润（微甜讨喜）"
        : sweetness >= 18
          ? "极微润干型（果香丰满）"
          : "标准干型（不含糖，不甜）";

  const tanninText =
    tannin <= 10
      ? "几乎零涩感（丝滑顺口）"
      : tannin <= 48
        ? "轻盈低涩（像淡茶，怕涩友好）"
        : tannin <= 74
          ? "中等细滑单宁（圆润有质感）"
          : tannin <= 83
            ? "扎实单宁（配烤肉牛排极佳）"
            : "强劲紧致单宁（务必醒酒或陈年）";

  const acidText =
    acidity >= 86
      ? "脆爽高酸（两颊生津、极解腻）"
      : acidity >= 70
        ? "明快平衡酸度（利口耐喝）"
        : "柔和温润酸度（果味饱满厚实）";

  const needDecant =
    wine.sommelierService.decant.includes("无需") ||
    wine.sommelierService.decant.includes("冰镇直饮")
      ? `冰至 ${wine.sommelierService.tempCelsius}，开瓶即饮免醒酒`
      : `${wine.sommelierService.tempCelsius} · ${wine.sommelierService.decant}`;

  let audience = "想系统感受产区与品种平衡的葡萄酒爱好者。";
  if (sweetness >= 70 && tannin <= 10) {
    audience = "偏爱甜润果蜜、完全不想喝到涩味的新手与甜品配酒控。";
  } else if (wine.styleType === "sparkling") {
    audience = "聚餐开场、爱喝清冽气泡解腻、配海鲜或炸鸡的饮者。";
  } else if (wine.styleType === "white" && sweetness >= 35) {
    audience = "怕酸怕涩的纯新手，以及川菜火锅、泰式辛辣料理爱好者。";
  } else if (wine.styleType === "white") {
    audience = "喜欢清爽零涩、海鲜白肉提鲜，或想摆脱「红酒太重」体验的饮者。";
  } else if (abvNum >= 18 && sweetness <= 15) {
    audience = "偏爱坚果氧化陈香、常喝陈年黄酒或雪莉桶威士忌的进阶玩家。";
  } else if (abvNum >= 18 && sweetness >= 70) {
    audience = "饭后小酌党、奶酪黑巧控，以及想收藏一瓶能存几十年的老酒迷。";
  } else if (tannin <= 48) {
    audience = "想试干红但怕涩口的新手，以及爱吃北京烤鸭、菌菇的清雅派。";
  } else if (tannin >= 84 || body >= 92) {
    audience = "爱吃牛排羊排的肉食党、喜欢浓墨重彩大酒结构或长期藏酒的进阶玩家。";
  } else if (oak >= 60 && body >= 80) {
    audience = "偏爱果香饱满、带香草巧克力烤香、圆润不咬口干红的餐桌聚会党。";
  }

  return {
    tier: getWineTier(wine),
    sweetnessText,
    tanninText,
    acidText,
    needDecant,
    audience,
  };
}

export function GrapeMonographReader({
  wines,
  varietals,
  selectedWineId,
  onSelectWine,
}: GrapeMonographReaderProps) {
  const [world, setWorld] = useState<keyof typeof WORLD>("all");
  const [style, setStyle] = useState<GrapeWineStyleType | "all">("all");
  const [tier, setTier] = useState<"all" | DifficultyTier>("all");
  const [varietal, setVarietal] = useState("all");
  const [passport, setPassport] = useState<"all" | "tasted" | "wish">("all");
  const [query, setQuery] = useState("");
  const footprints = useDrinkFootprints();

  const filtered = useMemo(
    () =>
      wines.filter((wine) => {
        const matchWorld = world === "all" || wine.worldGroup === world;
        const matchStyle = style === "all" || wine.styleType === style;
        const matchTier = tier === "all" || getWineTier(wine) === tier;
        const matchVarietal = varietal === "all" || wine.varietalId === varietal;
        const matchPassport =
          passport === "all" ||
          (passport === "tasted"
            ? footprints.isTasted(wine.id)
            : footprints.isWishlisted(wine.id));
        const matchQuery =
          !query ||
          `${wine.title}${wine.originAppellation}${wine.country}${wine.grapeVarietals}${wine.aromaNotes.join("")}`
            .toLowerCase()
            .includes(query.toLowerCase());
        return (
          matchWorld &&
          matchStyle &&
          matchTier &&
          matchVarietal &&
          matchPassport &&
          matchQuery
        );
      }),
    [
      wines,
      world,
      style,
      tier,
      varietal,
      passport,
      query,
      footprints.tastedIds,
      footprints.wishlistIds,
    ],
  );

  const active = wines.find((x) => x.id === selectedWineId) ?? filtered[0] ?? wines[0];
  if (!active) return null;

  const fp = grapeWineToFootprint(active);
  const decoded = buildThreeSecondDecode(active);

  return (
    <section className="grape-volume grape-monograph-volume">
      <header className="grape-volume-head">
        <small>VOLUME 03 · ESTATE LABEL FOLIO</small>
        <h2>卷三 · 名庄本纪：32 款酒标白话精读</h2>
        <p>
          按「新手友好 / 经典标杆 / 进阶收藏」阶梯快速筛选；每支酒顶部配备三秒白话译码卡，直接告诉你甜不甜、涩不涩、冰几度、怎么配中餐。
        </p>
      </header>

      <div className="grape-cellar-reader">
        <aside className="grape-cellar-index">
          <small>WINE CELLAR INDEX · 当前 {filtered.length} 款</small>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索酒庄 / 产区 / 葡萄 / 香气"
          />

          <div className="grape-filter-group">
            <span className="grape-filter-label">入门阶梯筛选</span>
            <div className="grape-mini-tabs">
              {(Object.entries(TIER_LABELS) as Array<["all" | DifficultyTier, string]>).map(
                ([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={tier === id ? "on" : ""}
                    onClick={() => setTier(id)}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grape-filter-group">
            <span className="grape-filter-label">世界阵营</span>
            <div className="grape-mini-tabs">
              {Object.entries(WORLD).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={world === id ? "on" : ""}
                  onClick={() => setWorld(id as keyof typeof WORLD)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grape-filter-group">
            <span className="grape-filter-label">酒型</span>
            <div className="grape-mini-tabs">
              <button
                type="button"
                className={style === "all" ? "on" : ""}
                onClick={() => setStyle("all")}
              >
                全酒型
              </button>
              {Object.entries(STYLE).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={style === id ? "on" : ""}
                  onClick={() => setStyle(id as GrapeWineStyleType)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <select value={varietal} onChange={(e) => setVarietal(e.target.value)}>
            <option value="all">十二核心品种 · 全部</option>
            {varietals.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name} · {x.englishName}
              </option>
            ))}
          </select>

          <div className="grape-mini-tabs">
            <button
              type="button"
              className={passport === "all" ? "on" : ""}
              onClick={() => setPassport("all")}
            >
              全部酒账
            </button>
            <button
              type="button"
              className={passport === "tasted" ? "on" : ""}
              onClick={() => setPassport("tasted")}
            >
              ✓ 喝过
            </button>
            <button
              type="button"
              className={passport === "wish" ? "on" : ""}
              onClick={() => setPassport("wish")}
            >
              ☆ 想喝
            </button>
          </div>

          <nav aria-label="酒窖酒款目录">
            {filtered.map((wine) => {
              const wTier = getWineTier(wine);
              return (
                <button
                  key={wine.id}
                  type="button"
                  className={wine.id === active.id ? "on" : ""}
                  onClick={() => onSelectWine(wine.id)}
                >
                  <i style={{ background: wine.liquorColorHex }} />
                  <span>
                    {wine.title}
                    <small>
                      {wine.country} · {TIER_LABELS[wTier]} · {wine.abv}
                    </small>
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="grape-empty-index">当前筛选暂无酒款，可点选「全难度 / 全酒型」重置。</p>
            )}
          </nav>
        </aside>

        <article className="grape-label-folio">
          <header>
            <div>
              <small>
                {active.worldGroup === "old-world"
                  ? "旧世界"
                  : active.worldGroup === "china-terroir"
                    ? "中国精品风土"
                    : "新世界"}{" "}
                · {active.country} · {active.abv}
              </small>
              <h2>{active.title}</h2>
              <p>
                {active.originAppellation} · {active.grapeVarietals}
              </p>
            </div>
            <div className="grape-folio-badges">
              <span className={`grape-tier-pill tier-${decoded.tier}`}>
                {TIER_LABELS[decoded.tier]}
              </span>
              <span className="grape-classification-badge">{active.classificationBadge}</span>
            </div>
          </header>

          {/* 3-Second Plain-Language Decoder Card */}
          <section className="grape-3sec-decoder" aria-label="三秒读懂这瓶酒白话译码卡">
            <div className="grape-3sec-head">
              <span className="grape-kicker">3-SECOND PLAIN DECODER · 三秒读懂这瓶酒</span>
              <small>先看体感翻译，再读风土与年份</small>
            </div>
            <div className="grape-3sec-grid">
              <div>
                <span>干甜程度</span>
                <strong>{decoded.sweetnessText}</strong>
              </div>
              <div>
                <span>单宁涩感</span>
                <strong>{decoded.tanninText}</strong>
              </div>
              <div>
                <span>清爽酸度</span>
                <strong>{decoded.acidText}</strong>
              </div>
              <div>
                <span>温度与醒酒</span>
                <strong>{decoded.needDecant}</strong>
              </div>
              <div className="grape-3sec-audience">
                <span>适合什么人喝</span>
                <strong>{decoded.audience}</strong>
              </div>
            </div>
          </section>

          <div className="grape-folio-hero">
            <EditorialDrinkPhoto
              src={assetUrl(active.photoUrl ?? "")}
              alt={active.title}
              aspectRatio="3/4"
              badge="庄园酒标档案"
              fallbackKind="bottle"
            />
            <div className="grape-rim-panel">
              <div
                className="grape-rim-ring"
                style={{ "--wine": active.liquorColorHex } as CSSProperties}
              >
                <i />
              </div>
              <small>WINE RIM COLOR · 观色辨龄</small>
              <h3>{active.rimColorNote ?? "宝石红 / 金黄边缘"}</h3>
              <p>
                倾斜酒杯对白纸观察核心与边缘：紫红提示年轻果香充沛，石榴与砖红标记陈年演化；白酒则由柠檬绿走向金黄与琥珀。
              </p>
              <b>参考适饮窗口 · {active.drinkingWindow}</b>
            </div>
          </div>

          <blockquote>“{active.tagline}”</blockquote>

          <div className="grape-structure" aria-label="五维结构条">
            {Object.entries(active.structureBars).map(([key, value]) => (
              <div key={key}>
                <span>{STRUCTURE[key as keyof typeof STRUCTURE]}</span>
                <i>
                  <b style={{ width: `${value}%` }} />
                </i>
                <em>{value}</em>
              </div>
            ))}
          </div>

          <div className="grape-service-grid">
            <section>
              <small>VINEYARD &amp; CELLAR</small>
              <h3>风土与酿造</h3>
              <p>{active.climateAndSoil}</p>
              <p>{active.vinificationAndOak}</p>
            </section>
            <section>
              <small>SOMMELIER SERVICE</small>
              <h3>杯型、温度与醒酒</h3>
              <p>
                <strong>推荐杯型：</strong>
                {active.sommelierService.glass}
              </p>
              <p>
                <strong>最佳温度：</strong>
                {active.sommelierService.tempCelsius}
              </p>
              <p>
                <strong>醒酒建议：</strong>
                {active.sommelierService.decant}
              </p>
            </section>
          </div>

          <div className="grape-pairings">
            <section>
              <small>WESTERN TABLE</small>
              <h3>西餐经典配伍</h3>
              <p>{active.sommelierService.pairings.join(" · ")}</p>
            </section>
            <section>
              <small>CHINESE TABLE</small>
              <h3>中餐餐桌配伍</h3>
              <p>{active.chineseFoodPairings?.join(" · ")}</p>
            </section>
          </div>

          <div className="grape-aroma-chips">
            {active.aromaNotes.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>

          <p className="grape-estate-essay">{active.essay}</p>

          <div className="grape-passport">
            <button
              type="button"
              className={footprints.isTasted(active.id) ? "on" : ""}
              onClick={() => footprints.toggleTasted(fp)}
            >
              ✓ 喝过
            </button>
            <button
              type="button"
              className={footprints.isWishlisted(active.id) ? "on" : ""}
              onClick={() => footprints.toggleWishlist(fp)}
            >
              ☆ 想喝
            </button>
            <textarea
              value={footprints.getNote(active.id)}
              onChange={(e) => footprints.updateNote(active.id, e.target.value, fp)}
              placeholder="写下年份、开瓶时间、香气变化与配餐笔记…"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
