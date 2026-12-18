import { useEffect, useMemo, useState } from "react";
import {
  HALL_META,
  type DrinkDomainHallId,
  type DrinkRouteTarget,
  type GlobalSearchItem,
} from "./types";
import {
  baijiuMonographToFootprint,
  beerMonographToFootprint,
  cocktailToFootprint,
  coffeeBeanToFootprint,
  coffeeBeverageToFootprint,
  coffeeBrandToFootprint,
  grapeWineToFootprint,
  huangjiuToFootprint,
  teaMonographToFootprint,
  useDrinkFootprints,
  worldSpiritToFootprint,
} from "./drinkFootprints";
import {
  TEA_CATEGORY_SHORT_META,
  TEA_WARE_CATEGORY_LABELS,
  type TeaCompendiumBundle,
} from "../halls/tea/types";
import type { WineCompendiumBundle } from "../halls/wine/types";
import type { CoffeeCompendiumBundle } from "../halls/coffee/types";

export interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (target: DrinkRouteTarget) => void;
  scopedHall?: DrinkDomainHallId;
  teaBundle?: TeaCompendiumBundle;
  wineBundle?: WineCompendiumBundle;
  coffeeBundle?: CoffeeCompendiumBundle;
  extraItems?: GlobalSearchItem[];
}

type SearchScopeFilter =
  | "all"
  | "tea-monograph"
  | "tea-mountain"
  | "tea-ware"
  | "wine"
  | "wine-baijiu"
  | "wine-beer"
  | "wine-huangjiu"
  | "wine-grape"
  | "wine-spirits"
  | "wine-cocktails"
  | "coffee"
  | "coffee-bean"
  | "coffee-origin"
  | "coffee-drink"
  | "coffee-equipment"
  | "coffee-brand";

const HOT_TERMS_BY_HALL: Record<DrinkDomainHallId | "all", string[]> = {
  all: ["西湖龙井", "肉桂", "凤凰单丛", "白毫银针", "酱香", "勃艮第", "艾雷岛", "瑰夏", "澳白"],
  tea: ["西湖龙井", "肉桂", "凤凰单丛", "白毫银针", "普洱", "祁门红茶", "武夷山", "紫砂", "建盏"],
  wine: ["酱香", "茅台", "五粮液", "IPA", "世涛", "花雕", "勃艮第", "艾雷岛", "尼格罗尼"],
  coffee: ["瑰夏", "耶加雪菲", "云南", "澳白", "Dirty", "生椰", "双锅炉", "蓝瓶", "星巴克"],
};

const HEADER_COPY: Record<
  DrinkDomainHallId | "all",
  { seal: string; kicker: string; title: string; placeholder: string; aria: string }
> = {
  all: {
    seal: "检索",
    kicker: "COMPENDIUM PALETTE · 全录秒级检索 (⌘K)",
    title: "检索风物档案、产区风土、品饮配方与器具图谱",
    placeholder: "输入名称、产区、品种、风味或器具关键词…",
    aria: "全局检索台",
  },
  tea: {
    seal: "茗检",
    kicker: "MINGDIAN ARCHIVE PALETTE · 中华茶志检索台 (⌘K)",
    title: "检索传世名茶、核心茶山与经典茶器图谱",
    placeholder: "输入茶名、山头村寨、树种、汤色或茶器（如：龙井、牛栏坑、蜜兰香、建盏…）",
    aria: "茗典 · 中华茶志检索台",
  },
  wine: {
    seal: "酒录",
    kicker: "XUNDIAN CELLAR PALETTE · 暗窖酒典检索台 (⌘K)",
    title: "检索白酒十二香型、精酿啤酒、黄酒、葡萄酒、世界烈酒与鸡尾酒",
    placeholder: "输入酒名、香型、产区、葡萄品种、桶型或调酒配方（如：酱香、艾雷岛、勃艮第、尼格罗尼…）",
    aria: "醺典 · 中外酒志检索台",
  },
  coffee: {
    seal: "FIND",
    kicker: "KADIAN LAB // 03 · 精品咖啡志检索终端 (⌘K)",
    title: "检索咖啡豆种、全球与中国产区、饮品配方、意式设备与品牌厂牌",
    placeholder: "输入豆种、产区、处理法、饮品、设备或品牌（如：瑰夏、保山、澳白、Dirty、蓝瓶…）",
    aria: "咖典 · 精品咖啡志检索台",
  },
};

