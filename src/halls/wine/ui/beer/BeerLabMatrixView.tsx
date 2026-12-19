import { useMemo, useState, type CSSProperties } from "react";
import {
  BEER_PROGRESSION_LADDERS,
  getBeerShortChineseName,
} from "../../content/beerGuideData";
import type { BeerMonograph, BeerSubView, WineCompendiumBundle } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

interface Props {
  bundle: WineCompendiumBundle;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: BeerSubView, section?: string | null) => void;
  onSelectBeer: (id: string) => void;
}

function balanceRatio(beer: BeerMonograph) {
  const gravity = Number(beer.originalGravityPlato.match(/1\.(\d+)/)?.[1] ?? beer.abvNum * 8);
  return (beer.ibu / Math.max(gravity, 1)).toFixed(2);
}

const shortName = (title: string) => getBeerShortChineseName(title, 9);

const balancePosition = (beer: BeerMonograph) =>
  Math.max(5, Math.min(95, Number(balanceRatio(beer)) * 65));

const FEATURED_LABEL_IDS = new Set([
  "pilsner-urquell",
  "hoegaarden-wit",
  "guinness-draught",
  "jing-a-flying-fist",
  "russian-river-pliny-elder",
  "chimay-blue",
  "founders-kbs",
  "niupitang-imperial-gose",
]);

