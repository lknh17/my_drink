import { useState } from "react";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import { coffeeBeverageToFootprint, useDrinkFootprints } from "../../../core/drinkFootprints";
import type { CoffeeCompendiumBundle, CoffeeDrinkCategoryId } from "../types";

const CATS: Array<{ id: CoffeeDrinkCategoryId; label: string; desc: string }> = [
  {
    id: "black-espresso",
    label: "纯黑意式与加水系",
    desc: "不加一滴奶：从 36ml 高压浓缩、28ml 精萃 Ristretto，到加水稀释的美式与先水后咖的澳式长黑。",
  },
  {
    id: "milk-velvet",
    label: "经典牛奶与天鹅绒奶泡系",
    desc: "不同奶量与奶泡厚度的黄金光谱：从点缀一勺奶泡的玛奇朵、1:1 可塔朵、短笛、澳白，到卡布奇诺与拿铁。",
  },
  {
    id: "iced-layered",
    label: "冷热分层与冰饮系",
    desc: "利用温差、密度差与植物基底：冰博克脏咖啡 Dirty、浓缩浇冰淇淋阿芙佳朵、国民级生椰拿铁。",
  },
  {
    id: "signature-creative",
    label: "单品手冲与东方特调系",
    desc: "滤纸滴滤的澄澈产区手冲黑咖啡，以及融合桂花、孝感米酒酿、九制话梅的当代中式创意特调。",
  },
];

const BALANCE_LABELS: Record<string, string> = {
  strength: "咖啡浓度与劲道",
  milkSweetness: "乳脂/风味甜润度",
  foamThickness: "奶泡/油脂绵密度",
  refreshingness: "清爽解腻感",
};