export function GlobalSearchModal({
  open,
  onClose,
  onNavigate,
  scopedHall,
  teaBundle,
  wineBundle,
  coffeeBundle,
  extraItems = [],
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScopeFilter>("all");
  const [focusIdx, setFocusIdx] = useState(0);

  const { isTasted, toggleTasted } = useDrinkFootprints();

  const includeTea = (!scopedHall || scopedHall === "tea") && Boolean(teaBundle);
  const includeWine = (!scopedHall || scopedHall === "wine") && Boolean(wineBundle);
  const includeCoffee = (!scopedHall || scopedHall === "coffee") && Boolean(coffeeBundle);

  const searchIndex = useMemo<GlobalSearchItem[]>(() => {
    const items: GlobalSearchItem[] = [];

    if (includeTea && teaBundle) {
      for (const tea of teaBundle.monographs) {
        const catMeta = TEA_CATEGORY_SHORT_META[tea.category];
        items.push({
          id: `tea-${tea.id}`,
          kind: "tea-monograph",
          hall: "tea",
          title: tea.title,
          subtitle: `${tea.provinceLabel} · ${tea.originCore} · ${tea.cultivar} · 香气：${tea.aromaNotes.join(" / ")}`,
          badge: `${catMeta?.shortLabel ?? tea.category} · ${tea.subStyle}`,
          accentHex: tea.liquorColorHex,
          province: tea.province,
          keywords: [
            tea.title,
            tea.id,
            tea.subStyle,
            tea.provinceLabel,
            tea.originCore,
            tea.cultivar,
            tea.tagline,
            tea.liquorColorLabel,
            ...tea.aromaNotes,
            ...tea.famousSpots.map((s) => s.name),
          ],
          photoUrl: tea.photoUrl,
          target: { hall: "tea", sub: "monographs", cat: tea.category, tea: tea.id },
          footprintRecord: teaMonographToFootprint(tea),
        });
      }

      for (const mtn of teaBundle.mountains) {
        items.push({
          id: `mtn-${mtn.id}`,
          kind: "tea-mountain",
          hall: "tea",
          title: mtn.name,
          subtitle: `${mtn.provinceLabel} · 海拔 ${mtn.elevation} · 核心村寨：${mtn.coreVillagesOrPeaks.join("、")}`,
          badge: "名山风土沙盘",
          accentHex: "#2D665C",
          province: mtn.province,
          keywords: [
            mtn.name,
            mtn.id,
            mtn.provinceLabel,
            mtn.landformAndSoil,
            mtn.microClimate,
            mtn.terroirNote,
            ...mtn.coreVillagesOrPeaks,
          ],
          photoUrl: mtn.photoUrl,
          target: { hall: "tea", sub: "terroir", mtn: mtn.id },
        });
      }

      for (const ware of teaBundle.teaware) {
        items.push({
          id: `ware-${ware.id}`,
          kind: "tea-ware",
          hall: "tea",
          title: ware.name,
          subtitle: `${ware.origin} · ${ware.materialAndPorosity} · ${ware.pairingReason}`,
          badge: `茶器 · ${TEA_WARE_CATEGORY_LABELS[ware.category]}`,
          accentHex: "#9A5B25",
          keywords: [
            ware.name,
            ware.id,
            ware.origin,
            ware.materialAndPorosity,
            ware.craftHighlight,
            ware.pairingReason,
            TEA_WARE_CATEGORY_LABELS[ware.category],
          ],
          photoUrl: ware.photoUrl,
          target: { hall: "tea", sub: "teaware", ware: ware.id },
        });
      }
    }

    if (includeWine && wineBundle) {
      for (const w of wineBundle.baijiuMonographs) {
        items.push({
          id: `baijiu-${w.id}`,
          kind: "baijiu-monograph",
          hall: "wine",
          title: w.title,
          subtitle: `${w.provinceLabel} · ${w.originCore} · ${w.abvOptions} · ${w.noseNotes.join(" / ")}`,
          badge: `国酿 · ${w.subSchool}`,
          accentHex: w.liquorHueHex,
          province: w.province,
          keywords: [
            w.id,
            w.title,
            w.subSchool,
            w.originCore,
            w.grainFormula,
            w.quCraft,
            w.tagline,
            ...w.noseNotes,
            ...w.keyCompounds,
          ],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "baijiu", wsub: "monographs", aroma: w.aroma, specimen: w.id },
          footprintRecord: baijiuMonographToFootprint(w),
        });
      }
      for (const z of wineBundle.baijiuZones) {
        items.push({
          id: `baijiu-zone-${z.id}`,
          kind: "baijiu-terroir",
          hall: "wine",
          title: z.name,
          subtitle: `${z.provinceLabel} · ${z.riverOrSpring} · ${z.coreTownsOrDistilleries.join(" / ")}`,
          badge: "国酿 · 黄金产区",
          accentHex: "#D9463E",
          province: z.province,
          keywords: [
            z.id,
            z.name,
            z.riverOrSpring,
            z.geologyAndMicrobes,
            z.climateFeature,
            ...z.coreTownsOrDistilleries,
          ],
          photoUrl: z.photoUrl,
          target: { hall: "wine", wing: "baijiu", wsub: "terroir", zone: z.id },
        });
      }
      for (const v of wineBundle.baijiuVessels) {
        items.push({
          id: `baijiu-vessel-${v.id}`,
          kind: "baijiu-vessel",
          hall: "wine",
          title: v.name,
          subtitle: `${v.era} · ${v.material} · ${v.physicalAndSensoryNote}`,
          badge: "国酿 · 器礼",
          accentHex: "#DFB15B",
          keywords: [v.id, v.name, v.era, v.material, v.craftHighlight, v.description],
          photoUrl: v.photoUrl,
          target: { hall: "wine", wing: "baijiu", wsub: "vessels", specimen: v.id },
        });
      }
      for (const w of wineBundle.beerMonographs) {
        items.push({
          id: `beer-${w.id}`,
          kind: "beer-monograph",
          hall: "wine",
          title: w.title,
          subtitle: `${w.brewery} · ${w.countryOrRegion} · ${w.abv} · ${w.ibu} IBU`,
          badge: `麦律 · ${w.tapNumber}`,
          accentHex: w.srmColorHex,
          province: w.province,
          keywords: [w.id, w.title, w.brewery, w.countryOrRegion, w.bjcpStyleLabel, w.tagline, ...w.aromaTags],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "beer", wsub: "taplist", bstyle: w.styleCategory, specimen: w.id },
          footprintRecord: beerMonographToFootprint(w),
        });
      }
      for (const w of wineBundle.huangjiuSpecimens) {
        items.push({
          id: `huangjiu-${w.id}`,
          kind: "huangjiu-specimen",
          hall: "wine",
          title: w.title,
          subtitle: `${w.originLabel} · ${w.sugarLabel} · ${w.abv}`,
          badge: "古越 · 黄酒米酒",
          accentHex: w.liquorColorHex,
          province: w.province,
          keywords: [w.id, w.title, w.originLabel, w.riceAndWater, w.quAndStarter, w.tagline],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "huangjiu", specimen: w.id },
          footprintRecord: huangjiuToFootprint(w),
        });
      }
      for (const w of wineBundle.grapeSpecimens) {
        items.push({
          id: `grape-${w.id}`,
          kind: "grape-specimen",
          hall: "wine",
          title: w.title,
          subtitle: `${w.country} · ${w.originAppellation} · ${w.grapeVarietals}`,
          badge: "风土 · 葡萄酒",
          accentHex: w.liquorColorHex,
          province: w.province,
          keywords: [w.id, w.title, w.country, w.originAppellation, w.grapeVarietals, w.tagline, ...w.aromaNotes],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "grape", wsub: "monographs", specimen: w.id },
          footprintRecord: grapeWineToFootprint(w),
        });
      }
      for (const r of wineBundle.grapeRegions ?? []) {
        items.push({
          id: `grape-region-${r.id}`,
          kind: "grape-region",
          hall: "wine",
          title: r.name,
          subtitle: `${r.country} · ${r.classificationSystem} · ${r.climateAndSoil}`,
          badge: "风土 · 产区分级",
          accentHex: "#C93B55",
          province: r.province,
          keywords: [r.id, r.name, r.country, r.classificationSystem, r.terroirSummary, ...r.signatureVarietals],
          photoUrl: r.photoUrl,
          target: { hall: "wine", wing: "grape", wsub: "terroir" },
        });
      }
      for (const v of wineBundle.grapeVarietals ?? []) {
        items.push({
          id: `grape-varietal-${v.id}`,
          kind: "grape-varietal",
          hall: "wine",
          title: v.name,
          subtitle: `${v.englishName} · ${v.originClassic} · ${v.signatureAromas.join(" / ")}`,
          badge: "风土 · 品种谱",
          accentHex: v.colorHex,
          keywords: [v.id, v.name, v.englishName, v.originClassic, v.summary, ...v.signatureAromas],
          target: { hall: "wine", wing: "grape", wsub: "varietals", varietal: v.id },
        });
      }
      for (const w of wineBundle.spiritSpecimens) {
        items.push({
          id: `spirit-${w.id}`,
          kind: "spirit-specimen",
          hall: "wine",
          title: w.title,
          subtitle: `${w.originRegion} · ${w.category} · ${w.abv}`,
          badge: "橡木 · 世界烈酒",
          accentHex: w.liquorColorHex,
          keywords: [
            w.id,
            w.title,
            w.originRegion,
            w.baseMaterial,
            w.stillType,
            w.caskAndAging,
            w.tagline,
            ...w.nosesAndPalate,
          ],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "spirits", wsub: "monographs", specimen: w.id },
          footprintRecord: worldSpiritToFootprint(w),
        });
      }
      for (const r of wineBundle.whiskyRegions ?? []) {
        items.push({
          id: `whisky-region-${r.id}`,
          kind: "spirit-cask",
          hall: "wine",
          title: r.name,
          subtitle: `${r.country} · ${r.styleSignature} · ${r.peatProfile}`,
          badge: "橡木 · 威士忌产区",
          accentHex: "#E3A042",
          keywords: [r.id, r.name, r.country, r.styleSignature, r.peatProfile, ...r.signatureDistilleries],
          target: { hall: "wine", wing: "spirits", wsub: "whisky-cask" },
        });
      }
      for (const c of wineBundle.spiritCaskTypes ?? []) {
        items.push({
          id: `spirit-cask-${c.id}`,
          kind: "spirit-cask",
          hall: "wine",
          title: c.name,
          subtitle: `${c.woodSpecies} · ${c.previousLiquid} · ${c.signatureFlavors.join(" / ")}`,
          badge: "橡木 · 桶陈实验室",
          accentHex: c.colorTintHex,
          keywords: [c.id, c.name, c.englishName, c.woodSpecies, c.previousLiquid, ...c.signatureFlavors],
          target: { hall: "wine", wing: "spirits", wsub: "whisky-cask" },
        });
      }
      for (const w of wineBundle.cocktailSpecimens) {
        items.push({
          id: `cocktail-${w.id}`,
          kind: "cocktail-specimen",
          hall: "wine",
          title: w.title,
          subtitle: `${w.englishTitle} · ${w.method} · ${w.abvEstimate}`,
          badge: "微醺 · 鸡尾酒",
          accentHex: w.liquorColorHex,
          keywords: [
            w.id,
            w.title,
            w.englishTitle,
            w.eraOrOrigin,
            w.glassware,
            w.tagline,
            ...w.flavorTags,
            ...w.ingredients.map((i) => i.name),
          ],
          photoUrl: w.photoUrl,
          target: { hall: "wine", wing: "cocktails", specimen: w.id },
          footprintRecord: cocktailToFootprint(w),
        });
      }
    }

    if (includeCoffee && coffeeBundle) {
      for (const c of coffeeBundle.beans) {
        items.push({
          id: `coffee-bean-${c.id}`,
          kind: "coffee-bean",
          hall: "coffee",
          title: c.title,
          subtitle: `${c.originLabel} · ${c.elevationMeters} · ${c.processLabel} · ${c.flavorNotes.join(" / ")}`,
          badge: `代表豆 · ${c.roastLabel}`,
          accentHex: c.cremaOrLiquorHex,
          province: c.province,
          keywords: [c.id, c.title, c.lotCode, c.originLabel, c.varietal, c.processLabel, c.essay, ...c.flavorNotes],
          photoUrl: c.photoUrl,
          target: { hall: "coffee", csub: "beans-origins", specimen: c.id },
          footprintRecord: coffeeBeanToFootprint(c),
        });
      }
      for (const c of coffeeBundle.beverages) {
        items.push({
          id: `coffee-drink-${c.id}`,
          kind: "coffee-drink",
          hall: "coffee",
          title: c.title,
          subtitle: `${c.englishTitle} · ${c.originCityOrEra} · ${c.espressoBaseSpec}`,
          badge: "饮品全谱",
          accentHex: c.layers[0]?.colorHex ?? "#EB4F1C",
          keywords: [
            c.id,
            c.title,
            c.englishTitle,
            c.originCityOrEra,
            c.cupVessel,
            c.keyTechniqueTip,
            ...c.layers.map((x) => x.label),
          ],
          photoUrl: c.photoUrl,
          target: { hall: "coffee", csub: "beverages", drink: c.id },
          footprintRecord: coffeeBeverageToFootprint(c),
        });
      }
      for (const c of coffeeBundle.equipment) {
        items.push({
          id: `coffee-equipment-${c.id}`,
          kind: "coffee-equipment",
          hall: "coffee",
          title: c.name,
          subtitle: `${c.englishName} · ${c.coreMaterialAndSpec} · ${c.particleOrCupImpact}`,
          badge: "设备与器具",
          accentHex: "#1554C0",
          keywords: [
            c.id,
            c.name,
            c.englishName,
            c.category,
            c.inventorOrOrigin,
            c.fluidOrGrindMechanics,
            ...c.bestForBrewMethods,
          ],
          photoUrl: c.photoUrl,
          target: { hall: "coffee", csub: "espresso-craft", gear: c.id },
        });
      }
      for (const c of coffeeBundle.origins) {
        items.push({
          id: `coffee-origin-${c.id}`,
          kind: "coffee-origin",
          hall: "coffee",
          title: c.name,
          subtitle: `${c.countryOrProvince} · ${c.elevationRange} · ${c.flavorProfile}`,
          badge: "全球与中国产区",
          accentHex: "#1554C0",
          province: c.province,
          keywords: [
            c.id,
            c.name,
            c.countryOrProvince,
            c.latitudeBand,
            c.flavorProfile,
            c.soilAndMicroclimate ?? "",
            ...c.dominantVarietals,
          ],
          photoUrl: c.photoUrl,
          target: { hall: "coffee", csub: "beans-origins", origin: c.id },
        });
      }
      for (const b of coffeeBundle.brands ?? []) {
        items.push({
          id: `coffee-brand-${b.id}`,
          kind: "coffee-brand",
          hall: "coffee",
          title: b.name,
          subtitle: `${b.originCityAndCountry} · ${b.corePositioning} · 代表作：${b.signatureItems.map((s) => s.name).join(" / ")}`,
          badge: `品牌 · ${b.brandTypeBadge}`,
          accentHex: b.accentHex,
          keywords: [
            b.id,
            b.name,
            b.englishName,
            b.originCityAndCountry,
            b.roastAndBeanStyle,
            b.orderingOrBuyingGuide,
            ...b.signatureItems.flatMap((s) => [s.name, s.englishName ?? "", ...s.flavorNotes]),
          ],
          photoUrl: b.photoUrl,
          target: { hall: "coffee", csub: "brands", brand: b.id },
          footprintRecord: coffeeBrandToFootprint(b),
        });
      }
    }

    if (extraItems.length > 0) {
      items.push(...extraItems.filter((item) => !scopedHall || item.hall === scopedHall));
    }

    return items;
  }, [includeTea, includeWine, includeCoffee, teaBundle, wineBundle, coffeeBundle, extraItems, scopedHall]);

  const scopeTabs = useMemo<Array<{ id: SearchScopeFilter; label: string }>>(() => {
    if (scopedHall === "tea" && teaBundle) {
      return [
        { id: "all", label: `全部茶录 (${searchIndex.length})` },
        { id: "tea-monograph", label: `🍵 传世名茶 (${teaBundle.monographs.length})` },
        { id: "tea-mountain", label: `⛰️ 核心茶山 (${teaBundle.mountains.length})` },
        { id: "tea-ware", label: `🏺 茶器图谱 (${teaBundle.teaware.length})` },
      ];
    }
    if (scopedHall === "wine" && wineBundle) {
      return [
        { id: "all", label: `全部酒录 (${searchIndex.length})` },
        { id: "wine-baijiu", label: `🏮 国酿白酒 (${wineBundle.baijiuMonographs.length + wineBundle.baijiuZones.length + wineBundle.baijiuVessels.length})` },
        { id: "wine-beer", label: `🍺 麦律精酿 (${wineBundle.beerMonographs.length})` },
        { id: "wine-huangjiu", label: `🏺 古越黄酒 (${wineBundle.huangjiuSpecimens.length})` },
        { id: "wine-grape", label: `🍷 葡萄酒 (${wineBundle.grapeSpecimens.length + (wineBundle.grapeRegions?.length ?? 0) + (wineBundle.grapeVarietals?.length ?? 0)})` },
        { id: "wine-spirits", label: `🥃 世界烈酒 (${wineBundle.spiritSpecimens.length + (wineBundle.whiskyRegions?.length ?? 0) + (wineBundle.spiritCaskTypes?.length ?? 0)})` },
        { id: "wine-cocktails", label: `🍸 鸡尾酒 (${wineBundle.cocktailSpecimens.length})` },
      ];
    }
    if (scopedHall === "coffee" && coffeeBundle) {
      return [
        { id: "all", label: `ALL // 全部 (${searchIndex.length})` },
        { id: "coffee-bean", label: `代表豆 (${coffeeBundle.beans.length})` },
        { id: "coffee-origin", label: `产区 (${coffeeBundle.origins.length})` },
        { id: "coffee-drink", label: `饮品 (${coffeeBundle.beverages.length})` },
        { id: "coffee-equipment", label: `设备 (${coffeeBundle.equipment.length})` },
        { id: "coffee-brand", label: `品牌 (${coffeeBundle.brands?.length ?? 0})` },
      ];
    }
    const tabs: Array<{ id: SearchScopeFilter; label: string }> = [
      { id: "all", label: `全部词条 (${searchIndex.length})` },
    ];
    if (teaBundle) {
      tabs.push(
        { id: "tea-monograph", label: `🍵 传世名茶 (${teaBundle.monographs.length})` },
        { id: "tea-mountain", label: `⛰️ 核心茶山 (${teaBundle.mountains.length})` },
        { id: "tea-ware", label: `🏺 茶器图谱 (${teaBundle.teaware.length})` },
      );
    }
    if (wineBundle) {
      tabs.push({ id: "wine", label: `🥃 醺典六境` });
    }
    if (coffeeBundle) {
      tabs.push({ id: "coffee", label: `☕ 咖典四卷` });
    }
    return tabs;
  }, [scopedHall, teaBundle, wineBundle, coffeeBundle, searchIndex.length]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return searchIndex
      .filter((item) => {
        if (scope === "wine" && item.hall !== "wine") return false;
        if (scope === "coffee" && item.hall !== "coffee") return false;
        if (scope === "wine-baijiu" && !item.kind.startsWith("baijiu")) return false;
        if (scope === "wine-beer" && item.kind !== "beer-monograph") return false;
        if (scope === "wine-huangjiu" && item.kind !== "huangjiu-specimen") return false;
        if (scope === "wine-grape" && !item.kind.startsWith("grape")) return false;
        if (scope === "wine-spirits" && !item.kind.startsWith("spirit")) return false;
        if (scope === "wine-cocktails" && item.kind !== "cocktail-specimen") return false;
        if (
          scope !== "all" &&
          scope !== "wine" &&
          scope !== "coffee" &&
          !scope.startsWith("wine-") &&
          item.kind !== scope
        ) {
          return false;
        }
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q) ||
          item.keywords.some((kw) => kw.toLowerCase().includes(q))
        );
      })
      .slice(0, 128);
  }, [searchIndex, query, scope]);

  useEffect(() => {
    setFocusIdx(0);
  }, [query, scope, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusIdx((prev) => Math.min(Math.max(0, filteredItems.length - 1), prev + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === "Enter" && filteredItems[focusIdx]) {
        const activeEl = document.activeElement;
        if (activeEl && activeEl.tagName === "INPUT") {
          e.preventDefault();
          onNavigate(filteredItems[focusIdx].target);
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filteredItems, focusIdx, onNavigate, onClose]);

  if (!open) return null;

  const copy = HEADER_COPY[scopedHall ?? "all"];
  const hotTerms = HOT_TERMS_BY_HALL[scopedHall ?? "all"];

  return (
    <div
      className="zw-modal-backdrop"
      data-testid="global-search-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="zw-modal-dialog zw-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={copy.aria}
      >
        <header className="zw-modal-header">
          <div className="zw-modal-header-left">
            <span className="zw-seal">{copy.seal}</span>
            <div>
              <span className="zw-modal-kicker">{copy.kicker}</span>
              <h3>{copy.title}</h3>
            </div>
          </div>
          <button
            type="button"
            className="zw-modal-close"
            data-testid="global-search-close"
            onClick={onClose}
          >
            关闭 ESC
          </button>
        </header>

        <div className="zw-modal-body">
          <div className="zw-search-input-wrap">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              className="zw-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.placeholder}
              data-testid="global-search-input"
              autoFocus
            />
            {query && (
              <button type="button" className="zw-chip" onClick={() => setQuery("")}>
                清除
              </button>
            )}
          </div>

          <div className="zw-chip-row" role="group" aria-label="检索门类筛选">
            <span className="zw-chip-label">范围：</span>
            {scopeTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`zw-chip${scope === tab.id ? " on" : ""}`}
                onClick={() => setScope(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="zw-chip-row" role="group" aria-label="热门检索词">
            <span className="zw-chip-label">热词：</span>
            {hotTerms.map((kw) => (
              <button
                key={kw}
                type="button"
                className={`zw-chip${query === kw ? " on" : ""}`}
                onClick={() => setQuery((prev) => (prev === kw ? "" : kw))}
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="zw-search-results" role="listbox" aria-label="检索结果列表">
            {filteredItems.length === 0 ? (
              <div style={{ padding: "2rem 1rem", textAlign: "center", color: "var(--ink-muted)" }}>
                未找到与「{query}」匹配的词条，请尝试切换范围或输入品种/产区关键词。
              </div>
            ) : (
              filteredItems.map((item, idx) => {
                const hallMeta = HALL_META[item.hall];
                const rec = item.footprintRecord;
                const tasted = rec ? isTasted(rec.id) : false;
                return (
                  <div
                    key={item.id}
                    role="option"
                    aria-selected={idx === focusIdx}
                    className={`zw-search-item${idx === focusIdx ? " focused" : ""}`}
                    data-testid={`search-hit-${item.id}`}
                    onMouseEnter={() => setFocusIdx(idx)}
                    onClick={() => {
                      onNavigate(item.target);
                      onClose();
                    }}
                  >
                    <div className="zw-search-item-main">
                      <span
                        className="zw-liquor-ring"
                        style={{ background: item.accentHex ?? hallMeta.accentHex }}
                        title={hallMeta.name}
                      />
                      <div className="zw-search-item-text">
                        <div className="zw-search-item-title-row">
                          <strong>{item.title}</strong>
                          <span className="zw-search-badge">{item.badge}</span>
                        </div>
                        <span className="zw-search-sub">{item.subtitle}</span>
                      </div>
                    </div>

                    <div className="zw-search-item-right">
                      {rec && (
                        <button
                          type="button"
                          className={`zw-chip${tasted ? " on" : ""}`}
                          title={tasted ? "已收入品饮手记" : "一键打卡喝过"}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTasted(rec);
                          }}
                        >
                          {tasted ? "✓ 已品" : "+ 喝过"}
                        </button>
                      )}
                      <span className="zw-kbd">↵ 前往</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