export function BeerLabMatrixView({
  bundle,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectBeer,
}: Props) {
  const [selectedSrm, setSelectedSrm] = useState<number | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const matches = useMemo(
    () =>
      selectedSrm === null
        ? bundle.beerMonographs
        : bundle.beerMonographs.filter((b) => Math.abs(b.srm - selectedSrm) <= 4),
    [bundle.beerMonographs, selectedSrm]
  );

  const active = bundle.beerMonographs.find((b) => b.id === hovered);
  const selectedSwatch =
    selectedSrm !== null
      ? bundle.beerSrmScale.find((s) => s.srm === selectedSrm) ?? null
      : null;

  const sections: VolumeSectionItem[] = [
    {
      id: "compass",
      code: "01",
      label: "SRM 色阶 × 二维罗盘",
      hint: "色泽筛选联动苦甜天平",
      badge: `${bundle.beerMonographs.length} 款`,
      render: () => (
        <div className="beer-lab-compass">
          {/* Part 1: SRM Backlit Ruler */}
          <div className="beer-lab-block">
            <div className="beer-subsection-head">
              <div>
                <h3>一、SRM 透光色阶尺（点亮任意色块筛选对应酒液）</h3>
                <small>颜色只反映麦芽烘烤火候，不等于酒精度高或苦味重</small>
              </div>
              {selectedSrm !== null && (
                <button
                  type="button"
                  className="beer-reset-pill"
                  onClick={() => setSelectedSrm(null)}
                >
                  清除色阶筛选（显示全部 {bundle.beerMonographs.length} 款）✕
                </button>
              )}
            </div>

            <div className="srm-ruler" role="list" aria-label="SRM 色阶">
              {bundle.beerSrmScale.map((swatch) => (
                <button
                  key={swatch.srm}
                  type="button"
                  className={selectedSrm === swatch.srm ? "on" : ""}
                  onClick={() => setSelectedSrm(selectedSrm === swatch.srm ? null : swatch.srm)}
                  style={{ "--srm": swatch.hex } as CSSProperties}
                >
                  <i />
                  <strong>SRM {swatch.srm}</strong>
                  <span>{swatch.name}</span>
                </button>
              ))}
            </div>

            {selectedSwatch && (
              <aside className="srm-explanation">
                <div>
                  <b>
                    SRM {selectedSwatch.srm} · {selectedSwatch.name} ({selectedSwatch.englishName})
                  </b>
                  <p>{selectedSwatch.maltKilningNote}</p>
                </div>
                <span className="beer-mono-pill is-copper">
                  典型风格：{selectedSwatch.exampleStyles.join(" / ")} · 馆藏相近 {matches.length} 款
                </span>
              </aside>
            )}
          </div>

          {/* Part 2: ABV × IBU Scatter Plot */}
          <div className="beer-lab-block">
            <div className="beer-subsection-head">
              <div>
                <h3>二、ABV 酒精度 × IBU 苦度二维罗盘</h3>
                <small>横轴越右酒精度越高，纵轴越高酒花苦度越鲜明；点颜色即为真实酒液 SRM 色泽</small>
              </div>
              <span className="beer-count-pill">点击任意圆点直达酒头精读</span>
            </div>

            <div className="beer-scatter-wrap">
              <svg
                className="beer-scatter"
                viewBox="0 0 760 440"
                role="img"
                aria-label="啤酒 ABV 与 IBU 二维散点图"
              >
                {/* 4 Quadrant Backgrounds aligned to true axes:
                    x = 70 + (abv - 3) * 60 => abv 8.5% is x = 400
                    y = 380 - ibu * 3.5     => ibu 50 is y = 205 */}
                <rect x="70" y="30" width="330" height="175" className="quad quad--hop" />
                <rect x="400" y="30" width="330" height="175" className="quad quad--imperial" />
                <rect x="70" y="205" width="330" height="175" className="quad quad--crisp" />
                <rect x="400" y="205" width="330" height="175" className="quad quad--malt" />

                {/* Midpoint dividers */}
                <line x1="400" y1="30" x2="400" y2="380" className="quad-divider" />
                <line x1="70" y1="205" x2="730" y2="205" className="quad-divider" />

                {/* Accurate Quadrant Labels */}
                <text className="quadrant-watermark" x="86" y="54">
                  酒花果香 · 锐利爽苦区
                </text>
                <text className="quadrant-sub" x="86" y="72">
                  中酒精度 × 高 IBU（美式 IPA / 西海岸）
                </text>

                <text className="quadrant-watermark" x="525" y="54">
                  浓稠帝国 · 重烘烤区
                </text>
                <text className="quadrant-sub" x="525" y="72">
                  高酒精度 × 高 IBU（波本桶世涛 / 双倍 IPA）
                </text>

                <text className="quadrant-watermark" x="86" y="352">
                  清爽畅饮 · 柔和果香区
                </text>
                <text className="quadrant-sub" x="86" y="370">
                  低中酒精度 × 低中苦度（拉格 / 小麦 / 酸啤）
                </text>

                <text className="quadrant-watermark" x="525" y="352">
                  烈性甜醇 · 修道院慢酌区
                </text>
                <text className="quadrant-sub" x="525" y="370">
                  高酒精度 × 柔和苦度（三料 / 四料 / 博克）
                </text>

                {/* Grid & ticks */}
                {[0, 20, 40, 60, 80, 100].map((v) => (
                  <g key={v}>
                    <line x1="70" x2="730" y1={380 - v * 3.5} y2={380 - v * 3.5} />
                    <text className="axis-tick" x="40" y={384 - v * 3.5}>
                      {v}
                    </text>
                  </g>
                ))}
                {[3, 5, 7, 9, 11, 13].map((v) => (
                  <g key={v}>
                    <line
                      y1="30"
                      y2="380"
                      x1={70 + (v - 3) * 60}
                      x2={70 + (v - 3) * 60}
                    />
                    <text className="axis-tick" x={60 + (v - 3) * 60} y="405">
                      {v}%
                    </text>
                  </g>
                ))}
                <text className="axis-title" x="355" y="428">
                  ABV 酒精度 (%) →
                </text>
                <text className="axis-title" transform="rotate(-90 18 245)" x="18" y="245">
                  IBU 国际苦度 →
                </text>

                {matches.map((beer) => {
                  const x = 70 + Math.max(0, Math.min(11, beer.abvNum - 3)) * 60;
                  const y = 380 - Math.min(100, beer.ibu) * 3.5;
                  const isHovered = hovered === beer.id;
                  const showLabel = isHovered || FEATURED_LABEL_IDS.has(beer.id);
                  const labelOnLeft = x > 600;
                  return (
                    <g
                      key={beer.id}
                      tabIndex={0}
                      onMouseEnter={() => setHovered(beer.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(beer.id)}
                      onClick={() => onSelectBeer(beer.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectBeer(beer.id);
                        }
                      }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isHovered ? 11 : 7.5}
                        fill={beer.srmColorHex}
                        stroke={isHovered ? "#2D6A3E" : "#FFFDF8"}
                        strokeWidth={isHovered ? 3 : 2}
                      >
                        <title>
                          {beer.title} ({beer.abv} · {beer.ibu} IBU)
                        </title>
                      </circle>
                      {showLabel && (
                        <text
                          className={isHovered ? "node-label is-active" : "node-label"}
                          x={labelOnLeft ? x - 12 : x + 11}
                          y={y - 8}
                          textAnchor={labelOnLeft ? "end" : "start"}
                        >
                          {shortName(beer.title)}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              <aside className="beer-lab-readout">
                <span className="beer-kicker">LIVE BALANCE · 苦甜天平</span>
                {active ? (
                  <>
                    <div className="beer-lab-readout__head">
                      <i style={{ background: active.srmColorHex }} aria-hidden="true" />
                      <div>
                        <h3>{active.title}</h3>
                        <small>{active.countryOrRegion}</small>
                      </div>
                    </div>

                    <div className="beer-lab-metrics">
                      <span>
                        <small>酒精度</small>
                        <strong>{active.abv}</strong>
                      </span>
                      <span>
                        <small>苦度</small>
                        <strong>{active.ibu} IBU</strong>
                      </span>
                      <span>
                        <small>色度</small>
                        <strong>SRM {active.srm}</strong>
                      </span>
                    </div>

                    <div className="lab-balance">
                      <b>苦甜体感天平（BU:GU 白话化）</b>
                      <div>
                        <i style={{ left: `${balancePosition(active)}%` }} />
                      </div>
                      <p>
                        <span>偏麦芽甜润</span>
                        <span>黄金平衡</span>
                        <span>锐利干苦</span>
                      </p>
                    </div>

                    <p className="beer-lab-explain">
                      把酒花苦度除以麦汁浓郁度：指标越靠右，入口越干脆爽苦；越靠左，麦芽与焦糖甜润就越柔和地包住苦味。
                    </p>

                    <button
                      type="button"
                      className="beer-btn-primary"
                      onClick={() => onSelectBeer(active.id)}
                    >
                      打开 {active.tapNumber} 酒头精读 →
                    </button>
                  </>
                ) : (
                  <>
                    <h3>悬停任意一枚酒液圆点</h3>
                    <p className="beer-lab-explain">
                      将鼠标移到左侧任意圆点上，即可即时查看它的「苦甜天平」：同样的 35–40 IBU，在清瘦皮尔森与厚甜修道院四料里体感截然不同。
                    </p>
                    <ul className="beer-lab-legend">
                      <li>
                        <strong>左下区：</strong>初饮零门槛（拉格、小麦、白啤、古斯）
                      </li>
                      <li>
                        <strong>左上区：</strong>酒花香气党（淡艾尔、美式与浑浊 IPA）
                      </li>
                      <li>
                        <strong>右下区：</strong>高酒精慢饮（修道院三料/四料、小麦博克）
                      </li>
                      <li>
                        <strong>右上区：</strong>重口老饕（波本桶与陈皮熟普帝国世涛）
                      </li>
                    </ul>
                  </>
                )}
              </aside>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "ladders",
      code: "02",
      label: "四条新手进阶阶梯",
      hint: "从日常常见啤酒出发升级",
      badge: "4 条路线",
      render: () => (
        <section className="beer-ladders-section" aria-label="从你喝过的常见啤酒出发 进阶下一杯">
          <div className="beer-subsection-head">
            <div>
              <span className="beer-kicker">TASTE UPGRADE LADDERS · 选酒进阶路线图</span>
              <h3>从你喝过的常见啤酒出发 → 一步步进阶下一杯</h3>
              <small>不用盲目碰运气：找一条你最熟悉的起点，点击任意一步即可打开酒头精读</small>
            </div>
          </div>

          <div className="beer-ladders-stack">
            {BEER_PROGRESSION_LADDERS.map((ladder) => (
              <article
                key={ladder.id}
                className="beer-ladder-card"
                style={{ "--ladder-accent": ladder.accentHex } as CSSProperties}
              >
                <header className="beer-ladder-card__head">
                  <div>
                    <span className="beer-ladder-anchor">{ladder.startAnchor}</span>
                    <h4>{ladder.title}</h4>
                    <p>{ladder.subtitle}</p>
                  </div>
                </header>

                <ol className="beer-ladder-steps">
                  {ladder.steps.map((step, index) => {
                    const beer = bundle.beerMonographs.find((b) => b.id === step.beerId);
                    if (!beer) return null;
                    return (
                      <li key={step.beerId}>
                        <button
                          type="button"
                          className="beer-ladder-step-btn"
                          onClick={() => onSelectBeer(beer.id)}
                        >
                          <div className="beer-ladder-step__top">
                            <span className="beer-ladder-no">0{index + 1}</span>
                            <small>{step.stageTag}</small>
                            <i
                              className="beer-swatch-dot"
                              style={{ background: beer.srmColorHex }}
                              aria-hidden="true"
                            />
                          </div>
                          <strong>{beer.title}</strong>
                          <div className="beer-ladder-badges">
                            <span>{beer.abv}</span>
                            <span>{beer.ibu} IBU</span>
                          </div>
                          <p>{step.whyNext}</p>
                          <span className="beer-ladder-cta">看这杯 →</span>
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
    <div className="beer-space beer-lab">
      <VolumeSectionStage
        volumeCode="02"
        kicker="VOLUME 02 · 色苦罗盘与新手进阶阶梯"
        title="色苦罗盘与进阶阶梯"
        summary="先用 SRM 色尺与 ABV×IBU 散点看清苦甜天平，再沿四条升级阶梯挑出下一杯。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={
          onNavigateSubView
            ? {
                label: "01 · 风格谱系",
                onNavigate: () => onNavigateSubView("styles", null),
              }
            : undefined
        }
        nextVolume={
          onNavigateSubView
            ? {
                label: "03 · 32款酒单",
                onNavigate: () => onNavigateSubView("taplist", null),
              }
            : undefined
        }
        accentHex="#2D6A3E"
        testId="beer-lab-view"
      />
    </div>
  );
}
