import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";

export interface VolumeSectionItem {
  id: string;
  code: string;
  label: string;
  hint?: string;
  badge?: string;
  render: () => ReactNode;
}

export interface VolumeSectionNavTarget {
  label: string;
  onNavigate: () => void;
}

export interface VolumeSectionStageProps {
  volumeCode: string;
  kicker?: string;
  title: string;
  summary?: string;
  sections: VolumeSectionItem[];
  activeSectionId?: string | null;
  onSectionChange?: (sectionId: string) => void;
  prevVolume?: VolumeSectionNavTarget;
  nextVolume?: VolumeSectionNavTarget;
  accentHex?: string;
  className?: string;
  testId?: string;
}

export function VolumeSectionStage(props: VolumeSectionStageProps) {
  const {
    volumeCode,
    kicker,
    title,
    summary,
    sections,
    activeSectionId,
    onSectionChange,
    prevVolume,
    nextVolume,
    accentHex,
    className,
    testId,
  } = props;

  const stageId = useId();
  const stageRef = useRef<HTMLElement | null>(null);
  const tabsRef = useRef<HTMLElement | null>(null);
  const prevActivePropRef = useRef<string | null | undefined>(activeSectionId);
  const prevRenderedSectionIdRef = useRef<string | null>(null);

  const firstSectionId = sections[0]?.id ?? "";
  const matchedPropIndex = activeSectionId
    ? sections.findIndex((sec) => sec.id === activeSectionId)
    : -1;
  const matchedPropId = matchedPropIndex >= 0 ? sections[matchedPropIndex].id : null;

  const [internalSectionId, setInternalSectionId] = useState<string>(
    () => matchedPropId ?? firstSectionId,
  );

  useEffect(() => {
    if (matchedPropId) {
      setInternalSectionId(matchedPropId);
    } else if (prevActivePropRef.current && !activeSectionId) {
      setInternalSectionId(firstSectionId);
    }
    prevActivePropRef.current = activeSectionId;
  }, [activeSectionId, matchedPropId, firstSectionId]);

  const internalIndex = sections.findIndex((sec) => sec.id === internalSectionId);
  const activeIndex =
    matchedPropIndex >= 0 ? matchedPropIndex : internalIndex >= 0 ? internalIndex : 0;
  const activeSection = sections[activeIndex];

  const scrollStageIntoViewIfNeeded = () => {
    const el = stageRef.current;
    if (!el || typeof window === "undefined") return;
    const scrollMargin = Number.parseFloat(window.getComputedStyle(el).scrollMarginTop) || 174;
    if (el.getBoundingClientRect().top < scrollMargin) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const currentId = activeSection?.id ?? null;
    if (!currentId) {
      prevRenderedSectionIdRef.current = null;
      return;
    }

    const activeTabEl = tabsRef.current?.querySelector<HTMLButtonElement>(
      ".wine-stage-tab.active",
    );

    if (prevRenderedSectionIdRef.current && prevRenderedSectionIdRef.current !== currentId) {
      activeTabEl?.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
      scrollStageIntoViewIfNeeded();
    } else if (!prevRenderedSectionIdRef.current && activeIndex > 0) {
      activeTabEl?.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
    }

    prevRenderedSectionIdRef.current = currentId;
  }, [activeSection?.id, activeIndex]);

  if (sections.length === 0 || !activeSection) {
    return null;
  }

  const prevSec = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const nextSec = activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;

  const selectSection = (id: string) => {
    const isSame = id === activeSection.id;
    setInternalSectionId(id);
    onSectionChange?.(id);
    if (isSame) {
      scrollStageIntoViewIfNeeded();
    }
  };

  const stageStyle = accentHex
    ? ({ "--stage-accent": accentHex } as CSSProperties)
    : undefined;

  return (
    <section
      ref={stageRef}
      className={className ? `wine-stage-shell ${className}` : "wine-stage-shell"}
      style={stageStyle}
      data-testid={testId}
    >
      <header className="wine-stage-header">
        <div className="wine-stage-header-main">
          {kicker && <span className="wine-stage-kicker">{kicker}</span>}
          <div className="wine-stage-title-row">
            <span className="wine-stage-vol-badge">{volumeCode}</span>
            <h2>{title}</h2>
          </div>
          {summary && <p className="wine-stage-summary">{summary}</p>}
        </div>
        <div className="wine-stage-progress" aria-live="polite">
          <span>本卷共 {sections.length} 节</span>
          <b>当前第 {activeIndex + 1} 节</b>
        </div>
      </header>

      <nav
        ref={tabsRef}
        className="wine-stage-tabs"
        role="tablist"
        aria-label={`${title} 卷内专题`}
      >
        {sections.map((sec) => {
          const isActive = sec.id === activeSection.id;
          const tabId = `${stageId}-tab-${sec.id}`;
          const panelId = `${stageId}-panel-${sec.id}`;
          return (
            <button
              key={sec.id}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              data-testid={`wine-section-tab-${sec.id}`}
              className={isActive ? "wine-stage-tab active" : "wine-stage-tab"}
              onClick={() => selectSection(sec.id)}
            >
              <span className="wine-stage-tab__code">{sec.code}</span>
              <span className="wine-stage-tab__body">
                <strong>{sec.label}</strong>
                {sec.hint && <small>{sec.hint}</small>}
              </span>
              {sec.badge && <em className="wine-stage-tab__badge">{sec.badge}</em>}
            </button>
          );
        })}
      </nav>

      <div
        className="wine-stage-canvas"
        role="tabpanel"
        id={`${stageId}-panel-${activeSection.id}`}
        aria-labelledby={`${stageId}-tab-${activeSection.id}`}
        key={activeSection.id}
      >
        {activeSection.render()}
      </div>

      <footer className="wine-stage-pager" aria-label="卷内章节导览">
        {prevSec ? (
          <button
            type="button"
            className="wine-stage-pager-btn prev"
            onClick={() => selectSection(prevSec.id)}
          >
            ← 上一节 · {prevSec.label}
          </button>
        ) : prevVolume ? (
          <button
            type="button"
            className="wine-stage-pager-btn prev volume"
            onClick={prevVolume.onNavigate}
          >
            ← 上一卷 · {prevVolume.label}
          </button>
        ) : (
          <span className="wine-stage-pager-spacer" />
        )}

        <div
          className="wine-stage-dots"
          aria-label={`当前第 ${activeIndex + 1} 节，共 ${sections.length} 节：${activeSection.label}`}
        >
          <div className="wine-stage-dots-track">
            {sections.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                className={idx === activeIndex ? "wine-stage-dot active" : "wine-stage-dot"}
                aria-label={`切换到 ${sec.code} ${sec.label}`}
                aria-current={idx === activeIndex ? "step" : undefined}
                onClick={() => selectSection(sec.id)}
              />
            ))}
          </div>
          <span className="wine-stage-dots-meta">
            <b>
              {activeIndex + 1} / {sections.length}
            </b>
            <em>{activeSection.label}</em>
          </span>
        </div>

        {nextSec ? (
          <button
            type="button"
            className="wine-stage-pager-btn next"
            onClick={() => selectSection(nextSec.id)}
          >
            下一节 · {nextSec.label} →
          </button>
        ) : nextVolume ? (
          <button
            type="button"
            className="wine-stage-pager-btn next volume"
            onClick={nextVolume.onNavigate}
          >
            进入下一卷 · {nextVolume.label} →
          </button>
        ) : (
          <span className="wine-stage-pager-spacer" />
        )}
      </footer>
    </section>
  );
}
