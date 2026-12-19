import { useState, type CSSProperties } from "react";
import { CraftStepDeck, type CraftStepItem } from "../../../../core/CraftStepDeck";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  COCKTAIL_FOUR_PARTS,
  COCKTAIL_GLASS_SPECS,
  COCKTAIL_HOMEBAR_BOTTLES,
  COCKTAIL_HOMEBAR_TOOLS,
  HOMEBAR_UNLOCKED_COCKTAIL_IDS,
  HOMEBAR_UPGRADE_COCKTAIL_IDS,
  type CocktailPartSwitch,
} from "../../content/cocktailGuideData";
import type { CocktailGlassKind, CocktailRecipeSpecimen, CocktailSubView } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";
import { CocktailGlassIllustration } from "./CocktailGlassIllustration";

export interface CocktailCraftAndHomeBarViewProps {
  cocktails: CocktailRecipeSpecimen[];
  onSelectCocktail: (id: string) => void;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateSubView: (view: CocktailSubView, section?: string | null) => void;
}

const COCKTAIL_CRAFT_STEPS: CraftStepItem[] = [
  {
    stepNo: 1,
    id: "stir",
    title: "Stirred 层流控融水",
    subtitle: "搅拌不是慢，而是精确",
    plainAction: "纯烈酒、味美思与结实大冰在调酒杯中贴壁平稳画圈，达到冰冷目标即滤出。",
    scienceNote: "低剪切层流避免卷入多余气泡，冰块表面均匀换热并稳定释出 15%–22% 融水。",
    flavorImpact: "酒体水晶般透明、触感如丝绸，适合干马天尼、尼格罗尼、曼哈顿与古典威士忌。",
    keyMetrics: ["搅拌 20–35 秒", "融水约 15–22%", "成酒约 0℃"],
    diagramKind: "cocktail-ice-thermodynamics",
    photoUrl: assetUrl("/photos/craft-cocktail-1.jpg"),
  },
  {
    stepNo: 2,
    id: "shake",
    title: "Shaken 撞击乳化",
    subtitle: "高速降温、充气与乳化",
    plainAction: "鲜果汁、糖浆、烈酒与硬冰在摇壶中高速撞击；含蛋清配方先无冰干摇再加冰湿摇。",
    scienceNote: "强湍流在十秒内极速降温至零下，空气被卷入液体与蛋白/柑橘果胶形成绵密乳化微泡。",
    flavorImpact: "酒体轻盈蓬松、带霜雾光泽或绵密泡冠，尖锐酸度被柔化成顺滑弧线。",
    keyMetrics: ["摇合 8–15 秒", "成酒约 -5–0℃", "融水 20–28%"],
    diagramKind: "cocktail-ice-thermodynamics",
    photoUrl: assetUrl("/photos/craft-cocktail-2.jpg"),
  },
  {
    stepNo: 3,
    id: "ice",
    title: "大冰球手凿透明冰",
    subtitle: "控制温度变化的几何学",
    plainAction: "定向冷冻排尽水中溶解空气得到无瑕冰砖，再手凿修整为 5cm 大方冰、冰球或长冰柱。",
    scienceNote: "同等质量下，整块大冰的相对表面积最小、无微气孔裂隙，热传导与融化速率最慢。",
    flavorImpact: "让古典威士忌、尼格罗尼在二十分钟内缓慢舒展层次，不会三分钟就水成淡汤。",
    keyMetrics: ["定向冷冻透明冰", "极低比表面积", "控融水节奏"],
    diagramKind: "cocktail-ice-thermodynamics",
    photoUrl: assetUrl("/photos/craft-cocktail-3.jpg"),
  },
  {
    stepNo: 4,
    id: "oil",
    title: "柑橘油脂喷雾",
    subtitle: "最后一秒建立鼻前顶香",
    plainAction: "削下新鲜甜橙、黄柠檬或西柚彩色外皮，在杯口上方迅速对折挤压油囊并轻擦杯缘。",
    scienceNote: "疏水性的萜烯类柑橘精油雾化为微滴漂浮在冰冷酒面，挥发速度快于水溶香气。",
    flavorImpact: "入口前 0.5 秒鼻腔先迎来明亮柑橘顶香，瞬间拔高整杯酒的新鲜度与高级感。",
    keyMetrics: ["只取彩色外皮", "避开苦白瓤", "先香后味"],
    diagramKind: "cocktail-ice-thermodynamics",
    photoUrl: assetUrl("/photos/craft-cocktail-4.jpg"),
  },
];

