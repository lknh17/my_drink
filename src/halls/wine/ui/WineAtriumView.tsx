import type { WineCompendiumBundle, WineWingId } from "../types";
import { WINE_WING_META } from "../types";

export function WineAtriumView({
  bundle,
  onEnterWing,
  onOpenSpecimen,
}: {
  bundle: WineCompendiumBundle;
  onEnterWing: (wing: WineWingId, subView?: string) => void;
  onOpenSpecimen: (wing: WineWingId, specimenId: string) => void;
}) {
  const cards: Array<{
    wing: Exclude<WineWingId, "atrium">;
    thesis: string;
    count: number;
    picks: { id: string; title: string }[];
    spaces: string[];
  }> = [
    {
      wing: "baijiu",
      thesis: "固态谷物蒸馏 · 从十二香型入门，读懂羊脂白瓷与河谷风土",
      count: bundle.baijiuMonographs.length,
      picks: bundle.baijiuMonographs.slice(0, 3),
      spaces: ["香型宗谱", "黄金产区", "名酒本纪", "固态匠艺", "器礼配餐"],
    },
    {
      wing: "beer",
      thesis: "麦芽与酒花酿造 · 零基础入门地图、风格谱系与 32 款日光酒头",
      count: bundle.beerMonographs.length,
      picks: bundle.beerMonographs.slice(0, 3),
      spaces: ["入门地图", "风格谱系", "色苦罗盘", "32款酒单", "酿造与杯型"],
    },
    {
      wing: "grape",
      thesis: "世界与中国葡萄酒 · 从零读懂红白品种、产区酒标与 32 款名庄",
      count: bundle.grapeSpecimens.length,
      picks: bundle.grapeSpecimens.slice(0, 3),
      spaces: ["入门总览", "品种阶梯", "产区与酒标", "名庄本纪", "酿造与侍酒"],
    },
    {
      wing: "spirits",
      thesis: "壶式蒸馏与橡木桶陈 · 零基础入门地图、六大基酒谱系、产区桶陈与 32 款名酒",
      count: bundle.spiritSpecimens.length,
      picks: bundle.spiritSpecimens.slice(0, 3),
      spaces: ["入门地图", "六大基酒谱", "产区与桶陈", "32款名酒", "蒸馏与喝法"],
    },
    {
      wing: "cocktails",
      thesis: "液态比例建筑 · 意式午后露台上的六大调酒公式、口味罗盘与 24 款经典酒单",
      count: bundle.cocktailSpecimens.length,
      picks: bundle.cocktailSpecimens.slice(0, 3),
      spaces: ["入门地图", "六大公式", "口味罗盘", "24款酒单", "技法与居家吧"],
    },
  ];

  return (
    <div className="wine-atrium">
      <section className="wine-atrium-hero">
        <span className="wine-eyebrow">XUNDIAN · 一院五境 · 五种文明的液态方法</span>
        <h1>酒不是一种饮料，而是五套文明的液态方法</h1>
        <p>
          白酒以谷物固态发酵后蒸馏，啤酒让麦芽与酒花共同酿造；葡萄酒忠实记录果实与风土，
          威士忌与干邑交给壶式蒸馏和橡木岁月，而鸡尾酒则以比例、温度与稀释搭建液态建筑。
          五境共享“酒”之名，却拥有不可互换的原料、微生物、器皿与审美。
        </p>
        <div className="wine-manifesto-axis" aria-label="五种酒类方法">
          {["谷物固态蒸馏", "麦芽酒花酿造", "葡萄风土酿造", "壶馏橡木桶陈", "液态比例建筑"].map(
            (label, i) => <span key={label}><b>{String(i + 1).padStart(2, "0")}</b>{label}</span>,
          )}
        </div>
      </section>

      <section className="wine-pavilion-grid" aria-label="酒之五境">
        {cards.map((card, index) => {
          const meta = WINE_WING_META[card.wing];
          return (
            <article
              key={card.wing}
              className={`wine-pavilion-card wine-pavilion-${card.wing}${index < 2 ? " flagship" : ""}`}
              style={{ "--wing-accent": meta.accentHex, "--wing-bg": meta.bgHex } as React.CSSProperties}
            >
              <button className="wine-pavilion-main" onClick={() => onEnterWing(card.wing)}>
                <span className="wine-pavilion-seal">{meta.sealChar}</span>
                <span className="wine-eyebrow">{meta.aestheticLabel}</span>
                <h2>{meta.name}</h2>
                <p>{card.thesis}</p>
                <strong>{card.count} 篇馆藏档案 →</strong>
              </button>
              <div className="wine-space-pills">
                {card.spaces.map((space, subIndex) => (
                  <button
                    key={space}
                    onClick={() => {
                      const subViews: Record<Exclude<WineWingId, "atrium">, string[]> = {
                        baijiu: ["aromas", "terroir", "monographs", "craft", "vessels"],
                        beer: ["guide", "styles", "lab", "taplist", "craft"],
                        grape: ["guide", "varietals", "terroir", "monographs", "sommelier"],
                        spirits: ["guide", "genealogy", "whisky-cask", "monographs", "distill-ritual"],
                        cocktails: ["guide", "formulas", "matrix", "menu", "craft"],
                      };
                      onEnterWing(card.wing, subViews[card.wing][subIndex]);
                    }}
                  >
                    {space}
                  </button>
                ))}
              </div>
              <div className="wine-pavilion-picks">
                {card.picks.map((pick) => (
                  <button key={pick.id} onClick={() => onOpenSpecimen(card.wing, pick.id)}>{pick.title}</button>
                ))}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
