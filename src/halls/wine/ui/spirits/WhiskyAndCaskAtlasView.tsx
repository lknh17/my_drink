import { useEffect, useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  SPIRITS_PROGRESSION_LADDERS,
  SPIRIT_LEVEL_LABELS,
  getSpiritBeginnerLevel,
  getSpiritShortChineseName,
} from "../../content/spiritsGuideData";
import type {
  SpiritCaskTypeSpec,
  SpiritsSubView,
  WhiskyRegionSpec,
  WorldSpiritSpecimen,
} from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

interface Props {
  regions: WhiskyRegionSpec[];
  casks: SpiritCaskTypeSpec[];
  specimens: WorldSpiritSpecimen[];
  selectedTargetId?: string | null;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: SpiritsSubView, section?: string | null) => void;
  onSelect: (id: string) => void;
}

interface LabelPlacement {
  short: string;
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
}

const SCATTER_LABELS: Record<string, LabelPlacement> = {
  "bruichladdich-classic-laddie": { short: "布赫拉迪", dx: 12, dy: -4, anchor: "start" },
  "hakushu-12": { short: "白州 12", dx: 12, dy: 4, anchor: "start" },
  "laphroaig-10": { short: "拉弗格 10", dx: -12, dy: 4, anchor: "end" },
  "talisker-10": { short: "泰斯卡 10", dx: 12, dy: 4, anchor: "start" },
  "ardbeg-10": { short: "阿贝 10", dx: 12, dy: 4, anchor: "start" },
  "china-whisky-laizhou-diageo": { short: "叠川/崃州", dx: -12, dy: 4, anchor: "end" },
  "yamazaki-12": { short: "山崎 12", dx: 12, dy: -8, anchor: "start" },
  "redbreast-12": { short: "知更鸟 12", dx: 12, dy: -1, anchor: "start" },
  "lagavulin-16": { short: "乐加维林 16", dx: -12, dy: 4, anchor: "end" },
  "highland-park-18": { short: "高原骑士 18", dx: -12, dy: 4, anchor: "end" },
  "glendronach-balvenie": { short: "多纳/百富", dx: -12, dy: 5, anchor: "end" },
  "buffalo-trace-wild-turkey": { short: "肯塔基波本", dx: -12, dy: -11, anchor: "end" },
  "kavalan-solist": { short: "噶玛兰", dx: -10, dy: 4, anchor: "end" },
  "macallan-18-sherry-oak": { short: "麦卡伦 18", dx: 10, dy: -18, anchor: "end" },
};

