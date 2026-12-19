import type { CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import { assetUrl } from "../../../../lib/assetUrl";
import type { BaijiuAromaId, BaijiuMonograph, BaijiuSubView, WineCompendiumBundle } from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

const BENCHMARK_IDS = [
  "bj-feitian-maotai",
  "bj-wuliangye-puwu",
  "bj-fenjiu-qinghua30",
  "bj-xifeng-hongxifeng",
  "bj-dongjiu-baicaoxiang",
  "bj-jiugui-neican",
  "bj-hengshui-1915",
  "bj-guilin-sanhua",
] as const;

const BENCHMARK_SET = new Set<string>(BENCHMARK_IDS);

export function BaijiuAromaTreeView({
  bundle,
  selectedAroma,
  onSelectAroma,
  onSelectBaijiu,
  onBrowseAromaInMonographs,
  activeSectionId,
  onSectionChange,
  onNavigateVolume,
}: {
  bundle: WineCompendiumBundle;
  selectedAroma: BaijiuAromaId | "all";
  onSelectAroma: (id: BaijiuAromaId | "all") => void;
  onSelectBaijiu: (id: string) => void;
  onBrowseAromaInMonographs?: (aroma: BaijiuAromaId | "all") => void;
  activeSectionId?: string | null;
  onSectionChange?: (section: string) => void;
  onNavigateVolume?: (subView: BaijiuSubView, section?: string | null) => void;
}) {
  const active = bundle.baijiuAromas.find((item) => item.id === selectedAroma) ?? bundle.baijiuAromas[0];
  const foundations = bundle.baijiuAromas.filter((item) => item.group === "four-foundational");
  const derived = bundle.baijiuAromas.filter((item) => item.group === "eight-derived");
  const aromaMap = new Map(bundle.baijiuAromas.map((item) => [item.id, item]));
  const monographMap = new Map(bundle.baijiuMonographs.map((item) => [item.id, item]));

  const isAllMode = selectedAroma === "all";
  const aromaMonographs = isAllMode
    ? bundle.baijiuMonographs
    : bundle.baijiuMonographs.filter((item) => item.aroma === selectedAroma);
  const activeCount = aromaMonographs.length;

  const curatedMonographs: BaijiuMonograph[] = (() => {
    const picked: BaijiuMonograph[] = [];
    const seen = new Set<string>();
    const pushIfValid = (item: BaijiuMonograph | undefined) => {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      picked.push(item);
    };

    if (isAllMode) {
      for (const id of BENCHMARK_IDS) {
        pushIfValid(monographMap.get(id));
      }
      for (const item of bundle.baijiuMonographs) {
        if (picked.length >= 8) break;
        pushIfValid(item);
      }
      return picked.slice(0, 8);
    }

    if (active) {
      for (const id of active.representativeIds) {
        pushIfValid(monographMap.get(id));
      }
    }
    for (const item of aromaMonographs) {
      if (picked.length >= 8) break;
      pushIfValid(item);
    }
    return picked.slice(0, 8);
  })();

  const browseInMonographs = (targetAroma: BaijiuAromaId | "all") => {
    if (onBrowseAromaInMonographs) {
      onBrowseAromaInMonographs(targetAroma);
    } else {
      onSelectAroma(targetAroma);
      onNavigateVolume?.("monographs", null);
    }
  };

  const sections: VolumeSectionItem[] = [
    {
      id: "tree",
      code: "01",
      label: "十二香型裂变树",
      hint: "四大基础 → 八大工艺衍生",
      badge: `${bundle.baijiuAromas.length} 香型`,
      render: () => (
        <div className="baijiu-stage-stack">
          <section className="baijiu-genealogy" aria-label="中国白酒十二香型裂变树">
            <div className="baijiu-genealogy-head">
              <div>
                <span className="baijiu-kicker">曲窖交叉遗传谱系 · 四大基础 → 八大工艺衍生</span>
                <p className="baijiu-genealogy-note">
                  点选任意香型节点，同步对照制曲顶温、窖池边界、气相色谱主体分子与精选代表酒。
                </p>
              </div>
              <button
                type="button"
                className={`baijiu-all-aromas${isAllMode ? " active" : ""}`}
                onClick={() => onSelectAroma("all")}
              >
                全部香型总览 · {bundle.baijiuMonographs.length} 款
              </button>
            </div>
            <div className="baijiu-tree-row foundations">
              {foundations.map((node) => (
                <AromaNode
                  key={node.id}
                  node={node}
                  active={selectedAroma === node.id}
                  onClick={() => onSelectAroma(node.id)}
                />
              ))}
            </div>
            <svg className="baijiu-tree-lines" viewBox="0 0 1000 105" preserveAspectRatio="none" aria-hidden="true">
              {derived.map((node, i) => {
                const x = 62.5 + i * 125;
                return node.parentAromas.map((parent, j) => {
                  const parentIndex = foundations.findIndex((n) => n.id === parent);
                  const px = 125 + Math.max(0, parentIndex) * 250;
                  return <path key={`${node.id}-${j}`} d={`M${px} 0 C${px} 50 ${x} 45 ${x} 105`} />;
                });
              })}
            </svg>
            <div className="baijiu-tree-row derived">
              {derived.map((node) => (
                <AromaNode
                  key={node.id}
                  node={node}
                  active={selectedAroma === node.id}
                  onClick={() => onSelectAroma(node.id)}
                />
              ))}
            </div>
          </section>

          {active && (
            <section className="baijiu-comparator">
              <div className="baijiu-thermometer">
                <span
                  className="mercury"
                  style={{ height: `${Math.min(100, (active.quPeakTempCelsius / 70) * 100)}%` }}
                />
                <strong>{active.quPeakTempCelsius}℃</strong>
                <small>制曲顶温</small>
              </div>
              <div className="baijiu-comparator-copy">
                <div className="baijiu-comparator-meta">
                  <span className="baijiu-kicker">
                    {active.name} · {active.establishedYear}
                  </span>
                  {isAllMode && (
                    <em className="baijiu-overview-hint">
                      总览默认参照首香 · 点击上方任意节点切换对比
                    </em>
                  )}
                </div>
                <h3>{active.representativeBrand}</h3>
                <p>{active.sensorySignature}</p>
                <dl>
                  <div>
                    <dt>曲</dt>
                    <dd>{active.quDetail}</dd>
                  </div>
                  <div>
                    <dt>窖</dt>
                    <dd>
                      {active.pitStructure} · {active.fermentationDays}
                    </dd>
                  </div>
                  <div>
                    <dt>馏</dt>
                    <dd>{active.distillationRule}</dd>
                  </div>
                </dl>
              </div>
              <div className="baijiu-molecule-panel">
                <h4>气相色谱主体分子</h4>
                <div className="baijiu-tag-row">
                  {active.coreMolecules.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <h4>宴席配伍</h4>
                <p>{active.pairingCuisines.join(" · ")}</p>
                <div className="baijiu-representatives">
                  {active.representativeIds.map((id) => {
                    const item = monographMap.get(id);
                    return item ? (
                      <button type="button" key={id} onClick={() => onSelectBaijiu(id)}>
                        {item.title}
                      </button>
                    ) : null;
                  })}
                </div>
              </div>
            </section>
          )}

          <section className="baijiu-collection-wall">
            <header className="baijiu-shelf-header">
              <div>
                <span className="baijiu-kicker">
                  {isAllMode
                    ? "八大香型经典标杆 · 点击单品直达卷三名酒本纪"
                    : `${active?.name ?? ""}精选代表酒架 · 点击进入名酒本纪`}
                </span>
                <h3>
                  {isAllMode
                    ? `十二香型经典标杆代表（精选 ${curatedMonographs.length} / ${activeCount} 款）`
                    : curatedMonographs.length < activeCount
                      ? `${active?.name} · 精选代表名酒（展示 ${curatedMonographs.length} / ${activeCount} 款）`
                      : `${active?.name} · 代表名酒（共 ${activeCount} 款）`}
                </h3>
              </div>
              <button
                type="button"
                className="baijiu-stage-action-btn"
                onClick={() => browseInMonographs(isAllMode ? "all" : (active?.id ?? "all"))}
              >
                在卷三名酒本纪中浏览全部 {activeCount} 款 →
              </button>
            </header>
            <div className="baijiu-curated-grid">
              {curatedMonographs.map((item) => (
                <button type="button" key={item.id} onClick={() => onSelectBaijiu(item.id)}>
                  <EditorialDrinkPhoto
                    src={assetUrl(item.photoUrl ?? "")}
                    alt={item.title}
                    aspectRatio="3/4"
                    fit="contain"
                    accentHex={aromaMap.get(item.aroma)?.colorHex}
                    badge={item.abvOptions}
                    fallbackKind="bottle"
                  />
                  <span className="baijiu-card-copy">
                    <small>
                      {item.originCore} · {aromaMap.get(item.aroma)?.name}
                    </small>
                    <strong>{item.title}</strong>
                    {item.nationalHonorTag && <em>{item.nationalHonorTag}</em>}
                    <span>{item.tagline}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      ),
    },
    {
      id: "scatter",
      code: "02",
      label: "酯香 × 窖陈二维图",
      hint: "60 款名酒感官坐标",
      badge: `${bundle.baijiuMonographs.length} 款`,
      render: () => (
        <section className="baijiu-scatter">
          <div className="baijiu-scatter-filters" role="group" aria-label="按香型高亮散点图中的名酒">
            <span className="baijiu-scatter-filters-label">高亮香型</span>
            <button
              type="button"
              className={isAllMode ? "active" : ""}
              onClick={() => onSelectAroma("all")}
            >
              全部 {bundle.baijiuMonographs.length} 款
            </button>
            {bundle.baijiuAromas.map((aroma) => (
              <button
                key={aroma.id}
                type="button"
                className={selectedAroma === aroma.id ? "active" : ""}
                style={{ "--aroma-dot": aroma.colorHex } as CSSProperties}
                onClick={() => onSelectAroma(aroma.id)}
              >
                <i className="baijiu-aroma-dot" aria-hidden="true" />
                {aroma.name}
              </button>
            ))}
          </div>

          <header>
            <div>
              <h3>酯香张力 × 窖陈醇厚度</h3>
              <p className="baijiu-scatter-sub">
                {isAllMode
                  ? `全馆 ${bundle.baijiuMonographs.length} 款名酒同图对照 · 点击任意圆点直达卷三名酒本纪`
                  : `当前高亮：${active?.name}（${activeCount} / ${bundle.baijiuMonographs.length} 款）· 点击圆点进入本纪`}
              </p>
            </div>
            {!isAllMode && (
              <button type="button" onClick={() => onSelectAroma("all")}>
                显示全部 {bundle.baijiuMonographs.length} 款
              </button>
            )}
          </header>

          <div className="baijiu-scatter-plot">
            <div className="scatter-zone z-bl">
              <b>清雅净爽域</b>
              <span>低酯香 · 轻窖陈</span>
            </div>
            <div className="scatter-zone z-br">
              <b>绵柔喷香域</b>
              <span>高酯香 · 轻窖陈</span>
            </div>
            <div className="scatter-zone z-tl">
              <b>醇厚陈敛域</b>
              <span>低酯香 · 深窖陈</span>
            </div>
            <div className="scatter-zone z-tr">
              <b>重器陈酿域</b>
              <span>高酯香 · 深窖陈</span>
            </div>
            <span className="axis-y">窖陈醇厚度</span>
            <span className="axis-x">酯香张力 →</span>
            {[60, 70, 80, 90, 100].map((tick) => (
              <span
                key={`x-${tick}`}
                className="scatter-tick tick-x"
                style={{ left: `${6 + ((tick - 56) / 44) * 88}%` }}
              >
                {tick}
              </span>
            ))}
            {[60, 70, 80, 90, 100].map((tick) => (
              <span
                key={`y-${tick}`}
                className="scatter-tick tick-y"
                style={{ bottom: `${8 + ((tick - 50) / 50) * 84}%` }}
              >
                {tick}
              </span>
            ))}
            {bundle.baijiuMonographs.map((item) => {
              const dimmed = !isAllMode && item.aroma !== selectedAroma;
              const x = Math.max(6, Math.min(94, 6 + ((item.aromaIntensityScore - 56) / 44) * 88));
              const y = Math.max(8, Math.min(92, 8 + ((item.cellarBodyScore - 50) / 50) * 84));
              const benchmark = BENCHMARK_SET.has(item.id);
              const lblPos =
                item.id === "bj-dongjiu-baicaoxiang"
                  ? "lbl-top "
                  : item.id === "bj-feitian-maotai" || item.id === "bj-xifeng-hongxifeng"
                    ? "lbl-bottom "
                    : "";
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`${dimmed ? "dimmed " : ""}${x > 75 ? "flip " : ""}${lblPos}${benchmark ? "benchmark" : ""}`}
                  title={`${item.title} · ${item.aromaIntensityScore}/${item.cellarBodyScore}`}
                  style={{ left: `${x}%`, bottom: `${y}%`, background: aromaMap.get(item.aroma)?.colorHex }}
                  onClick={() => onSelectBaijiu(item.id)}
                >
                  <span>{item.title}</span>
                  {benchmark && <i>{item.title.split(" · ")[0]}</i>}
                </button>
              );
            })}
          </div>
        </section>
      ),
    },
  ];

  return (
    <div className="baijiu-view">
      <VolumeSectionStage
        accentHex="#B3261E"
        volumeCode="卷一"
        kicker="AROMA GENEALOGY · 曲窖与分子谱系"
        title="十二香型宗谱"
        summary="先在裂变树里读懂曲、窖、分子与代表名酒，再切到二维散点图横向对比酯香与窖陈。"
        sections={sections}
        activeSectionId={activeSectionId}
        onSectionChange={onSectionChange}
        nextVolume={{
          label: "卷二 · 黄金产区",
          onNavigate: () => onNavigateVolume?.("terroir", null),
        }}
        testId="baijiu-aromas-stage"
      />
    </div>
  );
}

function AromaNode({
  node,
  active,
  onClick,
}: {
  node: WineCompendiumBundle["baijiuAromas"][number];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`baijiu-aroma-node${active ? " active" : ""}`}
      style={{ "--aroma": node.colorHex } as CSSProperties}
      onClick={onClick}
    >
      <strong>{node.name}</strong>
      <span>{node.quType}</span>
      <small>{node.keyEsterOrCompound}</small>
    </button>
  );
}
