import {
  fullGrapeSpecimens,
  grapeOakAndGlass,
  grapeRegions,
  grapeVarietals,
} from "../../content/grapeFullCompendium";
import type { CuratedWingProps, GrapeSubView } from "../../types";
import { GrapeBeginnerGuideView } from "../grape/GrapeBeginnerGuideView";
import { GrapeCraftAndSommelierView } from "../grape/GrapeCraftAndSommelierView";
import { GrapeMonographReader } from "../grape/GrapeMonographReader";
import { GrapeTerroirAndClassificationView } from "../grape/GrapeTerroirAndClassificationView";
import { GrapeVarietalAtlasView } from "../grape/GrapeVarietalAtlasView";
import "../grape/grape.css";

export type GrapeWineWingViewProps = Omit<CuratedWingProps, "activeSubView"> & {
  activeSubView?: GrapeSubView;
  activeSectionId?: string | null;
  onSectionChange?: (section: string | null) => void;
  onSubViewChange?: (sub: string | null, section?: string | null) => void;
};

const VALID_VIEWS: ReadonlyArray<GrapeSubView> = [
  "guide",
  "varietals",
  "terroir",
  "monographs",
  "sommelier",
];

const NAV_VOLUMES: Array<{
  id: GrapeSubView;
  code: string;
  title: string;
  sub: string;
}> = [
  { id: "guide", code: "总览", title: "入门总览", sub: "红酒框架 · 避坑速配" },
  { id: "varietals", code: "01", title: "品种阶梯", sub: "从轻到浓认 12 葡萄" },
  { id: "terroir", code: "02", title: "产区与酒标", sub: "旧新世界 · 酒标解码" },
  { id: "monographs", code: "03", title: "名庄本纪", sub: "32 款酒标白话精读" },
  { id: "sommelier", code: "04", title: "酿造与侍酒", sub: "开瓶醒酒 · 中餐配酒" },
];

export function GrapeWineWingView({
  bundle,
  selectedSpecimenId,
  selectedZoneId,
  activeSubView,
  activeSectionId,
  onSubViewChange,
  onSectionChange,
  onSelectSpecimen,
}: GrapeWineWingViewProps) {
  const varietals = bundle.grapeVarietals?.length ? bundle.grapeVarietals : grapeVarietals;
  const regions = bundle.grapeRegions?.length ? bundle.grapeRegions : grapeRegions;
  const oakAndGlass = bundle.grapeOakAndGlass?.length ? bundle.grapeOakAndGlass : grapeOakAndGlass;
  const wines = bundle.grapeSpecimens.length >= 32 ? bundle.grapeSpecimens : fullGrapeSpecimens;

  const view: GrapeSubView =
    activeSubView && VALID_VIEWS.includes(activeSubView) ? activeSubView : "guide";

  const navigateSub = (next: GrapeSubView, section?: string | null) => {
    onSubViewChange?.(next, section ?? null);
  };

  const handleSectionChange = (section: string) => {
    onSectionChange?.(section);
  };

  const openWine = (id: string) => {
    onSelectSpecimen(id);
    onSubViewChange?.("monographs", null);
  };

  return (
    <div className="grape-flagship" data-testid="grape-wine-wing">
      <header className="grape-flagship-mast">
        <div className="grape-mast-row">
          <div className="grape-mast-identity">
            <span className="grape-mast-seal" aria-hidden="true">
              葡
            </span>
            <span className="grape-mast-badge">TERROIR · WINE PAVILION</span>
            <h1>风土 · 世界与中国葡萄酒馆</h1>
          </div>
          <p className="grape-mast-tagline">
            十二贵族葡萄 · 真实酒标解码 · 十九座风土产区 · 三十二款白话精读
          </p>
        </div>
      </header>

      <nav className="grape-volume-nav" aria-label="葡萄酒馆五卷导航">
        {NAV_VOLUMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? "on" : ""}
            aria-current={view === item.id ? "page" : undefined}
            onClick={() => navigateSub(item.id)}
          >
            <b>{item.code}</b>
            <span>
              <strong>{item.title}</strong>
              <small>{item.sub}</small>
            </span>
          </button>
        ))}
      </nav>

      {view === "guide" && (
        <GrapeBeginnerGuideView
          wines={wines}
          varietalCount={varietals.length}
          regionCount={regions.length}
          activeSectionId={activeSectionId}
          onSectionChange={handleSectionChange}
          onNavigateSubView={navigateSub}
          onSelectWine={openWine}
        />
      )}
      {view === "varietals" && (
        <GrapeVarietalAtlasView
          varietals={varietals}
          wines={wines}
          selectedVarietalId={selectedZoneId}
          activeSectionId={activeSectionId}
          onSectionChange={handleSectionChange}
          onNavigateSubView={navigateSub}
          onSelectWine={openWine}
        />
      )}
      {view === "terroir" && (
        <GrapeTerroirAndClassificationView
          regions={regions}
          wines={wines}
          selectedRegionId={selectedZoneId}
          activeSectionId={activeSectionId}
          onSectionChange={handleSectionChange}
          onNavigateSubView={navigateSub}
          onSelectWine={openWine}
        />
      )}
      {view === "monographs" && (
        <GrapeMonographReader
          wines={wines}
          varietals={varietals}
          selectedWineId={selectedSpecimenId}
          onSelectWine={onSelectSpecimen}
        />
      )}
      {view === "sommelier" && (
        <GrapeCraftAndSommelierView
          items={oakAndGlass}
          wines={wines}
          activeSectionId={activeSectionId}
          onSectionChange={handleSectionChange}
          onNavigateSubView={navigateSub}
          onSelectWine={openWine}
        />
      )}
    </div>
  );
}