const vesselPath = (v: string) =>
  v.toLowerCase().includes("iced") || v.includes("冰") || v.includes("高球")
    ? "M88 28H232L212 332H108Z"
    : v.toLowerCase().includes("demi") || v.includes("浓缩") || v.includes("甜点")
      ? "M65 145H235L215 305Q160 335 105 305Z"
      : v.toLowerCase().includes("gibraltar") || v.includes("迷你") || v.includes("矮")
        ? "M75 65H225L205 322H95Z"
        : "M55 72Q160 18 265 72L225 322Q160 352 95 322Z";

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
  const [viewTab, setViewTab] = useState<"anatomy" | "compare" | "gallery">("anatomy");

  const drinksInCat = bundle.beverages.filter((d) => d.category === cat);
  const drink =
    bundle.beverages.find((d) => d.id === selectedDrinkId) ?? drinksInCat[0] ?? bundle.beverages[0];

  if (!drink) return null;

  const totalLayer = drink.layers.reduce((n, l) => n + l.ratioPct, 0) || 100;
  let y = 318;

  const selectAndSwitchCat = (drinkId: string) => {
    const found = bundle.beverages.find((d) => d.id === drinkId);
    if (found) {
      setCat(found.category);
      onSelectDrink(found.id);
      setViewTab("anatomy");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="coffee-volume">
      <header className="coffee-title">
        <span>SECTION 02 · COFFEE BEVERAGES &amp; LIQUID ARCHITECTURE</span>
        <h1>主要咖啡饮品种类全谱</h1>
        <p>
          用「杯中液态分层解剖台」「易混饮品三秒辨析」与「{bundle.beverages.length} 款饮品全景速查」，一次分清美式、澳式长黑、拿铁、澳白、卡布奇诺与 Dirty 的本质差异。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="咖啡饮品视图切换">
        <button type="button" role="tab" aria-selected={viewTab === "anatomy"} className={viewTab === "anatomy" ? "active" : ""} onClick={() => setViewTab("anatomy")}>
          ① 液态分层解剖台
        </button>
        <button type="button" role="tab" aria-selected={viewTab === "compare"} className={viewTab === "compare" ? "active" : ""} onClick={() => setViewTab("compare")}>
          ② 易混饮品三秒辨析
        </button>
        <button type="button" role="tab" aria-selected={viewTab === "gallery"} className={viewTab === "gallery" ? "active" : ""} onClick={() => setViewTab("gallery")}>
          ③ 全部 {bundle.beverages.length} 款饮品全景卡
        </button>
      </nav>

      {/* 模块一：核心易混饮品三秒辨析卡 */}
      {viewTab === "compare" && (
      <section aria-label="咖啡馆最常混淆的三组饮品对比">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">QUICK DISAMBIGUATION · 三秒分清菜单高频易混款</span>
            <h2>点单不再纠结：三组最容易搞混的咖啡饮品核心差异</h2>
          </div>
          <span className="coffee-sec-sub">关键看「浓缩基底类型 × 牛奶比例 × 奶泡厚度 × 注入顺序」</span>
        </div>

        <div className="coffee-species-grid">
          <article className="coffee-sheet">
            <small>GROUP A · 纯黑加水双雄</small>
            <h3>经典美式 vs 澳式长黑 (Long Black)</h3>
            <dl>
              <dt>经典美式</dt>
              <dd>先萃浓缩垫底 → 后注约200ml热水（冲散油脂，口感温和均一）</dd>
              <dt>澳式长黑</dt>
              <dd>先接约160ml热水 → 后淋双份浓缩（保留表层金棕Crema油脂，首口更浓香）</dd>
            </dl>
            <div className="coffee-tags" style={{ marginTop: "0.6rem" }}>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-americano")}>
                看经典美式解剖 ↗
              </button>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-long-black")}>
                看澳式长黑解剖 ↗
              </button>
            </div>
          </article>

          <article className="coffee-sheet">
            <small>GROUP B · 奶咖三大主力</small>
            <h3>拿铁 vs 澳白 (Flat White) vs 卡布奇诺</h3>
            <dl>
              <dt>经典拿铁 (300ml)</dt>
              <dd>双份浓缩 + 大量热奶 (1:7) + 约6mm柔滑奶泡，奶甜柔和</dd>
              <dt>澳白 (160ml)</dt>
              <dd>双份精萃Ristretto + 薄奶 (1:3) + 仅3mm超薄丝绒微泡，咖啡味浓而甜</dd>
              <dt>卡布奇诺 (180ml)</dt>
              <dd>浓缩 : 热奶 : 厚绵奶泡 = 1:1:1，高达15mm云朵般弹性厚奶泡</dd>
            </dl>
            <div className="coffee-tags" style={{ marginTop: "0.6rem" }}>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-caffe-latte")}>
                看拿铁 ↗
              </button>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-flat-white")}>
                看澳白 ↗
              </button>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-cappuccino")}>
                看卡布 ↗
              </button>
            </div>
          </article>

          <article className="coffee-sheet">
            <small>GROUP C · 小杯浓醇奶咖与冷热分层</small>
            <h3>可塔朵 vs 短笛 (Piccolo) vs 脏咖啡 (Dirty)</h3>
            <dl>
              <dt>可塔朵 Cortado</dt>
              <dd>120ml玻璃杯，双份浓缩 : 温润薄奶 = 1:1 对半平衡</dd>
              <dt>短笛 Piccolo</dt>
              <dd>110ml小玻璃杯，单/双份Ristretto + 3倍丝滑热奶，迷你高甜拿铁</dd>
              <dt>脏咖啡 Dirty</dt>
              <dd>150ml冰杯不加冰，下层2℃冰博克冷厚乳 + 上层60℃热Ristretto分层直饮</dd>
            </dl>
            <div className="coffee-tags" style={{ marginTop: "0.6rem" }}>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-cortado")}>
                看可塔朵 ↗
              </button>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-piccolo")}>
                看短笛 ↗
              </button>
              <button type="button" className="coffee-link" onClick={() => selectAndSwitchCat("drink-dirty")}>
                看Dirty ↗
              </button>
            </div>
          </article>
        </div>
      </section>
      )}

      {/* 模块二：交互式杯中液态分层解剖实验室 */}
      {viewTab === "anatomy" && (
      <section id="coffee-drink-anatomy-lab">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">INTERACTIVE LIQUID ANATOMY LAB</span>
            <h2>四大饮品家族与杯中液态分层解剖台</h2>
          </div>
          <span className="coffee-sec-sub">点击分类与饮品标签，透视每一层的毫升数、百分比、温度与关键技法</span>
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
                if (firstInCat) onSelectDrink(firstInCat.id);
              }}
            >
              {c.label} ({bundle.beverages.filter((d) => d.category === c.id).length})
            </button>
          ))}
        </div>

        <p style={{ margin: "0 0 0.85rem", fontSize: "0.86rem", color: "#465060" }}>
          {CATS.find((c) => c.id === cat)?.desc}
        </p>

        <div className="coffee-drink-tabs">
          {drinksInCat.map((d) => (
            <button
              type="button"
              className={drink.id === d.id ? "active" : ""}
              key={d.id}
              onClick={() => onSelectDrink(d.id)}
            >
              <strong>{d.title}</strong>
              <small>
                {d.englishTitle} · {d.totalVolumeMl}ml
              </small>
            </button>
          ))}
        </div>

        <div className="coffee-drink-lab">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
            <svg viewBox="0 0 320 370" className="coffee-cup" role="img" aria-label={`${drink.title}分层解剖`}>
              <defs>
                <clipPath id="coffee-vessel">
                  <path d={vesselPath(drink.cupVessel)} />
                </clipPath>
              </defs>
              <path d={vesselPath(drink.cupVessel)} fill="#FFFFFF" stroke="#111315" strokeWidth="6" />
              <g clipPath="url(#coffee-vessel)">
                {drink.layers.map((l) => {
                  const h = (280 * l.ratioPct) / totalLayer;
                  y -= h;
                  return (
                    <g key={`${drink.id}-${l.label}`}>
                      <rect x="55" y={y} width="210" height={h} fill={l.colorHex} />
                      {h >= 24 && (
                        <text x="160" y={y + h / 2 + 4} textAnchor="middle" className="cup-label">
                          {l.mlAmount}ml · {l.ratioPct}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* 分层图例说明 */}
            <div className="coffee-sheet" style={{ width: "100%" }}>
              <small>CUP LAYER BREAKDOWN · 自下而上液态结构</small>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginTop: "0.45rem" }}>
                {drink.layers.map((layer, idx) => (
                  <div
                    key={layer.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                      fontSize: "0.8rem",
                      padding: "0.3rem 0.5rem",
                      background: "#F4F6F9",
                      borderLeft: `5px solid ${layer.colorHex}`,
                    }}
                  >
                    <strong>
                      {idx + 1}. {layer.label}
                    </strong>
                    <span>
                      {layer.mlAmount}ml ({layer.ratioPct}%) · {layer.textureNote}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="coffee-drink-copy">
            <EditorialDrinkPhoto
              src={drink.photoUrl}
              alt={drink.title}
              aspectRatio="4/3"
              badge={`${drink.totalVolumeMl}ml · ${drink.cupVessel.split(" ")[0]}`}
              caption={`${drink.originCityOrEra} · 侍饮温度：${drink.servingTemp}`}
              fallbackKind="porcelain-cup"
            />
            <div style={{ marginTop: "0.65rem" }}>
              <small>{drink.originCityOrEra}</small>
              <h2>
                {drink.title} <small>{drink.englishTitle}</small>
              </h2>
              <p>{drink.description}</p>
            </div>

            <div className="coffee-recipe-matrix" style={{ margin: "0.85rem 0" }}>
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

            <div>
              {Object.entries(drink.tasteBalance).map(([k, v]) => (
                <div className="coffee-meter" key={k}>
                  <span>{BALANCE_LABELS[k] ?? k}</span>
                  <i>
                    <b style={{ width: `${Number(v)}%` }} />
                  </i>
                </div>
              ))}
            </div>

            <blockquote style={{ margin: "0.75rem 0" }}>
              <b>咖啡师出品诀窍（Key Technique）</b>
              {drink.keyTechniqueTip}
            </blockquote>

            <p className="coffee-warning">
              <strong>常见失误避坑：</strong>
              {drink.commonMistake}
            </p>

            <div className="coffee-footprint" style={{ marginTop: "0.85rem" }}>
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
                学习如何萃取意式浓缩与打发丝绒奶泡 →
              </button>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 模块三：全馆咖啡饮品横向对比总览卡片墙 */}
      {viewTab === "gallery" && (
      <section aria-label="核心咖啡饮品全谱速查">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">ALL {bundle.beverages.length} BEVERAGES AT A GLANCE</span>
            <h2>全部 {bundle.beverages.length} 款核心咖啡饮品横向比例与特征速查</h2>
          </div>
          <span className="coffee-sec-sub">点击任意饮品卡片可在上方液态解剖台展开完整分层图</span>
        </div>

        <div className="coffee-equipment-grid">
          {bundle.beverages.map((item) => (
            <article
              key={item.id}
              className={`coffee-equipment-card ${drink.id === item.id ? "active" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => selectAndSwitchCat(item.id)}
            >
              <EditorialDrinkPhoto
                src={item.photoUrl}
                alt={item.title}
                aspectRatio="4/3"
                badge={`${item.totalVolumeMl}ml`}
                caption={item.englishTitle}
                fallbackKind="porcelain-cup"
              />
              <h3>
                {item.title} <small>({item.englishTitle})</small>
              </h3>
              <p>
                <b>黄金比例</b>
                {item.ratioFormula ?? item.espressoBaseSpec}
              </p>
              <p>
                <b>奶泡/油脂特征</b>
                {item.foamThicknessLabel ?? item.milkAndFoamNote}
              </p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      )}
    </div>
  );
}
