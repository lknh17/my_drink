import { useDrinkFootprints } from "../../../core/drinkFootprints";
import type { CoffeeSubView, DrinkDomainHallId } from "../../../core/types";
import type { CoffeeCompendiumBundle } from "../types";
import { CoffeeBeansAndOriginsView } from "./CoffeeBeansAndOriginsView";
import { CoffeeBeverageCompendiumView } from "./CoffeeBeverageCompendiumView";
import { CoffeeBrandsAndSignaturesView } from "./CoffeeBrandsAndSignaturesView";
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
      id: "beans-origins",
      code: "01",
      label: "豆种与核心产区",
      meta: `${bundle.origins.length} 产区 · ${bundle.beans.length} 代表豆`,
    },
    {
      id: "beverages",
      code: "02",
      label: "咖啡饮品全谱",
      meta: `${bundle.beverages.length} 款配方解剖`,
    },
    {
      id: "espresso-craft",
      code: "03",
      label: "意式制作与设备",
      meta: `7步 SOP · ${bundle.equipment.length} 器具`,
    },
    {
      id: "brands",
      code: "04",
      label: "品牌与特色款",
      meta: `${bundle.brands.length} 大全球/中国厂牌`,
    },
  ];

  return (
    <div className="coffee-hall" data-testid="coffee-hall">
      <header className="coffee-topbar">
        <div className="coffee-topbar-left">
          <a href="/" className="coffee-hub-link" data-testid="coffee-back-hub-link" title="返回 Web Center 中枢">
            ← HUB
          </a>
          <span className="coffee-serial-badge">LAB // 03</span>
          <div className="coffee-brand">
            <strong>咖典 · 精品咖啡志</strong>
            <span className="coffee-badge">NORDIC ROASTERY &amp; EXTRACTION LAB</span>
          </div>
        </div>

        <div className="coffee-topbar-actions">
          <button type="button" className="coffee-lab-btn" onClick={props.onOpenSearch}>
            FIND <span className="coffee-kbd">⌘K</span>
          </button>
          <button type="button" className="coffee-lab-btn accent" onClick={props.onOpenPassport}>
            CUPPING LOG [{countsByHall.coffee}]
          </button>
          {props.onOpenCalibration && (
            <button type="button" className="coffee-lab-btn" onClick={props.onOpenCalibration}>
              PHOTO AUDIT
            </button>
          )}
        </div>
      </header>

      <nav className="coffee-volume-nav" aria-label="咖典四卷导航">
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
