import { useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import { BEER_STYLE_BEGINNER_META } from "../../content/beerGuideData";
import type {
  BeerFermentationFamily,
  BeerMonograph,
  BeerStyleCategoryId,
  BeerSubView,
  WineCompendiumBundle,
} from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

interface Props {
  bundle: WineCompendiumBundle;
  selectedStyle: BeerStyleCategoryId | "all";
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: BeerSubView, section?: string | null) => void;
  onSelectStyle: (style: BeerStyleCategoryId | "all") => void;
  onSelectBeer: (id: string) => void;
  onOpenStyleInTaplist?: (style: BeerStyleCategoryId) => void;
}

const FAMILIES: Array<{
  id: BeerFermentationFamily;
  plainTitle: string;
  englishTag: string;
  latin: string;
  temp: string;
  oneLiner: string;
  examples: string;
}> = [
  {
    id: "lager",
    plainTitle: "低温清爽拉格",
    englishTag: "Lager · 下层冷慢发酵",
    latin: "Saccharomyces pastorianus",
    temp: "7–13℃ 低温冷贮",
    oneLiner: "发酵慢而克制，杂味极少、麦香干净利落、收口极其清爽，是全世界销量最大的日常畅饮路线。",
    examples: "代表：比尔森、慕尼黑清亮拉格、青岛、哈尔滨、乌苏",
  },
  {
    id: "ale",
    plainTitle: "温暖果香艾尔",
    englishTag: "Ale · 上层温暖发酵",
    latin: "Saccharomyces cerevisiae",
    temp: "16–24℃ 温暖活跃",
    oneLiner: "发酵热情奔放，天然产出香蕉、柑橘、熟梨、丁香与烘焙醇香，是精酿世界花样最丰富的大家族。",
    examples: "代表：德式小麦、比利时白啤、IPA、修道院、世涛黑啤",
  },
  {
    id: "wild-sour",
    plainTitle: "野生与乳酸酸啤",
    englishTag: "Wild & Sour · 自然/乳酸",
    latin: "Brettanomyces · Lactobacillus",
    temp: "乳酸发酵 / 自然季候",
    oneLiner: "借助乳酸菌或空气中的野生菌群，喝起来像柠檬气泡酒、山楂果醋或干爽香槟，少苦却极解腻。",
    examples: "代表：海盐古斯、樱桃兰比克、布鲁塞尔传统古兹",
  },
];

const WORLD_STYLE_ORDER: BeerStyleCategoryId[] = [
  "crisp-lager",
  "wheat-wit",
  "malty-bock-amber",
  "hoppy-ipa",
  "belgian-abbey",
  "dark-stout-porter",
  "wild-sour-fruit",
];

const CHINESE_TERROIR_BADGE: Record<string, string> = {
  "tsingtao-1903": "德式拉格骨架 · 百年原浆",
  "harbin-1900": "北方淡拉格 · 百年纯生",
  "wusu-red": "高麦汁畅饮拉格 · 新疆炭烤",
  "pearl-river-draft": "无菌膜冷滤 · 中国首瓶纯生",
  "master-ga-baby-fat": "美式 IPA 骨架 + 茉莉花茶",
  "jing-a-flying-fist": "西海岸 IPA 骨架 · 北京精酿标杆",
  "jing-a-workers-pale-ale": "美式淡艾骨架 · 城市口粮",
  "niupitang-imperial-gose": "德式古斯酸啤骨架 + 海盐",
  "shiba-jump-east-lake": "美式 IPA 骨架 · 武汉江湖气",
  "fengshou-hanyuan-pepper-wit": "比利时白啤骨架 + 汉源红花椒",
  "dajiu-osmanthus-wheat": "德式小麦骨架 + 保定金桂",
  "chumen-chenpi-puer-stout": "帝国世涛骨架 + 新会陈皮与熟普",
};

const bitterness = (range: string) => {
  const num = Number(range.match(/\d+/)?.[0] ?? 0);
  if (num <= 18) return "柔和少苦 · 初饮友好";
  if (num <= 35) return "微苦回甘 · 餐桌百搭";
  return "酒花苦感鲜明 · 爽脆提神";
};

const strength = (range: string) => {
  const num = Number(range.match(/\d+(?:\.\d+)?/)?.[0] ?? 0);
  if (num >= 8) return "高酒精 · 慢品微醺";
  if (num >= 5.5) return "中等饱满";
  return "轻盈畅饮";
};

