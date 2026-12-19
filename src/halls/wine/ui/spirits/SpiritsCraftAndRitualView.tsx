import { useState, type CSSProperties } from "react";
import { CraftStepDeck, type CraftStepItem } from "../../../../core/CraftStepDeck";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  SPIRITS_FOUR_DRINKING_METHODS,
  SPIRITS_FOUR_FLAVOR_SWITCHES,
  type SpiritsFlavorSwitch,
} from "../../content/spiritsGuideData";
import type { SpiritGlassAndRitualItem, SpiritsSubView } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

interface Props {
  rituals: SpiritGlassAndRitualItem[];
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: SpiritsSubView, section?: string | null) => void;
}

const STEPS: CraftStepItem[] = [
  {
    stepNo: 1,
    id: "mash",
    title: "糖化与发酵",
    subtitle: "建立酒醪芳香底盘",
    plainAction: "粉碎谷物、糖化并接种酵母，或直接发酵甘蔗与果汁。",
    scienceNote: "酵母把糖转成乙醇，同时生成酯、高级醇与有机酸。",
    flavorImpact: "长发酵通常增加果酯与乳酸复杂度。",
    keyMetrics: ["酒醪 5–10% vol", "48–120 小时"],
    diagramKind: "spirits-pot-vs-cask",
    photoUrl: assetUrl("/photos/craft-spirits-ferment.jpg"),
  },
  {
    stepNo: 2,
    id: "wash",
    title: "粗馏 Wash Still",
    subtitle: "酒醪浓缩成低度酒",
    plainAction: "整锅酒醪加热，收集含酒精的低度酒。",
    scienceNote: "铜与含硫化合物反应，蒸汽在壶颈回流。",
    flavorImpact: "壶形和加热速度决定轻盈或油润。",
    keyMetrics: ["低度酒 20–25%", "铜接触"],
    diagramKind: "spirits-pot-vs-cask",
    photoUrl: assetUrl("/photos/craft-spirits-wash.jpg"),
  },
  {
    stepNo: 3,
    id: "spirit",
    title: "精馏与切酒",
    subtitle: "掐头去尾只取酒心",
    plainAction: "第二次蒸馏依气味与度数切分酒头、酒心和酒尾。",
    scienceNote: "轻挥发物先出、重油后出；切点决定纯净度与厚度。",
    flavorImpact: "窄酒心轻净，宽酒心保留谷物油脂。",
    keyMetrics: ["酒心约 65–75%", "感官切点"],
    diagramKind: "spirits-pot-vs-cask",
    photoUrl: assetUrl("/photos/craft-spirits-cut.jpg"),
  },
  {
    stepNo: 4,
    id: "cask",
    title: "入桶熟成",
    subtitle: "萃取、氧化与减法",
    plainAction: "新酒进入不同前世与木种的桶，在仓库呼吸。",
    scienceNote: "酒液萃取香草醛、橡木内酯和单宁，并发生微氧化。",
    flavorImpact: "桶前世重绘色泽、甜香、果干与木质。",
    keyMetrics: ["天使分享 2–5%/年", "桶强动态变化"],
    diagramKind: "spirits-pot-vs-cask",
    photoUrl: assetUrl("/photos/craft-spirits-cask.jpg"),
  },
];

