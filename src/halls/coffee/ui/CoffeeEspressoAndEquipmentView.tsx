import { useEffect, useMemo, useState } from "react";
import { EditorialDrinkPhoto } from "../../../core/EditorialDrinkPhoto";
import type {
  BurrGeometryType,
  CoffeeCompendiumBundle,
  CoffeeEquipmentCategoryId,
  EspressoMachineArchitectureId,
} from "../types";

const GEAR_CATEGORIES: Array<[CoffeeEquipmentCategoryId, string]> = [
  ["espresso-machine", "意式浓缩咖啡机"],
  ["grinder-burr", "意式与手冲磨豆机"],
  ["kettle-scale-prep", "58mm布粉压粉与拉花缸"],
  ["science-lab", "流速秤与折光科学仪器"],
  ["dripper", "手冲滴滤杯"],
  ["immersion-pressure", "摩卡壶／爱乐压／法压"],
];

const BURRS: Array<[BurrGeometryType, string, string, string]> = [
  ["flat", "平刀 Flat Burr (64/83/98mm)", "高耸单峰粒径分布", "风味分离度极高、花果酸清晰干净、萃取率上限最高"],
  ["conical", "锥刀 Conical Burr (48/63/71mm)", "经典双峰粒径分布", "细粉与主粒径协同乳化，油脂丰厚、醇厚度与焦糖甜包覆感强"],
  ["ghost-tooth", "鬼齿 Ghost-Tooth (手冲专用)", "立体圆钝碾磨", "圆润醇甜、极低杂涩（仅限手冲/虹吸，不可磨意式极细粉）"],
];

