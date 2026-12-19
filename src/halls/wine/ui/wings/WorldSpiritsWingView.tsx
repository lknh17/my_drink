import {
  fullSpiritSpecimens,
  spiritCaskTypes,
  spiritFamilies,
  spiritGlassesAndRituals,
  whiskyRegions,
} from "../../content/spiritsFullCompendium";
import type { CuratedWingProps, SpiritsSubView } from "../../types";
import { SpiritsBeginnerGuideView } from "../spirits/SpiritsBeginnerGuideView";
import { SpiritsCraftAndRitualView } from "../spirits/SpiritsCraftAndRitualView";
import { SpiritsGenealogyView } from "../spirits/SpiritsGenealogyView";
import { SpiritsMonographReader } from "../spirits/SpiritsMonographReader";
import { WhiskyAndCaskAtlasView } from "../spirits/WhiskyAndCaskAtlasView";
import "../spirits/spirits.css";

export type WorldSpiritsWingViewProps = Omit<CuratedWingProps, "activeSubView"> & {
  activeSubView?: SpiritsSubView | string | null;
  activeSectionId?: string | null;
  onSectionChange?: (section: string | null) => void;
  onSubViewChange?: (sub: string | null, section?: string | null) => void;
};

const VALID_VIEWS: ReadonlyArray<SpiritsSubView> = [
  "guide",
  "genealogy",
  "whisky-cask",
  "monographs",
  "distill-ritual",
];

const NAV_VOLUMES: Array<{
  id: SpiritsSubView;
  code: string;
  name: string;
  sub: string;
}> = [
  { id: "guide", code: "总览", name: "入门地图", sub: "从零建烈酒体系" },
  { id: "genealogy", code: "01", name: "六大基酒谱", sub: "原料 · 蒸馏 · 产国" },
  { id: "whisky-cask", code: "02", name: "产区与桶陈", sub: "泥煤罗盘 · 进阶阶梯" },
  { id: "monographs", code: "03", name: "32款名酒", sub: "三秒译码 · 长文精读" },
  { id: "distill-ritual", code: "04", name: "蒸馏与喝法", sub: "四大开关 · 滴水杯器" },
];

export function WorldSpiritsWingView({
  bundle,
  selectedSpecimenId,
  selectedZoneId,
  activeSubView,
  activeSectionId,
  onSectionChange,
  onSubViewChange,
  onSelectSpecimen,
}: WorldSpiritsWingViewProps) {
  const specimens = bundle.spiritFamilies?.length ? bundle.spiritSpecimens : fullSpiritSpecimens;
  const families = bundle.spiritFamilies?.length ? bundle.spiritFamilies : spiritFamilies;
  const regions = bundle.whiskyRegions?.length ? bundle.whiskyRegions : whiskyRegions;
  const casks = bundle.spiritCaskTypes?.length ? bundle.spiritCaskTypes : spiritCaskTypes;
  const rituals = bundle.spiritGlassesAndRituals?.length
    ? bundle.spiritGlassesAndRituals
    : spiritGlassesAndRituals;

  const view: SpiritsSubView =
    activeSubView && VALID_VIEWS.includes(activeSubView as SpiritsSubView)
      ? (activeSubView as SpiritsSubView)
      : "guide";

  const navigateSub = (next: SpiritsSubView, section?: string | null) => {
    onSubViewChange?.(next, section ?? null);
  };

  const handleSectionChange = (sec: string) => {
    onSectionChange?.(sec);
  };

  const openSpirit = (id: string) => {
    onSelectSpecimen(id);
    onSubViewChange?.("monographs", null);
  };

  return (
    <div className="spirits-flagship" data-testid="world-spirits-wing">
      <header className="spirits-mast">
        <div className="spirits-mast__brand">
          <span className="spirits-seal" aria-hidden="true">
            橡<br />木
          </span>
          <h1>
            橡木 <i>·</i> 世界蒸馏烈酒馆
          </h1>
        </div>
        <p className="spirits-mast__sub">苏格兰羊皮纸书房 · 紫铜壶馏 · 橡木陈香 · 六大基酒</p>
      </header>

      <nav className="spirits-volumes" aria-label="世界蒸馏烈酒馆五卷导航">
        {NAV_VOLUMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? "on" : ""}
            aria-current={view === item.id ? "page" : undefined}
            data-testid={`spirits-nav-${item.id}`}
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
          <SpiritsBeginnerGuideView
            specimens={specimens}
            familyCount={families.length}
            regionCount={regions.length}
            caskCount={casks.length}
            activeSectionId={activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSub}
            onSelectSpirit={openSpirit}
          />
        )}
        {view === "genealogy" && (
          <SpiritsGenealogyView
            families={families}
            specimens={specimens}
            selectedId={selectedSpecimenId}
            activeSectionId={activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSub}
            onSelect={openSpirit}
          />
        )}
        {view === "whisky-cask" && (
          <WhiskyAndCaskAtlasView
            regions={regions}
            casks={casks}
            specimens={specimens}
            selectedTargetId={selectedZoneId}
            activeSectionId={activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSub}
            onSelect={openSpirit}
          />
        )}
        {view === "monographs" && (
          <SpiritsMonographReader
            specimens={specimens}
            regions={regions}
            casks={casks}
            selectedId={selectedSpecimenId}
            onSelect={(id) => onSelectSpecimen(id)}
          />
        )}
        {view === "distill-ritual" && (
          <SpiritsCraftAndRitualView
            rituals={rituals}
            activeSectionId={activeSectionId}
            onSectionChange={handleSectionChange}
            onNavigateSubView={navigateSub}
          />
        )}
      </main>

      <footer className="spirits-footer">
        <span>紫铜壶馏</span>
        <i>✦</i>
        <span>橡木呼吸</span>
        <i>✦</i>
        <span>琥珀余韵</span>
      </footer>
    </div>
  );
}
