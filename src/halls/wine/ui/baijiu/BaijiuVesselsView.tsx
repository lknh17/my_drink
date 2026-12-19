import { useEffect, useRef, useState } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import type { BaijiuSubView, BaijiuVesselItem, WineCompendiumBundle } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

type VesselFilter = BaijiuVesselItem["functionCategory"] | "all";
const FILTERS: Array<[VesselFilter, string]> = [
  ["all", "全器类"],
  ["ancient-ritual", "古礼祭祀"],
  ["warming-pouring", "温酒斟注"],
  ["cellar-storage", "窖藏陈化"],
  ["modern-tasting", "现代品鉴"],
];
const CUISINES = ["川菜", "鲁菜", "粤菜", "苏菜", "浙菜", "闽菜", "湘菜", "徽菜"];

export function BaijiuVesselsView({
  bundle,
  selectedVesselId,
  activeSectionId,
  onSectionChange,
  onNavigateVolume,
}: {
  bundle: WineCompendiumBundle;
  selectedVesselId?: string | null;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateVolume?: (subView: BaijiuSubView, section?: string | null) => void;
}) {
  const [filter, setFilter] = useState<VesselFilter>("all");
  const [activeAroma, setActiveAroma] = useState(bundle.baijiuAromas[0]?.id);
  const [localSectionId, setLocalSectionId] = useState<string | null>(null);

  useEffect(() => {
    setLocalSectionId(activeSectionId ?? null);
  }, [activeSectionId]);

  const effectiveSectionId = activeSectionId ?? localSectionId;
  const handleSectionChange = (sec: string) => {
    setLocalSectionId(sec);
    onSectionChange?.(sec);
  };

  const onSectionChangeRef = useRef(onSectionChange);
  onSectionChangeRef.current = onSectionChange;
  const effectiveSectionRef = useRef(effectiveSectionId);
  effectiveSectionRef.current = effectiveSectionId;

  useEffect(() => {
    if (!selectedVesselId) return;
    setFilter("all");
    if (effectiveSectionRef.current !== "cabinet") {
      setLocalSectionId("cabinet");
      onSectionChangeRef.current?.("cabinet");
    }
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        document
          .getElementById(`baijiu-${selectedVesselId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [selectedVesselId]);

  const vessels = bundle.baijiuVessels.filter((v) => filter === "all" || v.functionCategory === filter);
  const aroma = bundle.baijiuAromas.find((a) => a.id === activeAroma);

  const sections: VolumeSectionItem[] = [
    {
      id: "cabinet",
      code: "01",
      label: "三千年中华酒器展柜",
      hint: "礼器 · 温酒 · 窖藏 · 品鉴",
      badge: `${bundle.baijiuVessels.length} 器`,
      render: () => (
        <section className="baijiu-cabinet-workspace">
          <header className="baijiu-cabinet-toolbar">
            <div className="baijiu-vessel-filters" role="group" aria-label="按功用筛选中华酒器">
              {FILTERS.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={filter === id ? "active" : ""}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="baijiu-cabinet-count">
              展示 {vessels.length} / {bundle.baijiuVessels.length} 器
            </span>
          </header>
          <div className="baijiu-cabinet">
            {vessels.map((vessel) => (
              <article
                id={`baijiu-${vessel.id}`}
                key={vessel.id}
                className={selectedVesselId === vessel.id ? "active" : undefined}
              >
                <div className="baijiu-cabinet-image">
                  <EditorialDrinkPhoto
                    src={assetUrl(vessel.photoUrl ?? "")}
                    alt={vessel.name}
                    aspectRatio="4/3"
                    accentHex="#9C7228"
                    badge={vessel.material}
                    fallbackKind="porcelain-cup"
                  />
                </div>
                <span>
                  {vessel.era} · {vessel.material}
                </span>
                <h3>{vessel.name}</h3>
                <small>{vessel.capacityLabel}</small>
                <p>{vessel.description}</p>
                <details>
                  <summary>器物解剖</summary>
                  <p>{vessel.physicalAndSensoryNote}</p>
                  <p>{vessel.craftHighlight}</p>
                </details>
              </article>
            ))}
          </div>
        </section>
      ),
    },
    {
      id: "pairing",
      code: "02",
      label: "十二香型 × 八大菜系配伍",
      hint: "酸脂辣与酒体平衡矩阵",
      badge: `${CUISINES.length} 大菜系`,
      render: () => (
        <section className="baijiu-pairing-matrix">
          <header>
            <div>
              <span className="baijiu-kicker">十二香型 × 八大菜系</span>
              <h2>中华宴席硬菜黄金配伍表</h2>
            </div>
            <p>点击香型，查看酸、脂、辣与酒体之间的平衡建议。</p>
          </header>
          <div className="pairing-aromas">
            {bundle.baijiuAromas.map((a) => (
              <button
                key={a.id}
                type="button"
                className={a.id === activeAroma ? "active" : ""}
                onClick={() => setActiveAroma(a.id)}
              >
                {a.name}
              </button>
            ))}
          </div>
          <div className="pairing-table">
            <div className="pairing-intro">
              <h3>{aroma?.name}</h3>
              <p>{aroma?.sensorySignature}</p>
              <strong>首选：{aroma?.pairingCuisines.join(" · ")}</strong>
            </div>
            {CUISINES.map((cuisine, i) => {
              const match =
                aroma?.pairingCuisines.some((p) => p.includes(cuisine.replace("菜", ""))) ?? false;
              return (
                <div key={cuisine} className={match ? "best" : i % 3 === 0 ? "good" : ""}>
                  <b>{cuisine}</b>
                  <span>{match ? "黄金配伍" : i % 3 === 0 ? "适宜" : "谨慎搭配"}</span>
                  <i>{match ? "●●●" : i % 3 === 0 ? "●●○" : "●○○"}</i>
                </div>
              );
            })}
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="baijiu-view">
      <VolumeSectionStage
        accentHex="#B3261E"
        volumeCode="卷五"
        kicker="VESSELS & BANQUET · 器以载礼 · 菜酒相生"
        title="中华酒器与宴席配伍"
        summary="酒器展柜与十二香型菜系配伍分离成两节，筛选器互不干扰。"
        sections={sections}
        activeSectionId={effectiveSectionId}
        onSectionChange={handleSectionChange}
        prevVolume={{
          label: "卷四 · 固态匠艺",
          onNavigate: () => onNavigateVolume?.("craft", null),
        }}
        testId="baijiu-vessels-stage"
      />
    </div>
  );
}