const formatClock = (seconds: number) => {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const formatStageSpan = (startSec: number, endSec: number) => {
  if (endSec >= 3600) {
    const fmt = (s: number) => {
      if (s === 0) return "0m";
      if (s >= 3600) return `${Number((s / 3600).toFixed(1))}h`;
      return `${Math.round(s / 60)}m`;
    };
    return `${fmt(startSec)}–${fmt(endSec)}`;
  }
  return `${startSec}s–${endSec}s`;
};

export interface CoffeeEspressoAndEquipmentViewProps {
  bundle: CoffeeCompendiumBundle;
  selectedGearId: string | null;
  onSelectGear: (id: string | null) => void;
}

export function CoffeeEspressoAndEquipmentView({
  bundle,
  selectedGearId,
  onSelectGear,
}: CoffeeEspressoAndEquipmentViewProps) {
  const [subTab, setSubTab] = useState<"pourover-home" | "workflow" | "dialin" | "machines-gear">(
    () => (selectedGearId ? "machines-gear" : "pourover-home"),
  );
  const [gearSection, setGearSection] = useState<"all" | "boilers" | "burrs" | "museum">("all");
  const [archId, setArchId] = useState<EspressoMachineArchitectureId>(
    bundle.espressoArchitectures[2]?.id ?? "dual-boiler-saturated",
  );
  const [burr, setBurr] = useState<BurrGeometryType>("flat");
  const [gearCat, setGearCat] = useState<CoffeeEquipmentCategoryId>("espresso-machine");
  const [activeStepNo, setActiveStepNo] = useState<number>(1);
  const [activeDiagId, setActiveDiagId] = useState<string>(bundle.espressoDiagnoses[0]?.id ?? "");

  // Interactive Espresso Dial-In Simulator State
  const [simDose, setSimDose] = useState<number>(18.0);
  const [simRatio, setSimRatio] = useState<number>(2.0);
  const [simTemp, setSimTemp] = useState<number>(93);
  const [simGrindOffset, setSimGrindOffset] = useState<number>(0); // -3 (too fine) to +3 (too coarse)

  // First-Class Home Pour-Over & Brewing Bar State
  const [methodId, setMethodId] = useState(bundle.brewMethods[0]?.id ?? "hario-v60");
  const method = bundle.brewMethods.find((m) => m.id === methodId) ?? bundle.brewMethods[0];
  const [pourDose, setPourDose] = useState(method?.baseDoseGrams ?? 15);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<"countup" | "countdown">("countup");

  useEffect(() => {
    if (!selectedGearId) return;
    const found = bundle.equipment.find((g) => g.id === selectedGearId);
    if (found) {
      setGearCat(found.category);
      setSubTab("machines-gear");
      setGearSection((prev) => (prev === "boilers" || prev === "burrs" ? "museum" : prev));
    }
  }, [selectedGearId, bundle.equipment]);

  useEffect(() => {
    setPourDose(method?.baseDoseGrams ?? 15);
    setElapsed(0);
    setRunning(false);
  }, [method?.id]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setElapsed((t) => {
        if (!method || t >= method.totalTimeSec) {
          setRunning(false);
          return method?.totalTimeSec ?? t;
        }
        return t + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, method]);

  const activeArch =
    bundle.espressoArchitectures.find((a) => a.id === archId) ?? bundle.espressoArchitectures[0];
  const activeStep =
    bundle.espressoWorkflowSteps.find((s) => s.stepNo === activeStepNo) ?? bundle.espressoWorkflowSteps[0];
  const activeDiag =
    bundle.espressoDiagnoses.find((d) => d.id === activeDiagId) ?? bundle.espressoDiagnoses[0];

  const gearItems = bundle.equipment.filter((i) => i.category === gearCat);
  const selectedGear = bundle.equipment.find((i) => i.id === selectedGearId);

  // Espresso Simulator Calculations
  const simYield = Number((simDose * simRatio).toFixed(1));
  const simShotSeconds = Math.round(
    28 + (simDose - 18) * 2.2 + (simRatio - 2.0) * 7 - simGrindOffset * 5.5,
  );
  const simEyPct = Number(
    Math.min(
      25.5,
      Math.max(13.5, 20.0 + (simRatio - 2.0) * 2.4 - simGrindOffset * 1.6 + (simTemp - 92) * 0.35),
    ).toFixed(1),
  );
  const simTdsPct = Number((((simDose * (simEyPct / 100)) / simYield) * 100).toFixed(1));

  const simStatus = useMemo(() => {
    if (simShotSeconds < 20 || simEyPct < 17.5) {
      return {
        badge: "欠萃预警 (Under-Extracted)",
        color: "#C47A2C",
        advice: "流速过快、风味尖酸寡淡！请将磨豆机向【细 Fine】调 1–2 格，或提高粉液比/水温。",
      };
    }
    if (simShotSeconds > 37 || simEyPct > 22.5) {
      return {
        badge: "过萃/堵水预警 (Over-Extracted)",
        color: "#A93E31",
        advice: "粉饼阻力过大、尾段焦苦干涩！请将磨豆机向【粗 Coarse】调 1–2 格，或略降粉量/水温。",
      };
    }
    return {
      badge: "黄金金杯甜区 (Sweet Spot · 9 Bar)",
      color: "#3D6B59",
      advice:
        simRatio <= 1.5
          ? "当前处于 Ristretto 精萃区间：浓度极高、前中段焦糖果甜炸裂，极适合制作澳白与 Dirty。"
          : simRatio >= 2.3
            ? "当前处于 Lungo / 浅烘 SOE 延展区间：充分释放高海拔浅烘豆的花果酸甜。"
            : "当前处于经典 1:2 Espresso 黄金区间：酸、甜、苦与黄金虎斑油脂达到最佳平衡！",
    };
  }, [simShotSeconds, simEyPct, simRatio]);

  const activePourStage =
    method?.stages.find((s) => elapsed >= s.startSec && elapsed < s.endSec) ?? method?.stages.at(-1);

  const stageTargets = useMemo(() => {
    if (!method) return [];
    let runningWater = 0;
    return method.stages.map((s) => {
      const added = Math.round(pourDose * s.waterRatioMultiplier);
      runningWater += added;
      return { added, cumulative: runningWater };
    });
  }, [method, pourDose]);

  const displayedClock = method
    ? formatClock(timerMode === "countdown" ? Math.max(0, method.totalTimeSec - elapsed) : elapsed)
    : "00:00";

  return (
    <div className="coffee-volume">
      <header className="coffee-title">
        <span>CHAPTER 03 · BREWING BAR, ESPRESSO CRAFT &amp; GEAR</span>
        <h1>冲煮吧台 · 手冲居家与意式萃取全解</h1>
        <p>
          无论家里只有一只手冲滤杯/摩卡壶，还是拥有半自动意式机，这里把「居家手冲与冷萃计时」「意式 7 步标准流程」「太酸太苦调校诊所」与「核心器具原理」拆成四段清晰指南。
        </p>
      </header>

      <nav className="coffee-subtabs" role="tablist" aria-label="冲煮吧台与器具分段导航">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "pourover-home"}
          className={subTab === "pourover-home" ? "active" : ""}
          onClick={() => setSubTab("pourover-home")}
        >
          ① 手冲与居家冲煮台 ({bundle.brewMethods.length}法)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "workflow"}
          className={subTab === "workflow" ? "active" : ""}
          onClick={() => setSubTab("workflow")}
        >
          ② 意式浓缩 7 步标准流程
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "dialin"}
          className={subTab === "dialin" ? "active" : ""}
          onClick={() => setSubTab("dialin")}
        >
          ③ 调磨模拟与故障排错
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "machines-gear"}
          className={subTab === "machines-gear" ? "active" : ""}
          onClick={() => setSubTab("machines-gear")}
        >
          ④ 意式机锅炉、刀盘与器具库 ({bundle.equipment.length})
        </button>
      </nav>

      {/* ① 手冲与居家冲煮台（七大非意式冲煮交互计时台） */}
      {subTab === "pourover-home" && method && (
        <section id="espresso-sec-pourover-bench">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">HOME BREWING BAR · 7 SIGNATURE NON-ESPRESSO METHODS</span>
              <h2>手冲与居家冲煮台：V60、蛋糕杯、法压、爱乐压、虹吸、摩卡壶与冷萃</h2>
            </div>
            <span className="coffee-sec-sub">选好器具、滑动调整粉量自动算水量，跟随右侧暖木计时台完成每一段注水</span>
          </div>

          <div className="coffee-method-tabs">
            {bundle.brewMethods.map((m) => (
              <button
                type="button"
                className={m.id === method.id ? "active" : ""}
                key={m.id}
                onClick={() => setMethodId(m.id)}
              >
                {m.name}
                <small>{m.englishName}</small>
              </button>
            ))}
          </div>

          <div className="coffee-grind-strip" aria-label="四阶研磨度直观对照">
            <span>
              意式极细面粉（意式机基准）<b>200–280μm</b>
            </span>
            <span className={method.id === "moka-pot" || method.id === "aeropress" ? "active" : ""}>
              摩卡壶／爱乐压细盐 <b>350–550μm</b>
            </span>
            <span
              className={
                method.id === "hario-v60" || method.id === "kalita-wave" || method.id === "siphon" ? "active" : ""
              }
            >
              手冲／虹吸白砂糖 <b>600–800μm</b>
            </span>
            <span className={method.id === "french-press" || method.id === "cold-brew-ice-drip" ? "active" : ""}>
              法压／冷萃粗砂糖 <b>850–1100μm</b>
            </span>
          </div>

          <div className="coffee-brew-grid">
            <article className="coffee-sheet">
              <EditorialDrinkPhoto
                src={method.photoUrl}
                alt={method.name}
                aspectRatio="16/9"
                badge={method.filterType}
                caption={`${method.name} · ${method.grindLabel} (${method.grindMicrons})`}
                fallbackKind="craft-workshop"
              />
              <h3>
                {method.name} · {method.englishName}
              </h3>

              <label className="coffee-dose">
                <span>
                  投入粉量（10–30g 自由换算）：<strong>{pourDose} g</strong>
                </span>
                <input
                  type="range"
                  min="10"
                  max="30"
                  step="1"
                  value={pourDose}
                  onChange={(e) => setPourDose(Number(e.target.value))}
                />
              </label>

              <div className="coffee-recipe-matrix" style={{ margin: "0.75rem 0" }}>
                <div className="coffee-param-box">
                  <small>目标总水量</small>
                  <strong>{Math.round(pourDose * method.ratioNumber)} g</strong>
                </div>
                <div className="coffee-param-box">
                  <small>推荐粉水比</small>
                  <strong>1 : {method.ratioNumber}</strong>
                </div>
                <div className="coffee-param-box">
                  <small>推荐水温</small>
                  <strong>{method.waterTempCelsius} ℃</strong>
                </div>
              </div>

              <p style={{ fontSize: "0.82rem", color: "#7C685C", marginBottom: "0.55rem" }}>
                研磨参照：{method.grindLabel}（{method.grindMicrons} · 触感如{method.saltSugarAnalogy}） · 滤材：
                {method.filterType}
              </p>

              <ol className="coffee-timed-stages">
                {method.stages.map((s, i) => {
                  const target = stageTargets[i];
                  return (
                    <li className={activePourStage === s ? "active" : ""} key={s.label}>
                      <b>
                        {i + 1}. {s.label}
                        {target && target.added > 0 ? ` · 注至 ${target.cumulative}g` : ""}
                      </b>
                      <span>{formatStageSpan(s.startSec, s.endSec)}</span>
                      <p>{s.actionTip}</p>
                    </li>
                  );
                })}
              </ol>
            </article>

            <article className="coffee-timer">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem" }}>
                <small style={{ letterSpacing: "0.1em", color: "#E6C79C" }}>
                  LIVE BREWING STOPWATCH · 总时长 {formatClock(method.totalTimeSec)}
                </small>
              </div>
              <strong style={{ color: "#E6B174" }}>{displayedClock}</strong>
              <h3 style={{ color: "#FAF5EC", margin: "0.35rem 0 0.25rem" }}>
                {activePourStage?.label ?? "准备冲煮器具"}
              </h3>
              <p style={{ color: "#E8DDD0", maxWidth: "36ch" }}>{activePourStage?.actionTip}</p>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
                <button type="button" className="coffee-primary" onClick={() => setRunning(!running)}>
                  {running ? "暂停计时" : "开始分段计时"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setElapsed(0);
                  }}
                >
                  重置归零
                </button>
                <button
                  type="button"
                  onClick={() => setTimerMode((m) => (m === "countup" ? "countdown" : "countup"))}
                >
                  {timerMode === "countup" ? "切换倒计时" : "切换正计时"}
                </button>
              </div>

              <div
                style={{
                  marginTop: "1.15rem",
                  padding: "0.85rem 1rem",
                  background: "rgba(250, 245, 236, 0.07)",
                  border: "1px solid rgba(230, 177, 116, 0.28)",
                  borderRadius: "8px",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <small style={{ color: "#E6B174", display: "block", fontWeight: 700, marginBottom: "0.25rem" }}>
                  萃取物理学原理
                </small>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "#EFE6D8", lineHeight: 1.6 }}>
                  {method.scientificPrinciple}
                </p>
              </div>

              <p
                className="coffee-warning"
                style={{
                  marginTop: "0.75rem",
                  width: "100%",
                  textAlign: "left",
                  color: "#FAF5EC",
                  background: "rgba(169, 62, 49, 0.3)",
                  borderColor: "rgba(230, 177, 116, 0.42)",
                }}
              >
                <strong style={{ color: "#F5D0A9" }}>风味排错提示：</strong>
                {method.troubleshootingTip}
              </p>
            </article>
          </div>
        </section>
      )}

      {/* ② 意式浓缩 7 步标准流程 */}
      {subTab === "workflow" && (
        <section id="espresso-sec-7steps">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">ESPRESSO WORKFLOW · 7-STEP BARISTA STANDARD</span>
              <h2>意式浓缩 7 步标准流程：从养豆称重、布粉压粉到 9 Bar 萃取与蒸汽打奶</h2>
            </div>
            <span className="coffee-sec-sub">点击下方 7 步横向轨道，逐步掌握专业吧台的量化指标与底层科学</span>
          </div>

          <div className="coffee-step-rail" role="tablist" aria-label="意式浓缩七步横向流程轨">
            {bundle.espressoWorkflowSteps.map((step) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={activeStepNo === step.stepNo}
                className={activeStepNo === step.stepNo ? "active" : ""}
                onClick={() => setActiveStepNo(step.stepNo)}
              >
                <span className="coffee-step-no">0{step.stepNo}</span>
                <strong>{step.title}</strong>
              </button>
            ))}
          </div>

          {activeStep && (
            <div className="coffee-drink-lab" style={{ gridTemplateColumns: "minmax(280px, 0.85fr) minmax(0, 1.35fr)" }}>
              <EditorialDrinkPhoto
                src={activeStep.photoUrl}
                alt={activeStep.title}
                aspectRatio="4/3"
                badge={`STEP 0${activeStep.stepNo} · ${activeStep.englishTitle}`}
                caption={activeStep.targetMetric}
                fallbackKind="craft-workshop"
              />
              <div>
                <small>
                  STEP 0{activeStep.stepNo} · {activeStep.englishTitle}
                </small>
                <h2>{activeStep.title}</h2>
                <div className="coffee-origin-badge" style={{ display: "inline-block", margin: "0.4rem 0 0.8rem" }}>
                  量化控制指标：{activeStep.targetMetric}
                </div>

                <div className="coffee-stages-list">
                  <div className="coffee-stage-step" style={{ borderLeftColor: "#A85D32" }}>
                    <span className="coffee-stage-idx" style={{ background: "#A85D32", color: "#FAF5EC" }}>
                      标准动作
                    </span>
                    <p>{activeStep.coreAction}</p>
                  </div>
                  <div className="coffee-stage-step" style={{ borderLeftColor: "#3D6B59" }}>
                    <span className="coffee-stage-idx" style={{ background: "#3D6B59", color: "#FAF5EC" }}>
                      物理化学原理
                    </span>
                    <p>{activeStep.scientificPrinciple}</p>
                  </div>
                  <div className="coffee-stage-step" style={{ borderLeftColor: "#2B1D16" }}>
                    <span className="coffee-stage-idx" style={{ background: "#2B1D16", color: "#FAF5EC" }}>
                      冠军吧台诀窍
                    </span>
                    <p>{activeStep.proBaristaTip}</p>
                  </div>
                </div>

                <p className="coffee-warning" style={{ marginTop: "0.85rem" }}>
                  <strong>常见翻车诱因：</strong>
                  {activeStep.failureWarning}
                </p>

                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginTop: "0.9rem" }}>
                  <button
                    type="button"
                    className="coffee-mini-btn"
                    disabled={activeStepNo <= 1}
                    onClick={() => setActiveStepNo((n) => Math.max(1, n - 1))}
                  >
                    ← 上一步
                  </button>
                  <button
                    type="button"
                    className="coffee-mini-btn"
                    disabled={activeStepNo >= bundle.espressoWorkflowSteps.length}
                    onClick={() => setActiveStepNo((n) => Math.min(bundle.espressoWorkflowSteps.length, n + 1))}
                  >
                    下一步 →
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ③ 调磨模拟与故障排错 */}
      {subTab === "dialin" && (
        <section id="espresso-sec-dialin-diag">
          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">INTERACTIVE DIAL-IN SIMULATOR &amp; SHOT CLINIC</span>
              <h2>太酸太苦怎么调？交互式意式调磨模拟与五大故障诊所</h2>
            </div>
            <span className="coffee-sec-sub">滑动调节粉量、粉液比、水温与磨豆机粗细，实时查看萃取秒数与金杯甜区</span>
          </div>

          <div className="coffee-science-grid" style={{ marginBottom: "1.8rem" }}>
            <article className="coffee-sheet">
              <small>INTERACTIVE ESPRESSO DIAL-IN SIMULATOR</small>
              <h3>意式浓缩配方与调磨参数推演器</h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginTop: "0.8rem" }}>
                <label className="coffee-dose">
                  <span>
                    1. 入粉量 (Dose)：<strong>{simDose.toFixed(1)} g</strong>（建议匹配 18g 粉碗）
                  </span>
                  <input
                    type="range"
                    min="14"
                    max="22"
                    step="0.5"
                    value={simDose}
                    onChange={(e) => setSimDose(Number(e.target.value))}
                  />
                </label>

                <label className="coffee-dose">
                  <span>
                    2. 目标粉液比 (Brew Ratio)：<strong>1 : {simRatio.toFixed(1)}</strong>（目标接液重{" "}
                    <strong>{simYield} g</strong>）
                  </span>
                  <input
                    type="range"
                    min="1.2"
                    max="2.8"
                    step="0.1"
                    value={simRatio}
                    onChange={(e) => setSimRatio(Number(e.target.value))}
                  />
                </label>

                <label className="coffee-dose">
                  <span>
                    3. 磨豆机粗细微调 (Grind Offset)：
                    <strong>
                      {simGrindOffset === 0
                        ? "0 标准基准 (250μm)"
                        : simGrindOffset < 0
                          ? `调细 ${Math.abs(simGrindOffset)} 格 (流速变慢)`
                          : `调粗 +${simGrindOffset} 格 (流速变快)`}
                    </strong>
                  </span>
                  <input
                    type="range"
                    min="-3"
                    max="3"
                    step="1"
                    value={simGrindOffset}
                    onChange={(e) => setSimGrindOffset(Number(e.target.value))}
                  />
                </label>

                <label className="coffee-dose">
                  <span>
                    4. 冲煮头 PID 水温：<strong>{simTemp} ℃</strong>（深烘宜 90℃ · 浅烘 SOE 宜 93–94℃）
                  </span>
                  <input
                    type="range"
                    min="88"
                    max="96"
                    step="1"
                    value={simTemp}
                    onChange={(e) => setSimTemp(Number(e.target.value))}
                  />
                </label>
              </div>
            </article>

            <article
              className="coffee-sheet"
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <small className="coffee-sec-kicker">EXTRACTION TELEMETRY OUTPUT</small>
                  <span
                    style={{
                      padding: "0.24rem 0.68rem",
                      background: simStatus.color,
                      color: "#FAF5EC",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {simStatus.badge}
                  </span>
                </div>
                <h3 style={{ marginTop: "0.45rem" }}>
                  {simDose.toFixed(1)}g 粉 → 萃出 {simYield}g 浓缩液
                </h3>

                <div className="coffee-recipe-matrix" style={{ margin: "0.85rem 0" }}>
                  <div className="coffee-param-box">
                    <small>预计萃取总时长</small>
                    <strong>{simShotSeconds} 秒</strong>
                  </div>
                  <div className="coffee-param-box">
                    <small>估算萃取率 (EY%)</small>
                    <strong>{simEyPct}%</strong>
                  </div>
                  <div className="coffee-param-box">
                    <small>估算浓度 (TDS%)</small>
                    <strong>{simTdsPct}%</strong>
                  </div>
                </div>

                <blockquote className="coffee-tagline-quote">{simStatus.advice}</blockquote>
              </div>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.8rem" }}>
                <button
                  type="button"
                  className="coffee-mini-btn"
                  onClick={() => {
                    setSimDose(18);
                    setSimRatio(2.0);
                    setSimTemp(92);
                    setSimGrindOffset(0);
                  }}
                >
                  经典 1:2 预设
                </button>
                <button
                  type="button"
                  className="coffee-mini-btn"
                  onClick={() => {
                    setSimDose(19);
                    setSimRatio(1.4);
                    setSimTemp(91);
                    setSimGrindOffset(-1);
                  }}
                >
                  澳白短萃 Ristretto
                </button>
                <button
                  type="button"
                  className="coffee-mini-btn"
                  onClick={() => {
                    setSimDose(18);
                    setSimRatio(2.3);
                    setSimTemp(94);
                    setSimGrindOffset(0);
                  }}
                >
                  浅烘瑰夏 SOE
                </button>
              </div>
            </article>
          </div>

          <div className="coffee-sec-head">
            <div>
              <span className="coffee-sec-kicker">BOTTOMLESS PORTAFILTER &amp; STEAMING DIAGNOSTIC CLINIC</span>
              <h2>无底手柄与蒸汽打奶五大典型翻车症状 · 一步排错指南</h2>
            </div>
            <span className="coffee-sec-sub">对照出液形态与杯中口感，快速定位问题根源并执行修正</span>
          </div>

          <div className="coffee-filterbar">
            {bundle.espressoDiagnoses.map((d) => (
              <button
                key={d.id}
                type="button"
                className={activeDiag?.id === d.id ? "active" : ""}
                onClick={() => setActiveDiagId(d.id)}
              >
                {d.symptomTitle.split(" · ")[0]}
              </button>
            ))}
          </div>

          {activeDiag && (
            <article className="coffee-sheet" style={{ borderLeft: `6px solid ${activeDiag.accentHex}` }}>
              <small>
                {activeDiag.englishName} · {activeDiag.timeAndFlowMetric}
              </small>
              <h3>{activeDiag.symptomTitle}</h3>
              <p>
                <strong>无底手柄肉眼特征：</strong>
                {activeDiag.visualCueOnBottomless}
              </p>
              <p>
                <strong>杯中味觉缺陷：</strong>
                {activeDiag.cupTasteDefect}
              </p>
              <div className="coffee-science-grid" style={{ marginTop: "0.85rem" }}>
                <div className="coffee-sheet" style={{ background: "#FCF0EC" }}>
                  <h3 style={{ color: "#9E3326", fontSize: "0.92rem" }}>✕ 根本原因排查</h3>
                  <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.83rem", lineHeight: 1.6 }}>
                    {activeDiag.rootCauses.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="coffee-sheet" style={{ background: "#EDF4F0" }}>
                  <h3 style={{ color: "#2E5A49", fontSize: "0.92rem" }}>✓ 一步到位修正方案</h3>
                  <ol style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.83rem", lineHeight: 1.6 }}>
                    {activeDiag.fixActions.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          )}
        </section>
      )}

      {/* ④ 意式机锅炉、刀盘与器具博物馆 */}
      {subTab === "machines-gear" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="coffee-filterbar" role="group" aria-label="器具模块快捷视图">
            {[
              ["all", "全部展示"],
              ["boilers", "1. 意式机锅炉与冲煮头架构 (4)"],
              ["burrs", "2. 磨豆机刀盘物理与金杯九宫格"],
              ["museum", `3. 精品器具博物馆 (${bundle.equipment.length})`],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={gearSection === id ? "active" : ""}
                onClick={() => setGearSection(id as typeof gearSection)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* 1. 四大意式机锅炉与变压架构 */}
          {(gearSection === "all" || gearSection === "boilers") && (
            <section id="espresso-sec-machines">
              <div className="coffee-sec-head">
                <div>
                  <span className="coffee-sec-kicker">GEAR PART 1 · ESPRESSO MACHINE BOILER &amp; GROUP ARCHITECTURES</span>
                  <h2>意式咖啡机四大内部架构：单锅炉 vs E61 热交换 vs 双锅炉饱和式 vs 变压机</h2>
                </div>
                <span className="coffee-sec-sub">选购意式机最核心的是内部锅炉温控水路、蒸汽并发力与冲煮头结构</span>
              </div>

              <div className="coffee-filterbar">
                {bundle.espressoArchitectures.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={archId === item.id ? "active" : ""}
                    onClick={() => setArchId(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {activeArch && (
                <div className="coffee-drink-lab" style={{ gridTemplateColumns: "minmax(290px, 0.95fr) minmax(0, 1.25fr)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                    <EditorialDrinkPhoto
                      src={activeArch.photoUrl}
                      alt={activeArch.name}
                      aspectRatio="4/3"
                      badge={activeArch.kicker}
                      caption={`代表机型：${activeArch.representativeModels.slice(0, 2).join(" / ")}`}
                      fallbackKind="craft-workshop"
                    />

                    <article className="coffee-sheet">
                      <small>PRESSURE &amp; THERMAL TELEMETRY · 压力与温控特征图</small>
                      <svg
                        viewBox="0 0 460 185"
                        style={{ width: "100%", height: "auto", marginTop: "0.45rem" }}
                        role="img"
                        aria-label={`${activeArch.name}压力与温度曲线`}
                      >
                        <rect
                          x="35"
                          y="15"
                          width="405"
                          height="135"
                          rx="6"
                          fill="#FAF5EC"
                          stroke="#D8CBB8"
                          strokeWidth="1.5"
                        />
                        <line x1="35" y1="60" x2="440" y2="60" stroke="#A85D32" strokeDasharray="4 4" />
                        <text x="42" y="54" fontSize="10" fill="#A85D32" fontWeight="700">
                          9 Bar 标准乳化压力线 / 92.0℃ 黄金温区
                        </text>
                        {activeArch.id === "lever-pressure-profile" ? (
                          <path
                            d="M35 145 L95 118 L145 48 C210 50, 310 82, 415 98 L430 145"
                            fill="rgba(61, 107, 89, 0.16)"
                            stroke="#3D6B59"
                            strokeWidth="4"
                          />
                        ) : activeArch.id === "dual-boiler-saturated" ? (
                          <path
                            d="M35 145 L85 120 L110 60 L410 60 L425 145"
                            fill="rgba(168, 93, 50, 0.18)"
                            stroke="#A85D32"
                            strokeWidth="4"
                          />
                        ) : activeArch.id === "heat-exchanger-e61" ? (
                          <path
                            d="M35 145 C65 130, 95 115, 125 60 L405 62 L425 145"
                            fill="rgba(169, 62, 49, 0.16)"
                            stroke="#A93E31"
                            strokeWidth="4"
                          />
                        ) : (
                          <path
                            d="M35 145 L75 62 L145 58 L240 65 L340 57 L410 63 L425 145"
                            fill="rgba(43, 29, 22, 0.14)"
                            stroke="#2B1D16"
                            strokeWidth="3.5"
                          />
                        )}
                        <text x="52" y="168" fontSize="11" fill="#7C685C">
                          0–6s 预浸期
                        </text>
                        <text x="195" y="168" fontSize="11" fill="#2B1D16" fontWeight="600">
                          6–20s 9Bar 主萃乳化期
                        </text>
                        <text x="345" y="168" fontSize="11" fill="#7C685C">
                          20–28s 尾段截流
                        </text>
                      </svg>
                    </article>
                  </div>

                  <div>
                    <small>{activeArch.kicker}</small>
                    <h2>
                      {activeArch.name} <small>({activeArch.englishName})</small>
                    </h2>
                    <p style={{ margin: "0.5rem 0 0.9rem" }}>{activeArch.boilerAndWaterPath}</p>

                    <div
                      className="coffee-recipe-matrix"
                      style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginBottom: "0.9rem" }}
                    >
                      <div className="coffee-param-box">
                        <small>水温稳定性 (Thermal Stability)</small>
                        <strong style={{ fontSize: "0.86rem" }}>{activeArch.tempStability}</strong>
                      </div>
                      <div className="coffee-param-box">
                        <small>萃取与蒸汽协同能力</small>
                        <strong style={{ fontSize: "0.86rem" }}>{activeArch.steamAndBrewConcurrency}</strong>
                      </div>
                      <div className="coffee-param-box">
                        <small>水泵与压力曲线特征</small>
                        <strong style={{ fontSize: "0.86rem" }}>{activeArch.pressureProfileFeature}</strong>
                      </div>
                      <div className="coffee-param-box">
                        <small>适合人群与场景</small>
                        <strong style={{ fontSize: "0.86rem" }}>{activeArch.targetScenario}</strong>
                      </div>
                    </div>

                    <div className="coffee-tags" style={{ marginBottom: "0.75rem" }}>
                      {activeArch.representativeModels.map((m) => (
                        <span key={m}>代表机型：{m}</span>
                      ))}
                    </div>

                    <div className="coffee-science-grid" style={{ marginBottom: "0.85rem" }}>
                      <div className="coffee-sheet" style={{ background: "#EDF4F0" }}>
                        <h3 style={{ color: "#3D6B59", fontSize: "0.95rem" }}>✓ 核心优势</h3>
                        <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.82rem", lineHeight: 1.6 }}>
                          {activeArch.pros.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="coffee-sheet" style={{ background: "#FCF0EC" }}>
                        <h3 style={{ color: "#A93E31", fontSize: "0.95rem" }}>△ 局限与注意点</h3>
                        <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.82rem", lineHeight: 1.6 }}>
                          {activeArch.cons.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <blockquote className="coffee-tagline-quote">
                      <strong>吧台实战口诀：</strong>
                      {activeArch.baristaKeyTip}
                    </blockquote>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 2. 磨豆机刀盘物理与 SCA 金杯九宫格 */}
          {(gearSection === "all" || gearSection === "burrs") && (
            <section id="espresso-sec-burrs">
              <div className="coffee-sec-head">
                <div>
                  <span className="coffee-sec-kicker">GEAR PART 2 · GRINDER BURR PHYSICS &amp; GOLDEN CUP MATRIX</span>
                  <h2>为什么「磨豆机比咖啡机更重要」？三大刀盘几何与金杯萃取坐标</h2>
                </div>
                <span className="coffee-sec-sub">真正决定水流阻力和风味分离度的，是刀盘切出的咖啡粉粒径分布</span>
              </div>

              <div className="coffee-burr-tabs">
                {BURRS.map(([id, name, distribution, cup]) => (
                  <button
                    type="button"
                    className={burr === id ? "active" : ""}
                    key={id}
                    onClick={() => setBurr(id)}
                  >
                    <b>{name}</b>
                    <span>{distribution}</span>
                    <small>{cup}</small>
                  </button>
                ))}
              </div>

              <div className="coffee-science-grid">
                <article className="coffee-sheet">
                  <h3>刀盘齿形与粒径分布曲线 (Particle Size Distribution)</h3>
                  <svg viewBox="0 0 520 250" className="coffee-burr-svg" role="img" aria-label="刀盘齿形科学比较">
                    {burr === "conical" ? (
                      <g fill="#A85D32" stroke="#2B1D16" strokeWidth="2.8">
                        <path d="M95 30L220 215H45Z" />
                        <path d="M110 65L180 200H70Z" fill="#FAF5EC" />
                      </g>
                    ) : burr === "flat" ? (
                      <g fill="#A85D32" stroke="#2B1D16" strokeWidth="2.8">
                        <circle cx="130" cy="125" r="98" />
                        <circle cx="130" cy="125" r="42" fill="#FAF5EC" />
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                          <path
                            key={a}
                            d="M130 25L148 78L112 78Z"
                            fill="#C47A40"
                            transform={`rotate(${a} 130 125)`}
                          />
                        ))}
                      </g>
                    ) : (
                      <g fill="#A85D32" stroke="#2B1D16" strokeWidth="2.6">
                        {Array.from({ length: 9 }, (_, i) => (
                          <path
                            key={i}
                            d={`M${35 + i * 24} 200L${55 + i * 24} ${i % 2 ? 55 : 30}L${75 + i * 24} 200Z`}
                          />
                        ))}
                      </g>
                    )}
                    <g transform="translate(285 20)">
                      <path
                        d={
                          burr === "flat"
                            ? "M0 195 C70 195 75 18 115 18 S155 195 210 195"
                            : burr === "conical"
                              ? "M0 195 C25 188 42 98 68 95 S105 172 132 162 S162 42 195 40 S210 185 220 195"
                              : "M0 195 C40 190 65 75 110 70 S175 188 215 195"
                        }
                        fill="rgba(168, 93, 50, 0.24)"
                        stroke="#A85D32"
                        strokeWidth="4"
                      />
                      <text x="110" y="222" textAnchor="middle" fontSize="12" fill="#2B1D16" fontWeight="600">
                        粒径分布曲线 (
                        {burr === "flat"
                          ? "高耸单峰 · 高清晰度"
                          : burr === "conical"
                            ? "主峰+细粉双峰 · 高醇厚度"
                            : "宽圆单峰 · 手冲甜润"}
                        )
                      </text>
                    </g>
                  </svg>
                </article>

                <article className="coffee-sheet">
                  <h3>SCA 金杯萃取九宫格（浓度 TDS × 萃取率 EXT）</h3>
                  <div className="coffee-gold-grid">
                    {[
                      "高浓欠萃 (Ristretto偏酸)",
                      "浓而平衡 (标准意式甜区)",
                      "高浓过萃 (死堵焦苦)",
                      "欠萃尖酸 (流速过快)",
                      "黄金金杯甜区 (18%–22% EXT)",
                      "过萃苦涩 (尾段发白)",
                      "酸薄寡淡 (粉少水多)",
                      "清淡平衡 (手冲/美式)",
                      "稀薄苦水 (通道效应)",
                    ].map((x) => (
                      <span className={x.includes("甜区") ? "gold" : ""} key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                  <p style={{ marginTop: "0.55rem", fontSize: "0.82rem", color: "#7C685C" }}>
                    <strong style={{ color: "#2B1D16" }}>核心区别：</strong>
                    「浓度 TDS（意式约8%–12%，手冲约1.3%）」代表咖啡液有多浓稠；「萃取率 EXT（黄金区间 18%–22%）」代表从咖啡粉里溶出了多少比例的可溶物。
                  </p>
                </article>
              </div>
            </section>
          )}

          {/* 3. 全套器具博物馆 */}
          {(gearSection === "all" || gearSection === "museum") && (
            <section id="espresso-sec-gear-museum">
              <div className="coffee-sec-head">
                <div>
                  <span className="coffee-sec-kicker">GEAR PART 3 · COFFEE EQUIPMENT MUSEUM ({bundle.equipment.length} ITEMS)</span>
                  <h2>精品咖啡核心器具库：意式机、磨豆机、布粉秤具与居家手冲器材</h2>
                </div>
                <span className="coffee-sec-sub">按类别挑选任意器具，查看其流体力学原理、杯中风味影响与咖啡师养护诀窍</span>
              </div>

              <div className="coffee-filterbar">
                {GEAR_CATEGORIES.map(([id, label]) => (
                  <button
                    type="button"
                    className={gearCat === id ? "active" : ""}
                    key={id}
                    onClick={() => setGearCat(id)}
                  >
                    {label} ({bundle.equipment.filter((e) => e.category === id).length})
                  </button>
                ))}
              </div>

              <div className="coffee-equipment-grid">
                {gearItems.map((item) => (
                  <article
                    className={`coffee-equipment-card ${selectedGearId === item.id ? "active" : ""}`}
                    key={item.id}
                    onClick={() => onSelectGear(item.id)}
                  >
                    <EditorialDrinkPhoto
                      src={item.photoUrl}
                      alt={item.name}
                      aspectRatio="4/3"
                      badge={item.englishName}
                      caption={item.inventorOrOrigin}
                      fallbackKind="craft-workshop"
                    />
                    <h3>{item.name}</h3>
                    <small>{item.coreMaterialAndSpec}</small>
                    <p>
                      <b>机械与流体原理</b>
                      {item.fluidOrGrindMechanics}
                    </p>
                    <p>
                      <b>杯中风味影响</b>
                      {item.particleOrCupImpact}
                    </p>
                    <p>
                      <b>优缺点权衡</b>
                      {item.prosAndCons}
                    </p>
                    <blockquote>
                      <b>实战保养与技巧</b>
                      {item.baristaProTip}
                    </blockquote>
                  </article>
                ))}
              </div>

              {selectedGear && (
                <aside className="coffee-selected-strip">
                  <b>当前定位设备：{selectedGear.name}</b>
                  <span>{selectedGear.baristaProTip}</span>
                  <button type="button" onClick={() => onSelectGear(null)}>
                    收起
                  </button>
                </aside>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
