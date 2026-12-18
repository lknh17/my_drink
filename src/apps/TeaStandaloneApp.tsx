import { useCallback, useEffect, useState } from "react";
import type { DrinkRouteTarget } from "../core/types";
import { GlobalSearchModal } from "../core/GlobalSearchModal";
import { DrinkPassportModal } from "../core/DrinkPassportModal";
import { PhotoCalibrationModal } from "../core/PhotoCalibrationModal";
import { teaCompendium } from "../halls/tea/content";
import { TeaHallShell } from "../halls/tea/ui/TeaHallShell";
import type { TeaCategoryId, TeaSubView } from "../halls/tea/types";

const VALID_TEA_SUBS = new Set<string>(["spectrum", "terroir", "monographs", "teaware", "chronicles"]);
const VALID_TEA_CATS = new Set<string>(["all", "green", "white", "yellow", "oolong", "black", "dark", "scented"]);

interface TeaRouteState {
  sub: TeaSubView;
  cat: TeaCategoryId | "all";
  mtn: string | null;
  tea: string | null;
  ware: string | null;
}

function parseTeaHash(hashStr: string): TeaRouteState {
  const params = new URLSearchParams(hashStr.replace(/^#/, ""));
  const subParam = params.get("sub");
  const catParam = params.get("cat");
  const mtnParam = params.get("mtn");
  const teaParam = params.get("tea");
  const wareParam = params.get("ware");

  let sub: TeaSubView = "spectrum";
  if (subParam && VALID_TEA_SUBS.has(subParam)) sub = subParam as TeaSubView;
  else if (teaParam) sub = "monographs";
  else if (mtnParam) sub = "terroir";
  else if (wareParam) sub = "teaware";

  const cat: TeaCategoryId | "all" =
    catParam && VALID_TEA_CATS.has(catParam) ? (catParam as TeaCategoryId | "all") : "all";

  return {
    sub,
    cat,
    mtn: mtnParam || null,
    tea: teaParam || null,
    ware: wareParam || null,
  };
}

export function TeaStandaloneApp() {
  const [route, setRoute] = useState<TeaRouteState>(() =>
    typeof window !== "undefined"
      ? parseTeaHash(window.location.hash)
      : { sub: "spectrum", cat: "all", mtn: null, tea: null, ware: null },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [calibrationOpen, setCalibrationOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setRoute(parseTeaHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hall = "tea";
    document.documentElement.dataset.wineWing = "";

    const params = new URLSearchParams();
    params.set("sub", route.sub);
    if (route.cat && route.cat !== "all") params.set("cat", route.cat);
    if (route.mtn) params.set("mtn", route.mtn);
    if (route.tea) params.set("tea", route.tea);
    if (route.ware) params.set("ware", route.ware);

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
      let nextSub: TeaSubView = target.sub ?? prev.sub;
      if (!target.sub) {
        if (target.tea) nextSub = "monographs";
        else if (target.mtn) nextSub = "terroir";
        else if (target.ware) nextSub = "teaware";
        else nextSub = "spectrum";
      }
      const nextCat: TeaCategoryId | "all" =
        target.cat && VALID_TEA_CATS.has(target.cat) ? (target.cat as TeaCategoryId | "all") : prev.cat;

      return {
        sub: nextSub,
        cat: nextCat,
        mtn: target.mtn ?? null,
        tea: target.tea ?? null,
        ware: target.ware ?? null,
      };
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="zw-app" data-hall="tea" data-sub={route.sub} data-testid="app">
      <TeaHallShell
        bundle={teaCompendium}
        activeSubView={route.sub}
        selectedCategory={route.cat}
        selectedMountainId={route.mtn}
        selectedTeaId={route.tea}
        selectedWareId={route.ware}
        onSubViewChange={(sub) => setRoute((prev) => ({ ...prev, sub }))}
        onSelectCategory={(cat) => setRoute((prev) => ({ ...prev, cat }))}
        onSelectMountain={(mtn) => setRoute((prev) => ({ ...prev, mtn }))}
        onSelectTea={(tea) =>
          setRoute((prev) => ({
            ...prev,
            tea,
            sub: tea ? "monographs" : prev.sub,
          }))
        }
        onSelectWare={(ware) => setRoute((prev) => ({ ...prev, ware }))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPassport={() => setPassportOpen(true)}
        onOpenCalibration={() => setCalibrationOpen(true)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="tea"
        teaBundle={teaCompendium}
      />

      <DrinkPassportModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
        scopedHall="tea"
        teaBundle={teaCompendium}
        onNavigate={handleNavigate}
      />

      <PhotoCalibrationModal
        open={calibrationOpen}
        onClose={() => setCalibrationOpen(false)}
        onNavigate={handleNavigate}
        scopedHall="tea"
      />
    </div>
  );
}
