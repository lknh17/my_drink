import type { BeerStyleCategoryId, BeerSubView, WineCompendiumBundle } from "../../types";
import { BeerBeginnerGuideView } from "./BeerBeginnerGuideView";
import { BeerBrewingCraftView } from "./BeerBrewingCraftView";
import { BeerLabMatrixView } from "./BeerLabMatrixView";
import { BeerStyleTreeView } from "./BeerStyleTreeView";
import { BeerTaplistReader } from "./BeerTaplistReader";
import "./beer.css";

export interface BeerWingShellProps {
  bundle: WineCompendiumBundle;
  activeSubView: BeerSubView;
  activeSectionId?: string | null;
  selectedStyle: BeerStyleCategoryId | "all";
  selectedBeerId: string | null;
  onSubViewChange: (view: BeerSubView, section?: string | null) => void;
  onSectionChange?: (section: string | null) => void;
  onSelectStyle: (style: BeerStyleCategoryId | "all") => void;
  onSelectBeer: (id: string | null) => void;
  onBackToAtrium: () => void;
}

const NAV: Array<{ id: BeerSubView; code: string; name: string; en: string }> = [
  { id: "guide", code: "总览", name: "入门地图", en: "从零建体系" },
  { id: "styles", code: "01", name: "风格谱系", en: "拉格 · 艾尔 · 酸啤" },
  { id: "lab", code: "02", name: "色苦罗盘", en: "选酒阶梯 · SRM×IBU" },
  { id: "taplist", code: "03", name: "32款酒单", en: "世界经典与中国风土" },
  { id: "craft", code: "04", name: "酿造与杯型", en: "原料 · 冷热端 · 倒酒" },
];

export function BeerWingShell(props: BeerWingShellProps) {
  const navigateSubView = (sub: BeerSubView, sec?: string | null) => {
    props.onSubViewChange(sub, sec ?? null);
  };

  const handleSectionChange = (sec: string) => {
    props.onSectionChange?.(sec);
  };

  const openBeer = (id: string | null) => {
    props.onSelectBeer(id);
    if (id) props.onSubViewChange("taplist", null);
  };

  return (
    <div className="beer-wing" data-testid="beer-wing-shell">
      <header className="beer-masthead">
        <div className="beer-masthead__inner">
          <div className="beer-masthead__brand">
            <span className="beer-seal" aria-hidden="true">
              麦
              <br />
              律
            </span>
            <h1>
              麦律 <i>·</i> 啤酒与精酿馆
            </h1>
            <span className="beer-masthead__divider" aria-hidden="true" />
            <p>日光麦芽工坊 · 水 · 麦芽 · 酒花 · 酵母</p>
          </div>
          <span className="beer-masthead__kicker">MÀI LǛ · SUNLIT CRAFT BREWHOUSE</span>
        </div>
      </header>

      <nav className="beer-wing-nav" aria-label="啤酒与精酿馆分卷导航">
        {NAV.map((n) => (
          <button
            key={n.id}
            type="button"
            className={props.activeSubView === n.id ? "on" : ""}
            data-testid={`beer-nav-${n.id}`}
            onClick={() => props.onSubViewChange(n.id, null)}
          >
            <b>{n.code}</b>
            <span>
              {n.name}
              <small>{n.en}</small>
            </span>
          </button>
        ))}
      </nav>

      <main>
        {props.activeSubView === "guide" && (
          <BeerBeginnerGuideView
            bundle={props.bundle}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSubView}
            onSelectStyle={(style) => {
              props.onSelectStyle(style);
              props.onSubViewChange("styles", null);
            }}
            onSelectBeer={openBeer}
          />
        )}
        {props.activeSubView === "styles" && (
          <BeerStyleTreeView
            bundle={props.bundle}
            selectedStyle={props.selectedStyle}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSubView}
            onSelectStyle={props.onSelectStyle}
            onSelectBeer={openBeer}
            onOpenStyleInTaplist={(style) => {
              props.onSelectStyle(style);
              props.onSubViewChange("taplist", null);
            }}
          />
        )}
        {props.activeSubView === "lab" && (
          <BeerLabMatrixView
            bundle={props.bundle}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSubView}
            onSelectBeer={openBeer}
          />
        )}
        {props.activeSubView === "taplist" && (
          <BeerTaplistReader
            bundle={props.bundle}
            selectedStyle={props.selectedStyle}
            selectedBeerId={props.selectedBeerId}
            onSelectStyle={props.onSelectStyle}
            onSelectBeer={props.onSelectBeer}
          />
        )}
        {props.activeSubView === "craft" && (
          <BeerBrewingCraftView
            bundle={props.bundle}
            activeSectionId={props.activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSubView}
          />
        )}
      </main>

      <footer className="beer-footer">
        <span>日光大麦</span>
        <i>✦</i>
        <span>鲜翠酒花</span>
        <i>✦</i>
        <span>铜釜绵泡</span>
      </footer>
    </div>
  );
}
