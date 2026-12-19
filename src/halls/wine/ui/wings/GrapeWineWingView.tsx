import {
  fullGrapeSpecimens,
  grapeOakAndGlass,
  grapeRegions,
  grapeVarietals,
} from "../../content/grapeFullCompendium";
import type { GrapeSubView } from "../../types";
import { GrapeBeginnerGuideView } from "../grape/GrapeBeginnerGuideView";
import { GrapeCraftAndSommelierView } from "../grape/GrapeCraftAndSommelierView";
import { GrapeMonographReader } from "../grape/GrapeMonographReader";
import { GrapeTerroirAndClassificationView } from "../grape/GrapeTerroirAndClassificationView";
import { GrapeVarietalAtlasView } from "../grape/GrapeVarietalAtlasView";
import "../grape/grape.css";
import type { CuratedWingProps } from "./HuangjiuWingView";

type GrapeWineWingViewProps = Omit<CuratedWingProps, "activeSubView"> & {
  activeSubView?: GrapeSubView;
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
  activeSubView,
  onSubViewChange,
  onSelectSpecimen,
  onBackToAtrium,
}: GrapeWineWingViewProps) {
  const varietals = bundle.grapeVarietals?.length ? bundle.grapeVarietals : grapeVarietals;
  const regions = bundle.grapeRegions?.length ? bundle.grapeRegions : grapeRegions;
  const oakAndGlass = bundle.grapeOakAndGlass?.length ? bundle.grapeOakAndGlass : grapeOakAndGlass;
  const wines = bundle.grapeSpecimens.length >= 32 ? bundle.grapeSpecimens : fullGrapeSpecimens;

  const view: GrapeSubView =
    activeSubView && VALID_VIEWS.includes(activeSubView) ? activeSubView : "guide";

  const navigateSub = (next: GrapeSubView) => {
    onSubViewChange?.(next);
  };

  const openWine = (id: string) => {
    onSelectSpecimen(id);
    onSubViewChange?.("monographs");
  };

  return (
    <div className="grape-flagship" data-testid="grape-wine-wing">
      <header className="grape-flagship-mast">
        <div className="grape-mast-top">
          <button type="button" className="grape-back-btn" onClick={onBackToAtrium}>
            ← 返回六境总厅
          </button>
          <span className="grape-mast-badge">CHAMPAGNE LINEN · BORDEAUX GARNET ARCHIVE</span>
        </div>
        <div className="grape-mast-title">
          <small>TERROIR · WORLD &amp; CHINA WINE PAVILION</small>
          <h1>风土 · 世界与中国葡萄酒馆</h1>
          <p>
            从零搭建清晰红酒框架，看懂十二贵族葡萄、真实酒标、十九座风土产区与三十二款白话精读档案，让选酒、醒酒与中餐配酒不再靠猜。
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
          onNavigateSubView={navigateSub}
          onSelectWine={openWine}
        />
      )}
      {view === "varietals" && (
        <GrapeVarietalAtlasView varietals={varietals} wines={wines} onSelectWine={openWine} />
      )}
      {view === "terroir" && (
        <GrapeTerroirAndClassificationView
          regions={regions}
          wines={wines}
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
        <GrapeCraftAndSommelierView items={oakAndGlass} wines={wines} onSelectWine={openWine} />
      )}
    </div>
  );
}
