import { useState, type CSSProperties } from "react";
import { CraftStepDeck, type CraftStepItem } from "../../../../core/CraftStepDeck";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  CHINESE_TABLE_PAIRINGS,
  SOMMELIER_TEMP_CARDS,
} from "../../content/grapeGuideData";
import type { GrapeOakAndGlassItem, GrapeSubView, GrapeWineSpecimen } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

export interface GrapeCraftAndSommelierViewProps {
  items: GrapeOakAndGlassItem[];
  wines?: GrapeWineSpecimen[];
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (sub: GrapeSubView, section?: string | null) => void;
  onSelectWine?: (id: string) => void;
}

const STEPS: CraftStepItem[] = [
  {
    stepNo: 1,
    id: "harvest",
    title: "分区采收与分选",
    subtitle: "酸、糖与酚成熟的第一道判断",
    plainAction: "按地块、品种和成熟度分批采收，剔除腐败果与未熟果。",
    scienceNote: "采收温度与氧化从离开藤蔓那一刻起就会改写香气前体。",
    flavorImpact: "直接决定酒液的果味纯净度、清爽酸度与最终酒精度。",
    keyMetrics: ["凉爽时段手采 8–18℃", "糖酸与果籽成熟并读"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-harvest.jpg"),
  },
  {
    stepNo: 2,
    id: "red",
    title: "红酒带皮浸渍",
    subtitle: "花青素与单宁的萃取窗口",
    plainAction: "破皮带籽入槽发酵，每天淋皮或压帽让酒汁反复冲刷果皮。",
    scienceNote: "酒精与发酵热逐步溶出果皮中的红紫色素与单宁。",
    flavorImpact: "塑造深浅酒色、涩感骨架、饱满酒体与陈年潜力。",
    keyMetrics: ["发酵 24–30℃", "带皮浸渍 7–30 天"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-2.jpg"),
  },
  {
    stepNo: 3,
    id: "white",
    title: "白酒低氧压榨",
    subtitle: "先分离果皮再低温发酵",
    plainAction: "整串或轻柔气囊压榨，澄清果汁后在低温隔氧罐中发酵。",
    scienceNote: "不泡皮就没有单宁涩感；低温锁住柑橘酯类与百香果硫醇。",
    flavorImpact: "形成清透零涩、脆爽生津的花果与矿物线条。",
    keyMetrics: ["轻柔压榨 <1.2 bar", "低温发酵 12–18℃"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-1.jpg"),
  },
  {
    stepNo: 4,
    id: "sparkling",
    title: "瓶中二次发酵",
    subtitle: "气泡与酵母面包香的诞生",
    plainAction: "干型基酒加糖与酵母封瓶二次发酵，酒泥陈年后转瓶除渣。",
    scienceNote: "密闭瓶内释放的二氧化碳溶入酒液；酵母自溶带来烤面包香。",
    flavorImpact: "细密持久的气泡叠加布里欧修、饼干与坚果层次。",
    keyMetrics: ["瓶内气压约 6 bar", "香槟酒泥陈年 ≥15 月"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-4.jpg"),
  },
  {
    stepNo: 5,
    id: "sweet",
    title: "贵腐、冰酒与加强",
    subtitle: "三条保存天然甜香的路径",
    plainAction: "利用贵腐菌脱水、严冬结冰带冰压榨，或中途加烈酒终止发酵。",
    scienceNote: "水分大幅流失或高酒精抑制酵母，把天然果糖与高酸一同锁住。",
    flavorImpact: "成就蜂蜜杏脯、热带果蜜、黑莓果酱与坚果氧化香。",
    keyMetrics: ["冰酒采收 ≤-8℃", "加强酒酒精度 17–20%"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-3.jpg"),
  },
  {
    stepNo: 6,
    id: "maturation",
    title: "橡木桶与瓶陈",
    subtitle: "微氧、柔化与缓慢演化",
    plainAction: "按风格选择法国桶、美国桶或中性大桶熟化，再调配装瓶。",
    scienceNote: "缓慢渗氧推动尖锐单宁聚合变柔，烤木释放香草醛与雪松气息。",
    flavorImpact: "涩感由紧变滑，新鲜果香逐步过渡为雪松、松露与坚果。",
    keyMetrics: ["桶陈 6–24 月", "新桶比例 0–100%"],
    diagramKind: "grape-maceration-champagne",
    photoUrl: assetUrl("/photos/craft-grape-5.jpg"),
  },
];

function Stemware({ kind }: { kind: string }) {
  const decanter = kind.includes("decanter");
  const burgundy = kind.includes("burgundy");
  const champagne = kind.includes("champagne");
  const port = kind.includes("port");
  const bowl = burgundy ? 70 : champagne ? 30 : port ? 38 : 52;
  const height = champagne ? 122 : port ? 78 : 105;
  return (
    <svg viewBox="0 0 180 220" className="grape-stemware-svg" aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {decanter ? (
          <>
            <path d="M75 25h30l-7 52c3 25 57 42 57 80 0 30-30 42-65 42s-65-12-65-42c0-38 54-55 57-80z" />
            <path d="M39 158c28 13 76 13 102 0" opacity="0.6" />
          </>
        ) : (
          <>
            <path
              d={`M${90 - bowl / 2} 25 Q${90 - bowl / 2 - 4} ${25 + height * 0.65} 90 ${25 + height} Q${90 + bowl / 2 + 4} ${25 + height * 0.65} ${90 + bowl / 2} 25Z`}
            />
            <path d={`M90 ${25 + height}v${178 - (25 + height)}M58 190h64`} />
          </>
        )}
      </g>
    </svg>
  );
}

export function GrapeCraftAndSommelierView({
  items,
  wines,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectWine,
}: GrapeCraftAndSommelierViewProps) {
  const barrels = items.filter((x) => x.kind === "oak-barrel");
  const glasses = items.filter((x) => x.kind === "stemware-decanter");
  const [oak, setOak] = useState(barrels[0]?.id);
  const [glass, setGlass] = useState(glasses[0]?.id);

  const activeOak = barrels.find((x) => x.id === oak) ?? barrels[0];
  const activeGlass = glasses.find((x) => x.id === glass) ?? glasses[0];

  const sections: VolumeSectionItem[] = [
    {
      id: "vinification",
      code: "01",
      label: "六步酿造工艺分流",
      hint: "红白起泡甜酒六条路径",
      badge: "6 步",
      render: () => (
        <CraftStepDeck
          steps={STEPS}
          heading="红 · 白 · 起泡 · 贵腐 · 冰酒 · 加强酒工艺分流"
          subheading="A 轨看科学剖面，B 轨看酒庄现场；切换步骤一眼弄懂果皮浸渍、气泡与糖分保存。"
          accentHex="#7B1E32"
        />
      ),
    },
    {
      id: "service",
      code: "02",
      label: "温度、醒酒与保鲜",
      hint: "四档温度 · 3–5 天保存铁律",
      badge: "侍酒速查",
      render: () => (
        <section className="grape-sommelier-handbook" aria-label="新手侍酒速查：温度、醒酒与保存">
          <div className="grape-temp-grid">
            {SOMMELIER_TEMP_CARDS.map((card) => (
              <article
                key={card.id}
                className="grape-temp-card"
                style={{ "--temp-accent": card.accentHex } as CSSProperties}
              >
                <div className="grape-temp-top">
                  <strong>{card.category}</strong>
                  <span className="grape-temp-badge">{card.tempRange}</span>
                </div>
                <p className="grape-temp-examples">常见酒款：{card.examples}</p>
                <dl>
                  <div>
                    <dt>怎么降温最省事</dt>
                    <dd>{card.fridgeGuide}</dd>
                  </div>
                  <div>
                    <dt>要不要醒酒</dt>
                    <dd>{card.decantAdvice}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="grape-practical-tips">
            <article>
              <span className="grape-kicker">DECANTING RULE · 三秒判断要不要醒酒</span>
              <h4>什么时候需要醒酒？什么时候千万别乱醒？</h4>
              <ul>
                <li>
                  <strong>需要醒（30–90 分钟）：</strong>
                  年轻的厚重干红（采收 5
                  年内的波尔多左岸、巴罗洛、纳帕赤霞珠、宁夏赤霞珠/马瑟兰）——刚开瓶觉得闻不出香味或入口紧涩，倒进宽底醒酒器透气后会立刻舒展顺滑。
                </li>
                <li>
                  <strong>不用醒（开瓶即饮）：</strong>
                  起泡酒（一醒就没气）、绝大多数清爽干白/桃红、百元日常果香酒。
                </li>
                <li>
                  <strong>慎醒（仅轻换瓶滤渣）：</strong>
                  陈年超过 15–20 年的老酒非常脆弱，暴力醒酒半小时就可能把珍贵老香吹散！
                </li>
              </ul>
            </article>

            <article>
              <span className="grape-kicker">PRESERVATION · 开瓶喝不完怎么存 3–5 天？</span>
              <h4>在家不浪费半瓶酒的 4 条保鲜铁律</h4>
              <ul>
                <li>
                  <strong>立刻塞紧并竖放进冰箱冷藏：</strong>
                  低温能把氧化速度放慢 3–4 倍，红酒喝不完也要放冰箱（次日拿出来回温 20 分钟即可）！
                </li>
                <li>
                  <strong>竖直放置减少液面接触空气：</strong>
                  已开瓶的酒千万不要横躺，竖放让酒液在瓶颈处与氧气接触面积最小。
                </li>
                <li>
                  <strong>花十几元备一套真空抽气塞 / 香槟密封夹：</strong>
                  起泡酒用专用金属密封塞可保气 2–3 天，干白/干红抽真空冷藏可稳喝 3–5 天。
                </li>
                <li>
                  <strong>保鲜期限参考：</strong>
                  清爽干白与桃红 3–5 天 · 饱满干红 3–4 天 · 贵腐/冰酒 1–2 周 · 波特/雪莉可达数周。
                </li>
              </ul>
            </article>
          </div>
        </section>
      ),
    },
    {
      id: "chinese-pairing",
      code: "03",
      label: "中餐 6 大场景配酒",
      hint: "川粤烤鸭火锅实战配酒",
      badge: "6 场景",
      render: () => (
        <div className="grape-chinese-table" aria-label="中餐 6 大场景配酒实战表">
          {CHINESE_TABLE_PAIRINGS.map((row) => {
            const matchedWine = wines?.find((w) => w.id === row.exampleWineId);
            return (
              <article key={row.id} className="grape-pairing-row">
                <div className="grape-pairing-scene">
                  <h4>{row.scene}</h4>
                  <small>{row.dishes}</small>
                </div>
                <div className="grape-pairing-rec">
                  <span className="grape-pairing-label ok">推荐这样配</span>
                  <strong>{row.recommendedType}</strong>
                  <p className="grape-pairing-why">
                    <b>为什么不踩雷：</b>
                    {row.whyItWorks}
                  </p>
                </div>
                <div className="grape-pairing-avoid">
                  <span className="grape-pairing-label warn">避雷提醒</span>
                  <p>{row.avoidNote}</p>
                  {matchedWine && onSelectWine && (
                    <button
                      type="button"
                      className="grape-inline-link"
                      onClick={() => onSelectWine(matchedWine.id)}
                    >
                      参考馆藏：{matchedWine.title} →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ),
    },
    {
      id: "oak",
      code: "04",
      label: "橡木桶烘烤实验室",
      hint: "法桶 · 美桶 · 斯洛文尼亚桶",
      badge: `${barrels.length} 种桶`,
      render: () => (
        <div className="grape-oak-lab" aria-label="法国桶 vs 美国桶 vs 斯洛文尼亚大桶烘烤度实验室">
          <nav>
            {barrels.map((x) => (
              <button
                key={x.id}
                type="button"
                className={oak === x.id ? "on" : ""}
                onClick={() => setOak(x.id)}
              >
                <b>{x.name}</b>
                <span>{x.specBadge}</span>
              </button>
            ))}
          </nav>
          {activeOak && (
            <article>
              <EditorialDrinkPhoto
                src={assetUrl(activeOak.photoUrl ?? "")}
                alt={activeOak.name}
                aspectRatio="16/9"
                fallbackKind="craft-workshop"
                badge="桶材与纹理"
              />
              <div>
                <small>{activeOak.englishName}</small>
                <h3>{activeOak.name}</h3>
                <b>{activeOak.specBadge}</b>
                <p>{activeOak.physicalMechanism}</p>
                <p>{activeOak.flavorOrAromaImpact}</p>
                <div className="grape-oak-tags">
                  {activeOak.bestForStyles.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </article>
          )}
        </div>
      ),
    },
    {
      id: "stemware",
      code: "05",
      label: "六大水晶杯与醒酒器",
      hint: "杯型流体力学陈列柜",
      badge: `${glasses.length} 款杯`,
      render: () => (
        <div className="grape-glass-cabinet" aria-label="六大水晶杯型与醒酒器流体学陈列柜">
          <nav>
            {glasses.map((x) => (
              <button
                key={x.id}
                type="button"
                className={glass === x.id ? "on" : ""}
                onClick={() => setGlass(x.id)}
              >
                <Stemware kind={x.id} />
                <span>{x.name}</span>
              </button>
            ))}
          </nav>
          {activeGlass && (
            <article>
              <div className="grape-glass-portrait">
                <Stemware kind={activeGlass.id} />
              </div>
              <EditorialDrinkPhoto
                src={assetUrl(activeGlass.photoUrl ?? "")}
                alt={activeGlass.name}
                aspectRatio="4/3"
                fit="contain"
                fallbackKind="wine-decanter"
              />
              <div>
                <small>{activeGlass.englishName}</small>
                <h3>{activeGlass.name}</h3>
                <b>{activeGlass.specBadge}</b>
                <p>{activeGlass.physicalMechanism}</p>
                <p>{activeGlass.flavorOrAromaImpact}</p>
                <strong>适合酒款 · {activeGlass.bestForStyles.join(" / ")}</strong>
              </div>
            </article>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="grape-volume grape-craft-volume">
      <VolumeSectionStage
        volumeCode="04"
        kicker="VOLUME 04 · VINIFICATION, SOMMELIER & CHINESE TABLE"
        title="酿造与侍酒"
        summary="工艺分流、温度醒酒保鲜、中餐配酒、橡木桶与水晶杯五节独立呈现。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={
          onNavigateSubView
            ? {
                label: "03 · 名庄本纪",
                onNavigate: () => onNavigateSubView("monographs"),
              }
            : undefined
        }
        accentHex="#7B1E32"
        testId="grape-craft-sommelier-view"
      />
    </div>
  );
}