export function SpiritsCraftAndRitualView({
  rituals,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
}: Props) {
  const [activeSwitchId, setActiveSwitchId] =
    useState<SpiritsFlavorSwitch["id"]>("raw-sugar");
  const [shape, setShape] = useState<"tall" | "short">("tall");
  const [drops, setDrops] = useState(0);

  const activeSwitch =
    SPIRITS_FOUR_FLAVOR_SWITCHES.find((item) => item.id === activeSwitchId) ??
    SPIRITS_FOUR_FLAVOR_SWITCHES[0];

  const sections: VolumeSectionItem[] = [
    {
      id: "switches",
      code: "01",
      label: "四大风味开关",
      hint: "原料 · 蒸馏 · 桶陈 · 调配",
      badge: "4 开关",
      render: () => (
        <section className="spirits-switches-panel" aria-label="决定一杯烈酒的四大风味开关">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">FOUR FLAVOR DIALS · 决定一杯烈酒的四大风味开关</span>
              <h3>拧动哪一个开关，杯里的香气和厚度就会怎么变？</h3>
            </div>
            <span className="spirits-sec-sub">点击下方四张卡片切换科学拆解</span>
          </div>

          <div className="spirits-switch-grid" role="tablist" aria-label="烈酒四大风味开关">
            {SPIRITS_FOUR_FLAVOR_SWITCHES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeSwitch.id === item.id}
                className={
                  activeSwitch.id === item.id
                    ? "spirits-switch-card active"
                    : "spirits-switch-card"
                }
                style={{ "--sw-accent": item.accentHex } as CSSProperties}
                onClick={() => setActiveSwitchId(item.id)}
              >
                <div className="spirits-switch-card__top">
                  <span className="spirits-switch-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <small>{item.shareNote}</small>
                </div>
                <h4>{item.name}</h4>
                <em>{item.englishName}</em>
                <p>{item.flavorRole}</p>
              </button>
            ))}
          </div>

          <article
            className="spirits-switch-detail"
            style={{ "--sw-accent": activeSwitch.accentHex } as CSSProperties}
          >
            <div className="spirits-switch-detail__cols">
              <div>
                <small>01 · 它是什么</small>
                <h4>
                  {activeSwitch.icon} {activeSwitch.name}（{activeSwitch.englishName}）
                </h4>
                <p>{activeSwitch.whatItIs}</p>
              </div>
              <div>
                <small>02 · 拧动开关会怎样</small>
                <h4>蒸馏大师如何借它重塑风格</h4>
                <p>{activeSwitch.dialEffect}</p>
              </div>
            </div>
            <div className="spirits-switch-detail__examples">
              <span>典型风味印记：</span>
              {activeSwitch.examples.map((ex) => (
                <b key={ex}>{ex}</b>
              ))}
            </div>
          </article>
        </section>
      ),
    },
    {
      id: "methods",
      code: "02",
      label: "四种不辣喉喝法",
      hint: "纯饮 · 滴水 · 大冰 · 高球",
      badge: "实操卡",
      render: () => (
        <section className="spirits-methods-panel" aria-label="烈酒四种正确喝法实操卡">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">FOUR SERVING RITUALS · 烈酒四种正确喝法实操卡</span>
              <h3>告别“一口闷”与猛兑饮料：四种让高度烈酒瞬间变香的实操法</h3>
            </div>
            <span className="spirits-sec-sub">从纯饮老饕到怕辣新手，选最舒服的一种开始</span>
          </div>

          <div className="spirits-methods-grid">
            {SPIRITS_FOUR_DRINKING_METHODS.map((method) => (
              <article key={method.stepNo} className="spirits-method-card">
                <div className="spirits-method-card__top">
                  <span className="spirits-step-badge">{method.stepNo}</span>
                  <small>{method.badge}</small>
                </div>
                <h4>{method.title}</h4>
                <p className="spirits-method-action">
                  <strong>怎么操作：</strong>
                  {method.action}
                </p>
                <p className="spirits-method-why">💡 {method.whyNoBurn}</p>
                <span className="spirits-method-best">适合：{method.bestFor}</span>
              </article>
            ))}
          </div>
        </section>
      ),
    },
    {
      id: "distillation",
      code: "03",
      label: "四步铜壶蒸馏长卷",
      hint: "工艺剖面 × 现场实拍",
      badge: "4 步",
      render: () => (
        <div className="spirits-craft-deck-wrap">
          <CraftStepDeck
            steps={STEPS}
            heading="从酒醪、铜壶到橡木桶的双轨工程"
            subheading="工艺剖面与现场实拍同步阅读：从谷物糖化发酵、铜壶双蒸切酒心，到橡木桶仓库里的呼吸熟成。"
            accentHex="#9C4F24"
          />
        </div>
      ),
    },
    {
      id: "labs",
      code: "04",
      label: "天鹅颈与滴水分子实验",
      hint: "回流角度 × 愈创木酚界面",
      badge: "双实验",
      render: () => (
        <div className="craft-pair">
          <article className="still-card">
            <span className="spirit-kicker">SWAN NECK COMPARATOR</span>
            <h3>天鹅颈与林恩臂回流角度</h3>
            <div className="spirit-pills">
              <button
                type="button"
                className={shape === "tall" ? "on" : ""}
                onClick={() => setShape("tall")}
              >
                高瘦上扬 · Glenmorangie
              </button>
              <button
                type="button"
                className={shape === "short" ? "on" : ""}
                onClick={() => setShape("short")}
              >
                矮胖下倾 · Macallan / Lagavulin
              </button>
            </div>
            <svg
              className="still-svg"
              viewBox="0 0 420 250"
              role="img"
              aria-label="紫铜蒸馏器天鹅颈对比图"
            >
              <defs>
                <linearGradient id="copper" x1="0" x2="1">
                  <stop stopColor="#7C3A20" />
                  <stop offset=".5" stopColor="#DF9763" />
                  <stop offset="1" stopColor="#854024" />
                </linearGradient>
              </defs>
              <path
                fill="url(#copper)"
                stroke="#68301A"
                strokeWidth="1.5"
                d={
                  shape === "tall"
                    ? "M80 220Q50 190 76 150L125 118L135 35H175L185 118L234 150Q260 190 230 220Z"
                    : "M55 220Q30 175 70 135L125 118L132 75H180L187 118L242 135Q282 175 257 220Z"
                }
              />
              <path
                fill="none"
                stroke="#B96A3A"
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
                d={shape === "tall" ? "M155 40V15H305L370 58" : "M156 78V45H290L370 105"}
              />
              <path
                fill="none"
                stroke="#4D2311"
                strokeWidth="2.4"
                strokeDasharray="6 7"
                d={shape === "tall" ? "M155 125V26H300" : "M155 145V58H288"}
              />
            </svg>
            <b>
              {shape === "tall"
                ? "高颈与上扬林恩臂增加冷凝回流：只有最轻盈的蒸汽能翻过顶峰，造就花香、柑橘与细腻酒体。"
                : "矮胖壶与下倾林恩臂减少回流：更重的谷物油脂与酚类顺势进入冷凝器，造就厚实油润与泥煤重味。"}
            </b>
          </article>

          <article className="water-card">
            <span className="spirit-kicker">GUAIACOL INTERFACE</span>
            <h3>滴水醒酒分子演示器</h3>
            <div className="water-controls">
              <button
                type="button"
                className={drops === 0 ? "on" : ""}
                onClick={() => setDrops(0)}
              >
                0 滴 · 原桶强度
              </button>
              <button
                type="button"
                className={drops >= 1 && drops <= 3 ? "on" : ""}
                onClick={() => setDrops(drops >= 3 ? 1 : drops + 1)}
              >
                + 1 滴软水（当前 {drops >= 1 && drops <= 3 ? drops : 0} 滴）
              </button>
              <button
                type="button"
                className={drops === 4 ? "on" : ""}
                onClick={() => setDrops(4)}
              >
                加大冰球
              </button>
            </div>
            <div className="molecules" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <i
                  key={i}
                  style={
                    {
                      "--x": `${8 + ((i * 19) % 88)}%`,
                      "--y": `${58 + (i % 4) * 8}%`,
                      "--lift":
                        drops === 0
                          ? "0px"
                          : drops === 4
                            ? `${-20 - (i % 3) * 12}px`
                            : `${-drops * 30 - (i % 3) * 10}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <b>
              {drops === 0
                ? "乙醇浓度高：愈创木酚等两亲香气分子被乙醇团簇锁在酒液内部，鼻尖偏感酒精刺激。"
                : drops === 4
                  ? "55mm 透明大冰球缓慢降温并微量稀释：显著收敛乙醇挥发刺鼻感，让波本与陈朗姆更顺滑。"
                  : `加入 ${drops} 滴常温软水：局部乙醇网络松动，愈创木酚快速浮向液面，烟熏、蜂蜜与果香瞬间绽放。`}
            </b>
          </article>
        </div>
      ),
    },
    {
      id: "glassware",
      code: "05",
      label: "八件专业杯器礼柜",
      hint: "闻香杯型与冰水科学",
      badge: `${rituals.length} 件`,
      render: () => (
        <section className="spirits-cabinet-section" aria-label="八件专业烈酒杯器与冰水科学柜">
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">GLASSWARE &amp; RITUAL CABINET · 八件专业烈酒器礼柜</span>
              <h3>换一只收口闻香杯，酒香与酒精感立刻分出高下</h3>
            </div>
            <span className="spirits-sec-sub">5 款经典烈酒杯型 × 3 项冰水与侍酒科学</span>
          </div>

          <div className="glass-cabinet">
            {rituals.map((x) => (
              <article className="glass-card" key={x.id}>
                <EditorialDrinkPhoto
                  src={assetUrl(x.photoUrl ?? "")}
                  alt={x.name}
                  aspectRatio="1/1"
                  fit="contain"
                  accentHex="#9C4F24"
                  fallbackKind="wine-decanter"
                />
                <small>
                  {x.category === "glassware" ? "专业酒杯" : "冰水与侍酒"} · {x.specBadge}
                </small>
                <h3>{x.name}</h3>
                <p>{x.fluidAndAromaMechanics}</p>
                <div className="spirits-chip-list" style={{ marginTop: "0.55rem" }}>
                  {x.bestForSpirits.map((sp) => (
                    <span key={sp}>{sp}</span>
                  ))}
                </div>
                <b>💡 {x.practicalTip}</b>
              </article>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <VolumeSectionStage
      volumeCode="04"
      kicker="VOLUME 04 · 蒸馏开关 · 四种喝法 · 器礼科学"
      title="蒸馏与喝法"
      summary="从四大风味开关、不辣喉喝法、铜壶蒸馏工艺，到回流滴水实验与专业杯器分节细看。"
      sections={sections}
      activeSectionId={activeSectionId}
      onSectionChange={onSectionChange}
      prevVolume={
        onNavigateSubView
          ? { label: "03 · 32款名酒", onNavigate: () => onNavigateSubView("monographs", null) }
          : undefined
      }
      accentHex="#9C4F24"
      className="spirit-volume spirits-craft"
      testId="spirits-craft-view"
    />
  );
}
