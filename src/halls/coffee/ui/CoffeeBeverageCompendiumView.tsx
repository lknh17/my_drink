import { Fragment, useEffect, useRef, useState } from "react";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import { coffeeBeverageToFootprint, useDrinkFootprints } from "../../../core/drinkFootprints";
import type { CoffeeBeverageRecipe, CoffeeCompendiumBundle, CoffeeDrinkCategoryId } from "../types";

const CATS: Array<{ id: CoffeeDrinkCategoryId; code: string; label: string; desc: string }> = [
  {
    id: "black-espresso",
    code: "01",
    label: "纯黑意式与加水系",
    desc: "不加一滴奶：从 36ml 高压浓缩、28ml 精萃 Ristretto，到先咖后水的美式与先水后咖的澳式长黑。",
  },
  {
    id: "milk-velvet",
    code: "02",
    label: "经典牛奶与天鹅绒奶泡系",
    desc: "不同奶量与奶泡厚度的黄金光谱：从点缀一勺奶泡的玛奇朵、1:1 可塔朵、短笛、澳白，到卡布奇诺与拿铁。",
  },
  {
    id: "iced-layered",
    code: "03",
    label: "冷热分层与冰饮系",
    desc: "利用温差、密度差与植物基底：冰博克脏咖啡 Dirty、浓缩浇冰淇淋阿芙佳朵与国民级生椰拿铁。",
  },
  {
    id: "signature-creative",
    code: "04",
    label: "单品手冲与东方特调系",
    desc: "滤纸滴滤的澄澈产区手冲黑咖啡，以及融合金桂、孝感米酒酿与九制话梅的当代中式创意特调。",
  },
];

const BALANCE_LABELS: Record<string, string> = {
  strength: "咖啡浓度与劲道",
  milkSweetness: "乳脂/风味甜润度",
  foamThickness: "奶泡/油脂绵密度",
  refreshingness: "清爽解腻感",
};

interface CompareGroupSpec {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  drinks: Array<{ id: string; buttonLabel: string }>;
  specs: Array<{ term: string; detail: string }>;
}

const COMPARE_GROUPS: CompareGroupSpec[] = [
  {
    id: "group-black",
    kicker: "GROUP A · 纯黑加水双雄",
    title: "经典美式 vs 澳式长黑 (Long Black)",
    summary: "同样只用浓缩与热水，差距全在「注入顺序」「总水量」与「Crema 油脂是否完整保留」。",
    drinks: [
      { id: "drink-americano", buttonLabel: "看经典美式分层 →" },
      { id: "drink-long-black", buttonLabel: "看澳式长黑分层 →" },
    ],
    specs: [
      {
        term: "经典美式 · 240ml",
        detail: "先萃浓缩垫底 → 后注约 200ml 热水；水流冲散表层油脂，整杯口感温和均一、从头顺到尾。",
      },
      {
        term: "澳式长黑 · 200ml",
        detail: "先接约 160ml 热水 → 后淋双份浓缩；完整浮托 3–4mm 金棕 Crema，水量更克制、首口香气爆发力更强。",
      },
    ],
  },
  {
    id: "group-milk-trio",
    kicker: "GROUP B · 奶咖三大主力",
    title: "经典拿铁 vs 澳白 (Flat White) vs 卡布奇诺",
    summary: "记住「杯量越小咖啡越浓，奶泡越薄越丝滑」：三杯的区别本质是浓缩基底、奶咖比与奶泡毫米数。",
    drinks: [
      { id: "drink-caffe-latte", buttonLabel: "看经典拿铁分层 →" },
      { id: "drink-flat-white", buttonLabel: "看澳白分层 →" },
      { id: "drink-cappuccino", buttonLabel: "看卡布奇诺分层 →" },
    ],
    specs: [
      {
        term: "经典拿铁 · 300ml",
        detail: "双份常规浓缩 + 大量热奶 (1:7) + 5–8mm 柔滑拉花奶泡；乳香最充沛柔和，日常最易入口。",
      },
      {
        term: "澳白 Flat White · 160ml",
        detail: "双份精萃 Ristretto + 丝绸薄奶 (1:3) + 仅 2–3mm 液面平齐微泡；咖啡存在感浓烈而清甜。",
      },
      {
        term: "卡布奇诺 · 180ml",
        detail: "浓缩 : 热奶 : 厚奶泡 ≈ 1:1:1，高达 12–15mm 弹性云朵厚泡；先触绵密奶泡、再啜醇厚咖啡。",
      },
    ],
  },
  {
    id: "group-small-layered",
    kicker: "GROUP C · 小杯浓奶与冷热分层",
    title: "可塔朵 (Cortado) vs 短笛 (Piccolo) vs 脏咖啡 (Dirty)",
    summary: "都用 110–150ml 透明玻璃杯出品，但杯温、冷热分层与饮用方式截然不同。",
    drinks: [
      { id: "drink-cortado", buttonLabel: "看可塔朵分层 →" },
      { id: "drink-piccolo", buttonLabel: "看短笛分层 →" },
      { id: "drink-dirty", buttonLabel: "看脏咖啡分层 →" },
    ],
    specs: [
      {
        term: "可塔朵 · 120ml 温热",
        detail: "双份浓缩 : 温润薄奶严格 1:1 对半平衡，几乎无厚泡，55℃ 到手即可大口顺饮。",
      },
      {
        term: "短笛 · 110ml 热饮",
        detail: "单/双份 Ristretto + 3 倍丝滑蒸汽奶（4mm 微泡），像浓缩放大的高甜迷你拿铁，最擅表现 SOE 果香。",
      },
      {
        term: "脏咖啡 Dirty · 150ml 冷热分层",
        detail: "冰杯不加冰，下层 2℃ 冰博克冷厚乳 + 上层 60℃ 热 Ristretto；切忌搅拌与插吸管，3 分钟内大口直饮体验冰火交织。",
      },
    ],
  },
];

