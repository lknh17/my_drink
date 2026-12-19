import { useCallback, useEffect, useState } from "react";
import type { CoffeeSubView, DrinkRouteTarget, HallId, WineWingId } from "./core/types";
import { GlobalSearchModal } from "./core/GlobalSearchModal";
import { DrinkPassportModal } from "./core/DrinkPassportModal";
import { PhotoCalibrationModal } from "./core/PhotoCalibrationModal";
import { DrinkGrandPortal } from "./portal/DrinkGrandPortal";
import { teaCompendium } from "./halls/tea/content";
import { TeaHallShell } from "./halls/tea/ui/TeaHallShell";
import type { TeaCategoryId, TeaSubView } from "./halls/tea/types";
import { wineCompendium } from "./halls/wine/content/index";
import type { BaijiuAromaId, BeerStyleCategoryId } from "./halls/wine/types";
import { WineHallShell } from "./halls/wine/ui/WineHallShell";
import { coffeeCompendium } from "./halls/coffee/content/index";
import { CoffeeHallShell } from "./halls/coffee/ui/CoffeeHallShell";

const VALID_HALLS = new Set<string>(["portal", "tea", "wine", "coffee"]);
const VALID_TEA_SUBS = new Set<string>([
  "spectrum",
  "terroir",
  "monographs",
  "teaware",
  "chronicles",
]);
const VALID_TEA_CATS = new Set<string>([
  "all",
  "green",
  "white",
  "yellow",
  "oolong",
  "black",
  "dark",
  "scented",
]);
const VALID_WINE_WINGS = new Set<string>([
  "atrium",
  "baijiu",
  "beer",
  "grape",
  "spirits",
  "cocktails",
]);
const VALID_BAIJIU_AROMAS = new Set<string>([
  "all",
  "jiangxiang",
  "nongxiang",
  "qingxiang",
  "mixiang",
  "fengxiang",
  "jianxiang",
  "dongxiang",
  "zhimaxiang",
  "texiang",
  "fuyuxiang",
  "laobaigan",
  "chiweixiang",
]);
const VALID_BEER_STYLES = new Set<string>([
  "all",
  "crisp-lager",
  "wheat-wit",
  "hoppy-ipa",
  "belgian-abbey",
  "malty-bock-amber",
  "dark-stout-porter",
  "wild-sour-fruit",
  "chinese-terroir-craft",
]);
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

interface RouteState {
  hall: HallId;
  sub: TeaSubView;
  cat: TeaCategoryId | "all";
  mtn: string | null;
  tea: string | null;
  ware: string | null;
  wing: WineWingId;
  wsub: string | null;
  wsec: string | null;
  aroma: BaijiuAromaId | "all";
  bstyle: BeerStyleCategoryId | "all";
  zone: string | null;
  specimen: string | null;
  csub: CoffeeSubView;
  origin: string | null;
  drink: string | null;
  gear: string | null;
  brand: string | null;
}

