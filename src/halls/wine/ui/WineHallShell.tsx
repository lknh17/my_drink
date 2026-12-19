import { useEffect } from "react";
import { useDrinkFootprints } from "../../../core/drinkFootprints";
import type { DrinkRouteTarget, HallId, WineWingId } from "../../../core/types";
import type {
  BaijiuAromaId,
  BaijiuSubView,
  BeerSubView,
  BeerStyleCategoryId,
  CocktailSubView,
  GrapeSubView,
  SpiritsSubView,
  WineCompendiumBundle,
} from "../types";
import { WINE_WING_META } from "../types";
import { WineAtriumView } from "./WineAtriumView";
import { BaijiuWingShell } from "./baijiu/BaijiuWingShell";
import { BeerWingShell } from "./beer/BeerWingShell";
import { CocktailWingView } from "./wings/CocktailWingView";
import { GrapeWineWingView } from "./wings/GrapeWineWingView";
import { WorldSpiritsWingView } from "./wings/WorldSpiritsWingView";
import "./baijiu/baijiu.css";
import "./wineShell.css";

export interface WineHallShellProps {
  bundle: WineCompendiumBundle;
  activeWing: WineWingId;
  activeSubView: string | null;
  activeSectionId?: string | null;
  selectedAroma: BaijiuAromaId | "all";
  selectedBeerStyle: BeerStyleCategoryId | "all";
  selectedZoneId: string | null;
  selectedSpecimenId: string | null;
  onWingChange: (wing: WineWingId, subView?: string | null, section?: string | null) => void;
  onSubViewChange: (subView: string | null, section?: string | null) => void;
  onSectionChange?: (section: string | null) => void;
  onSelectAroma: (aroma: BaijiuAromaId | "all") => void;
  onSelectBeerStyle: (style: BeerStyleCategoryId | "all") => void;
  onSelectZone: (zoneId: string | null) => void;
  onSelectSpecimen: (specimenId: string | null, wing?: WineWingId) => void;
  onNavigateHall?: (hall: HallId) => void;
  onNavigate: (target: DrinkRouteTarget) => void;
  onOpenSearch: () => void;
  onOpenPassport: () => void;
  onOpenCalibration?: () => void;
}

const WING_ORDER: WineWingId[] = [
  "atrium",
  "baijiu",
  "beer",
  "grape",
  "spirits",
  "cocktails",
];
const WING_RIBBON_LABEL: Record<WineWingId, string> = {
  atrium: "五境总厅",
  baijiu: "国酿 · 白酒 (60)",
  beer: "麦律 · 啤酒 (32)",
  grape: "风土 · 葡萄酒",
  spirits: "橡木 · 烈酒",
  cocktails: "微醺 · 鸡尾酒",
};