function getVesselSpec(v: string): { path: string; bottomY: number; liquidHeight: number } {
  if (v.toLowerCase().includes("iced") || v.includes("冰") || v.includes("高球")) {
    return { path: "M88 28H232L212 332H108Z", bottomY: 330, liquidHeight: 274 };
  }
  if (v.toLowerCase().includes("demi") || v.includes("浓缩") || v.includes("甜点")) {
    return { path: "M65 145H235L215 305Q160 335 105 305Z", bottomY: 324, liquidHeight: 162 };
  }
  if (v.toLowerCase().includes("gibraltar") || v.includes("迷你") || v.includes("矮")) {
    return { path: "M75 65H225L205 322H95Z", bottomY: 320, liquidHeight: 230 };
  }
  return { path: "M55 72Q160 18 265 72L225 322Q160 352 95 322Z", bottomY: 336, liquidHeight: 246 };
}

function shortLayerLabel(label: string): string {
  return label.replace(/\s*\([^)]*\)/g, "").trim();
}

function RatioBar({ item }: { item: CoffeeBeverageRecipe }) {
  return (
    <div
      className="coffee-ratio-bar"
      role="img"
      aria-label={`${item.title}液态比例：${item.layers.map((l) => `${l.label} ${l.mlAmount}ml`).join("，")}`}
    >
      {item.layers.map((layer) => (
        <span
          key={`${item.id}-${layer.label}`}
          className="coffee-ratio-seg"
          style={{
            width: `${layer.ratioPct}%`,
            backgroundColor: layer.colorHex,
          }}
          title={`${layer.label} ${layer.mlAmount}ml (${Math.round(layer.ratioPct)}%)`}
        />
      ))}
    </div>
  );
}

export interface CoffeeBeverageCompendiumViewProps {
  bundle: CoffeeCompendiumBundle;
  selectedDrinkId: string | null;
  onSelectDrink: (id: string | null) => void;
  onOpenEspressoCraft: () => void;
}

