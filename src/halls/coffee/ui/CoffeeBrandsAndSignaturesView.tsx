import { useEffect, useMemo, useRef, useState } from "react";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import { coffeeBrandToFootprint, useDrinkFootprints } from "../../../core/drinkFootprints";
import { COFFEE_BRAND_CATEGORY_META } from "../content/brandsAndRoasters";
import type { CoffeeBrandCategoryId, CoffeeCompendiumBundle } from "../types";

export interface CoffeeBrandsAndSignaturesViewProps {
  bundle: CoffeeCompendiumBundle;
  selectedBrandId: string | null;
  onSelectBrand: (id: string | null) => void;
}

const TIER_ENTRIES = Object.entries(COFFEE_BRAND_CATEGORY_META) as Array<
  [CoffeeBrandCategoryId, (typeof COFFEE_BRAND_CATEGORY_META)[CoffeeBrandCategoryId]]
>;

export function CoffeeBrandsAndSignaturesView({
  bundle,
  selectedBrandId,
  onSelectBrand,
}: CoffeeBrandsAndSignaturesViewProps) {
  const fp = useDrinkFootprints();
  const [viewTab, setViewTab] = useState<"tiers" | "reader" | "waves">(() =>
    selectedBrandId ? "reader" : "tiers",
  );
  const [catFilter, setCatFilter] = useState<CoffeeBrandCategoryId | "all">("all");
  const [kindFilter, setKindFilter] = useState<"all" | "signature-drink" | "flagship-bean">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const prevSelectedRef = useRef<string | null>(selectedBrandId);

  useEffect(() => {
    if (selectedBrandId && selectedBrandId !== prevSelectedRef.current) {
      setViewTab("reader");
    }
    prevSelectedRef.current = selectedBrandId;
  }, [selectedBrandId]);

  const tiersFilteredBrands = useMemo(
    () =>
      bundle.brands.filter((b) => {
        if (catFilter !== "all" && b.category !== catFilter) return false;
        if (kindFilter !== "all" && !b.signatureItems.some((item) => item.itemKind === kindFilter)) {
          return false;
        }
        return true;
      }),
    [bundle.brands, catFilter, kindFilter],
  );

  const readerFilteredBrands = useMemo(
    () =>
      tiersFilteredBrands.filter((b) => {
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
    [tiersFilteredBrands, searchQuery],
  );

  const activeBrand =
    bundle.brands.find((b) => b.id === selectedBrandId) ?? readerFilteredBrands[0] ?? bundle.brands[0];

  const [note, setNote] = useState("");
  useEffect(() => {
    setNote(activeBrand ? fp.getNote(activeBrand.id) : "");
  }, [activeBrand?.id, fp]);

  if (!activeBrand) return null;

  const signatureDrinks = activeBrand.signatureItems.filter((i) => i.itemKind === "signature-drink");
  const flagshipBeans = activeBrand.signatureItems.filter((i) => i.itemKind === "flagship-bean");

  const selectBrandAndScroll = (id: string) => {
    prevSelectedRef.current = id;
    onSelectBrand(id);
    setViewTab("reader");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="coffee-volume">
      <header className="coffee-title">
        <span>CHAPTER 04 · COFFEE BRANDS, ROASTERS &amp; CAFÉ CULTURE</span>
        <h1>咖啡馆图鉴 · 全球与中国品牌及代表作</h1>
        <p>
          先按四大阵营看懂全球连锁、第三波精品、中国本土与口碑烘焙豆厂牌的分工，再区分「进店必点饮品」与「回家必买豆款」，轻松找到对胃口的咖啡馆。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="咖啡品牌分段导航">
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "tiers"}
          className={viewTab === "tiers" ? "active" : ""}
          onClick={() => setViewTab("tiers")}
        >
          ① 四大阵营与品牌速选 ({bundle.brands.length}家)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "reader"}
          className={viewTab === "reader" ? "active" : ""}
          onClick={() => setViewTab("reader")}
        >
          ② 品牌深度档案与招牌拆解
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewTab === "waves"}
          className={viewTab === "waves" ? "active" : ""}
          onClick={() => setViewTab("waves")}
        >
          ③ 三次咖啡浪潮与世界咖啡之城
        </button>
      </nav>

      {/* Tab ①：四大阵营与品牌速选 */}
      {viewTab === "tiers" && (
        <section aria-label="四大咖啡品牌阵营与速选图鉴">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">FOUR BRAND TIERS · 门店品牌与烘焙豆厂牌导览</span>
              <h2>四大阵营分工：从全球商业连锁到殿堂级豆牌</h2>
            </div>
            <span className="coffee-sec-sub">点击任一阵营卡筛选下方品牌，再次点击取消筛选</span>
          </div>

          {/* 2x2 阵营导览卡 */}
          <div className="coffee-card-grid" style={{ marginBottom: "1.45rem" }}>
            {TIER_ENTRIES.map(([catId, meta], idx) => {
              const brandsInTier = bundle.brands.filter((b) => b.category === catId);
              const isSelectedTier = catFilter === catId;
              return (
                <article
                  key={catId}
                  className={`coffee-sheet ${isSelectedTier ? "coffee-card-highlight" : ""}`}
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCatFilter((prev) => (prev === catId ? "all" : catId))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setCatFilter((prev) => (prev === catId ? "all" : catId));
                    }
                  }}
                >
                  <small>
                    {isSelectedTier
                      ? `● 已筛选阵营 0${idx + 1} · 再次点击看全部`
                      : `TIER 0${idx + 1} · 共 ${brandsInTier.length} 家代表品牌`}
                  </small>
                  <h3>{meta.label}</h3>
                  <p style={{ fontSize: "0.85rem", color: "#7C685C" }}>{meta.summary}</p>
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
            })}
          </div>

          {/* 阵营筛选 + 消费目的切换栏 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "1.1rem",
            }}
          >
            <div className="coffee-filterbar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={catFilter === "all" ? "active" : ""}
                onClick={() => setCatFilter("all")}
              >
                全部阵营 ({bundle.brands.length})
              </button>
              {TIER_ENTRIES.map(([catId, meta]) => (
                <button
                  key={catId}
                  type="button"
                  className={catFilter === catId ? "active" : ""}
                  onClick={() => setCatFilter(catId)}
                >
                  {meta.shortLabel}
                </button>
              ))}
            </div>

            <div className="coffee-dir-chips" role="group" aria-label="按消费目的筛选">
              <button
                type="button"
                className={kindFilter === "all" ? "active" : ""}
                onClick={() => setKindFilter("all")}
              >
                全部
              </button>
              <button
                type="button"
                className={kindFilter === "signature-drink" ? "active" : ""}
                onClick={() => setKindFilter("signature-drink")}
              >
                看门店招牌饮品
              </button>
              <button
                type="button"
                className={kindFilter === "flagship-bean" ? "active" : ""}
                onClick={() => setKindFilter("flagship-bean")}
              >
                看买豆代表款
              </button>
            </div>
          </div>

          {/* 3列通透品牌画廊 */}
          {tiersFilteredBrands.length === 0 ? (
            <div
              className="coffee-sheet"
              style={{ textAlign: "center", padding: "2rem 1.2rem", color: "#7C685C" }}
            >
              <p style={{ margin: "0 0 0.75rem" }}>当前阵营与消费目的组合下暂无品牌。</p>
              <button
                type="button"
                className="coffee-link"
                onClick={() => {
                  setCatFilter("all");
                  setKindFilter("all");
                }}
              >
                重置筛选看全部 {bundle.brands.length} 家品牌 →
              </button>
            </div>
          ) : (
            <div className="coffee-equipment-grid">
              {tiersFilteredBrands.map((brand) => {
                const tasted = fp.isTasted(brand.id);
                const wishlisted = fp.isWishlisted(brand.id);
                const previewItems = (
                  kindFilter === "all"
                    ? brand.signatureItems
                    : brand.signatureItems.filter((item) => item.itemKind === kindFilter)
                ).slice(0, 3);

                return (
                  <article
                    key={brand.id}
                    className={`coffee-equipment-card coffee-brand-card ${
                      selectedBrandId === brand.id ? "active" : ""
                    }`}
                    role="button"
                    tabIndex={0}
                    style={{ cursor: "pointer" }}
                    onClick={() => selectBrandAndScroll(brand.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectBrandAndScroll(brand.id);
                      }
                    }}
                  >
                    <EditorialDrinkPhoto
                      src={brand.photoUrl}
                      alt={brand.name}
                      aspectRatio="4/3"
                      badge={COFFEE_BRAND_CATEGORY_META[brand.category]?.shortLabel}
                      caption={brand.originCityAndCountry}
                      accentHex="#A85D32"
                      fallbackKind="craft-workshop"
                    />

                    <div>
                      <h3 style={{ margin: "0.2rem 0 0.1rem", color: "#2B1D16" }}>{brand.name}</h3>
                      <small
                        style={{
                          display: "block",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          color: "#7C685C",
                        }}
                      >
                        {brand.englishName}
                      </small>
                      <small
                        style={{
                          display: "block",
                          marginTop: "0.18rem",
                          fontSize: "0.74rem",
                          color: "#A85D32",
                        }}
                      >
                        {brand.originCityAndCountry} · {brand.foundedYear.split("（")[0]}
                      </small>
                    </div>

                    <p
                      style={{
                        margin: "0.15rem 0 0",
                        fontSize: "0.82rem",
                        color: "#2B1D16",
                        lineHeight: 1.56,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {brand.corePositioning}
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", marginTop: "0.25rem" }}>
                      {previewItems.map((item) => {
                        const isDrink = item.itemKind === "signature-drink";
                        return (
                          <div
                            key={item.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.42rem",
                              fontSize: "0.76rem",
                              color: "#2B1D16",
                              minWidth: 0,
                            }}
                          >
                            <span
                              className={`coffee-sig-badge ${isDrink ? "drink" : "bean"}`}
                              style={{ flexShrink: 0 }}
                            >
                              {isDrink ? "门店招牌" : "当家豆款"}
                            </span>
                            <span
                              style={{
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {item.name.split("（")[0]}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginTop: "auto",
                        paddingTop: "0.6rem",
                        borderTop: "1px solid rgba(43, 29, 22, 0.08)",
                      }}
                    >
                      <div style={{ display: "flex", gap: "0.35rem", alignItems: "center" }}>
                        {tasted && (
                          <span
                            style={{
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              color: "#3D6B59",
                            }}
                          >
                            ✓ 已打卡
                          </span>
                        )}
                        {wishlisted && (
                          <span
                            style={{
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              color: "#A85D32",
                            }}
                          >
                            ★ 心愿单
                          </span>
                        )}
                        {!tasted && !wishlisted && (
                          <span style={{ fontSize: "0.72rem", color: "#7C685C" }}>
                            {brand.signatureItems.length} 款当家代表作
                          </span>
                        )}
                      </div>
                      <span className="coffee-link" style={{ fontSize: "0.8rem", padding: 0 }}>
                        展开深度档案 →
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Tab ②：品牌深度档案与招牌拆解 */}
      {viewTab === "reader" && (
        <section id="coffee-brand-dossier-reader" aria-label="品牌深度档案与招牌拆解">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">BRAND MONOGRAPH &amp; SIGNATURE ITEMS</span>
              <h2>品牌深度档案 · 进店招牌与当家豆款全拆解</h2>
            </div>
            <span className="coffee-sec-sub">区分「门店招牌饮品」与「当家代表豆」，附内行点单买豆攻略</span>
          </div>

          <div className="coffee-filterbar">
            <button
              type="button"
              className={catFilter === "all" ? "active" : ""}
              onClick={() => setCatFilter("all")}
            >
              全部阵营 ({bundle.brands.length})
            </button>
            {TIER_ENTRIES.map(([catId, meta]) => (
              <button
                key={catId}
                type="button"
                className={catFilter === catId ? "active" : ""}
                onClick={() => setCatFilter(catId)}
              >
                {meta.shortLabel}
              </button>
            ))}
          </div>

          <div className="coffee-reader">
            <aside className="coffee-directory" aria-label="咖啡品牌目录">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜品牌或特色款（如：蓝瓶、生椰、野草莓、Super Crema）…"
              />

              <div className="coffee-dir-chips" role="group" aria-label="按代表作类型筛选">
                <button
                  type="button"
                  className={kindFilter === "all" ? "active" : ""}
                  onClick={() => setKindFilter("all")}
                >
                  全部
                </button>
                <button
                  type="button"
                  className={kindFilter === "signature-drink" ? "active" : ""}
                  onClick={() => setKindFilter("signature-drink")}
                >
                  含招牌饮品
                </button>
                <button
                  type="button"
                  className={kindFilter === "flagship-bean" ? "active" : ""}
                  onClick={() => setKindFilter("flagship-bean")}
                >
                  含当家豆
                </button>
              </div>

              <b style={{ fontSize: "0.76rem", color: "#7C685C", fontFamily: "var(--font-mono)" }}>
                共 {readerFilteredBrands.length} 家品牌
              </b>

              <div className="coffee-dir-list">
                {readerFilteredBrands.map((b) => (
                  <button
                    type="button"
                    className={activeBrand.id === b.id ? "active" : ""}
                    key={b.id}
                    onClick={() => {
                      prevSelectedRef.current = b.id;
                      onSelectBrand(b.id);
                    }}
                  >
                    <small>{COFFEE_BRAND_CATEGORY_META[b.category]?.shortLabel}</small>
                    <strong>{b.name}</strong>
                    <span>
                      代表作：{b.signatureItems.map((s) => s.name.split("（")[0]).slice(0, 2).join(" · ")}
                    </span>
                  </button>
                ))}
                {readerFilteredBrands.length === 0 && (
                  <div style={{ padding: "0.85rem 0.5rem", fontSize: "0.8rem", color: "#7C685C" }}>
                    未找到匹配品牌。
                    <button
                      type="button"
                      className="coffee-link"
                      style={{ display: "block", marginTop: "0.3rem" }}
                      onClick={() => {
                        setSearchQuery("");
                        setCatFilter("all");
                        setKindFilter("all");
                      }}
                    >
                      清空搜索条件 →
                    </button>
                  </div>
                )}
              </div>
            </aside>

            <article className="coffee-dossier">
              <div className="coffee-perforated">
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
                  accentHex="#A85D32"
                  fallbackKind="craft-workshop"
                />
                <div>
                  <small style={{ color: "#A85D32", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                    {COFFEE_BRAND_CATEGORY_META[activeBrand.category]?.label}
                  </small>
                  <h2 style={{ color: "#2B1D16" }}>
                    {activeBrand.name}{" "}
                    <small style={{ fontSize: "0.92rem", color: "#7C685C" }}>{activeBrand.englishName}</small>
                  </h2>
                  <p style={{ fontWeight: 700, color: "#3D6B59", margin: "0.5rem 0", lineHeight: 1.58 }}>
                    核心定位：{activeBrand.corePositioning}
                  </p>
                  <p style={{ color: "#2B1D16", lineHeight: 1.62 }}>
                    <strong>选豆与烘焙体系：</strong>
                    {activeBrand.roastAndBeanStyle}
                  </p>
                  <p style={{ marginTop: "0.55rem", color: "#7C685C", lineHeight: 1.68 }}>
                    {activeBrand.brandStoryAndDNA}
                  </p>
                </div>
              </div>

              {/* 代表作全拆解：门店招牌饮品 vs 当家代表豆 */}
              <section className="coffee-golden" style={{ margin: "0 1.3rem 1.3rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginBottom: "0.95rem",
                  }}
                >
                  <h3 style={{ margin: 0, color: "#2B1D16" }}>
                    ★ {activeBrand.name.split("（")[0]} · 当家代表作拆解（共 {activeBrand.signatureItems.length} 款）
                  </h3>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#7C685C" }}>
                    {signatureDrinks.length > 0 && `门店招牌饮品 ${signatureDrinks.length} 款`}
                    {signatureDrinks.length > 0 && flagshipBeans.length > 0 && " · "}
                    {flagshipBeans.length > 0 && `当家代表豆 ${flagshipBeans.length} 款`}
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
                          borderTop: `4px solid ${isDrink ? "#3D6B59" : "#A85D32"}`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "0.5rem",
                            flexWrap: "wrap",
                          }}
                        >
                          <span className={`coffee-sig-badge ${isDrink ? "drink" : "bean"}`}>
                            {isDrink ? "门店招牌饮品" : "当家代表豆"}
                          </span>
                          <small style={{ color: "#7C685C" }}>{item.roastOrBase}</small>
                        </div>

                        <h3 style={{ marginTop: "0.5rem", color: "#2B1D16" }}>
                          {item.name} {item.englishName && <i>({item.englishName})</i>}
                        </h3>

                        <div className="coffee-tags">
                          {item.flavorNotes.map((noteTag) => (
                            <span key={noteTag}>✦ {noteTag}</span>
                          ))}
                        </div>

                        <p style={{ fontSize: "0.83rem", color: "#7C685C" }}>
                          <strong style={{ color: "#2B1D16" }}>配方／产区规格：</strong>
                          {item.recipeOrOriginSpec}
                        </p>
                        <p style={{ fontSize: "0.83rem", color: "#2B1D16", marginTop: "0.35rem" }}>
                          <strong>为什么是当家代表款：</strong>
                          {item.whyFamous}
                        </p>
                      </article>
                    );
                  })}
                </div>

                <blockquote className="coffee-tagline-quote" style={{ marginTop: "1.05rem" }}>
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

      {/* Tab ③：三次咖啡浪潮与世界咖啡之城 */}
      {viewTab === "waves" && (
        <section aria-label="三次咖啡浪潮与世界咖啡之城">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">THREE WAVES OF COFFEE · 品牌演进脉络</span>
              <h2>三次咖啡浪潮：看懂速溶、意式连锁与精品馆为何并存</h2>
            </div>
            <span className="coffee-sec-sub">每一代咖啡浪潮都重新定义了烘焙度、冲煮方式与空间体验</span>
          </div>

          <div className="coffee-wave-grid">
            {bundle.waves.map((w, i) => (
              <article className="coffee-sheet" key={w.id}>
                <small>
                  0{i + 1} · {w.waveLabel} · {w.years}
                </small>
                <h3>{w.title}</h3>
                <p style={{ marginBottom: "0.7rem" }}>{w.summary}</p>
                <dl style={{ marginBottom: "0.65rem" }}>
                  <dt>烘焙与豆风</dt>
                  <dd>{w.roastAndBeanStyle}</dd>
                  <dt>时代核心</dt>
                  <dd>{w.philosophyCore}</dd>
                </dl>
                <div className="coffee-tags">
                  {w.representativeIcons.map((icon) => (
                    <span key={icon}>{icon}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="coffee-sec-head" style={{ marginTop: "2rem" }}>
            <div>
              <span className="coffee-sec-kicker">WORLD CAFÉ CAPITALS · 世界咖啡之城</span>
              <h2>四座定义当代咖啡饮用仪式的世界咖啡之城</h2>
            </div>
            <span className="coffee-sec-sub">从米兰大理石立饮吧台、墨尔本街巷澳白，到东京喫茶与上海梧桐区</span>
          </div>

          <div className="coffee-city-grid">
            {bundle.cityEcologies.map((city) => (
              <article className="coffee-city-card" key={city.id}>
                <EditorialDrinkPhoto
                  src={city.photoUrl}
                  alt={city.cityOrRegion}
                  aspectRatio="16/9"
                  badge={city.country}
                  caption={city.kicker}
                  accentHex="#A85D32"
                  fallbackKind="craft-workshop"
                />
                <div>
                  <small style={{ color: "#A85D32", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                    {city.kicker}
                  </small>
                  <h3 style={{ color: "#2B1D16" }}>{city.cityOrRegion}</h3>
                  <p>{city.summary}</p>
                  <p style={{ fontSize: "0.8rem", color: "#7C685C", marginTop: "0.35rem" }}>
                    <strong style={{ color: "#2B1D16" }}>空间气质：</strong>
                    {city.cafeSpaceCulture}
                  </p>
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