export function WhiskyAndCaskAtlasView({
  regions,
  casks,
  specimens,
  selectedTargetId,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelect,
}: Props) {
  const [regionId, setRegionId] = useState(
    () => regions.find((x) => x.id === selectedTargetId)?.id ?? regions[0]?.id ?? "",
  );
  const [caskId, setCaskId] = useState(
    () => casks.find((x) => x.id === selectedTargetId)?.id ?? casks[0]?.id ?? "",
  );
  const [focusedWhiskyId, setFocusedWhiskyId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedTargetId) return;
    if (regions.some((x) => x.id === selectedTargetId)) {
      setRegionId(selectedTargetId);
    } else if (casks.some((x) => x.id === selectedTargetId)) {
      setCaskId(selectedTargetId);
    }
  }, [selectedTargetId, regions, casks]);

  const region = regions.find((x) => x.id === regionId) ?? regions[0];
  const cask = casks.find((x) => x.id === caskId) ?? casks[0];
  const whiskies = specimens.filter((x) => x.category === "single-malt-whisky");
  const activeWhisky = whiskies.find((x) => x.id === focusedWhiskyId) ?? null;

  if (!region || !cask) return null;

  const regionBottles = region.representativeSpiritIds
    .map((id) => specimens.find((s) => s.id === id))
    .filter((s): s is WorldSpiritSpecimen => Boolean(s));

  const caskBottles = specimens.filter((x) => x.caskTypeIds?.includes(cask.id));

  const sections: VolumeSectionItem[] = [
    {
      id: "regions",
      code: "01",
      label: "九大威士忌产区",
      hint: "从艾雷海风到台湾宜兰",
      badge: `${regions.length} 产区`,
      render: () => (
        <div className="spirits-lab-block">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">NINE WHISKY TERROIRS · 九大威士忌风土版图</span>
              <h3>从艾雷海风到台湾宜兰：九片产区如何塑造酒厂脾气</h3>
              <small>点选左侧任意产区，查看风土特征、代表酒厂与馆藏原酒</small>
            </div>
          </div>

          <div className="region-layout">
            <nav className="region-list" aria-label="威士忌九大产区选择">
              {regions.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  className={x.id === region.id ? "on" : ""}
                  onClick={() => setRegionId(x.id)}
                >
                  <small>{x.country}</small>
                  <strong>{x.name}</strong>
                </button>
              ))}
            </nav>

            <article className="cellar-card region-detail-card">
              <div className="region-detail-card__badges">
                <span className="spirits-mono-pill is-copper">{region.country}</span>
                <span className="spirits-mono-pill is-amber">泥煤度：{region.peatProfile}</span>
              </div>
              <h3>{region.name}</h3>
              <p>{region.summary}</p>
              <div className="region-signature-box">
                <b>核心香气特征</b>
                <p>{region.styleSignature}</p>
              </div>
              <div className="region-distilleries">
                <span>地标酒厂：</span>
                <div className="spirits-chip-list">
                  {region.signatureDistilleries.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
              {regionBottles.length > 0 && (
                <div className="region-reps">
                  <span>点击直达本产区馆藏本纪：</span>
                  <div className="spirits-concept-examples__list">
                    {regionBottles.map((bottle) => (
                      <button
                        key={bottle.id}
                        type="button"
                        className="spirits-mini-bottle-btn"
                        onClick={() => onSelect(bottle.id)}
                      >
                        <i style={{ background: bottle.liquorColorHex }} aria-hidden="true" />
                        <span>{getSpiritShortChineseName(bottle.title, 12)}</span>
                        <small>{bottle.abv}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
        </div>
      ),
    },
    {
      id: "casks",
      code: "02",
      label: "六种橡木桶染色实验",
      hint: "前世酒液与天然成色",
      badge: `${casks.length} 桶型`,
      render: () => (
        <div className="spirits-lab-block">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">CASK SEASONING MATRIX · 橡木桶前世染色与风味实验室</span>
              <h3>六种橡木桶前世：同一杯透明原酒的六重变身</h3>
              <small>切换下方 6 种木桶，同步观察右侧品鉴杯中的天然酒液成色与风味迁移</small>
            </div>
          </div>

          <div className="spirit-pills" role="tablist" aria-label="六种橡木桶选择">
            {casks.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={x.id === cask.id}
                className={x.id === cask.id ? "on" : ""}
                onClick={() => setCaskId(x.id)}
              >
                {x.name}
              </button>
            ))}
          </div>

          <div className="cask-lab">
            <article className="cellar-card">
              <small>
                {cask.woodSpecies} · {cask.toastOrCharLevel}
              </small>
              <h3>
                {cask.name} <em>{cask.englishName}</em>
              </h3>
              <div className="cask-meta-grid">
                <div>
                  <b>上一任装过什么酒</b>
                  <p>{cask.previousLiquid}</p>
                </div>
                <div>
                  <b>木材化学作用</b>
                  <p>{cask.vanillinAndTanninNote}</p>
                </div>
              </div>
              <div className="spirits-chip-list" style={{ marginTop: "0.75rem" }}>
                {cask.signatureFlavors.map((flav) => (
                  <span key={flav}>{flav}</span>
                ))}
              </div>

              {caskBottles.length > 0 && (
                <div className="bottle-grid bottle-grid--compact">
                  {caskBottles.map((x) => (
                    <button
                      key={x.id}
                      type="button"
                      className="bottle-card"
                      onClick={() => onSelect(x.id)}
                    >
                      <EditorialDrinkPhoto
                        src={assetUrl(x.photoUrl ?? "")}
                        alt={x.title}
                        aspectRatio="3/4"
                        fit="contain"
                        fallbackKind="bottle"
                      />
                      <strong>{getSpiritShortChineseName(x.title, 12)}</strong>
                      <span>{x.caskAndAging}</span>
                    </button>
                  ))}
                </div>
              )}
            </article>

            <div className="cask-glass">
              <span className="spirit-kicker">NATURAL OAK TINT</span>
              <div
                className="tasting-glass"
                style={{ "--liquor": cask.colorTintHex } as CSSProperties}
              >
                <i />
              </div>
              <p className="cask-glass__label">
                {cask.colorLabel} · {cask.colorTintHex}
              </p>
              <small className="cask-glass__note">
                无焦糖调色下，橡木桶炙烤层与前世酒渍自然赋予的成色基准
              </small>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "compass",
      code: "03",
      label: "泥煤 × 雪莉二维罗盘",
      hint: "14 款威士忌实时读数",
      badge: "2D 罗盘",
      render: () => (
        <div className="spirits-lab-block">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">PEAT × SHERRY COMPASS · 泥煤度 × 雪莉桶浓郁度二维罗盘</span>
              <h3>一眼定位 14 款威士忌：你爱花果、雪莉还是艾雷烟熏？</h3>
              <small>横轴越右桶陈果干越丰腴，纵轴越高泥煤烟熏越强烈；点颜色即真实酒液琥珀色</small>
            </div>
            <span className="spirits-count-pill">悬停查看明细 · 点击圆点直达本纪</span>
          </div>

          <div className="spirits-scatter-wrap">
            <svg
              className="spirits-scatter"
              viewBox="0 0 760 440"
              role="img"
              aria-label="威士忌泥煤烟熏度与橡木桶浓郁度二维散点罗盘"
            >
              {/* 4 Quadrant Backgrounds aligned to true midpoints:
                  x = 70 + ((cask - 40) / 60) * 660 => cask 70 is x = 400
                  y = 374 - (peat / 100) * 340      => peat 50 is y = 204 */}
              <rect x="70" y="34" width="330" height="170" className="squad squad--coastal" />
              <rect x="400" y="34" width="330" height="170" className="squad squad--hardcore" />
              <rect x="70" y="204" width="330" height="170" className="squad squad--floral" />
              <rect x="400" y="204" width="330" height="170" className="squad squad--sherry" />

              {/* Quadrant mid dividers */}
              <line x1="400" y1="34" x2="400" y2="374" className="squad-divider" />
              <line x1="70" y1="204" x2="730" y2="204" className="squad-divider" />

              {/* Quadrant Watermarks */}
              <text className="squad-watermark" x="84" y="138">
                海风草本微烟区
              </text>
              <text className="squad-sub" x="84" y="155">
                清爽波本桶 × 鲜明海岸泥煤与黑胡椒
              </text>

              <text className="squad-watermark" x="716" y="58" textAnchor="end">
                重泥煤雪莉硬核区
              </text>
              <text className="squad-sub" x="716" y="75" textAnchor="end">
                丰腴雪莉果干 × 深厚壁炉烟潮
              </text>

              <text className="squad-watermark" x="84" y="232">
                清爽花果淡雅区
              </text>
              <text className="squad-sub" x="84" y="249">
                鲜麦芽青苹果 × 无烟或森系微烟
              </text>

              <text className="squad-watermark" x="420" y="232">
                雪莉果干丰腴区
              </text>
              <text className="squad-sub" x="420" y="249">
                葡萄干、黑巧与香草焦糖 × 零泥煤压力
              </text>

              {/* Gridlines & Ticks */}
              {[0, 25, 50, 75, 100].map((v) => {
                const y = 374 - (v / 100) * 340;
                return (
                  <g key={`y-${v}`}>
                    <line x1="70" x2="730" y1={y} y2={y} />
                    <text className="axis-tick" x="40" y={y + 4}>
                      {v}
                    </text>
                  </g>
                );
              })}
              {[40, 55, 70, 85, 100].map((v) => {
                const x = 70 + ((v - 40) / 60) * 660;
                return (
                  <g key={`x-${v}`}>
                    <line y1="34" y2="374" x1={x} x2={x} />
                    <text className="axis-tick" x={x - 9} y="399">
                      {v}
                    </text>
                  </g>
                );
              })}

              <text className="axis-title" x="315" y="426">
                橡木 / 雪莉桶浓郁度（Cask Richness）→
              </text>
              <text className="axis-title" transform="rotate(-90 18 250)" x="18" y="250">
                泥煤烟熏度（Peat &amp; Smoke）→
              </text>

              {/* Plot Points */}
              {whiskies.map((whisky) => {
                const clampedCask = Math.max(40, Math.min(100, whisky.radar.caskRichness));
                const clampedPeat = Math.max(0, Math.min(100, whisky.radar.peatOrSmoke));
                const cx = 70 + ((clampedCask - 40) / 60) * 660;
                const cy = 374 - (clampedPeat / 100) * 340;
                const isActive = focusedWhiskyId === whisky.id;
                const placement = SCATTER_LABELS[whisky.id] ?? {
                  short: getSpiritShortChineseName(whisky.title, 7),
                  dx: 11,
                  dy: -6,
                  anchor: "start" as const,
                };

                return (
                  <g
                    key={whisky.id}
                    tabIndex={0}
                    onMouseEnter={() => setFocusedWhiskyId(whisky.id)}
                    onFocus={() => setFocusedWhiskyId(whisky.id)}
                    onClick={() => onSelect(whisky.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelect(whisky.id);
                      }
                    }}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 11.5 : 8}
                      fill={whisky.liquorColorHex}
                      stroke={isActive ? "#9C4F24" : "#FFFDF8"}
                      strokeWidth={isActive ? 3.2 : 2.2}
                    >
                      <title>
                        {whisky.title}（{whisky.abv} · 烟熏 {whisky.radar.peatOrSmoke} · 桶脂{" "}
                        {whisky.radar.caskRichness}）
                      </title>
                    </circle>
                    <text
                      className={isActive ? "node-label is-active" : "node-label"}
                      x={cx + placement.dx}
                      y={cy + placement.dy}
                      textAnchor={placement.anchor}
                    >
                      {placement.short}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Live Readout Panel */}
            <aside className="spirits-lab-readout" aria-live="polite">
              <span className="spirit-kicker">LIVE COMPASS · 坐标风味读数</span>
              {activeWhisky ? (
                <>
                  <div className="spirits-lab-readout__head">
                    <i style={{ background: activeWhisky.liquorColorHex }} aria-hidden="true" />
                    <div>
                      <h3>{activeWhisky.title}</h3>
                      <small>{activeWhisky.originRegion}</small>
                    </div>
                  </div>

                  <div className="spirits-lab-metrics">
                    <span>
                      <small>酒精度</small>
                      <strong>{activeWhisky.abv}</strong>
                    </span>
                    <span>
                      <small>泥煤值</small>
                      <strong>
                        {activeWhisky.peatPpm !== undefined ? `${activeWhisky.peatPpm} PPM` : "无"}
                      </strong>
                    </span>
                    <span>
                      <small>定位</small>
                      <strong>{SPIRIT_LEVEL_LABELS[getSpiritBeginnerLevel(activeWhisky)]}</strong>
                    </span>
                  </div>

                  <div className="spirits-dual-meters">
                    <div>
                      <header>
                        <span>泥煤烟熏度</span>
                        <b>{activeWhisky.radar.peatOrSmoke} / 100</b>
                      </header>
                      <div className="meter-track">
                        <i
                          style={{
                            width: `${activeWhisky.radar.peatOrSmoke}%`,
                            background: "#6E4730",
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <header>
                        <span>橡木 / 雪莉浓郁度</span>
                        <b>{activeWhisky.radar.caskRichness} / 100</b>
                      </header>
                      <div className="meter-track">
                        <i
                          style={{
                            width: `${activeWhisky.radar.caskRichness}%`,
                            background: "#9C4F24",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="spirits-chip-list">
                    {activeWhisky.nosesAndPalate.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </div>

                  <p className="spirits-lab-explain">{activeWhisky.tagline}</p>

                  <button
                    type="button"
                    className="spirits-btn-primary"
                    onClick={() => onSelect(activeWhisky.id)}
                  >
                    进入该款本纪 →
                  </button>
                </>
              ) : (
                <>
                  <h3>悬停任意一枚酒液圆点</h3>
                  <p className="spirits-lab-explain">
                    把鼠标移到左侧任意威士忌圆点上，即可查看它的泥煤 PPM、桶脂浓郁度与核心香气，再一键进入长文精读。
                  </p>
                  <ul className="spirits-lab-legend">
                    <li>
                      <strong>左下 · 清爽花果淡雅区：</strong>布赫拉迪、白州 12（新手入门）
                    </li>
                    <li>
                      <strong>右下 · 雪莉果干丰腴区：</strong>山崎、知更鸟、百富、麦卡伦、噶玛兰
                    </li>
                    <li>
                      <strong>左上 · 海风草本微烟区：</strong>泰斯卡 10、拉弗格 10、阿贝 10
                    </li>
                    <li>
                      <strong>右上 · 重泥煤雪莉硬核区：</strong>高原骑士 18、乐加维林 16
                    </li>
                  </ul>
                </>
              )}
            </aside>
          </div>
        </div>
      ),
    },
    {
      id: "ladders",
      code: "04",
      label: "四条烈酒进阶阶梯",
      hint: "从熟悉口感稳步升级",
      badge: "4 条路线",
      render: () => (
        <section
          className="spirits-ladders-section"
          aria-label="从你熟悉的口感出发 进阶下一瓶 4 条烈酒选酒阶梯"
          data-testid="spirits-progression-ladders"
        >
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">TASTE UPGRADE LADDERS · 四条烈酒进阶阶梯</span>
              <h3>从你熟悉的口感出发 → 稳步进阶下一瓶</h3>
              <small>告别盲目跟风买贵酒：选定一条最合你胃口的路线，点击任意一步即可打开本纪精读</small>
            </div>
          </div>

          <div className="spirits-ladders-stack">
            {SPIRITS_PROGRESSION_LADDERS.map((ladder) => (
              <article
                key={ladder.id}
                className="spirits-ladder-card"
                style={{ "--ladder-accent": ladder.accentHex } as CSSProperties}
              >
                <header className="spirits-ladder-card__head">
                  <span className="spirits-ladder-anchor">{ladder.startAnchor}</span>
                  <h4>{ladder.title}</h4>
                  <p>{ladder.subtitle}</p>
                </header>

                <ol className="spirits-ladder-steps">
                  {ladder.steps.map((step, index) => {
                    const spirit = specimens.find((s) => s.id === step.spiritId);
                    if (!spirit) return null;
                    return (
                      <li key={step.spiritId}>
                        <button
                          type="button"
                          className="spirits-ladder-step-btn"
                          onClick={() => onSelect(spirit.id)}
                        >
                          <div className="spirits-ladder-step__top">
                            <span className="spirits-ladder-no">0{index + 1}</span>
                            <small>{step.stageTag}</small>
                            <i
                              className="spirits-swatch-dot"
                              style={{ background: spirit.liquorColorHex }}
                              aria-hidden="true"
                            />
                          </div>
                          <strong>{getSpiritShortChineseName(spirit.title, 14)}</strong>
                          <div className="spirits-ladder-badges">
                            <span>{spirit.abv}</span>
                            {spirit.peatPpm !== undefined && spirit.peatPpm > 0 ? (
                              <span>{spirit.peatPpm} PPM</span>
                            ) : (
                              <span>{spirit.originRegion.split(" · ")[0]}</span>
                            )}
                          </div>
                          <p>{step.whyNext}</p>
                          <span className="spirits-ladder-cta">精读这瓶 →</span>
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
    <VolumeSectionStage
      volumeCode="02"
      kicker="VOLUME 02 · 威士忌风土、橡木桶前世与进阶阶梯"
      title="产区与桶陈"
      summary="九大产区、六种橡木桶染色、泥煤×雪莉罗盘与四条进阶阶梯，一节只专注一件事。"
      sections={sections}
      activeSectionId={activeSectionId}
      onSectionChange={onSectionChange}
      prevVolume={
        onNavigateSubView
          ? { label: "01 · 六大基酒谱", onNavigate: () => onNavigateSubView("genealogy", null) }
          : undefined
      }
      nextVolume={
        onNavigateSubView
          ? { label: "03 · 32款名酒", onNavigate: () => onNavigateSubView("monographs", null) }
          : undefined
      }
      accentHex="#9C4F24"
      className="spirit-volume spirits-atlas"
      testId="spirits-atlas-view"
    />
  );
}