export function CoffeeBeverageCompendiumView({
  bundle,
  selectedDrinkId,
  onSelectDrink,
  onOpenEspressoCraft,
}: CoffeeBeverageCompendiumViewProps) {
  const fp = useDrinkFootprints();
  const initialDrink = bundle.beverages.find((d) => d.id === selectedDrinkId) ?? bundle.beverages[0];
  const [cat, setCat] = useState<CoffeeDrinkCategoryId>(initialDrink?.category ?? "black-espresso");
  const [menuCatFilter, setMenuCatFilter] = useState<CoffeeDrinkCategoryId | "all">("all");
  const [viewTab, setViewTab] = useState<"menu" | "compare" | "anatomy">(() =>
    selectedDrinkId ? "anatomy" : "menu",
  );
  const prevSelectedRef = useRef<string | null>(selectedDrinkId);

  useEffect(() => {
    if (selectedDrinkId && selectedDrinkId !== prevSelectedRef.current) {
      const found = bundle.beverages.find((d) => d.id === selectedDrinkId);
      if (found) {
        setCat(found.category);
        setViewTab("anatomy");
      }
    }
    prevSelectedRef.current = selectedDrinkId;
  }, [selectedDrinkId, bundle.beverages]);

  const drinksInCat = bundle.beverages.filter((d) => d.category === cat);
  const drink =
    bundle.beverages.find((d) => d.id === selectedDrinkId) ?? drinksInCat[0] ?? bundle.beverages[0];

  if (!drink) return null;

  const vessel = getVesselSpec(drink.cupVessel);
  const totalLayer = drink.layers.reduce((n, l) => n + l.ratioPct, 0) || 100;
  let y = vessel.bottomY;

  const selectAndSwitchCat = (drinkId: string) => {
    const found = bundle.beverages.find((d) => d.id === drinkId);
    if (found) {
      prevSelectedRef.current = found.id;
      setCat(found.category);
      onSelectDrink(found.id);
      setViewTab("anatomy");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const visibleMenuCats = menuCatFilter === "all" ? CATS : CATS.filter((c) => c.id === menuCatFilter);

  return (
    <div className="coffee-volume">
      <header className="coffee-title">
        <span>CHAPTER 01 · CAFÉ MENU &amp; LIQUID ANATOMY</span>
        <h1>咖啡厅点单菜单 · 饮品全谱</h1>
        <p>
          像翻阅精品咖啡馆的纸质水牌一样，先按纯黑、奶咖、冰饮、特调一眼看清全部 {bundle.beverages.length}{" "}
          款饮品的比例关系；拿不准时看三秒辨析，想深究时点开任意一杯透视液态分层。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="咖啡饮品视图切换">
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "menu"}
          className={viewTab === "menu" ? "active" : ""}
          onClick={() => setViewTab("menu")}
        >
          ① 咖啡厅菜单总览 ({bundle.beverages.length}款)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "compare"}
          className={viewTab === "compare" ? "active" : ""}
          onClick={() => setViewTab("compare")}
        >
          ② 易混饮品三秒辨析
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "anatomy"}
          className={viewTab === "anatomy" ? "active" : ""}
          onClick={() => setViewTab("anatomy")}
        >
          ③ 单杯液态分层解剖台
        </button>
      </nav>

      {/* Tab ①：咖啡厅纸质水牌式菜单总览 */}
      {viewTab === "menu" && (
        <section aria-label="咖啡厅菜单总览">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">CAFÉ MENU BOARD · 四大品类全谱速览</span>
              <h2>纸质水牌式菜单：一眼看懂每杯浓缩、奶量与风味比例</h2>
            </div>
            <span className="coffee-sec-sub">点击任意饮品卡片，直接进入杯中液态分层解剖台</span>
          </div>

          <div className="coffee-filterbar">
            <button
              type="button"
              className={menuCatFilter === "all" ? "active" : ""}
              onClick={() => setMenuCatFilter("all")}
            >
              全部四大类 ({bundle.beverages.length})
            </button>
            {CATS.map((c) => {
              const count = bundle.beverages.filter((d) => d.category === c.id).length;
              return (
                <button
                  type="button"
                  key={c.id}
                  className={menuCatFilter === c.id ? "active" : ""}
                  onClick={() => setMenuCatFilter(c.id)}
                >
                  {c.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="coffee-menu-board">
            {visibleMenuCats.map((section) => {
              const items = bundle.beverages.filter((d) => d.category === section.id);
              return (
                <section className="coffee-menu-section" key={section.id} aria-label={section.label}>
                  <header
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      flexWrap: "wrap",
                      gap: "0.4rem 1rem",
                      marginBottom: "0.85rem",
                    }}
                  >
                    <div>
                      <small
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          color: "#A85D32",
                          fontWeight: 700,
                          display: "block",
                        }}
                      >
                        MENU {section.code} · {items.length} 款代表饮品
                      </small>
                      <h2
                        style={{
                          margin: "0.18rem 0 0.25rem",
                          color: "#2B1D16",
                          fontSize: "1.22rem",
                        }}
                      >
                        {section.label}
                      </h2>
                      <p style={{ margin: 0, fontSize: "0.85rem", color: "#7C685C", lineHeight: 1.55 }}>
                        {section.desc}
                      </p>
                    </div>
                  </header>

                  <div className="coffee-menu-grid">
                    {items.map((item) => {
                      const tasted = fp.isTasted(item.id);
                      const wishlisted = fp.isWishlisted(item.id);
                      const ratioLegend = item.layers
                        .map((l) => `${shortLayerLabel(l.label)} ${l.mlAmount}ml`)
                        .join(" · ");
                      return (
                        <article
                          key={item.id}
                          className={`coffee-menu-item ${selectedDrinkId === item.id ? "active" : ""}`}
                          role="button"
                          tabIndex={0}
                          style={{ cursor: "pointer" }}
                          onClick={() => selectAndSwitchCat(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              selectAndSwitchCat(item.id);
                            }
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              gap: "0.75rem",
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <h3 style={{ margin: 0, color: "#2B1D16" }}>{item.title}</h3>
                              <small
                                style={{
                                  display: "block",
                                  marginTop: "0.12rem",
                                  color: "#7C685C",
                                  fontFamily: "var(--font-mono)",
                                  fontSize: "0.73rem",
                                }}
                              >
                                {item.englishTitle}
                              </small>
                            </div>
                            <span
                              style={{
                                padding: "0.18rem 0.58rem",
                                borderRadius: "999px",
                                background: "#EFE7DA",
                                color: "#2B1D16",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                              }}
                            >
                              {item.totalVolumeMl}ml
                            </span>
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                            <RatioBar item={item} />
                            <div
                              style={{
                                fontSize: "0.73rem",
                                fontFamily: "var(--font-mono)",
                                color: "#7C685C",
                                lineHeight: 1.45,
                              }}
                            >
                              {ratioLegend}
                            </div>
                          </div>

                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.84rem",
                              color: "#2B1D16",
                              lineHeight: 1.58,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {item.description}
                          </p>

                          {item.foamThicknessLabel && (
                            <div
                              style={{
                                fontSize: "0.76rem",
                                color: "#7C685C",
                                lineHeight: 1.45,
                              }}
                            >
                              <strong style={{ color: "#A85D32", fontWeight: 600 }}>表层与质感：</strong>
                              {item.foamThicknessLabel}
                            </div>
                          )}

                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "0.6rem",
                              marginTop: "auto",
                              paddingTop: "0.55rem",
                              borderTop: "1px solid rgba(43, 29, 22, 0.08)",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
                              {tasted && (
                                <span
                                  style={{
                                    padding: "0.12rem 0.48rem",
                                    borderRadius: "999px",
                                    background: "rgba(61, 107, 89, 0.12)",
                                    color: "#3D6B59",
                                    fontSize: "0.72rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  ✓ 已喝过
                                </span>
                              )}
                              {wishlisted && (
                                <span
                                  style={{
                                    padding: "0.12rem 0.48rem",
                                    borderRadius: "999px",
                                    background: "rgba(168, 93, 50, 0.13)",
                                    color: "#A85D32",
                                    fontSize: "0.72rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  ★ 想喝
                                </span>
                              )}
                              {!tasted && !wishlisted && (
                                <span style={{ fontSize: "0.74rem", color: "#7C685C" }}>
                                  {item.servingTemp.split("（")[0]}
                                </span>
                              )}
                            </div>

                            <span className="coffee-link" style={{ fontSize: "0.8rem", padding: 0 }}>
                              查看杯中分层 →
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab ②：易混饮品三秒辨析 */}
      {viewTab === "compare" && (
        <section aria-label="咖啡馆最常混淆的三组饮品对比">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">THREE-SECOND DISAMBIGUATION · 点单不再纠结</span>
              <h2>三组最易混淆的咖啡馆饮品：比例条与口感速辨</h2>
            </div>
            <span className="coffee-sec-sub">抓牢「浓缩基底 × 奶水比例 × 奶泡厚度 × 注入顺序」四个坐标</span>
          </div>

          <div className="coffee-compare-grid">
            {COMPARE_GROUPS.map((group) => (
              <article className="coffee-sheet" key={group.id}>
                <small>{group.kicker}</small>
                <h3>{group.title}</h3>
                <p style={{ marginBottom: "0.85rem", fontSize: "0.84rem", color: "#7C685C" }}>{group.summary}</p>

                {/* 可视化液态比例对比条 */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                    padding: "0.75rem 0.85rem",
                    borderRadius: "10px",
                    background: "#EFE7DA",
                    marginBottom: "0.95rem",
                  }}
                >
                  {group.drinks.map(({ id }) => {
                    const matched = bundle.beverages.find((b) => b.id === id);
                    if (!matched) return null;
                    return (
                      <div key={id} style={{ display: "flex", flexDirection: "column", gap: "0.22rem" }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "baseline",
                            fontSize: "0.76rem",
                            color: "#2B1D16",
                          }}
                        >
                          <strong>{matched.title}</strong>
                          <span style={{ fontFamily: "var(--font-mono)", color: "#7C685C" }}>
                            {matched.totalVolumeMl}ml
                          </span>
                        </div>
                        <RatioBar item={matched} />
                      </div>
                    );
                  })}
                </div>

                <dl>
                  {group.specs.map((spec) => (
                    <Fragment key={spec.term}>
                      <dt>{spec.term}</dt>
                      <dd>{spec.detail}</dd>
                    </Fragment>
                  ))}
                </dl>

                <div className="coffee-tags" style={{ marginTop: "0.85rem", gap: "0.5rem" }}>
                  {group.drinks.map(({ id, buttonLabel }) => (
                    <button
                      key={id}
                      type="button"
                      className="coffee-link"
                      onClick={() => selectAndSwitchCat(id)}
                    >
                      {buttonLabel}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab ③：单杯液态分层解剖台 */}
      {viewTab === "anatomy" && (
        <section id="coffee-drink-anatomy-lab" aria-label="单杯液态分层解剖台">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">SINGLE-CUP LIQUID ANATOMY · 单杯液态结构透视</span>
              <h2>杯中分层解剖台：从毫升配比到咖啡师出品诀窍</h2>
            </div>
            <span className="coffee-sec-sub">切换分类或杯款，逐层拆解温度、质感与风味平衡</span>
          </div>

          <div className="coffee-filterbar">
            {CATS.map((c) => (
              <button
                type="button"
                className={cat === c.id ? "active" : ""}
                key={c.id}
                onClick={() => {
                  setCat(c.id);
                  const firstInCat = bundle.beverages.find((d) => d.category === c.id);
                  if (firstInCat) {
                    prevSelectedRef.current = firstInCat.id;
                    onSelectDrink(firstInCat.id);
                  }
                }}
              >
                {c.label} ({bundle.beverages.filter((d) => d.category === c.id).length})
              </button>
            ))}
          </div>

          <p style={{ margin: "0 0 0.85rem", fontSize: "0.86rem", color: "#7C685C", lineHeight: 1.58 }}>
            {CATS.find((c) => c.id === cat)?.desc}
          </p>

          <div className="coffee-drink-tabs">
            {drinksInCat.map((d) => (
              <button
                type="button"
                className={drink.id === d.id ? "active" : ""}
                key={d.id}
                onClick={() => {
                  prevSelectedRef.current = d.id;
                  onSelectDrink(d.id);
                }}
              >
                <strong>{d.title}</strong>
                <small>
                  {d.englishTitle} · {d.totalVolumeMl}ml
                </small>
              </button>
            ))}
          </div>

          <div className="coffee-drink-lab">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.95rem" }}>
              <svg viewBox="0 0 320 370" className="coffee-cup" role="img" aria-label={`${drink.title}杯中分层剖面图`}>
                <defs>
                  <clipPath id={`coffee-vessel-${drink.id}`}>
                    <path d={vessel.path} />
                  </clipPath>
                </defs>
                <path d={vessel.path} fill="#FCF9F4" />
                <g clipPath={`url(#coffee-vessel-${drink.id})`}>
                  {drink.layers.map((l) => {
                    const h = (vessel.liquidHeight * l.ratioPct) / totalLayer;
                    y -= h;
                    return (
                      <g key={`${drink.id}-${l.label}`}>
                        <rect x="48" y={y} width="224" height={h + 0.6} fill={l.colorHex} />
                        {h >= 24 && (
                          <text x="160" y={y + h / 2 + 4} textAnchor="middle" className="cup-label">
                            {l.mlAmount}ml · {Math.round(l.ratioPct)}%
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
                <path d={vessel.path} fill="none" stroke="#2B1D16" strokeWidth="4.5" strokeLinejoin="round" />
              </svg>

              <div
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "#7C685C",
                  textAlign: "center",
                }}
              >
                {drink.cupVessel} · 标准满杯 {drink.totalVolumeMl}ml
              </div>

              <div className="coffee-layer-list" style={{ width: "100%" }}>
                <small
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.08em",
                    color: "#A85D32",
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "0.2rem",
                  }}
                >
                  CUP LAYERS · 自下而上液态结构
                </small>
                {drink.layers.map((layer, idx) => (
                  <div className="coffee-layer-row" key={`${drink.id}-${layer.label}`}>
                    <span
                      style={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "999px",
                        backgroundColor: layer.colorHex,
                        border: "1px solid rgba(43, 29, 22, 0.24)",
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ display: "block", color: "#2B1D16", fontSize: "0.82rem" }}>
                        {idx + 1}. {layer.label}
                      </strong>
                      <small style={{ color: "#7C685C", fontSize: "0.74rem" }}>{layer.textureNote}</small>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        color: "#A85D32",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {layer.mlAmount}ml · {Math.round(layer.ratioPct)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="coffee-drink-copy">
              <EditorialDrinkPhoto
                src={drink.photoUrl}
                alt={drink.title}
                aspectRatio="4/3"
                badge={`${drink.totalVolumeMl}ml · ${drink.cupVessel.split(" ")[0]}`}
                caption={`${drink.originCityOrEra} · 侍饮温度：${drink.servingTemp}`}
                accentHex="#A85D32"
                fallbackKind="porcelain-cup"
              />

              <div style={{ marginTop: "0.85rem" }}>
                <small>{drink.originCityOrEra}</small>
                <h2 style={{ color: "#2B1D16" }}>
                  {drink.title} <small>{drink.englishTitle}</small>
                </h2>
                <p>{drink.description}</p>
              </div>

              <div className="coffee-recipe-matrix" style={{ margin: "0.95rem 0" }}>
                {[
                  ["标准黄金配比", drink.ratioFormula ?? drink.espressoBaseSpec],
                  ["咖啡浓缩基底", drink.espressoBaseSpec],
                  ["牛奶与奶泡规格", drink.milkAndFoamNote],
                  ["泡沫/油脂层厚度", drink.foamThicknessLabel ?? "标准微泡"],
                  ["推荐杯型与容量", `${drink.cupVessel} (${drink.totalVolumeMl}ml)`],
                  ["最佳选豆与烘焙", drink.idealBeanStyle ?? "中深烘意式拼配"],
                ].map(([k, v]) => (
                  <div className="coffee-param-box" key={k}>
                    <small>{k}</small>
                    <strong style={{ fontSize: "0.82rem" }}>{v}</strong>
                  </div>
                ))}
              </div>

              <div style={{ margin: "0.85rem 0" }}>
                {Object.entries(drink.tasteBalance).map(([k, v]) => (
                  <div className="coffee-meter" key={k}>
                    <span>{BALANCE_LABELS[k] ?? k}</span>
                    <i>
                      <b style={{ width: `${Number(v)}%` }} />
                    </i>
                  </div>
                ))}
              </div>

              <blockquote style={{ margin: "0.85rem 0" }}>
                <b>咖啡师出品诀窍（Key Technique）</b>
                {drink.keyTechniqueTip}
              </blockquote>

              <p className="coffee-warning">
                <strong>常见失误避坑：</strong>
                {drink.commonMistake}
              </p>

              <div className="coffee-footprint" style={{ marginTop: "0.95rem" }}>
                <button
                  type="button"
                  className={fp.isTasted(drink.id) ? "on" : ""}
                  onClick={() => fp.toggleTasted(coffeeBeverageToFootprint(drink))}
                >
                  {fp.isTasted(drink.id) ? "✓ 已喝过" : "+ 标记喝过"}
                </button>
                <button
                  type="button"
                  className={fp.isWishlisted(drink.id) ? "wish" : ""}
                  onClick={() => fp.toggleWishlist(coffeeBeverageToFootprint(drink))}
                >
                  {fp.isWishlisted(drink.id) ? "★ 已想喝" : "♡ 想喝"}
                </button>
                <button type="button" className="coffee-primary" onClick={onOpenEspressoCraft}>
                  前往冲煮吧台学习浓缩与打奶 →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
