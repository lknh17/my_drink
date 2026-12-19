import { useState } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { TerroirMapStage } from "../../../../core/map/TerroirMapStage";
import { WorldTerroirBeltMap } from "../../../../core/map/WorldTerroirBeltMap";
import { assetUrl } from "../../../../lib/assetUrl";
import { LABEL_DECODER_SAMPLES } from "../../content/grapeGuideData";
import type { GrapeWineRegionSpec, GrapeWineSpecimen } from "../../types";

export interface GrapeTerroirAndClassificationViewProps {
  regions: GrapeWineRegionSpec[];
  wines: GrapeWineSpecimen[];
  onSelectWine: (id: string) => void;
}

const SYSTEMS = [
  {
    id: "old",
    title: "旧世界 · 地名先于品种",
    badge: "AOC/AOP · DOCG · Prädikatswein",
    text: "法国、意大利、西班牙和德国把产区边界、允许种植的葡萄和最高产量写进法律：波尔多 1855 分的是酒庄，勃艮第分的是精确到坡位的葡萄园地块，德国 Prädikatswein 则按采收成熟度分级。因此旧世界酒标上地名往往比葡萄名更显眼。",
  },
  {
    id: "new",
    title: "新世界 · 品种与酒庄先行",
    badge: "AVA · GI · DO",
    text: "美国、澳大利亚、新西兰、智利与阿根廷更注重标明地理原产地、酒庄品牌和葡萄品种。新手站在货架前只需认准 Cabernet Sauvignon、Pinot Noir、Sauvignon Blanc 等品种名，再挑核心子产区就能快速锁住想要的口感。",
  },
  {
    id: "china",
    title: "中国 · 极端风土新坐标",
    badge: "地理标志 · 精品酒庄分级探索",
    text: "宁夏贺兰山戈壁冲积扇、云南迪庆 2600 米高山峡谷、山东蓬莱海洋花岗岩梯田与新疆天山雪水绿洲，在冬季埋土、高原紫外线与海风微气候里走出独特的中国风土表达，马瑟兰正成为最具辨识度的中国红酒名片。",
  },
];

