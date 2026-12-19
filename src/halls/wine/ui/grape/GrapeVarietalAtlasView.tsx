import { useMemo, useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  VARIETAL_LADDER_RED,
  VARIETAL_LADDER_WHITE,
  VARIETAL_PLAIN_GUIDE,
} from "../../content/grapeGuideData";
import type { GrapeVarietalMeta, GrapeWineSpecimen } from "../../types";

export interface GrapeVarietalAtlasViewProps {
  varietals: GrapeVarietalMeta[];
  wines: GrapeWineSpecimen[];
  onSelectWine: (id: string) => void;
}

export function GrapeVarietalAtlasView({
  varietals,
  wines,
  onSelectWine,
}: GrapeVarietalAtlasViewProps) {
  const [color, setColor] = useState<"red" | "white">("red");

  const ladderOrder = color === "red" ? VARIETAL_LADDER_RED : VARIETAL_LADDER_WHITE;
  const visible = useMemo(() => {
    const byColor = varietals.filter((item) => item.colorType === color);
    return [...byColor].sort((a, b) => {
      const ia = ladderOrder.indexOf(a.id);
      const ib = ladderOrder.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [varietals, color, ladderOrder]);

  const [selectedId, setSelectedId] = useState<GrapeVarietalMeta["id"] | undefined>(
    visible[0]?.id,
  );
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];

  const matching = useMemo(() => {
    if (!selected) return [];
    const repSet = new Set(selected.representativeWineIds);
    return wines.filter((wine) => wine.varietalId === selected.id || repSet.has(wine.id));
  }, [selected, wines]);

  const plainGuide = selected ? VARIETAL_PLAIN_GUIDE[selected.id] : undefined;

  const switchColor = (nextColor: "red" | "white") => {
    setColor(nextColor);
    const nextOrder = nextColor === "red" ? VARIETAL_LADDER_RED : VARIETAL_LADDER_WHITE;
    const first =
      varietals.find((x) => x.id === nextOrder[0]) ??
      varietals.find((x) => x.colorType === nextColor);
    setSelectedId(first?.id);
  };

  return (
    <section className="grape-volume grape-varietal-volume">
      <header className="grape-volume-head">
        <small>VOLUME 01 · AMPELOGRAPHY &amp; VARIETAL LADDER</small>
        <h2>卷一 · 品种阶梯：从轻到浓认清 12 种贵族葡萄</h2>
        <p>
          先看一维「从轻盈到浓郁」新手阶梯条找到自己的口感舒适区，再在下方二维图里观察果皮厚薄（单宁）与天然酸度如何拉开风格差距。
        </p>
      </header>

      <div className="grape-segment" role="group" aria-label="葡萄颜色切换">
        <button
          type="button"
          className={color === "red" ? "on" : ""}
          onClick={() => switchColor("red")}
        >
          红葡萄阶梯 · 7 种
        </button>
        <button
          type="button"
          className={color === "white" ? "on" : ""}
          onClick={() => switchColor("white")}
        >
          白葡萄阶梯 · 5 种
        </button>
      </div>

      {/* 1D Beginner Ladder */}
      <div className="grape-ladder-panel" aria-label="从轻盈到浓郁一维新手品种阶梯">
        <div className="grape-ladder-axis">
          <span>← {color === "red" ? "轻盈顺口 · 低涩柔和" : "脆爽清透 · 高酸鲜灵"}</span>
          <strong>
            {color === "red"
              ? "红葡萄新手阶梯（按酒体与单宁由轻至重排列）"
              : "白葡萄新手阶梯（按清爽脆爽至丰腴浓郁排列）"}
          </strong>
          <span>{color === "red" ? "浓郁饱满 · 强骨架陈年 →" : "圆润饱满 · 芳香浓醇 →"}</span>
        </div>

        <ol className="grape-ladder-strip">
          {visible.map((item, idx) => {
            const active = item.id === selected?.id;
            const guide = VARIETAL_PLAIN_GUIDE[item.id];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={active ? "on" : ""}
                  style={{ "--varietal": item.colorHex } as CSSProperties}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div className="grape-ladder-top">
                    <span className="grape-ladder-step">0{idx + 1}</span>
                    <i className="grape-ladder-dot" style={{ background: item.colorHex }} />
                  </div>
                  <strong>{item.name}</strong>
                  <small>{item.englishName}</small>
                  <em>{guide ? guide.tanninLevel.split(" · ")[0] : `酒体 ${item.bodyScore}`}</em>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* 2D Scatter Plot + Selected Varietal Card */}
      <div className="grape-scatter-layout">
        <div className="grape-scatter-wrap">
          <div className="grape-scatter-caption">
            <strong>单宁 × 酸度二维风土坐标</strong>
            <span>横轴越靠右单宁越紧实 · 纵轴越靠上酸度与芳香张力越高</span>
          </div>
          <svg
            className="grape-scatter"
            viewBox="0 0 760 480"
            role="img"
            aria-label="果皮厚度与天然酸度二维品种矩阵"
          >
            <rect x="72" y="28" width="650" height="380" rx="8" />
            {[0, 25, 50, 75, 100].map((n) => (
              <g key={n}>
                <line x1={72 + n * 6.5} x2={72 + n * 6.5} y1="28" y2="408" />
                <line x1="72" x2="722" y1={408 - n * 3.8} y2={408 - n * 3.8} />
                <text x={72 + n * 6.5} y="432" textAnchor="middle">
                  {n}
                </text>
                <text x="58" y={412 - n * 3.8} textAnchor="end">
                  {n}
                </text>
              </g>
            ))}
            <text x="397" y="466" textAnchor="middle" className="axis-title">
              果皮厚度与单宁涩感 · SKIN &amp; TANNIN
            </text>
            <text transform="translate(18 220) rotate(-90)" textAnchor="middle" className="axis-title">
              天然酸度与芳香张力 · ACIDITY &amp; AROMA
            </text>
            {visible.map((item) => {
              const x = 72 + item.skinThicknessAndTannin * 6.5;
              const y = 408 - item.naturalAcidityAndAroma * 3.8;
              const active = item.id === selected?.id;
              const placeLeft = item.skinThicknessAndTannin > 78;
              const labelX = placeLeft ? x - 20 : x + 20;
              const labelY = item.naturalAcidityAndAroma > 94 ? y + 10 : y + 4;
              return (
                <g
                  key={item.id}
                  className={active ? "active" : ""}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(item.id);
                    }
                  }}
                >
                  {active && (
                    <circle
                      cx={x}
                      cy={y}
                      r="25"
                      fill="none"
                      stroke={item.colorHex}
                      strokeWidth="2"
                      strokeDasharray="4 3"
                      opacity="0.7"
                    />
                  )}
                  <circle cx={x} cy={y} r={active ? 16 : 12} fill={item.colorHex} />
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={placeLeft ? "end" : "start"}
                  >
                    {item.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {selected && (
          <article
            className="grape-varietal-card"
            style={{ "--varietal": selected.colorHex } as CSSProperties}
          >
            <small>{selected.originClassic}</small>
            <h3>{selected.name}</h3>
            <em>{selected.englishName}</em>
            <p>{selected.summary}</p>

            {plainGuide && (
              <div className="grape-plain-badges" aria-label="新手白话评级">
                <div>
                  <span>涩感等级</span>
                  <strong>{plainGuide.tanninLevel}</strong>
                </div>
                <div>
                  <span>酸度等级</span>
                  <strong>{plainGuide.acidLevel}</strong>
                </div>
                <div>
                  <span>酒体体感</span>
                  <strong>{plainGuide.bodyLevel}</strong>
                </div>
              </div>
            )}

            <div className="grape-aroma-chips">
              {selected.signatureAromas.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>

            {plainGuide && (
              <div className="grape-buy-keywords">
                <small>新手酒标购买关键词</small>
                <div>
                  {plainGuide.buyingKeywords.map((kw) => (
                    <span key={kw}>{kw}</span>
                  ))}
                </div>
              </div>
            )}

            <dl>
              <div>
                <dt>气候偏好</dt>
                <dd>{selected.climatePreference}</dd>
              </div>
              <div>
                <dt>陈年潜力</dt>
                <dd>{selected.agingPotential}</dd>
              </div>
              <div>
                <dt>酒体指数</dt>
                <dd>{selected.bodyScore} / 100</dd>
              </div>
            </dl>

            {selected.chinaAdaptationNote && (
              <aside>
                <b>
                  {selected.id === "marselan"
                    ? "中国风土名片 · MARSELAN"
                    : "中国风土表达"}
                </b>
                <p>{selected.chinaAdaptationNote}</p>
              </aside>
            )}
          </article>
        )}
      </div>

      {/* Matching cellar OR Everyday Shopping Guide */}
      <section className="grape-matched-cellar">
        <header>
          <small>
            {matching.length > 0 ? "MATCHING CELLAR BOTTLES" : "EVERYDAY BOTTLE SHOPPING GUIDE"}
          </small>
          <h3>
            {matching.length > 0
              ? `${selected?.name} · 馆藏代表酒标 ${matching.length} 款`
              : `${selected?.name} · 日常买瓶指南`}
          </h3>
        </header>

        {matching.length > 0 ? (
          <div className="grape-matched-grid">
            {matching.map((wine) => (
              <button
                key={wine.id}
                type="button"
                className="grape-matched-btn"
                onClick={() => onSelectWine(wine.id)}
              >
                <EditorialDrinkPhoto
                  src={assetUrl(wine.photoUrl ?? "")}
                  alt={wine.title}
                  aspectRatio="4/3"
                  fallbackKind="bottle"
                />
                <small>{wine.classificationBadge ?? wine.country}</small>
                <strong>{wine.title}</strong>
                <span>{wine.originAppellation}</span>
              </button>
            ))}
          </div>
        ) : (
          plainGuide?.everydayShoppingGuide && (
            <article className="grape-shopping-guide-card">
              <p className="grape-shopping-lead">
                {plainGuide.everydayShoppingGuide.headline}
              </p>
              <div className="grape-shopping-labels">
                {plainGuide.everydayShoppingGuide.regionLabels.map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
              <div className="grape-shopping-cols">
                <div>
                  <small>预期口感</small>
                  <p>{plainGuide.everydayShoppingGuide.tasteExpectation}</p>
                </div>
                <div>
                  <small>买瓶与侍饮建议</small>
                  <p>{plainGuide.everydayShoppingGuide.buyingTip}</p>
                </div>
              </div>
              <div className="grape-shopping-related">
                <span>{plainGuide.everydayShoppingGuide.relatedCellarNote}</span>
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectWine("mosel-slate-riesling-feinherb")}
                  >
                    参考芳香微甜对照：摩泽尔雷司令 →
                  </button>
                  {selected?.id === "chenin-blanc" && (
                    <button
                      type="button"
                      onClick={() => onSelectWine("tokaji-aszu-5-puttonyos")}
                    >
                      参考高酸甜白对照：托卡伊贵腐 →
                    </button>
                  )}
                </div>
              </div>
            </article>
          )
        )}
      </section>
    </section>
  );
}