function parseHashToRouteState(hashStr: string): RouteState {
  const raw = hashStr.replace(/^#/, "");
  const params = new URLSearchParams(raw);

  const hallParam = params.get("hall");
  const subParam = params.get("sub");
  const catParam = params.get("cat");
  const mtnParam = params.get("mtn");
  const teaParam = params.get("tea");
  const wareParam = params.get("ware");
  const wingParam = params.get("wing");
  const wsubParam = params.get("wsub");
  const wsecParam = params.get("wsec");
  const aromaParam = params.get("aroma");
  const bstyleParam = params.get("bstyle");
  const zoneParam = params.get("zone");
  const specimenParam = params.get("specimen");
  const csubParam = params.get("csub");
  const originParam = params.get("origin");
  const drinkParam = params.get("drink");
  const gearParam = params.get("gear");
  const brandParam = params.get("brand");

  let hall: HallId = "portal";
  if (hallParam && VALID_HALLS.has(hallParam)) {
    hall = hallParam as HallId;
  } else if (subParam || catParam || mtnParam || teaParam || wareParam) {
    hall = "tea";
  }

  let sub: TeaSubView = "spectrum";
  if (subParam && VALID_TEA_SUBS.has(subParam)) {
    sub = subParam as TeaSubView;
  } else if (teaParam) {
    sub = "monographs";
  } else if (mtnParam) {
    sub = "terroir";
  } else if (wareParam) {
    sub = "teaware";
  }

  const cat: TeaCategoryId | "all" =
    catParam && VALID_TEA_CATS.has(catParam) ? (catParam as TeaCategoryId | "all") : "all";
  const wing: WineWingId =
    wingParam && VALID_WINE_WINGS.has(wingParam) ? (wingParam as WineWingId) : "atrium";
  const aroma: BaijiuAromaId | "all" =
    aromaParam && VALID_BAIJIU_AROMAS.has(aromaParam)
      ? (aromaParam as BaijiuAromaId | "all")
      : "all";
  const bstyle: BeerStyleCategoryId | "all" =
    bstyleParam && VALID_BEER_STYLES.has(bstyleParam)
      ? (bstyleParam as BeerStyleCategoryId | "all")
      : "all";
  const normalizedCsub = normalizeCoffeeSub(csubParam);
  let csub: CoffeeSubView = normalizedCsub ?? "lobby";
  if (!normalizedCsub) {
    if (brandParam) csub = "brands";
    else if (gearParam) csub = "espresso-craft";
    else if (drinkParam) csub = "beverages";
    else if (specimenParam || originParam) csub = "beans-origins";
  }

  return {
    hall,
    sub,
    cat,
    mtn: mtnParam || null,
    tea: teaParam || null,
    ware: wareParam || null,
    wing,
    wsub: wsubParam || null,
    wsec: wsecParam || null,
    aroma,
    bstyle,
    zone: zoneParam || null,
    specimen: specimenParam || null,
    csub,
    origin: originParam || null,
    drink: drinkParam || null,
    gear: gearParam || null,
    brand: brandParam || null,
  };
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== "undefined"
      ? parseHashToRouteState(window.location.hash)
      : {
          hall: "portal",
          sub: "spectrum",
          cat: "all",
          mtn: null,
          tea: null,
          ware: null,
          wing: "atrium",
          wsub: null,
          wsec: null,
          aroma: "all",
          bstyle: "all",
          zone: null,
          specimen: null,
          csub: "lobby",
          origin: null,
          drink: null,
          gear: null,
          brand: null,
        },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [calibrationOpen, setCalibrationOpen] = useState(false);

  // Listen to browser back/forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRouteState(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Sync [data-hall] onto root <html> and serialize state back into URL hash
  useEffect(() => {
    document.documentElement.dataset.hall = route.hall;
    document.documentElement.dataset.wineWing = route.hall === "wine" ? route.wing : "";

    const params = new URLSearchParams();
    params.set("hall", route.hall);

    if (route.hall === "tea") {
      params.set("sub", route.sub);
      if (route.cat && route.cat !== "all") {
        params.set("cat", route.cat);
      }
      if (route.mtn) {
        params.set("mtn", route.mtn);
      }
      if (route.tea) {
        params.set("tea", route.tea);
      }
      if (route.ware) {
        params.set("ware", route.ware);
      }
    } else if (route.hall === "wine") {
      params.set("wing", route.wing);
      if (route.wsub) params.set("wsub", route.wsub);
      if (route.wsec) params.set("wsec", route.wsec);
      if (route.aroma !== "all") params.set("aroma", route.aroma);
      if (route.bstyle !== "all") params.set("bstyle", route.bstyle);
      if (route.zone) params.set("zone", route.zone);
      if (route.specimen) params.set("specimen", route.specimen);
    } else if (route.hall === "coffee") {
      params.set("csub", route.csub);
      if (route.origin) params.set("origin", route.origin);
      if (route.specimen) params.set("specimen", route.specimen);
      if (route.drink) params.set("drink", route.drink);
      if (route.gear) params.set("gear", route.gear);
      if (route.brand) params.set("brand", route.brand);
    }

    const nextHash = `#${params.toString()}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, [route]);

  // Global Cmd+K / Ctrl+K shortcut for cross-hall search palette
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
      const nextHall = target.hall;
      const nextWing = nextHall === "wine" ? target.wing ?? prev.wing : prev.wing;
      let nextSub: TeaSubView = target.sub ?? prev.sub;
      if (nextHall === "tea" && !target.sub) {
        if (target.tea) nextSub = "monographs";
        else if (target.mtn) nextSub = "terroir";
        else if (target.ware) nextSub = "teaware";
        else nextSub = "spectrum";
      }

      const nextCat: TeaCategoryId | "all" =
        target.cat && VALID_TEA_CATS.has(target.cat)
          ? (target.cat as TeaCategoryId | "all")
          : nextHall === "tea" && !target.sub && !target.tea
            ? "all"
            : prev.cat;
      let nextCoffeeSub = (target.csub ? normalizeCoffeeSub(target.csub) : null) ?? prev.csub;
      if (nextHall === "coffee" && !target.csub) {
        if (target.brand) nextCoffeeSub = "brands";
        else if (target.gear) nextCoffeeSub = "espresso-craft";
        else if (target.drink) nextCoffeeSub = "beverages";
        else if (target.specimen || target.origin) nextCoffeeSub = "beans-origins";
        else nextCoffeeSub = "lobby";
      }

      return {
        hall: nextHall,
        sub: nextSub,
        cat: nextCat,
        mtn: target.mtn ?? null,
        tea: target.tea ?? null,
        ware: target.ware ?? null,
        wing: nextWing,
        wsub:
          nextHall === "wine"
            ? target.wsub ??
              (target.specimen
                ? nextWing === "baijiu"
                  ? "monographs"
                  : nextWing === "beer"
                    ? "taplist"
                    : nextWing === "grape"
                      ? "monographs"
                      : nextWing === "spirits"
                        ? "monographs"
                        : nextWing === "cocktails"
                          ? "menu"
                          : null
                : null)
            : prev.wsub,
        wsec: nextHall === "wine" ? (target.wsec ?? null) : prev.wsec,
        aroma:
          nextHall === "wine" && target.aroma && VALID_BAIJIU_AROMAS.has(target.aroma)
            ? (target.aroma as BaijiuAromaId | "all")
            : nextHall === "wine"
              ? prev.aroma
              : prev.aroma,
        bstyle:
          nextHall === "wine" && target.bstyle && VALID_BEER_STYLES.has(target.bstyle)
            ? (target.bstyle as BeerStyleCategoryId | "all")
            : prev.bstyle,
        zone: nextHall === "wine" ? target.zone ?? target.varietal ?? null : prev.zone,
        specimen: target.specimen ?? null,
        csub: nextCoffeeSub,
        origin: nextHall === "coffee" ? target.origin ?? null : prev.origin,
        drink: nextHall === "coffee" ? target.drink ?? null : prev.drink,
        gear: nextHall === "coffee" ? target.gear ?? null : prev.gear,
        brand: nextHall === "coffee" ? target.brand ?? null : prev.brand,
      };
    });
    if (!(target.hall === "wine" && target.wsub === "vessels" && target.specimen)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleNavigateHall = useCallback((hall: HallId) => {
    setRoute((prev) => ({
      ...prev,
      hall,
      specimen: hall === "wine" || hall === "coffee" ? prev.specimen : null,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      className="zw-app"
      data-hall={route.hall}
      data-sub={route.hall === "tea" ? route.sub : undefined}
      data-wine-wing={route.hall === "wine" ? route.wing : undefined}
      data-testid="app"
    >
      {route.hall === "portal" && (
        <DrinkGrandPortal
          teaBundle={teaCompendium}
          wineBundle={wineCompendium}
          coffeeBundle={coffeeCompendium}
          onEnterHall={(hall) => handleNavigateHall(hall)}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenPassport={() => setPassportOpen(true)}
          onOpenCalibration={() => setCalibrationOpen(true)}
        />
      )}

      {route.hall === "tea" && (
        <TeaHallShell
          bundle={teaCompendium}
          activeSubView={route.sub}
          selectedCategory={route.cat}
          selectedMountainId={route.mtn}
          selectedTeaId={route.tea}
          selectedWareId={route.ware}
          onSubViewChange={(sub) =>
            setRoute((prev) => ({ ...prev, sub }))
          }
          onSelectCategory={(cat) =>
            setRoute((prev) => ({ ...prev, cat }))
          }
          onSelectMountain={(mtn) =>
            setRoute((prev) => ({ ...prev, mtn }))
          }
          onSelectTea={(tea) =>
            setRoute((prev) => ({
              ...prev,
              tea,
              sub: tea ? "monographs" : prev.sub,
            }))
          }
          onSelectWare={(ware) =>
            setRoute((prev) => ({ ...prev, ware }))
          }
          onNavigateHall={handleNavigateHall}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenPassport={() => setPassportOpen(true)}
          onOpenCalibration={() => setCalibrationOpen(true)}
        />
      )}

      {route.hall === "wine" && (
        <WineHallShell
          bundle={wineCompendium}
          activeWing={route.wing}
          activeSubView={route.wsub}
          activeSectionId={route.wsec}
          selectedAroma={route.aroma}
          selectedBeerStyle={route.bstyle}
          selectedZoneId={route.zone}
          selectedSpecimenId={route.specimen}
          onWingChange={(wing, wsub = null, wsec = null) =>
            setRoute((prev) => ({ ...prev, wing, wsub, wsec, zone: null, specimen: null }))
          }
          onSubViewChange={(wsub, wsec = null) => {
            const leavesSpecimenView = Boolean(
              wsub &&
                [
                  "guide",
                  "aromas",
                  "terroir",
                  "craft",
                  "vessels",
                  "styles",
                  "lab",
                  "varietals",
                  "sommelier",
                  "genealogy",
                  "whisky-cask",
                  "distill-ritual",
                  "formulas",
                  "matrix",
                ].includes(wsub),
            );
            const isZoneSubView = Boolean(
              wsub && ["terroir", "varietals", "whisky-cask"].includes(wsub),
            );
            const sameSubView = route.wsub === wsub;
            setRoute((prev) => ({
              ...prev,
              wsub,
              wsec: wsec ?? null,
              zone: isZoneSubView && prev.wsub === wsub ? prev.zone : null,
              specimen:
                leavesSpecimenView || (prev.wsub === "vessels" && wsub !== "vessels")
                  ? null
                  : prev.specimen,
            }));
            if (sameSubView && leavesSpecimenView) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          onSectionChange={(wsec) => setRoute((prev) => ({ ...prev, wsec }))}
          onSelectAroma={(aroma) => setRoute((prev) => ({ ...prev, aroma }))}
          onSelectBeerStyle={(bstyle) => setRoute((prev) => ({ ...prev, bstyle }))}
          onSelectZone={(zone) => setRoute((prev) => ({ ...prev, zone }))}
          onSelectSpecimen={(specimen, wing) =>
            setRoute((prev) => {
              const targetWing = wing ?? prev.wing;
              return {
                ...prev,
                specimen,
                wing: targetWing,
                wsub:
                  specimen && targetWing === "baijiu"
                    ? "monographs"
                    : specimen && targetWing === "beer"
                      ? "taplist"
                      : specimen && targetWing === "grape"
                        ? "monographs"
                        : specimen && targetWing === "spirits"
                          ? "monographs"
                          : specimen && targetWing === "cocktails"
                            ? "menu"
                            : prev.wsub,
                wsec: specimen || targetWing !== prev.wing ? null : prev.wsec,
                zone: specimen || targetWing !== prev.wing ? null : prev.zone,
              };
            })
          }
          onNavigateHall={handleNavigateHall}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenPassport={() => setPassportOpen(true)}
          onOpenCalibration={() => setCalibrationOpen(true)}
        />
      )}

      {route.hall === "coffee" && (
        <CoffeeHallShell
          bundle={coffeeCompendium}
          activeSubView={route.csub}
          selectedOriginId={route.origin}
          selectedBeanId={route.specimen}
          selectedDrinkId={route.drink}
          selectedGearId={route.gear}
          selectedBrandId={route.brand}
          onSubViewChange={(csub) => {
            setRoute((prev) => ({
              ...prev,
              csub,
            }));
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
          onNavigateHall={handleNavigateHall}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenPassport={() => setPassportOpen(true)}
          onOpenCalibration={() => setCalibrationOpen(true)}
        />
      )}

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        teaBundle={teaCompendium}
        wineBundle={wineCompendium}
        coffeeBundle={coffeeCompendium}
      />

      <DrinkPassportModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
        teaBundle={teaCompendium}
        wineBundle={wineCompendium}
        coffeeBundle={coffeeCompendium}
        onNavigate={handleNavigate}
      />

      <PhotoCalibrationModal
        open={calibrationOpen}
        onClose={() => setCalibrationOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