export function CocktailCraftAndHomeBarView({
  cocktails,
  onSelectCocktail,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
}: CocktailCraftAndHomeBarViewProps) {
  const [activePartId, setActivePartId] = useState<CocktailPartSwitch["id"]>("base");
  const [activeGlassId, setActiveGlassId] = useState<CocktailGlassKind>("rocks");

  const activePart =
    COCKTAIL_FOUR_PARTS.find((p) => p.id === activePartId) ?? COCKTAIL_FOUR_PARTS[0];
  const activeGlass =
    COCKTAIL_GLASS_SPECS.find((g) => g.id === activeGlassId) ?? COCKTAIL_GLASS_SPECS[0];

  const unlockedCocktails = HOMEBAR_UNLOCKED_COCKTAIL_IDS.map((id) =>
    cocktails.find((c) => c.id === id),
  ).filter((c): c is CocktailRecipeSpecimen => Boolean(c));

  const upgradeCocktails = HOMEBAR_UPGRADE_COCKTAIL_IDS.map((id) =>
    cocktails.find((c) => c.id === id),
  ).filter((c): c is CocktailRecipeSpecimen => Boolean(c));

  const glassDemoCocktails = activeGlass.bestForIds
    .map((id) => cocktails.find((c) => c.id === id))
    .filter((c): c is CocktailRecipeSpecimen => Boolean(c));

  const sections: VolumeSectionItem[] = [
    {
      id: "parts",
      code: "01",
      label: "调酒四大零件开关",
      hint: "基酒 · 修饰 · 酸苦 · 冰融水",
      badge: "4 零件",
      render: () => (
        <section className="cocktail-parts-panel" aria-label="调酒四大零件风味开关">
          <div className="cocktail-subsection-head">
            <div>
              <span className="cocktail-kicker">FOUR LIQUID DIALS · 调酒四大零件风味开关</span>
              <h3>拧动哪一个零件开关，杯中风味就会怎么变？</h3>
            </div>
            <span className="cocktail-sec-sub">点击下方 4 张零件卡片切换详细拆解</span>
          </div>

          <div className="cocktail-parts-grid" role="tablist" aria-label="调酒四大零件">
            {COCKTAIL_FOUR_PARTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activePart.id === item.id}
                className={
                  activePart.id === item.id ? "cocktail-part-card active" : "cocktail-part-card"
                }
                style={{ "--part-accent": item.accentHex } as CSSProperties}
                onClick={() => setActivePartId(item.id)}
              >
                <div className="cocktail-part-card__top">
                  <span className="cocktail-part-icon" aria-hidden="true">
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
            className="cocktail-part-detail"
            style={{ "--part-accent": activePart.accentHex } as CSSProperties}
          >
            <div className="cocktail-part-detail__cols">
              <div>
                <small>01 · 它在杯里演什么角色</small>
                <h4>
                  {activePart.icon} {activePart.name}（{activePart.englishName}）
                </h4>
                <p>{activePart.whatItIs}</p>
              </div>
              <div>
                <small>02 · 替换它会产生什么魔法</small>
                <h4>调酒师如何靠它一招变出十杯经典</h4>
                <p>{activePart.dialEffect}</p>
              </div>
            </div>
            <div className="cocktail-part-detail__examples">
              <span>风味锚点速记：</span>
              {activePart.examples.map((ex) => (
                <b key={ex}>{ex}</b>
              ))}
            </div>
          </article>
        </section>
      ),
    },
    {
      id: "homebar",
      code: "02",
      label: "居家 3 瓶起步与 5 工具",
      hint: "立即可调 8+ 经典配方",
      badge: "居家开吧",
      render: () => (
        <section className="cocktail-homebar-panel" aria-label="新手居家 3 瓶起步与 5 件工具清单">
          <div className="cocktail-subsection-head">
            <div>
              <span className="cocktail-kicker">HOME BAR STARTER KIT · 居家微醺实验室</span>
              <h3>新手居家「3 瓶起步 + 5 件工具」：立刻解锁 8+ 款世界经典</h3>
            </div>
            <span className="cocktail-count-pill">零浪费方案 · 预算友好</span>
          </div>

          {/* 3 Starter Bottles */}
          <div className="cocktail-homebar-bottles">
            {COCKTAIL_HOMEBAR_BOTTLES.map((bottle) => (
              <article
                key={bottle.id}
                className="cocktail-bottle-card"
                style={{ "--bottle-accent": bottle.accentHex } as CSSProperties}
              >
                <div className="cocktail-bottle-card__top">
                  <strong>{bottle.name}</strong>
                  <span className="cocktail-mono-pill">{bottle.budgetHint}</span>
                </div>
                <em>{bottle.englishName}</em>
                <p>{bottle.whyPick}</p>
                <div className="cocktail-chip-list">
                  {bottle.unlocks.map((u) => (
                    <span key={u}>✓ {u}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Everyday Supermarket Mixers Note */}
          <div className="cocktail-pantry-strip">
            <strong>🛒 再顺手配齐 5 样超市常备辅料：</strong>
            <span>① 冰镇强气泡苏打水</span>
            <span>② 高品质汤力水</span>
            <span>③ 新鲜黄柠檬 &amp; 青柠</span>
            <span>④ 自煮 1:1 蔗糖浆（等重白糖加热水化开）</span>
            <span>⑤ 一小瓶安格仕苦精（能用两三年！）</span>
          </div>

          {/* 5 Essential Tools */}
          <div className="cocktail-tools-section">
            <h4>必备 5 件基础调酒工具（百元出头一站配齐）</h4>
            <div className="cocktail-tools-grid">
              {COCKTAIL_HOMEBAR_TOOLS.map((tool) => (
                <article key={tool.no} className="cocktail-tool-card">
                  <div className="cocktail-tool-card__top">
                    <span className="cocktail-step-badge">{tool.no}</span>
                    <div>
                      <strong>{tool.name}</strong>
                      <small>{tool.englishName}</small>
                    </div>
                  </div>
                  <p>{tool.role}</p>
                  <span className="cocktail-tool-sub">💡 平替建议：{tool.homeSubstitute}</span>
                </article>
              ))}
            </div>
          </div>

          {/* Unlocked 8+ Classics Interactive Chips */}
          <div className="cocktail-unlocked-box">
            <div className="cocktail-unlocked-box__head">
              <div>
                <strong>
                  🎉 只靠上面 3 瓶基酒 + 超市辅料，今晚立刻可调 {unlockedCocktails.length} 款经典：
                </strong>
                <small>点击任意一款，直接打开精确毫升配方与四步制作说明</small>
              </div>
            </div>
            <div className="cocktail-unlocked-grid">
              {unlockedCocktails.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="cocktail-unlocked-btn"
                  onClick={() => onSelectCocktail(item.id)}
                >
                  <i style={{ background: item.liquorColorHex }} aria-hidden="true" />
                  <span>
                    <b>{item.title}</b>
                    <small>{item.abvEstimate}</small>
                  </span>
                  <em>看做法 →</em>
                </button>
              ))}
            </div>

            <div className="cocktail-upgrade-hint">
              <span>✨ 进阶下一步：再添「甜味美思 + 金巴利」两瓶（意式组合），立刻再解锁 4 款酒吧神作：</span>
              <div className="cocktail-upgrade-links">
                {upgradeCocktails.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCocktail(item.id)}
                  >
                    {item.title} →
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      ),
    },
    {
      id: "thermodynamics",
      code: "03",
      label: "四步冰温热力学长卷",
      hint: "搅拌 · 摇合 · 大冰 · 喷油",
      badge: "4 步",
      render: () => (
        <div className="cocktail-craft-deck-wrap">
          <CraftStepDeck
            steps={COCKTAIL_CRAFT_STEPS}
            heading="鸡尾酒液态建筑与冰温流体力学"
            subheading="同样是降温和加水，搅拌、摇合、手凿大冰与柑橘油脂为何能塑造四种完全不同的舌尖触感。"
            accentHex="#155E58"
          />
        </div>
      ),
    },
    {
      id: "glassware",
      code: "04",
      label: "六大标准酒杯陈列柜",
      hint: "冰块几何与聚香力学",
      badge: "6 款杯型",
      render: () => (
        <section className="cocktail-glass-cabinet" aria-label="六大标准酒杯与冰块几何陈列柜">
          <div className="cocktail-subsection-head">
            <div>
              <span className="cocktail-kicker">GLASSWARE &amp; ICE GEOMETRY · 六大标准酒杯陈列柜</span>
              <h3>杯型与冰块决定温度曲线、气泡寿命与第一口顶香</h3>
            </div>
            <span className="cocktail-sec-sub">点选下方 6 只经典酒杯对比流体与冰温力学</span>
          </div>

          <div className="cocktail-glass-cabinet__stage">
            <CocktailGlassIllustration
              glassKind={activeGlass.id}
              liquorColorHex={activeGlass.demoColorHex}
              glassLabel={activeGlass.name}
              iceSpec={activeGlass.iceGeometry}
              garnish={activeGlass.demoGarnish}
            />

            <div className="cocktail-glass-cabinet__info">
              <div className="cocktail-glass-cabinet__title-row">
                <h3>{activeGlass.name}</h3>
                <span className="cocktail-mono-pill is-brass">{activeGlass.volumeMl}</span>
              </div>
              <em className="cocktail-glass-cabinet__en">{activeGlass.englishName}</em>

              <p>
                <strong>标准配冰：</strong>
                {activeGlass.iceGeometry}
              </p>
              <p>
                <strong>冰温与流体力学：</strong>
                {activeGlass.fluidAndTempNote}
              </p>
              <p>
                <strong>聚香与入口路径：</strong>
                {activeGlass.aromaMechanism}
              </p>

              {glassDemoCocktails.length > 0 && (
                <div className="cocktail-glass-bestfor">
                  <span>本馆代表酒款（点击精读）：</span>
                  <div>
                    {glassDemoCocktails.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="cocktail-mini-btn"
                        onClick={() => onSelectCocktail(item.id)}
                      >
                        <i style={{ background: item.liquorColorHex }} aria-hidden="true" />
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <nav className="cocktail-glass-cabinet__nav" aria-label="切换六大鸡尾酒杯型">
            {COCKTAIL_GLASS_SPECS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={g.id === activeGlass.id ? "on" : ""}
                onClick={() => setActiveGlassId(g.id)}
              >
                <CocktailGlassIllustration
                  glassKind={g.id}
                  liquorColorHex={g.demoColorHex}
                  garnish={g.demoGarnish}
                  compact
                />
                <b>{g.name.split(" /")[0]}</b>
              </button>
            ))}
          </nav>
        </section>
      ),
    },
  ];

  return (
    <div className="cocktail-space cocktail-craft">
      <VolumeSectionStage
        volumeCode="04"
        kicker="VOLUME 04 · 液态零件 · 居家 3 瓶起步 · 热力学与杯型"
        title="技法与居家吧"
        summary="四大液态零件、居家 3 瓶起步清单、冰温热力学与六大酒杯几何拆分为四节。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={{
          label: "03 · 24款酒单",
          onNavigate: () => onNavigateSubView("menu"),
        }}
        accentHex="#155E58"
        testId="cocktail-craft-view"
      />
    </div>
  );
}
