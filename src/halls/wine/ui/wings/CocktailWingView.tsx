import { useState } from "react";
import { fullCocktailSpecimens } from "../../content/cocktailCompendium";
import type {
  CocktailBaseSpirit,
  CocktailFormulaFamily,
  CocktailSubView,
  CuratedWingProps,
} from "../../types";
import { CocktailBeginnerGuideView } from "../cocktail/CocktailBeginnerGuideView";
import { CocktailCraftAndHomeBarView } from "../cocktail/CocktailCraftAndHomeBarView";
import { CocktailFlavorMatrixView } from "../cocktail/CocktailFlavorMatrixView";
import { CocktailFormulaTreeView } from "../cocktail/CocktailFormulaTreeView";
import { CocktailMenuReader } from "../cocktail/CocktailMenuReader";
import "../cocktail/cocktail.css";

const VALID_VIEWS: ReadonlyArray<CocktailSubView> = [
  "guide",
  "formulas",
  "matrix",
  "menu",
  "craft",
];

const NAV_VOLUMES: Array<{
  id: CocktailSubView;
  code: string;
  name: string;
  sub: string;
}> = [
  { id: "guide", code: "总览", name: "入门地图", sub: "误区破冰 · 话术速配" },
  { id: "formulas", code: "01", name: "六大公式", sub: "黄金比例 · 基酒树" },
  { id: "matrix", code: "02", name: "口味罗盘", sub: "ABV×酸甜苦 · 进阶梯" },
  { id: "menu", code: "03", name: "24款酒单", sub: "配方解剖 · 酒吧定制" },
  { id: "craft", code: "04", name: "技法与居家吧", sub: "热力学 · 3瓶起步" },
];

export type CocktailWingViewProps = CuratedWingProps & {
  activeSectionId?: string | null;
  onSectionChange?: (section: string | null) => void;
  onSubViewChange?: (sub: string | null, section?: string | null) => void;
};

export function CocktailWingView({
  bundle,
  selectedSpecimenId,
  activeSubView,
  activeSectionId,
  onSectionChange,
  onSubViewChange,
  onSelectSpecimen,
}: CocktailWingViewProps) {
  const [selectedFormula, setSelectedFormula] = useState<CocktailFormulaFamily | "all">("all");
  const [selectedSpirit, setSelectedSpirit] = useState<CocktailBaseSpirit | "all">("all");

  const cocktails =
    bundle.cocktailSpecimens.length >= 24 ? bundle.cocktailSpecimens : fullCocktailSpecimens;

  const view: CocktailSubView =
    activeSubView && VALID_VIEWS.includes(activeSubView as CocktailSubView)
      ? (activeSubView as CocktailSubView)
      : "guide";

  const navigateSub = (next: CocktailSubView, section?: string | null) => {
    onSubViewChange?.(next, section ?? null);
  };

  const openCocktail = (id: string) => {
    const target = cocktails.find((c) => c.id === id);
    if (target) {
      if (selectedFormula !== "all" && target.formulaFamily !== selectedFormula) {
        setSelectedFormula("all");
      }
      if (selectedSpirit !== "all" && target.baseSpirit !== selectedSpirit) {
        setSelectedSpirit("all");
      }
    }
    onSelectSpecimen(id);
    onSubViewChange?.("menu", null);
  };

  const openFormulaInMenu = (formula: CocktailFormulaFamily) => {
    setSelectedFormula(formula);
    setSelectedSpirit("all");
    const firstMatch = cocktails.find((c) => c.formulaFamily === formula);
    if (firstMatch) {
      onSelectSpecimen(firstMatch.id);
    }
    onSubViewChange?.("menu", null);
  };

  return (
    <div className="cocktail-wing" data-testid="cocktail-wing-shell">
      <header className="cocktail-masthead">
        <div className="cocktail-masthead__inner">
          <span className="cocktail-seal" aria-hidden="true">
            微醺
          </span>
          <h1>
            微醺 <i>·</i> 鸡尾酒调酒馆
          </h1>
          <span className="cocktail-masthead__sep" aria-hidden="true" />
          <p>意式午后露台 · 六大黄金公式 · 液态建筑与冰温几何</p>
        </div>
      </header>

      <nav className="cocktail-wing-nav" aria-label="鸡尾酒调酒馆五卷导航">
        {NAV_VOLUMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? "on" : ""}
            aria-current={view === item.id ? "page" : undefined}
            data-testid={`cocktail-nav-${item.id}`}
            onClick={() => navigateSub(item.id)}
          >
            <b>{item.code}</b>
            <span>
              {item.name}
              <small>{item.sub}</small>
            </span>
          </button>
        ))}
      </nav>

      <main>
        {view === "guide" && (
          <CocktailBeginnerGuideView
            cocktails={cocktails}
            activeSectionId={activeSectionId}
            onSectionChange={(sec) => onSectionChange?.(sec)}
            onNavigateSubView={(next, sec) => onSubViewChange?.(next, sec ?? null)}
            onSelectCocktail={openCocktail}
          />
        )}
        {view === "formulas" && (
          <CocktailFormulaTreeView
            cocktails={cocktails}
            selectedSpirit={selectedSpirit}
            onSelectSpirit={setSelectedSpirit}
            onSelectCocktail={openCocktail}
            onOpenFormulaInMenu={openFormulaInMenu}
            activeSectionId={activeSectionId}
            onSectionChange={(sec) => onSectionChange?.(sec)}
            onNavigateSubView={(next, sec) => onSubViewChange?.(next, sec ?? null)}
          />
        )}
        {view === "matrix" && (
          <CocktailFlavorMatrixView
            cocktails={cocktails}
            onSelectCocktail={openCocktail}
            activeSectionId={activeSectionId}
            onSectionChange={(sec) => onSectionChange?.(sec)}
            onNavigateSubView={(next, sec) => onSubViewChange?.(next, sec ?? null)}
          />
        )}
        {view === "menu" && (
          <CocktailMenuReader
            cocktails={cocktails}
            selectedCocktailId={selectedSpecimenId}
            selectedFormula={selectedFormula}
            selectedSpirit={selectedSpirit}
            onSelectFormula={setSelectedFormula}
            onSelectSpirit={setSelectedSpirit}
            onSelectCocktail={onSelectSpecimen}
          />
        )}
        {view === "craft" && (
          <CocktailCraftAndHomeBarView
            cocktails={cocktails}
            onSelectCocktail={openCocktail}
            activeSectionId={activeSectionId}
            onSectionChange={(sec) => onSectionChange?.(sec)}
            onNavigateSubView={(next, sec) => onSubViewChange?.(next, sec ?? null)}
          />
        )}
      </main>

      <footer className="cocktail-footer">
        <span>翡翠苦精</span>
        <i>✦</i>
        <span>晶透大冰</span>
        <i>✦</i>
        <span>六大公式</span>
      </footer>
    </div>
  );
}