export function GrapeTerroirAndClassificationView({
  regions,
  wines,
  onSelectWine,
}: GrapeTerroirAndClassificationViewProps) {
  const [system, setSystem] = useState("old");
  const [labelSampleId, setLabelSampleId] = useState<"old-world" | "new-world">("old-world");
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    LABEL_DECODER_SAMPLES[0].hotspots[0].id,
  );
  const [selectedRegionId, setSelectedRegionId] = useState(regions[0]?.id);

  const china = regions.filter((x) => x.worldGroup === "china-terroir");
  const selectedRegion = regions.find((x) => x.id === selectedRegionId) ?? regions[0];
  const activeSystem = SYSTEMS.find((x) => x.id === system) ?? SYSTEMS[0];

  const activeLabel =
    LABEL_DECODER_SAMPLES.find((s) => s.id === labelSampleId) ?? LABEL_DECODER_SAMPLES[0];
  const activeHotspot =
    activeLabel.hotspots.find((h) => h.id === activeHotspotId) ?? activeLabel.hotspots[0];

  const switchLabelSample = (nextId: "old-world" | "new-world") => {
    setLabelSampleId(nextId);
    const nextSample = LABEL_DECODER_SAMPLES.find((s) => s.id === nextId);
    if (nextSample?.hotspots[0]) {
      setActiveHotspotId(nextSample.hotspots[0].id);
    }
  };

  return (
    <section className="grape-volume grape-terroir-volume">
      <header className="grape-volume-head">
        <small>VOLUME 02 · TERROIR, LABELS &amp; CLASSIFICATION</small>
        <h2>卷二 · 产区与酒标：旧新世界逻辑 + 真实酒标解码</h2>
        <p>
          同一条南北纬 30°–50° 葡萄黄金带上，旧世界用法定地名累积历史，新世界用葡萄品种直给风味，中国则用极端地貌写出新坐标。
        </p>
      </header>

      <div className="grape-system-tabs">
        {SYSTEMS.map((x) => (
          <button
            key={x.id}
            type="button"
            className={system === x.id ? "on" : ""}
            onClick={() => {
              setSystem(x.id);
              if (x.id === "old") switchLabelSample("old-world");
              if (x.id === "new") switchLabelSample("new-world");
            }}
          >
            <b>{x.title}</b>
            <span>{x.badge}</span>
          </button>
        ))}
      </div>

      <article className="grape-classification-note">
        <small>CLASSIFICATION READER</small>
        <h3>{activeSystem.badge}</h3>
        <p>{activeSystem.text}</p>
      </article>

      {/* Interactive Wine Label Decoder */}
      <section className="grape-label-decoder" aria-label="交互式酒标解码器">
        <header className="grape-decoder-head">
          <div>
            <span className="grape-kicker">INTERACTIVE LABEL DECODER · 交互式酒标解码器</span>
            <h3>手把手读懂一张真实酒标的每一行字</h3>
          </div>
          <div className="grape-decoder-toggle" role="tablist" aria-label="切换旧新世界酒标示例">
            {LABEL_DECODER_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                role="tab"
                aria-selected={sample.id === activeLabel.id}
                className={sample.id === activeLabel.id ? "on" : ""}
                onClick={() => switchLabelSample(sample.id)}
              >
                <strong>{sample.id === "old-world" ? "旧世界 · 法国波尔多示例" : "新世界 · 美国纳帕示例"}</strong>
                <small>{sample.tabSub}</small>
              </button>
            ))}
          </div>
        </header>

        <p className="grape-decoder-intro">{activeLabel.summary}</p>

        <div className="grape-decoder-stage">
          {/* Realistic Typographic Wine Label Mockup */}
          <div className={`grape-label-mockup ${activeLabel.styleVariant}`}>
            <div className="grape-label-frame">
              <div className="grape-label-crest">
                <span aria-hidden="true">❖</span>
                <small>{activeLabel.topCrest}</small>
                <span aria-hidden="true">❖</span>
              </div>

              <div className="grape-label-lines">
                {activeLabel.hotspots.map((spot, idx) => {
                  const isActive = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      className={`grape-label-hotspot line-${idx + 1} ${isActive ? "on" : ""}`}
                      onClick={() => setActiveHotspotId(spot.id)}
                    >
                      <span className="grape-hotspot-pin">{spot.no}</span>
                      <span className="grape-hotspot-text">{spot.labelText}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grape-label-hint">点击酒标上的 ①–⑤ 任意一行，立即拆解白话含义</div>
            </div>
          </div>

          {/* Right-side Explanation Panel */}
          <article className="grape-decoder-readout">
            <div className="grape-decoder-pills" role="tablist" aria-label="酒标要素列表">
              {activeLabel.hotspots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  role="tab"
                  aria-selected={spot.id === activeHotspot.id}
                  className={spot.id === activeHotspot.id ? "on" : ""}
                  onClick={() => setActiveHotspotId(spot.id)}
                >
                  {spot.no} {spot.category.split("（")[0]}
                </button>
              ))}
            </div>

            <div className="grape-decoder-active">
              <span className="grape-kicker">
                正在解码 {activeHotspot.no} · {activeHotspot.category}
              </span>
              <code className="grape-decoder-quote">{activeHotspot.labelText}</code>

              <div className="grape-decoder-block">
                <strong>这行字什么意思？</strong>
                <p>{activeHotspot.plainMeaning}</p>
              </div>

              <div className="grape-decoder-watchout">
                <strong>买酒避坑提醒：</strong>
                <p>{activeHotspot.watchOut}</p>
              </div>

              {activeLabel.id === "old-world" && (
                <p className="grape-decoder-footnote">
                  延伸对照：若是法国<strong>勃艮第</strong>酒标，通常写 <em>Domaine</em>（庄园）而非 Château，且最醒目的是村庄名或葡萄园地块名（如 Gevrey-Chambertin、Premier Cru、Grand Cru），同样几乎不写「黑皮诺 / 霞多丽」。
                </p>
              )}
            </div>
          </article>
        </div>
      </section>

      <WorldTerroirBeltMap
        markers={regions
          .filter((x) => x.worldGroup !== "china-terroir")
          .map((x) => ({
            id: x.id,
            label: x.name.replace(/法国|意大利|西班牙|德国|匈牙利|美国|澳洲|新西兰|智利/g, ""),
            subLabel: x.classificationSystem,
            coord: x.coord,
          }))}
        selectedMarkerId={selectedRegionId}
        onSelectMarker={setSelectedRegionId}
        belts={[
          {
            id: "north",
            label: "北半球葡萄酒带",
            northLat: 50,
            southLat: 30,
            colorHex: "#7B1E32",
            opacity: 0.1,
          },
          {
            id: "south",
            label: "南半球葡萄酒带",
            northLat: -30,
            southLat: -50,
            colorHex: "#4A6542",
            opacity: 0.11,
          },
        ]}
        title="世界 30°–50° 葡萄黄金带"
        subtitle="点击地图坐标阅读产区分级、土壤微气候与馆藏代表酒款。"
        accentHex="#7B1E32"
      />

      {selectedRegion && (
        <article className="grape-region-readout">
          <div>
            <small>
              {selectedRegion.latitudeLabel} · {selectedRegion.country}
            </small>
            <h3>{selectedRegion.name}</h3>
            <b>{selectedRegion.classificationSystem}</b>
            <p>{selectedRegion.climateAndSoil}</p>
            <p>{selectedRegion.terroirSummary}</p>
          </div>
          <div>
            {selectedRegion.representativeWineIds.map((id) => {
              const wine = wines.find((x) => x.id === id);
              return (
                wine && (
                  <button key={id} type="button" onClick={() => onSelectWine(id)}>
                    <strong>{wine.title}</strong>
                    <span>打开名庄本纪 →</span>
                  </button>
                )
              );
            })}
          </div>
        </article>
      )}

      <header className="grape-subhead">
        <small>CHINA FOUR TERROIRS</small>
        <h3>中国四大精品葡萄酒风土区</h3>
      </header>

      <TerroirMapStage
        markers={china.map((x) => ({
          id: x.id,
          kind: "estate",
          title: x.name.replace("中国", ""),
          subtitle: x.climateAndSoil,
          badge: x.classificationSystem,
          coord: x.coord,
          defaultZoom: 6.3,
          colorHex: "#7B1E32",
        }))}
        selectedMarkerId={china.some((x) => x.id === selectedRegionId) ? selectedRegionId : null}
        onSelectMarker={setSelectedRegionId}
        center={[105, 35]}
        zoom={3.7}
        title="贺兰山 · 香格里拉 · 蓬莱 · 天山"
        subtitle="等高地形与卫星地貌双读，读懂中国精品酒庄的四种地理答案"
        height={500}
      />

      <div className="grape-china-regions">
        {china.map((item) => (
          <article
            key={item.id}
            className={item.id === selectedRegionId ? "on" : ""}
            onClick={() => setSelectedRegionId(item.id)}
          >
            <EditorialDrinkPhoto
              src={assetUrl(item.photoUrl ?? "")}
              alt={item.name}
              aspectRatio="16/9"
              fallbackKind="craft-workshop"
            />
            <small>
              {item.latitudeLabel} · {item.classificationSystem}
            </small>
            <h3>{item.name}</h3>
            <p>{item.climateAndSoil}</p>
            <div>
              {item.representativeWineIds.map((id) => {
                const wine = wines.find((x) => x.id === id);
                return (
                  wine && (
                    <button
                      key={id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectWine(id);
                      }}
                    >
                      {wine.title}
                    </button>
                  )
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
