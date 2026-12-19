import { useCallback, useEffect, useState } from "react";
import type { CoffeeSubView, DrinkRouteTarget } from "../core/types";
import { GlobalSearchModal } from "../core/GlobalSearchModal";
import { DrinkPassportModal } from "../core/DrinkPassportModal";
import { PhotoCalibrationModal } from "../core/PhotoCalibrationModal";
import { coffeeCompendium } from "../halls/coffee/content/index";
import { CoffeeHallShell } from "../halls/coffee/ui/CoffeeHallShell";

const VALID_COFFEE_SUBS = new Set<string>([
  "lobby",
  "beverages",
  "beans-origins",
  "espresso-craft",
  "brands",
]);

function normalizeCoffeeSub(raw: string | null): CoffeeSubView | null {
  if (!raw) return null;
  if (VALID_COFFEE_SUBS.has(raw)) return raw as CoffeeSubView;
  if (raw === "botany" || raw === "terroir" || raw === "monographs") return "beans-origins";
  if (raw === "brewing") return "beverages";
  if (raw === "equipment") return "espresso-craft";
  if (raw === "ecology") return "brands";
  return null;
}

interface CoffeeRouteState {
  csub: CoffeeSubView;
  origin: string | null;
  specimen: string | null;
  drink: string | null;
  gear: string | null;
  brand: string | null;
}

function parseCoffeeHash(hashStr: string): CoffeeRouteState {
  const params = new URLSearchParams(hashStr.replace(/^#/, ""));
  const csubParam = params.get("csub");
  const originParam = params.get("origin");
  const specimenParam = params.get("specimen");
  const drinkParam = params.get("drink");
  const gearParam = params.get("gear");
  const brandParam = params.get("brand");

  const normalized = normalizeCoffeeSub(csubParam);
  let csub: CoffeeSubView = normalized ?? "lobby";
  if (!normalized) {
    if (brandParam) csub = "brands";
    else if (gearParam) csub = "espresso-craft";
    else if (drinkParam) csub = "beverages";
    else if (specimenParam || originParam) csub = "beans-origins";
  }

  return {
    csub,
    origin: originParam || null,
    specimen: specimenParam || null,
    drink: drinkParam || null,
    gear: gearParam || null,
    brand: brandParam || null,
  };
}

export function CoffeeStandaloneApp() {
  const [route, setRoute] = useState<CoffeeRouteState>(() =>
    typeof window !== "undefined"
      ? parseCoffeeHash(window.location.hash)
      : { csub: "lobby", origin: null, specimen: null, drink: null, gear: null, brand: null },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [calibrationOpen, setCalibrationOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setRoute(parseCoffeeHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hall = "coffee";
    document.documentElement.dataset.wineWing = "";

    const params = new URLSearchParams();
    params.set("csub", route.csub);
    if (route.origin) params.set("origin", route.origin);
    if (route.specimen) params.set("specimen", route.specimen);
    if (route.drink) params.set("drink", route.drink);
    if (route.gear) params.set("gear", route.gear);
    if (route.brand) params.set("brand", route.brand);

    const nextHash = `#${params.toString()}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, [route]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        setCalibrationOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = useCallback((target: DrinkRouteTarget) => {
    setRoute((prev) => {
      let nextCoffeeSub = (target.csub ? normalizeCoffeeSub(target.csub) : null) ?? prev.csub;
      if (!target.csub) {
        if (target.brand) nextCoffeeSub = "brands";
        else if (target.gear) nextCoffeeSub = "espresso-craft";
        else if (target.drink) nextCoffeeSub = "beverages";
        else if (target.specimen || target.origin) nextCoffeeSub = "beans-origins";
      }
      return {
        csub: nextCoffeeSub,
        origin: target.origin ?? null,
        specimen: target.specimen ?? null,
        drink: target.drink ?? null,
        gear: target.gear ?? null,
        brand: target.brand ?? null,
      };
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="zw-app" data-hall="coffee" data-testid="app">
      <CoffeeHallShell
        bundle={coffeeCompendium}
        activeSubView={route.csub}
        selectedOriginId={route.origin}
        selectedBeanId={route.specimen}
        selectedDrinkId={route.drink}
        selectedGearId={route.gear}
        selectedBrandId={route.brand}
        onSubViewChange={(csub) => {
          setRoute((prev) => ({ ...prev, csub }));
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onSelectOrigin={(origin) =>
          setRoute((prev) => ({ ...prev, origin, csub: origin ? "beans-origins" : prev.csub }))
        }
        onSelectBean={(specimen) =>
          setRoute((prev) => ({ ...prev, specimen, csub: specimen ? "beans-origins" : prev.csub }))
        }
        onSelectDrink={(drink) =>
          setRoute((prev) => ({ ...prev, drink, csub: drink ? "beverages" : prev.csub }))
        }
        onSelectGear={(gear) =>
          setRoute((prev) => ({ ...prev, gear, csub: gear ? "espresso-craft" : prev.csub }))
        }
        onSelectBrand={(brand) =>
          setRoute((prev) => ({ ...prev, brand, csub: brand ? "brands" : prev.csub }))
        }
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPassport={() => setPassportOpen(true)}
        onOpenCalibration={() => setCalibrationOpen(true)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="coffee"
        coffeeBundle={coffeeCompendium}
      />

      <DrinkPassportModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
        scopedHall="coffee"
        coffeeBundle={coffeeCompendium}
        onNavigate={handleNavigate}
      />

      <PhotoCalibrationModal
        open={calibrationOpen}
        onClose={() => setCalibrationOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="coffee"
      />
    </div>
  );
}
