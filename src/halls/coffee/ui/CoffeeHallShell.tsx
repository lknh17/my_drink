import { useDrinkFootprints } from "../../../core/drinkFootprints";
import type { CoffeeSubView, DrinkDomainHallId } from "../../../core/types";
import type { CoffeeCompendiumBundle } from "../types";
import { CoffeeBeansAndOriginsView } from "./CoffeeBeansAndOriginsView";
import { CoffeeBeverageCompendiumView } from "./CoffeeBeverageCompendiumView";
import { CoffeeBrandsAndSignaturesView } from "./CoffeeBrandsAndSignaturesView";
import { CoffeeCafeLobbyView } from "./CoffeeCafeLobbyView";
import { CoffeeEspressoAndEquipmentView } from "./CoffeeEspressoAndEquipmentView";
import "../coffee.css";
import "./coffeeHall.css";

export interface CoffeeHallShellProps {
  bundle: CoffeeCompendiumBundle;
  activeSubView: CoffeeSubView;
  selectedOriginId: string | null;
  selectedBeanId: string | null;
  selectedDrinkId: string | null;
  selectedGearId: string | null;
  selectedBrandId: string | null;
  onSubViewChange: (v: CoffeeSubView) => void;
  onSelectOrigin: (id: string | null) => void;
  onSelectBean: (id: string | null) => void;
  onSelectDrink: (id: string | null) => void;
  onSelectGear: (id: string | null) => void;
  onSelectBrand: (id: string | null) => void;
  onNavigateHall?: (hall: DrinkDomainHallId | "portal") => void;
  onOpenSearch: () => void;
  onOpenPassport: () => void;
  onOpenCalibration?: () => void;
}

export function CoffeeHallShell(props: CoffeeHallShellProps) {
  const { bundle, activeSubView, onSubViewChange } = props;
  const { countsByHall } = useDrinkFootprints();

  const nav: Array<{ id: CoffeeSubView; code: string; label: string; meta: string }> = [
    {
      id: "lobby",
      code: "总览",
      label: "进店吧台",
      meta: "认知主线与口味速配",
    },
    {
      id: "beverages",
      code: "01",
      label: "饮品菜单",
      meta: `${bundle.beverages.length} 款分层图谱`,
    },
    {
      id: "beans-origins",
      code: "02",
      label: "豆种与风土",
      meta: `${bundle.origins.length} 产区 · ${bundle.beans.length} 豆`,
    },
    {
      id: "espresso-craft",
      code: "03",
      label: "冲煮吧台",
      meta: "手冲计时 · 意式 7 步",
    },
    {
      id: "brands",
      code: "04",
      label: "品牌与文化",
      meta: `${bundle.brands.length} 大中外厂牌`,
    },
  ];

  return (
    <div className="coffee-hall" data-testid="coffee-hall">
      <header className="coffee-topbar">
        <div className="coffee-topbar-left">
          <a
            href="/"
            className="coffee-hub-link"
            data-testid="coffee-back-hub-link"
            title="返回 Web Center 中枢"
          >
            ← 中枢
          </a>
          <span className="coffee-seal-badge" aria-hidden="true">
            咖
          </span>
          <button
            type="button"
            className="coffee-brand"
            style={{ textAlign: "left" }}
            onClick={() => onSubViewChange("lobby")}
            title="返回进店吧台总览"
          >
            <strong>咖典 · 精品咖啡馆</strong>
            <span className="coffee-badge">暖木吧台 · 从风土鲜豆到手中一杯</span>
          </button>
        </div>

        <div className="coffee-topbar-actions">
          <button type="button" className="coffee-lab-btn" onClick={props.onOpenSearch}>
            咖啡检索 <span className="coffee-kbd">⌘K</span>
          </button>
          <button type="button" className="coffee-lab-btn accent" onClick={props.onOpenPassport}>
            品饮手记 [{countsByHall.coffee}]
          </button>
          {props.onOpenCalibration && (
            <button type="button" className="coffee-lab-btn" onClick={props.onOpenCalibration}>
              配图校准
            </button>
          )}
        </div>
      </header>

      <nav className="coffee-volume-nav" aria-label="咖典精品咖啡馆导航">
        {nav.map((n) => (
          <button
            type="button"
            key={n.id}
            className={activeSubView === n.id ? "active" : ""}
            onClick={() => onSubViewChange(n.id)}
          >
            <span className="coffee-vol-code">{n.code}</span>
            <span className="coffee-vol-copy">
              <strong>{n.label}</strong>
              <small>{n.meta}</small>
            </span>
          </button>
        ))}
      </nav>

      <main className="coffee-container">
        {activeSubView === "lobby" && (
          <CoffeeCafeLobbyView
            bundle={bundle}
            onNavigateSubView={onSubViewChange}
            onOpenDrink={(id) => {
              props.onSelectDrink(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenBean={(id) => {
              props.onSelectBean(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenBrand={(id) => {
              props.onSelectBrand(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
        {activeSubView === "beans-origins" && (
          <CoffeeBeansAndOriginsView
            bundle={bundle}
            selectedOriginId={props.selectedOriginId}
            onSelectOrigin={props.onSelectOrigin}
            selectedBeanId={props.selectedBeanId}
            onSelectBean={props.onSelectBean}
            onOpenBeverages={() => onSubViewChange("beverages")}
            onOpenEspressoCraft={() => onSubViewChange("espresso-craft")}
          />
        )}
        {activeSubView === "beverages" && (
          <CoffeeBeverageCompendiumView
            bundle={bundle}
            selectedDrinkId={props.selectedDrinkId}
            onSelectDrink={props.onSelectDrink}
            onOpenEspressoCraft={() => onSubViewChange("espresso-craft")}
          />
        )}
        {activeSubView === "espresso-craft" && (
          <CoffeeEspressoAndEquipmentView
            bundle={bundle}
            selectedGearId={props.selectedGearId}
            onSelectGear={props.onSelectGear}
          />
        )}
        {activeSubView === "brands" && (
          <CoffeeBrandsAndSignaturesView
            bundle={bundle}
            selectedBrandId={props.selectedBrandId}
            onSelectBrand={props.onSelectBrand}
          />
        )}
      </main>
    </div>
  );
}
