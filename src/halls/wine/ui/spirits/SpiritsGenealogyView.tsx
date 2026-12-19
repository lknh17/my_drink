import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { EditorialDrinkPhoto } from "../../../../core/EditorialDrinkPhoto";
import {
  WorldTerroirBeltMap,
  type WorldTerroirMarker,
} from "../../../../core/map/WorldTerroirBeltMap";
import { assetUrl } from "../../../../lib/assetUrl";
import {
  SPIRIT_FAMILY_BEGINNER_META,
  SPIRIT_LEVEL_LABELS,
  WHISKY_FIVE_NATIONS,
  getSpiritBeginnerLevel,
  getSpiritShortChineseName,
} from "../../content/spiritsGuideData";
import type {
  SpiritFamilyMeta,
  SpiritsSubView,
  WorldSpiritCategory,
  WorldSpiritSpecimen,
} from "../../types";
import { VolumeSectionStage, type VolumeSectionItem } from "../VolumeSectionStage";

interface Props {
  families: SpiritFamilyMeta[];
  specimens: WorldSpiritSpecimen[];
  selectedId: string | null;
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  onNavigateSubView?: (view: SpiritsSubView, section?: string | null) => void;
  onSelect: (id: string) => void;
}

export function SpiritsGenealogyView({
  families,
  specimens,
  selectedId,
  activeSectionId,
  onSectionChange,
  onNavigateSubView,
  onSelect,
}: Props) {
  const [familyId, setFamilyId] = useState<WorldSpiritCategory>(
    families[0]?.id ?? "single-malt-whisky"
  );
  const [localSectionId, setLocalSectionId] = useState<string | null>(activeSectionId ?? null);

  useEffect(() => {
    setLocalSectionId(activeSectionId ?? null);
  }, [activeSectionId]);

  const effectiveSectionId = activeSectionId ?? localSectionId;
  const handleSectionChange = (sectionId: string) => {
    setLocalSectionId(sectionId);
    onSectionChange?.(sectionId);
  };

  const family = families.find((item) => item.id === familyId) ?? families[0];
  const bottles = specimens.filter((item) => item.category === familyId);

  const markers = useMemo<WorldTerroirMarker[]>(
    () =>
      specimens
        .filter((item) => item.coord)
        .map((item) => ({
          id: item.id,
          label: getSpiritShortChineseName(item.title, 8),
          subLabel: item.originRegion,
          coord: item.coord!,
          colorHex: item.liquorColorHex,
        })),
    [specimens]
  );

  if (!family) return null;
  const meta = SPIRIT_FAMILY_BEGINNER_META[family.id];

  const sections: VolumeSectionItem[] = [
    {
      id: "families",
      code: "01",
      label: "六大基酒家族与酒架",
      hint: "原料 · 发酵 · 蒸馏 · 陈年",
      badge: `${families.length} 家族`,
      render: () => (
        <div className="family-tree">
          <nav className="family-rail" aria-label="六大烈酒家族切换">
            {families.map((item) => {
              const itemMeta = SPIRIT_FAMILY_BEGINNER_META[item.id];
              const count = specimens.filter((s) => s.category === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === family.id ? "on" : ""}
                  style={{ "--fam-accent": item.accentHex } as CSSProperties}
                  onClick={() => setFamilyId(item.id)}
                >
                  <div className="family-rail__top">
                    <small>{item.englishName}</small>
                    <span className="family-rail__count">{count} 款</span>
                  </div>
                  <strong>{item.name}</strong>
                  <em className="family-rail__stars">{itemMeta.friendlinessLabel}</em>
                </button>
              );
            })}
          </nav>

          <div className="family-stage">
            {/* Family Header + Beginner Overview Card */}
            <article
              className="family-beginner-brief"
              style={{ "--fam-accent": family.accentHex } as CSSProperties}
            >
              <div className="family-beginner-brief__head">
                <div>
                  <div className="family-beginner-brief__badges">
                    <span className="spirits-mono-pill is-copper">{family.abvTypical}</span>
                    <span className="spirits-friendliness-badge">{meta.friendlinessLabel}</span>
                  </div>
                  <h3>
                    {family.name} <em>{family.englishName}</em>
                  </h3>
                  <p className="family-beginner-brief__summary">{family.summary}</p>
                </div>
              </div>

              <div className="family-beginner-grid">
                <div className="family-taste-box">
                  <b>喝起来像什么</b>
                  <p>{meta.tastesLike}</p>
                </div>

                <div className="family-taste-box">
                  <b>纯饮 vs 调酒定位</b>
                  <p>{meta.neatVsMixRole}</p>
                </div>
              </div>

              <div className="family-anchors-row">
                <b>常见酒吧 / 超市锚点</b>
                <div>
                  {meta.familiarAnchors.map((anchor) => (
                    <span key={anchor}>{anchor}</span>
                  ))}
                </div>
              </div>

              <p className="family-drinking-tip">💡 新手饮用建议：{meta.drinkingTip}</p>

              {family.id === "single-malt-whisky" && (
                <button
                  type="button"
                  className="whisky-nations-link-banner"
                  data-testid="whisky-nations-jump-banner"
                  onClick={() => handleSectionChange("nations")}
                >
                  <span className="whisky-nations-link-banner__tag">产国支脉</span>
                  <span className="whisky-nations-link-banner__text">
                    想对比苏格兰、波本、爱尔兰、日威与中国单麦？查看「02 · 威士忌五大产国支脉」→
                  </span>
                </button>
              )}
            </article>

            {/* 4-Node Process Tree */}
            <div className="process-tree" aria-label="四步工艺链路">
              <article>
                <small>01 · BOTANICAL / GRAIN</small>
                <h4>糖源植物</h4>
                <p>{family.rawSugarSource}</p>
              </article>
              <article>
                <small>02 · FERMENTATION</small>
                <h4>发酵酒醪</h4>
                <p>{family.fermentationWash}</p>
              </article>
              <article>
                <small>03 · STILL</small>
                <h4>壶式 / 柱式</h4>
                <p>{family.stillArchitecture}</p>
              </article>
              <article>
                <small>04 · MATURATION</small>
                <h4>陈年法规</h4>
                <p>{family.agingLaw}</p>
              </article>
            </div>

            <div className="family-substyles">
              <span>细分风格坐标：</span>
              <div className="spirits-chip-list">
                {family.subStyles.map((style) => (
                  <span key={style}>{style}</span>
                ))}
              </div>
            </div>

            {/* Bottles in this Family */}
            <div className="spirits-subsection-head family-bottles-head">
              <div>
                <h3>本家族馆藏原酒（{bottles.length} 款）</h3>
                <small>点击任意酒瓶直接跳入卷三阅读完整三秒译码与侍酒长文</small>
              </div>
            </div>

            <div className="bottle-grid">
              {bottles.map((item) => {
                const lvl = getSpiritBeginnerLevel(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={selectedId === item.id ? "bottle-card on" : "bottle-card"}
                    onClick={() => onSelect(item.id)}
                  >
                    <EditorialDrinkPhoto
                      src={assetUrl(item.photoUrl ?? "")}
                      alt={item.title}
                      aspectRatio="3/4"
                      fit="contain"
                      warmFilter
                      fallbackKind="bottle"
                    />
                    <div className="bottle-card__meta">
                      <span className={`spirits-level-pill is-${lvl}`}>
                        {SPIRIT_LEVEL_LABELS[lvl]}
                      </span>
                      <i
                        className="spirits-swatch-dot"
                        style={{ background: item.liquorColorHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <strong>{item.title}</strong>
                    <span>{item.originRegion}</span>
                    <div className="bottle-card__foot">
                      <small>{item.abv}</small>
                      <b>精读 →</b>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "nations",
      code: "02",
      label: "威士忌五大产国支脉",
      hint: "苏格兰 · 波本 · 爱尔兰 · 日威 · 中国",
      badge: "5 产国",
      render: () => (
        <section
          className="whisky-five-nations"
          aria-label="威士忌五大产国支脉卡"
          data-testid="whisky-five-nations"
        >
          <div className="spirits-subsection-head">
            <div>
              <span className="spirit-kicker">FIVE WHISKY NATIONS · 威士忌五大产国支脉卡</span>
              <h3>为什么美国波本、爱尔兰、日威和中国单麦，喝起来跟苏格兰完全不同？</h3>
              <small>一眼看懂五大产国的谷物配方、蒸馏次数与橡木桶法规差异</small>
            </div>
          </div>

          <div className="nations-grid">
            {WHISKY_FIVE_NATIONS.map((nation) => {
              const reps = nation.representativeIds
                .map((id) => specimens.find((s) => s.id === id))
                .filter((s): s is WorldSpiritSpecimen => Boolean(s));
              return (
                <article
                  key={nation.id}
                  className="nation-card"
                  style={{ "--nation-accent": nation.accentHex } as CSSProperties}
                >
                  <div className="nation-card__top">
                    <span className="nation-code">{nation.flagCode}</span>
                    <small>{nation.englishName}</small>
                  </div>
                  <h4>{nation.name}</h4>
                  <dl>
                    <div>
                      <dt>原料与蒸馏</dt>
                      <dd>{nation.grainAndStill}</dd>
                    </div>
                    <div>
                      <dt>桶型与风味</dt>
                      <dd>{nation.caskAndFlavor}</dd>
                    </div>
                  </dl>
                  <p className="nation-diff">
                    <strong>一眼辨别：</strong>
                    {nation.keyDifference}
                  </p>
                  {reps.length > 0 && (
                    <div className="nation-reps">
                      {reps.map((bottle) => (
                        <button
                          key={bottle.id}
                          type="button"
                          className="spirits-mini-bottle-btn"
                          onClick={() => onSelect(bottle.id)}
                        >
                          <i
                            style={{ background: bottle.liquorColorHex }}
                            aria-hidden="true"
                          />
                          <span>{getSpiritShortChineseName(bottle.title, 10)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ),
    },
    {
      id: "world-map",
      code: "03",
      label: "32 款全球原产坐标图",
      hint: "艾雷岛到宜兰与哈利斯科",
      badge: `${specimens.length} 坐标`,
      render: () => (
        <WorldTerroirBeltMap
          markers={markers}
          selectedMarkerId={selectedId}
          onSelectMarker={onSelect}
          title="32 款世界烈酒原产坐标"
          subtitle="从艾雷岛泥煤海岸到宜兰亚热带酒窖、哈利斯科红土与马提尼克甘蔗田——点击坐标直接打开该款本纪。"
          accentHex="#9C4F24"
        />
      ),
    },
  ];

  return (
    <VolumeSectionStage
      volumeCode="01"
      kicker="VOLUME 01 · 六大基酒谱与产国支脉"
      title="六大基酒谱"
      summary="基酒家族谱系、威士忌五大产国对比与全球原产坐标分离成三节，切换家族高度稳定。"
      sections={sections}
      activeSectionId={effectiveSectionId}
      onSectionChange={handleSectionChange}
      prevVolume={
        onNavigateSubView
          ? { label: "总览 · 入门地图", onNavigate: () => onNavigateSubView("guide", null) }
          : undefined
      }
      nextVolume={
        onNavigateSubView
          ? { label: "02 · 产区与桶陈", onNavigate: () => onNavigateSubView("whisky-cask", null) }
          : undefined
      }
      accentHex="#9C4F24"
      className="spirit-volume spirits-genealogy"
      testId="spirits-genealogy-view"
    />
  );
}
