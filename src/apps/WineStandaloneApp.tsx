import { useCallback, useEffect, useState } from "react";
import type { DrinkRouteTarget, WineWingId } from "../core/types";
import { GlobalSearchModal } from "../core/GlobalSearchModal";
import { DrinkPassportModal } from "../core/DrinkPassportModal";
import { PhotoCalibrationModal } from "../core/PhotoCalibrationModal";
import { wineCompendium } from "../halls/wine/content/index";
import type { BaijiuAromaId, BeerStyleCategoryId } from "../halls/wine/types";
import { WineHallShell } from "../halls/wine/ui/WineHallShell";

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

interface WineRouteState {
  wing: WineWingId;
  wsub: string | null;
  wsec: string | null;
  aroma: BaijiuAromaId | "all";
  bstyle: BeerStyleCategoryId | "all";
  zone: string | null;
  specimen: string | null;
}

function parseWineHash(hashStr: string): WineRouteState {
  const params = new URLSearchParams(hashStr.replace(/^#/, ""));
  const wingParam = params.get("wing");
  const wsubParam = params.get("wsub");
  const wsecParam = params.get("wsec");
  const aromaParam = params.get("aroma");
  const bstyleParam = params.get("bstyle");
  const zoneParam = params.get("zone");
  const specimenParam = params.get("specimen");

  const wing: WineWingId =
    wingParam && VALID_WINE_WINGS.has(wingParam) ? (wingParam as WineWingId) : "atrium";
  const aroma: BaijiuAromaId | "all" =
    aromaParam && VALID_BAIJIU_AROMAS.has(aromaParam) ? (aromaParam as BaijiuAromaId | "all") : "all";
  const bstyle: BeerStyleCategoryId | "all" =
    bstyleParam && VALID_BEER_STYLES.has(bstyleParam) ? (bstyleParam as BeerStyleCategoryId | "all") : "all";

  return {
    wing,
    wsub: wsubParam || null,
    wsec: wsecParam || null,
    aroma,
    bstyle,
    zone: zoneParam || null,
    specimen: specimenParam || null,
  };
}

export function WineStandaloneApp() {
  const [route, setRoute] = useState<WineRouteState>(() =>
    typeof window !== "undefined"
      ? parseWineHash(window.location.hash)
      : {
          wing: "atrium",
          wsub: null,
          wsec: null,
          aroma: "all",
          bstyle: "all",
          zone: null,
          specimen: null,
        },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [calibrationOpen, setCalibrationOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setRoute(parseWineHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hall = "wine";
    document.documentElement.dataset.wineWing = route.wing;

    const params = new URLSearchParams();
    params.set("wing", route.wing);
    if (route.wsub) params.set("wsub", route.wsub);
    if (route.wsec) params.set("wsec", route.wsec);
    if (route.aroma !== "all") params.set("aroma", route.aroma);
    if (route.bstyle !== "all") params.set("bstyle", route.bstyle);
    if (route.zone) params.set("zone", route.zone);
    if (route.specimen) params.set("specimen", route.specimen);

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
      const nextWing = target.wing ?? prev.wing;
      return {
        wing: nextWing,
        wsub:
          target.wsub ??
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
            : null),
        wsec: target.wsec ?? null,
        aroma:
          target.aroma && VALID_BAIJIU_AROMAS.has(target.aroma)
            ? (target.aroma as BaijiuAromaId | "all")
            : prev.aroma,
        bstyle:
          target.bstyle && VALID_BEER_STYLES.has(target.bstyle)
            ? (target.bstyle as BeerStyleCategoryId | "all")
            : prev.bstyle,
        zone: target.zone ?? target.varietal ?? null,
        specimen: target.specimen ?? null,
      };
    });
    if (!(target.wsub === "vessels" && target.specimen)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="zw-app" data-hall="wine" data-wine-wing={route.wing} data-testid="app">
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
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPassport={() => setPassportOpen(true)}
        onOpenCalibration={() => setCalibrationOpen(true)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="wine"
        wineBundle={wineCompendium}
      />

      <DrinkPassportModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
        scopedHall="wine"
        wineBundle={wineCompendium}
        onNavigate={handleNavigate}
      />

      <PhotoCalibrationModal
        open={calibrationOpen}
        onClose={() => setCalibrationOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="wine"
      />
    </div>
  );
}
