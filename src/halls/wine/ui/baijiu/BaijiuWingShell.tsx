import type { BaijiuAromaId, BaijiuSubView, WineCompendiumBundle } from "../../types";
import { BaijiuAromaTreeView } from "./BaijiuAromaTreeView";
import { BaijiuCraftView } from "./BaijiuCraftView";
import { BaijiuMonographReader } from "./BaijiuMonographReader";
import { BaijiuTerroirMapView } from "./BaijiuTerroirMapView";
import { BaijiuVesselsView } from "./BaijiuVesselsView";

export interface BaijiuWingShellProps {
  bundle: WineCompendiumBundle;
  activeSubView: BaijiuSubView;
  activeSectionId?: string | null;
  selectedAroma: BaijiuAromaId | "all";
  selectedZoneId: string | null;
  selectedBaijiuId: string | null;
  selectedVesselId?: string | null;
  onSubViewChange: (subView: BaijiuSubView, section?: string | null) => void;
  onSectionChange?: (section: string | null) => void;
  onSelectAroma: (aroma: BaijiuAromaId | "all") => void;
  onSelectZone: (zoneId: string | null) => void;
  onSelectBaijiu: (id: string | null) => void;
  onBackToAtrium: () => void;
}

const VOLUMES: Array<[BaijiuSubView, string, string]> = [
  ["aromas", "卷一", "香型宗谱"],
  ["terroir", "卷二", "黄金产区"],
  ["monographs", "卷三", "名酒本纪"],
  ["craft", "卷四", "固态匠艺"],
  ["vessels", "卷五", "器礼配餐"],
];

export function BaijiuWingShell(props: BaijiuWingShellProps) {
  const selectBaijiu = (id: string) => {
    props.onSelectBaijiu(id);
    props.onSubViewChange("monographs", null);
  };
  const navigateVolume = (sub: BaijiuSubView, sec?: string | null) => {
    props.onSubViewChange(sub, sec ?? null);
  };
  const handleSectionChange = (sec: string) => {
    props.onSectionChange?.(sec);
  };
  const browseAromaInMonographs = (aroma: BaijiuAromaId | "all") => {
    props.onSelectAroma(aroma);
    props.onSelectBaijiu(null);
    props.onSubViewChange("monographs", null);
  };

  return (
    <div className="baijiu-wing-shell">
      <header className="baijiu-wing-masthead">
        <div className="baijiu-masthead-brand">
          <span className="baijiu-seal" aria-hidden="true">
            国酿
          </span>
          <h1>国酿 · 中国白酒馆</h1>
          <span className="baijiu-masthead-divider" aria-hidden="true" />
          <p className="baijiu-masthead-sub">粮 · 曲 · 窖 · 艺 · 藏</p>
        </div>
        <button type="button" className="baijiu-back-inline" onClick={props.onBackToAtrium}>
          ← 五境总厅
        </button>
      </header>
      <nav className="baijiu-volume-nav" aria-label="白酒馆五卷">
        {VOLUMES.map(([id, no, title]) => (
          <button
            key={id}
            type="button"
            className={props.activeSubView === id ? "active" : ""}
            onClick={() => props.onSubViewChange(id, null)}
          >
            <small>{no}</small>
            <span>{title}</span>
          </button>
        ))}
      </nav>
      <main>
        {props.activeSubView === "aromas" && (
          <BaijiuAromaTreeView
            bundle={props.bundle}
            selectedAroma={props.selectedAroma}
            onSelectAroma={props.onSelectAroma}
            onSelectBaijiu={selectBaijiu}
            onBrowseAromaInMonographs={browseAromaInMonographs}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateVolume={navigateVolume}
          />
        )}
        {props.activeSubView === "terroir" && (
          <BaijiuTerroirMapView
            bundle={props.bundle}
            selectedZoneId={props.selectedZoneId}
            onSelectZone={props.onSelectZone}
            onSelectBaijiu={selectBaijiu}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateVolume={navigateVolume}
          />
        )}
        {props.activeSubView === "monographs" && (
          <BaijiuMonographReader
            bundle={props.bundle}
            selectedBaijiuId={props.selectedBaijiuId}
            selectedAroma={props.selectedAroma}
            onSelectAroma={props.onSelectAroma}
            onSelectBaijiu={(id) => props.onSelectBaijiu(id)}
          />
        )}
        {props.activeSubView === "craft" && (
          <BaijiuCraftView
            bundle={props.bundle}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateVolume={navigateVolume}
          />
        )}
        {props.activeSubView === "vessels" && (
          <BaijiuVesselsView
            bundle={props.bundle}
            selectedVesselId={props.selectedVesselId}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateVolume={navigateVolume}
          />
        )}
      </main>
    </div>
  );
}