export function WineHallShell(props: WineHallShellProps) {
  const { countsByHall } = useDrinkFootprints();

  const specimenWing = props.selectedSpecimenId
    ? props.bundle.baijiuMonographs.some((x) => x.id === props.selectedSpecimenId)
      ? "baijiu"
      : props.bundle.beerMonographs.some((x) => x.id === props.selectedSpecimenId)
        ? "beer"
        : props.bundle.grapeSpecimens.some((x) => x.id === props.selectedSpecimenId)
          ? "grape"
          : props.bundle.spiritSpecimens.some((x) => x.id === props.selectedSpecimenId)
            ? "spirits"
            : props.bundle.cocktailSpecimens.some((x) => x.id === props.selectedSpecimenId)
              ? "cocktails"
              : null
    : null;
  const effectiveWing =
    props.activeWing === "atrium" && specimenWing ? specimenWing : props.activeWing;
  const meta = WINE_WING_META[effectiveWing];
  const baijiuSubView: BaijiuSubView = (
    ["aromas", "terroir", "monographs", "craft", "vessels"].includes(props.activeSubView ?? "")
      ? props.activeSubView
      : !props.activeSubView && props.selectedSpecimenId && specimenWing === "baijiu"
        ? "monographs"
        : "aromas"
  ) as BaijiuSubView;
  const isVesselDeepLink =
    effectiveWing === "baijiu" && baijiuSubView === "vessels" && Boolean(props.selectedSpecimenId);

  useEffect(() => {
    if (isVesselDeepLink) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [effectiveWing, props.activeSubView, isVesselDeepLink]);
  const beerSubView: BeerSubView = (
    ["guide", "styles", "lab", "taplist", "craft"].includes(props.activeSubView ?? "")
      ? props.activeSubView
      : props.selectedSpecimenId && specimenWing === "beer"
        ? "taplist"
        : "guide"
  ) as BeerSubView;
  const grapeSubView: GrapeSubView = (
    ["guide", "varietals", "terroir", "monographs", "sommelier"].includes(props.activeSubView ?? "")
      ? props.activeSubView
      : props.selectedSpecimenId && specimenWing === "grape"
        ? "monographs"
        : "guide"
  ) as GrapeSubView;
  const spiritsSubView: SpiritsSubView = (
    ["guide", "genealogy", "whisky-cask", "monographs", "distill-ritual"].includes(
      props.activeSubView ?? "",
    )
      ? props.activeSubView
      : !props.activeSubView && props.selectedSpecimenId && specimenWing === "spirits"
        ? "monographs"
        : "guide"
  ) as SpiritsSubView;
  const cocktailSubView: CocktailSubView = (
    ["guide", "formulas", "matrix", "menu", "craft"].includes(props.activeSubView ?? "")
      ? props.activeSubView
      : !props.activeSubView && props.selectedSpecimenId && specimenWing === "cocktails"
        ? "menu"
        : "guide"
  ) as CocktailSubView;

  const selectCurated = (id: string | null) => props.onSelectSpecimen(id, effectiveWing);

  return (
    <div className="wine-hall-shell" data-wine-wing={effectiveWing} data-testid="wine-hall-shell">
      <header className="wine-cellar-topbar">
        <div className="wine-cellar-topbar-left">
          <a href="/" className="wine-hub-link" data-testid="wine-back-hub-link" title="返回 Web Center 中枢">
            ← 中枢
          </a>
          <span className="wine-topbar-rule" aria-hidden="true" />
          <button
            type="button"
            className="wine-brand-trigger"
            onClick={() => props.onWingChange("atrium", null)}
            title="返回博物石廊 · 一院五境总厅"
          >
            <span className="wine-diamond-seal" aria-hidden="true">
              <span>{meta.sealChar}</span>
            </span>
            <span className="wine-brand-copy">
              <span className="wine-topbar-kicker">
                {effectiveWing === "atrium"
                  ? "XUNDIAN · FIVE PAVILIONS OF SPIRITS & BREW"
                  : `XUNDIAN · ${meta.aestheticLabel}`}
              </span>
              <span className="wine-topbar-title">
                醺典 · 中外酒志
                <em>{meta.shortName}</em>
              </span>
            </span>
          </button>
        </div>

        <div className="wine-cellar-topbar-actions">
          <button type="button" className="wine-brass-btn" onClick={props.onOpenSearch}>
            🔍 馆藏检酒 <span className="zw-kbd">⌘K</span>
          </button>
          <button type="button" className="wine-brass-btn gold" onClick={props.onOpenPassport}>
            🥃 品饮酒账
            <span className="wine-count-badge">{countsByHall.wine}</span>
          </button>
          {props.onOpenCalibration && (
            <button type="button" className="wine-brass-btn" onClick={props.onOpenCalibration}>
              🖼️ 配图校准
            </button>
          )}
        </div>
      </header>

      <nav className="wine-wing-ribbon" aria-label="酒之五境">
        {WING_ORDER.map((wing) => {
          const wingMeta = WINE_WING_META[wing];
          const ribbonLabel =
            wing === "grape"
              ? `${WING_RIBBON_LABEL.grape} (${props.bundle.grapeSpecimens.length})`
              : wing === "spirits"
                ? `${WING_RIBBON_LABEL.spirits} (${props.bundle.spiritSpecimens.length})`
                : wing === "cocktails"
                  ? `${WING_RIBBON_LABEL.cocktails} (${props.bundle.cocktailSpecimens.length})`
                  : WING_RIBBON_LABEL[wing];
          return (
            <button
              key={wing}
              type="button"
              className={effectiveWing === wing ? "on" : ""}
              style={{ "--tab-accent": wingMeta.accentHex } as React.CSSProperties}
              onClick={() => props.onWingChange(wing, null)}
            >
              <span>{wingMeta.sealChar}</span>
              {ribbonLabel}
            </button>
          );
        })}
      </nav>

      {effectiveWing === "atrium" && (
        <WineAtriumView
          bundle={props.bundle}
          onEnterWing={props.onWingChange}
          onOpenSpecimen={(wing, id) => props.onSelectSpecimen(id, wing)}
        />
      )}
      {effectiveWing === "baijiu" && (
        <BaijiuWingShell
          bundle={props.bundle}
          activeSubView={baijiuSubView}
          activeSectionId={props.activeSectionId}
          selectedAroma={props.selectedAroma}
          selectedZoneId={props.selectedZoneId}
          selectedBaijiuId={specimenWing === "baijiu" ? props.selectedSpecimenId : null}
          selectedVesselId={baijiuSubView === "vessels" ? props.selectedSpecimenId : null}
          onSubViewChange={props.onSubViewChange}
          onSectionChange={props.onSectionChange}
          onSelectAroma={props.onSelectAroma}
          onSelectZone={props.onSelectZone}
          onSelectBaijiu={(id) => props.onSelectSpecimen(id, "baijiu")}
          onBackToAtrium={() => props.onWingChange("atrium", null)}
        />
      )}
      {effectiveWing === "beer" && (
        <BeerWingShell
          bundle={props.bundle}
          activeSubView={beerSubView}
          activeSectionId={props.activeSectionId}
          selectedStyle={props.selectedBeerStyle}
          selectedBeerId={specimenWing === "beer" ? props.selectedSpecimenId : null}
          onSubViewChange={props.onSubViewChange}
          onSectionChange={props.onSectionChange}
          onSelectStyle={props.onSelectBeerStyle}
          onSelectBeer={(id) => props.onSelectSpecimen(id, "beer")}
          onBackToAtrium={() => props.onWingChange("atrium", null)}
        />
      )}
      {effectiveWing === "grape" && (
        <GrapeWineWingView
          bundle={props.bundle}
          activeSubView={grapeSubView}
          activeSectionId={props.activeSectionId}
          selectedZoneId={props.selectedZoneId}
          onSubViewChange={props.onSubViewChange}
          onSectionChange={props.onSectionChange}
          selectedSpecimenId={props.selectedSpecimenId}
          onSelectSpecimen={selectCurated}
          onBackToAtrium={() => props.onWingChange("atrium", null)}
        />
      )}
      {effectiveWing === "spirits" && (
        <WorldSpiritsWingView
          bundle={props.bundle}
          activeSubView={spiritsSubView}
          activeSectionId={props.activeSectionId}
          selectedZoneId={props.selectedZoneId}
          onSubViewChange={props.onSubViewChange}
          onSectionChange={props.onSectionChange}
          selectedSpecimenId={props.selectedSpecimenId}
          onSelectSpecimen={selectCurated}
          onBackToAtrium={() => props.onWingChange("atrium", null)}
        />
      )}
      {effectiveWing === "cocktails" && (
        <CocktailWingView
          bundle={props.bundle}
          activeSubView={cocktailSubView}
          activeSectionId={props.activeSectionId}
          onSubViewChange={props.onSubViewChange}
          onSectionChange={props.onSectionChange}
          selectedSpecimenId={props.selectedSpecimenId}
          onSelectSpecimen={selectCurated}
          onBackToAtrium={() => props.onWingChange("atrium", null)}
        />
      )}
    </div>
  );
}