export function BeerStyleTreeView({
  bundle,
  selectedStyle,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelectStyle,
  onSelectBeer,
  onOpenStyleInTaplist,
}: Props) {
  const [family, setFamily] = useState<BeerFermentationFamily | "all">("all");

  const pureWorldStyles = WORLD_STYLE_ORDER.map((id) =>
    bundle.beerStyles.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const visibleStyles = pureWorldStyles.filter((item) => {
    if (family === "all") return true;
    // malty-bock-amber bridges lager bocks and amber/bitter ales
    if (item.id === "malty-bock-amber" && (family === "lager" || family === "ale")) return true;
    return item.family === family;
  });

  const chineseBeers = bundle.beerMonographs.filter((b) => b.isChineseRepresentative);
  const chineseHeritageLagers = chineseBeers.filter((b) => b.fermentationFamily === "lager");
  const chineseTerroirCraft = chineseBeers.filter((b) => b.fermentationFamily !== "lager");

  const renderChineseBeerCard = (beer: BeerMonograph) => (
    <button
      key={beer.id}
      type="button"
      className="beer-china-card"
      onClick={() => onSelectBeer(beer.id)}
    >
      <EditorialDrinkPhoto
        src={assetUrl(beer.photoUrl ?? "")}
        alt={beer.title}
        aspectRatio="4/3"
        fallbackKind="beer-glass"
      />
      <div className="beer-china-card__body">
        <div className="beer-china-card__meta">
          <span className="beer-mono-pill">{beer.tapNumber}</span>
          <small>{beer.countryOrRegion}</small>
        </div>
        <h4>{beer.title}</h4>
        <span className="beer-china-skeleton">
          {CHINESE_TERROIR_BADGE[beer.id] ?? beer.bjcpStyleLabel}
        </span>
        <p>{beer.tagline}</p>
        <div className="beer-china-card__foot">
          <span>
            <i style={{ background: beer.srmColorHex }} aria-hidden="true" />
            {beer.abv} · {beer.ibu} IBU
          </span>
          <b>精读酒头 →</b>
        </div>
      </div>
    </button>
  );

  const sections: VolumeSectionItem[] = [
    {
      id: "world",
      code: "01",
      label: "三大发酵与世界七大风味",
      hint: "拉格 · 艾尔 · 酸啤筛选",
      badge: "7 大体系",
      render: () => (
        <div className="beer-styles-world">
          {/* Step 1: 3 Fermentation Families in plain Chinese */}
          <section className="beer-stage-panel" aria-label="三大发酵路线">
            <div className="beer-subsection-head">
              <div>
                <h3>第一步：三大发酵路线（点选可筛选下方七大风味）</h3>
                <small>酵母品种 + 发酵温度 = 一杯啤酒的底层脾气</small>
              </div>
              {family !== "all" && (
                <button
                  type="button"
                  className="beer-reset-pill"
                  onClick={() => setFamily("all")}
                >
                  显示全部 7 大风味 ✕
                </button>
              )}
            </div>

            <div className="beer-family-comparator">
              {FAMILIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={family === item.id ? "beer-family-card on" : "beer-family-card"}
                  onClick={() => setFamily(family === item.id ? "all" : item.id)}
                >
                  <div className="beer-family-card__top">
                    <span className="beer-mono-pill is-hop">{item.temp}</span>
                    <em className="beer-latin-corner">{item.latin}</em>
                  </div>
                  <strong>{item.plainTitle}</strong>
                  <small className="beer-family-sub">{item.englishTag}</small>
                  <p>{item.oneLiner}</p>
                  <span className="beer-family-examples">{item.examples}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: 7 Pure World Flavor Styles */}
          <section className="beer-styles-world__list" aria-label="七大世界风味体系">
            <div className="beer-subsection-head">
              <div>
                <h3>第二步：七大世界风味体系（由清爽易饮到醇厚奔放）</h3>
                <small>按「喝起来像什么」与超市熟悉锚点速览，告别晦涩英文分类</small>
              </div>
              <span className="beer-count-pill">当前展示 {visibleStyles.length} / 7 大体系</span>
            </div>

            <div className="beer-style-grid">
              {visibleStyles.map((style) => {
                const meta = BEER_STYLE_BEGINNER_META[style.id];
                return (
                  <article
                    key={style.id}
                    className={selectedStyle === style.id ? "beer-style-card on" : "beer-style-card"}
                    style={{ "--style-color": style.colorHex } as CSSProperties}
                  >
                    <button
                      type="button"
                      className="beer-style-card__main"
                      onClick={() => onSelectStyle(selectedStyle === style.id ? "all" : style.id)}
                    >
                      <div className="beer-style-card__badges">
                        <span className="beer-style-card__family">{meta.familyPlainBadge}</span>
                        <span className="beer-friendliness-badge">{meta.friendlinessLabel}</span>
                      </div>

                      <div className="beer-style-card__title-row">
                        <h3>{style.name}</h3>
                        <em>{style.englishName}</em>
                      </div>

                      <div className="beer-style-taste-box">
                        <b>喝起来像什么</b>
                        <p>{meta.tastesLike}</p>
                      </div>

                      <div className="beer-style-anchors">
                        <b>超市 / 酒吧常见锚点</b>
                        <div>
                          {meta.familiarAnchors.map((anchor) => (
                            <span key={anchor}>{anchor}</span>
                          ))}
                        </div>
                      </div>

                      <dl>
                        <div>
                          <dt>酒精强度</dt>
                          <dd>
                            {strength(style.typicalAbvRange)} · {style.typicalAbvRange}
                          </dd>
                        </div>
                        <div>
                          <dt>入口苦感</dt>
                          <dd>
                            {bitterness(style.typicalIbuRange)} · {style.typicalIbuRange}
                          </dd>
                        </div>
                        <div>
                          <dt>酒液色度</dt>
                          <dd>
                            <i className="style-srm-dot" style={{ background: style.colorHex }} />
                            {style.typicalSrmRange}
                          </dd>
                        </div>
                        <div>
                          <dt>酵母与温度</dt>
                          <dd>{style.yeastAndTemp}</dd>
                        </div>
                      </dl>

                      <p className="beer-style-tip">💡 {meta.drinkingTip}</p>
                    </button>

                    <div className="beer-representatives">
                      {style.representativeBeerIds.map((id) => {
                        const beer = bundle.beerMonographs.find((item) => item.id === id);
                        return beer ? (
                          <button
                            type="button"
                            className="beer-rep-card"
                            key={id}
                            onClick={() => onSelectBeer(id)}
                          >
                            <EditorialDrinkPhoto
                              src={assetUrl(beer.photoUrl ?? "")}
                              alt={beer.title}
                              aspectRatio="4/3"
                              fallbackKind="beer-glass"
                            />
                            <span>
                              <small>{beer.tapNumber}</small>
                              <b>{beer.title}</b>
                              <em>
                                {beer.abv} · {beer.ibu} IBU
                              </em>
                            </span>
                          </button>
                        ) : null;
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      ),
    },
    {
      id: "china",
      code: "02",
      label: "中国百年拉格与本土精酿",
      hint: "东方风土特别单元",
      badge: `${chineseBeers.length} 款`,
      render: () => (
        <section className="beer-china-spotlight" aria-label="特别单元：中国百年拉格与本土风土精酿">
          <header className="beer-china-spotlight__head">
            <div>
              <span className="beer-kicker">SPECIAL SPOTLIGHT · 特别单元（地域与风土维度）</span>
              <h3>中国百年拉格与本土风土精酿</h3>
              <p>
                为什么把“中国风土”单独作为一层，而不混作第 8 种发酵风格？因为世界啤酒的底层语言是「3 大发酵 × 7 大风味骨架」；中国酿酒师既书写了青岛、哈尔滨、珠江、乌苏的百年城市拉格记忆，又在 IPA、小麦、酸啤与帝国世涛之上融入茉莉花茶、汉源红花椒、金桂、新会陈皮与云南熟普，让世界精酿语法开出东方风土之花。
              </p>
            </div>
            <button
              type="button"
              className="beer-btn-secondary"
              onClick={() => {
                onSelectStyle("chinese-terroir-craft");
                onOpenStyleInTaplist?.("chinese-terroir-craft");
              }}
            >
              在 32 款酒单中筛看中国风土 →
            </button>
          </header>

          <div className="beer-china-group">
            <div className="beer-china-group__title">
              <span className="beer-step-badge">A</span>
              <div>
                <h4>百年工业源流与国民城市拉格（{chineseHeritageLagers.length} 款）</h4>
                <small>从 1900 哈尔滨、1903 青岛到中国首瓶纯生与新疆大乌苏，见证中国清爽拉格的餐桌历史</small>
              </div>
            </div>
            <div className="beer-china-grid">{chineseHeritageLagers.map(renderChineseBeerCard)}</div>
          </div>

          <div className="beer-china-group">
            <div className="beer-china-group__title">
              <span className="beer-step-badge">B</span>
              <div>
                <h4>东方风土与当代精酿表达（{chineseTerroirCraft.length} 款）</h4>
                <small>以世界 7 大精酿风格为骨架，把茶、花椒、桂花、海盐与陈皮熟普酿入杯中</small>
              </div>
            </div>
            <div className="beer-china-grid">{chineseTerroirCraft.map(renderChineseBeerCard)}</div>
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="beer-space beer-style-tree">
      <VolumeSectionStage
        volumeCode="01"
        kicker="VOLUME 01 · 发酵骨架与七大风味谱系"
        title="风格谱系"
        summary="先按三大发酵路线识别世界七大风味体系，再单独品读中国百年拉格与本土风土精酿。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        prevVolume={
          onNavigateSubView
            ? {
                label: "总览 · 入门地图",
                onNavigate: () => onNavigateSubView("guide", null),
              }
            : undefined
        }
        nextVolume={
          onNavigateSubView
            ? {
                label: "02 · 色苦罗盘",
                onNavigate: () => onNavigateSubView("lab", null),
              }
            : undefined
        }
        accentHex="#2D6A3E"
        testId="beer-styles-view"
      />
    </div>
  );
}
