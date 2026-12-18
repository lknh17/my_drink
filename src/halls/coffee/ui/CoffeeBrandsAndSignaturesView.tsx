import { useEffect, useMemo, useState } from "react";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import { coffeeBrandToFootprint, useDrinkFootprints } from "../../../core/drinkFootprints";
import { COFFEE_BRAND_CATEGORY_META } from "../content/brandsAndRoasters";
import type { CoffeeBrandCategoryId, CoffeeCompendiumBundle } from "../types";

export interface CoffeeBrandsAndSignaturesViewProps {
  bundle: CoffeeCompendiumBundle;
  selectedBrandId: string | null;
  onSelectBrand: (id: string | null) => void;
}

export function CoffeeBrandsAndSignaturesView({
  bundle,
  selectedBrandId,
  onSelectBrand,
}: CoffeeBrandsAndSignaturesViewProps) {
  const fp = useDrinkFootprints();
  const [viewTab, setViewTab] = useState<"reader" | "gallery" | "waves">("reader");
  const [catFilter, setCatFilter] = useState<CoffeeBrandCategoryId | "all">("all");
  const [kindFilter, setKindFilter] = useState<"all" | "signature-drink" | "flagship-bean">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = useMemo(
    () =>
      bundle.brands.filter((b) => {
        if (catFilter !== "all" && b.category !== catFilter) return false;
        if (kindFilter !== "all" && !b.signatureItems.some((item) => item.itemKind === kindFilter)) return false;
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          b.name.toLowerCase().includes(q) ||
          b.englishName.toLowerCase().includes(q) ||
          b.originCityAndCountry.toLowerCase().includes(q) ||
          b.signatureItems.some(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              (s.englishName ?? "").toLowerCase().includes(q) ||
              s.flavorNotes.some((n) => n.toLowerCase().includes(q)),
          )
        );
      }),
    [bundle.brands, catFilter, kindFilter, searchQuery],
  );

  const activeBrand =
    bundle.brands.find((b) => b.id === selectedBrandId) ?? filteredBrands[0] ?? bundle.brands[0];

  useEffect(() => {
    if (!selectedBrandId && activeBrand) {
      onSelectBrand(activeBrand.id);
    }
  }, [activeBrand?.id, selectedBrandId, onSelectBrand]);

  const [note, setNote] = useState("");
  useEffect(() => {
    setNote(activeBrand ? fp.getNote(activeBrand.id) : "");
  }, [activeBrand?.id, fp]);

  if (!activeBrand) return null;

  const signatureDrinks = activeBrand.signatureItems.filter((i) => i.itemKind === "signature-drink");
  const flagshipBeans = activeBrand.signatureItems.filter((i) => i.itemKind === "flagship-bean");

  const selectBrandAndScroll = (id: string) => {
    onSelectBrand(id);
    setViewTab("reader");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="coffee-volume">
      <header className="coffee-title">
        <span>SECTION 04 · GLOBAL &amp; CHINA COFFEE BRANDS, SHOPS &amp; BEAN ROASTERS</span>
        <h1>全球与中国主要咖啡品牌及代表作图鉴</h1>
        <p>
          按四大品牌阵营清晰梳理 {bundle.brands.length} 大全球与中国核心咖啡品牌的烘焙基因、门店招牌饮品与当家代表豆款。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="咖啡品牌分段导航">
        <button type="button" role="tab" aria-selected={viewTab === "reader"} className={viewTab === "reader" ? "active" : ""} onClick={() => setViewTab("reader")}>
          ① 品牌档案与特色款 ({bundle.brands.length})
        </button>
        <button type="button" role="tab" aria-selected={viewTab === "gallery"} className={viewTab === "gallery" ? "active" : ""} onClick={() => setViewTab("gallery")}>
          ② 四大阵营与品牌全景墙
        </button>
        <button type="button" role="tab" aria-selected={viewTab === "waves"} className={viewTab === "waves" ? "active" : ""} onClick={() => setViewTab("waves")}>
          ③ 三次咖啡浪潮与世界咖啡之城
        </button>
      </nav>

      {/* 四大品牌阵营总览导航卡 */}
      {viewTab === "gallery" && (
      <section aria-label="四大咖啡品牌阵营导航">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">FOUR BRAND TIERS · 门店品牌与豆子品牌结构化导览</span>
            <h2>四大咖啡品牌阵营：从全球商业巨头到冠军烘焙豆厂牌</h2>
          </div>
          <span className="coffee-sec-sub">点击任一阵营卡片即可筛选对应品牌与当家代表款</span>
        </div>

        <div className="coffee-card-grid">
          {(Object.entries(COFFEE_BRAND_CATEGORY_META) as Array<[CoffeeBrandCategoryId, typeof COFFEE_BRAND_CATEGORY_META[CoffeeBrandCategoryId]]>).map(
            ([catId, meta]) => {
              const brandsInTier = bundle.brands.filter((b) => b.category === catId);
              return (
                <article
                  key={catId}
                  className={`coffee-sheet ${catFilter === catId ? "coffee-card-highlight" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCatFilter((prev) => (prev === catId ? "all" : catId))}
                >
                  <small>
                    {catFilter === catId ? "● 当前已筛选该阵营" : "点击筛选该阵营"} · 共 {brandsInTier.length} 组代表品牌
                  </small>
                  <h3>{meta.label}</h3>
                  <p>{meta.summary}</p>
                  <div className="coffee-tags">
                    {brandsInTier.map((b) => (
                      <span
                        key={b.id}
                        style={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          selectBrandAndScroll(b.id);
                        }}
                      >
                        {b.name.split("（")[0]}
                      </span>
                    ))}
                  </div>
                </article>
              );
            },
          )}
        </div>
      </section>
      )}

      {/* 品牌深度档案与特色款拆解主阅读器 */}
      {viewTab === "reader" && (
      <section id="coffee-brand-dossier-reader">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">BRAND MONOGRAPH &amp; SIGNATURE ITEMS</span>
            <h2>品牌深度档案 · 招牌饮品与王牌咖啡豆拆解</h2>
          </div>
          <span className="coffee-sec-sub">区分「门店必点饮品」与「当家代表豆款」，点单买豆一目了然</span>
        </div>

        <div className="coffee-filterbar">
          <button
            type="button"
            className={catFilter === "all" ? "active" : ""}
            onClick={() => setCatFilter("all")}
          >
            全部品牌阵营 ({bundle.brands.length})
          </button>
          {(Object.entries(COFFEE_BRAND_CATEGORY_META) as Array<[CoffeeBrandCategoryId, typeof COFFEE_BRAND_CATEGORY_META[CoffeeBrandCategoryId]]>).map(
            ([catId, meta]) => (
              <button
                key={catId}
                type="button"
                className={catFilter === catId ? "active" : ""}
                onClick={() => setCatFilter(catId)}
              >
                {meta.shortLabel}
              </button>
            ),
          )}
        </div>

        <div className="coffee-reader">
          <aside className="coffee-directory">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索品牌或特色款（如：星巴克、蓝瓶、生椰、Super Crema、野草莓）…"
            />
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value as "all" | "signature-drink" | "flagship-bean")}
            >
              <option value="all">全部特色类型（门店饮品 + 咖啡豆）</option>
              <option value="signature-drink">重点看：含门店招牌饮品的品牌</option>
              <option value="flagship-bean">重点看：含当家代表咖啡豆的品牌</option>
            </select>
            <b>共 {filteredBrands.length} 家核心品牌</b>
            {filteredBrands.map((b) => (
              <button
                type="button"
                className={activeBrand.id === b.id ? "active" : ""}
                key={b.id}
                onClick={() => onSelectBrand(b.id)}
              >
                <small>{COFFEE_BRAND_CATEGORY_META[b.category]?.shortLabel}</small>
                <strong>{b.name}</strong>
                <span>
                  代表作：{b.signatureItems.map((s) => s.name.split("（")[0]).slice(0, 2).join(" · ")}
                </span>
              </button>
            ))}
          </aside>

          <article className="coffee-dossier">
            <div className="coffee-perforated" style={{ borderBottomColor: activeBrand.accentHex }}>
              <span>
                {activeBrand.originCityAndCountry} · {activeBrand.foundedYear}
              </span>
              <b>{activeBrand.brandTypeBadge}</b>
            </div>

            <div className="coffee-dossier-grid">
              <EditorialDrinkPhoto
                src={activeBrand.photoUrl}
                alt={activeBrand.name}
                aspectRatio="4/3"
                badge={activeBrand.englishName}
                caption={`${activeBrand.originCityAndCountry} · ${activeBrand.foundedYear}`}
                fallbackKind="craft-workshop"
              />
              <div>
                <small>{COFFEE_BRAND_CATEGORY_META[activeBrand.category]?.label}</small>
                <h2>
                  {activeBrand.name} <small style={{ fontSize: "0.95rem" }}>{activeBrand.englishName}</small>
                </h2>
                <p style={{ fontWeight: 700, color: "#1554C0", margin: "0.45rem 0" }}>
                  核心定位：{activeBrand.corePositioning}
                </p>
                <p>
                  <strong>选豆与烘焙体系：</strong>
                  {activeBrand.roastAndBeanStyle}
                </p>
                <p style={{ marginTop: "0.55rem" }}>{activeBrand.brandStoryAndDNA}</p>
              </div>
            </div>

            {/* 当家特色款拆解：明确分为「招牌必点饮品」与「当家代表咖啡豆」 */}
            <section className="coffee-golden" style={{ margin: "0 1.3rem 1.3rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.9rem" }}>
                <h3 style={{ margin: 0 }}>
                  ★ {activeBrand.name.split("（")[0]} · 主要特色款全解（共 {activeBrand.signatureItems.length} 款当家代表作）
                </h3>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#5C6675" }}>
                  {signatureDrinks.length > 0 && `门店招牌饮品 ${signatureDrinks.length} 款`}
                  {signatureDrinks.length > 0 && flagshipBeans.length > 0 && " · "}
                  {flagshipBeans.length > 0 && `当家代表豆款 ${flagshipBeans.length} 款`}
                </span>
              </div>

              <div className="coffee-card-grid">
                {activeBrand.signatureItems.map((item) => {
                  const isDrink = item.itemKind === "signature-drink";
                  return (
                    <article
                      key={item.id}
                      className="coffee-sheet"
                      style={{
                        borderTop: `5px solid ${isDrink ? "#1554C0" : "#EB4F1C"}`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                        <span
                          style={{
                            padding: "0.18rem 0.55rem",
                            borderRadius: "0",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            fontFamily: "var(--font-mono)",
                            background: isDrink ? "#1554C0" : "#EB4F1C",
                            color: "#FFFFFF",
                          }}
                        >
                          {isDrink ? "☕ 门店招牌饮品" : "🫘 当家代表咖啡豆"}
                        </span>
                        <small>{item.roastOrBase}</small>
                      </div>

                      <h3 style={{ marginTop: "0.45rem" }}>
                        {item.name} {item.englishName && <i>({item.englishName})</i>}
                      </h3>

                      <div className="coffee-tags">
                        {item.flavorNotes.map((noteTag) => (
                          <span key={noteTag}>✦ {noteTag}</span>
                        ))}
                      </div>

                      <p style={{ fontSize: "0.83rem" }}>
                        <strong>配方／产区规格：</strong>
                        {item.recipeOrOriginSpec}
                      </p>
                      <p style={{ fontSize: "0.83rem", color: "#111315", marginTop: "0.35rem" }}>
                        <strong>为什么是当家代表款：</strong>
                        {item.whyFamous}
                      </p>
                    </article>
                  );
                })}
              </div>

              <blockquote className="coffee-tagline-quote" style={{ marginTop: "1rem", background: "#FFFFFF" }}>
                <strong>点单与买豆内行指南：</strong>
                {activeBrand.orderingOrBuyingGuide}
              </blockquote>
            </section>

            <div className="coffee-footprint">
              <button
                type="button"
                className={fp.isTasted(activeBrand.id) ? "on" : ""}
                onClick={() => fp.toggleTasted(coffeeBrandToFootprint(activeBrand, note))}
              >
                {fp.isTasted(activeBrand.id) ? "✓ 已打卡该品牌" : "+ 打卡喝过该品牌"}
              </button>
              <button
                type="button"
                className={fp.isWishlisted(activeBrand.id) ? "wish" : ""}
                onClick={() => fp.toggleWishlist(coffeeBrandToFootprint(activeBrand, note))}
              >
                {fp.isWishlisted(activeBrand.id) ? "★ 已列入心愿单" : "♡ 种草想喝"}
              </button>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onBlur={() => fp.updateNote(activeBrand.id, note, coffeeBrandToFootprint(activeBrand, note))}
                placeholder={`记录你在 ${activeBrand.name.split("（")[0]} 最爱点的饮品或买过的豆子感受…`}
              />
            </div>
          </article>
        </div>
      </section>
      )}

      {/* 全馆品牌与特色款全景卡片墙 */}
      {viewTab === "gallery" && (
      <section aria-label="全部咖啡品牌与当家特色款速查墙">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">ALL {bundle.brands.length} COFFEE BRANDS &amp; ROASTERS GALLERY</span>
            <h2>全部 {bundle.brands.length} 大咖啡品牌及当家代表作速查</h2>
          </div>
          <span className="coffee-sec-sub">点击任意品牌卡片可在上方展开完整特色款配方与买豆指南</span>
        </div>

        <div className="coffee-equipment-grid">
          {bundle.brands.map((brand) => (
            <article
              key={brand.id}
              className={`coffee-equipment-card ${activeBrand.id === brand.id ? "active" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => selectBrandAndScroll(brand.id)}
            >
              <EditorialDrinkPhoto
                src={brand.photoUrl}
                alt={brand.name}
                aspectRatio="4/3"
                badge={brand.brandTypeBadge.split(" · ")[0]}
                caption={brand.originCityAndCountry}
                fallbackKind="craft-workshop"
              />
              <h3>{brand.name}</h3>
              <small>{brand.roastAndBeanStyle}</small>
              <p>
                <b>主要特色款</b>
                {brand.signatureItems.map((s) => s.name).join(" ／ ")}
              </p>
              <blockquote>{brand.orderingOrBuyingGuide}</blockquote>
            </article>
          ))}
        </div>
      </section>
      )}

      {/* 附：从第一波到第三波：咖啡品牌的演进脉络与代表城市 */}
      {viewTab === "waves" && (
      <section aria-label="四次咖啡浪潮与全球咖啡城市背景">
        <div className="coffee-sec-head">
          <div>
            <span className="coffee-sec-kicker">COFFEE WAVES &amp; GLOBAL CITIES CONTEXT</span>
            <h2>附：读懂咖啡品牌背后的「三次咖啡浪潮」与世界咖啡之城</h2>
          </div>
          <span className="coffee-sec-sub">为什么会有速溶巨头、意式连锁、第三波精品店三代品牌并存？</span>
        </div>

        <div className="coffee-species-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {bundle.waves.map((w, i) => (
            <article className="coffee-sheet" key={w.id}>
              <small>
                0{i + 1} · {w.years} · {w.waveLabel}
              </small>
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <div className="coffee-tags">
                {w.representativeIcons.map((icon) => (
                  <span key={icon}>{icon}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="coffee-city-grid" style={{ marginTop: "1.2rem" }}>
          {bundle.cityEcologies.map((city) => (
            <article className="coffee-city-card" key={city.id}>
              <EditorialDrinkPhoto
                src={city.photoUrl}
                alt={city.cityOrRegion}
                aspectRatio="16/9"
                badge={city.country}
                caption={city.kicker}
                fallbackKind="craft-workshop"
              />
              <div>
                <small>{city.kicker}</small>
                <h3>{city.cityOrRegion}</h3>
                <p>{city.summary}</p>
                <blockquote>
                  <b>城市代表饮品与仪式</b>
                  {city.signatureDrinkOrRitual}
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>
      )}
    </div>
  );
}
