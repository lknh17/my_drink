import { useEffect, useMemo, useState } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { ChinaProvinceMap } from "../../../../core/map/ChinaProvinceMap";
import { TerroirMapStage } from "../../../../core/map/TerroirMapStage";
import { useDrinkFootprints } from "../../../../core/drinkFootprints";
import type { ProvinceId } from "../../../../core/types";
import { assetUrl } from "../../../../lib/assetUrl";
import type { BaijiuSubView, WineCompendiumBundle } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

type MapMode = "belts" | "aromas" | "footprints";

export function BaijiuTerroirMapView({
  bundle,
  selectedZoneId,
  onSelectZone,
  onSelectBaijiu,
  activeSectionId,
  onSectionChange,
  onNavigateVolume,
}: {
  bundle: WineCompendiumBundle;
  selectedZoneId: string | null;
  onSelectZone: (id: string | null) => void;
  onSelectBaijiu: (id: string) => void;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateVolume?: (subView: BaijiuSubView, section?: string | null) => void;
}) {
  const [mode, setMode] = useState<MapMode>("belts");
  const [selectedProvince, setSelectedProvince] = useState<ProvinceId | "all">("all");
  const [localSectionId, setLocalSectionId] = useState<string | null>(null);
  const footprints = useDrinkFootprints();

  useEffect(() => {
    setLocalSectionId(activeSectionId ?? null);
  }, [activeSectionId]);

  const effectiveSectionId = activeSectionId ?? localSectionId;
  const handleSectionChange = (sec: string) => {
    setLocalSectionId(sec);
    onSectionChange?.(sec);
  };

  const selected = bundle.baijiuZones.find((zone) => zone.id === selectedZoneId) ?? null;
  const summaryZone = selected ?? bundle.baijiuZones[0];
  const activeBelt = bundle.baijiuBelts.find((belt) => belt.id === summaryZone?.belt);
  const aromaColors = new Map(bundle.baijiuAromas.map((a) => [a.id, a.colorHex]));
  const beltColors = new Map(bundle.baijiuBelts.map((b) => [b.id, b.colorHex]));

  const provinceColors = useMemo(() => {
    const colors: Partial<Record<ProvinceId, string>> = {};
    for (const zone of bundle.baijiuZones) {
      if (mode === "footprints") {
        colors[zone.province] = footprints.visitedProvinces.has(zone.province) ? "#A62121" : "#E9E1D4";
      } else if (mode === "aromas") {
        colors[zone.province] = aromaColors.get(zone.dominantAromas[0]) ?? "#B5852A";
      } else {
        colors[zone.province] = beltColors.get(zone.belt) ?? "#B5852A";
      }
    }
    return colors;
  }, [bundle, mode, footprints.visitedProvinces]);

  const markers = bundle.baijiuZones.map((zone) => ({
    id: zone.id,
    label: zone.name,
    subLabel: zone.riverOrSpring,
    coord: zone.coord,
    province: zone.province,
    colorHex: beltColors.get(zone.belt),
    badge: zone.dominantAromas.join(" · "),
  }));

  const openZoneInSandbox = (zoneId: string) => {
    onSelectZone(zoneId);
    handleSectionChange("sandbox");
  };

  const sections: VolumeSectionItem[] = [
    {
      id: "macro",
      code: "01",
      label: "全国河谷带总图",
      hint: "34 省格局 · 3 种着色模式",
      badge: `${bundle.baijiuBelts.length} 大河谷`,
      render: () => (
        <div className="baijiu-terroir-macro">
          <div className="baijiu-map-modes">
            {(
              [
                ["belts", "六大名酒河谷带"],
                ["aromas", "各省代表香型"],
                ["footprints", "饮酒足迹点亮"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={mode === id ? "active" : ""}
                onClick={() => setMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <section className="baijiu-map-master">
            <div>
              <ChinaProvinceMap
                className="baijiu-china-map"
                height={520}
                title="中国白酒风土总图"
                subtitle="点击省域或产区圆点查看河谷摘要，并可进入微生态沙盘放大地形"
                provinceColors={provinceColors}
                selectedProvince={selectedProvince}
                onSelectProvince={setSelectedProvince}
                markers={markers}
                selectedMarkerId={selectedZoneId}
                onSelectMarker={onSelectZone}
                legendItems={
                  mode === "belts"
                    ? bundle.baijiuBelts.map((belt) => ({
                        id: belt.id,
                        label: belt.name,
                        colorHex: belt.colorHex,
                      }))
                    : []
                }
              />
            </div>
            {summaryZone && (
              <aside className="baijiu-map-summary">
                <span className="baijiu-kicker">{activeBelt?.kicker}</span>
                <h3>{activeBelt?.name}</h3>
                <p>{activeBelt?.summary}</p>
                <EditorialDrinkPhoto
                  src={assetUrl(summaryZone.photoUrl ?? "")}
                  alt={summaryZone.name}
                  aspectRatio="4/3"
                  accentHex={activeBelt?.colorHex}
                  badge={summaryZone.provinceLabel}
                  caption={summaryZone.riverOrSpring}
                  fallbackKind="craft-workshop"
                />
                <h4>{summaryZone.name}</h4>
                <p>{summaryZone.terroirNote}</p>
                <button
                  type="button"
                  className="baijiu-stage-action-btn baijiu-summary-action"
                  onClick={() => openZoneInSandbox(summaryZone.id)}
                >
                  在微生态沙盘中放大查看「{summaryZone.name}」→
                </button>
              </aside>
            )}
          </section>
        </div>
      ),
    },
    {
      id: "sandbox",
      code: "02",
      label: "14 座核心产区沙盘",
      hint: "河流地质 · 窖池微生态",
      badge: `${bundle.baijiuZones.length} 产区`,
      render: () => (
        <section className="baijiu-zone-ledger">
          <div className="baijiu-zone-list">
            {bundle.baijiuZones.map((zone, i) => (
              <button
                key={zone.id}
                type="button"
                className={zone.id === selectedZoneId ? "active" : ""}
                onClick={() => onSelectZone(zone.id)}
              >
                <b>{String(i + 1).padStart(2, "0")}</b>
                <span>
                  {zone.name}
                  <small>
                    {zone.provinceLabel} · {zone.riverOrSpring}
                  </small>
                </span>
              </button>
            ))}
          </div>
          <div className="baijiu-micro-map">
            <TerroirMapStage
              height={560}
              title="河谷微生态沙盘"
              subtitle={selected?.name ?? "选择一座核心产区"}
              markers={bundle.baijiuZones.map((zone) => ({
                id: zone.id,
                title: zone.name,
                subtitle: zone.riverOrSpring,
                coord: zone.coord,
                defaultZoom: zone.defaultZoom,
                colorHex: beltColors.get(zone.belt),
              }))}
              selectedMarkerId={selectedZoneId}
              onSelectMarker={onSelectZone}
              center={selected?.coord ?? [106.2, 29.1]}
              zoom={selected?.defaultZoom ?? 5}
              defaultBasemap="topo"
              provinceBoundary={selected?.province ?? null}
              renderOverlayCard={() =>
                selected && (
                  <article className="baijiu-zone-card">
                    <span>{selected.provinceLabel}</span>
                    <h3>{selected.name}</h3>
                    <p>
                      <b>地质菌群</b>
                      {selected.geologyAndMicrobes}
                    </p>
                    <p>
                      <b>气候</b>
                      {selected.climateFeature}
                    </p>
                    <p>{selected.terroirNote}</p>
                    <div>
                      {selected.representativeBaijiuIds.map((id) => {
                        const item = bundle.baijiuMonographs.find((m) => m.id === id);
                        return item ? (
                          <button type="button" key={id} onClick={() => onSelectBaijiu(id)}>
                            {item.title}
                          </button>
                        ) : null;
                      })}
                    </div>
                  </article>
                )
              }
            />
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="baijiu-view">
      <VolumeSectionStage
        accentHex="#B3261E"
        volumeCode="卷二"
        kicker="TERROIR VALLEYS · 名酒水土与微域"
        title="六大黄金名酒河谷带"
        summary="宏观总图读河谷带与省域格局，微生态沙盘深入 14 座核心产区地质与菌群。"
        sections={sections}
        activeSectionId={effectiveSectionId}
        onSectionChange={handleSectionChange}
        prevVolume={{
          label: "卷一 · 香型宗谱",
          onNavigate: () => onNavigateVolume?.("aromas", null),
        }}
        nextVolume={{
          label: "卷三 · 名酒本纪",
          onNavigate: () => onNavigateVolume?.("monographs", null),
        }}
        testId="baijiu-terroir-stage"
      />
    </div>
  );
}
