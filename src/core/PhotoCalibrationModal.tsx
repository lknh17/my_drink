import { useEffect, useMemo, useState } from "react";
import type { DrinkDomainHallId, DrinkRouteTarget } from "./types";
import { assetUrl } from "../lib/assetUrl";

interface LedgerEntry {
  id: string;
  title?: string;
  hall?: string;
  sourceKind?: string;
  width?: number;
  height?: number;
  bytes?: number;
  sourceProvider?: string;
  sourceTitle?: string;
  sourceUrl?: string;
  semanticScore?: number;
  totalScore?: number;
  status?: string;
  query?: string;
  needsRecheck?: boolean;
}

interface Candidate {
  url: string;
  title: string;
  width: number;
  height: number;
  provider: string;
  semanticScore: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (target: DrinkRouteTarget) => void;
  scopedHall?: DrinkDomainHallId;
}

const ALL_FILTERS = [
  ["all", "全部"],
  ["tea", "中华茶志"],
  ["baijiu", "国酿·白酒"],
  ["beer", "麦律·啤酒"],
  ["curated", "葡萄/烈酒/调酒"],
  ["coffee", "精品咖啡"],
  ["craft", "制作工序实拍"],
  ["warning", "待复核/低分预警"],
] as const;

const SCOPED_FILTERS: Record<DrinkDomainHallId, Array<[string, string]>> = {
  tea: [
    ["all", "茶志全部"],
    ["tea", "名茶/茶山/茶器"],
    ["craft", "制茶工序实拍"],
    ["warning", "待复核/低分预警"],
  ],
  wine: [
    ["all", "酒志全部"],
    ["baijiu", "国酿·白酒"],
    ["beer", "麦律·啤酒"],
    ["curated", "葡萄/烈酒/调酒"],
    ["craft", "酿造蒸馏工序实拍"],
    ["warning", "待复核/低分预警"],
  ],
  coffee: [
    ["all", "咖啡志全部"],
    ["coffee", "豆种/产区/饮品/品牌"],
    ["craft", "后制与冲煮实拍"],
    ["warning", "待复核/低分预警"],
  ],
};

function hallForEntry(entry: LedgerEntry): DrinkDomainHallId | "other" {
  const kind = entry.sourceKind ?? "";
  if (entry.hall === "tea" || entry.hall === "wine" || entry.hall === "coffee") return entry.hall;
  if (kind.startsWith("tea") || kind === "teaware") return "tea";
  if (kind.startsWith("coffee")) return "coffee";
  if (
    kind.startsWith("baijiu") ||
    kind.startsWith("beer") ||
    kind.startsWith("grape") ||
    kind.startsWith("spirit") ||
    kind.startsWith("cocktail")
  ) {
    return "wine";
  }
  return "other";
}

function groupFor(entry: LedgerEntry) {
  const kind = entry.sourceKind ?? "";
  if (kind === "craft-step") return "craft";
  if (kind.startsWith("baijiu")) return "baijiu";
  if (kind.startsWith("beer")) return "beer";
  if (
    [
      "grape-specimen",
      "grape-region",
      "grape-oak-glass",
      "spirit-specimen",
      "spirit-glass-ritual",
      "cocktail-specimen",
    ].includes(kind)
  ) {
    return "curated";
  }
  if (kind.startsWith("coffee-") || entry.hall === "coffee") return "coffee";
  if (entry.hall === "tea") return "tea";
  return entry.hall ?? "other";
}

function routeFor(entry: LedgerEntry): DrinkRouteTarget {
  const kind = entry.sourceKind ?? "";
  if (kind === "tea-monograph") return { hall: "tea", sub: "monographs", tea: entry.id };
  if (kind === "tea-mountain") return { hall: "tea", sub: "terroir", mtn: entry.id };
  if (kind === "teaware") return { hall: "tea", sub: "teaware", ware: entry.id };
  if (kind === "baijiu-monograph") return { hall: "wine", wing: "baijiu", wsub: "monographs", specimen: entry.id };
  if (kind === "baijiu-zone") return { hall: "wine", wing: "baijiu", wsub: "terroir", zone: entry.id };
  if (kind === "baijiu-vessel") return { hall: "wine", wing: "baijiu", wsub: "vessels", wsec: "cabinet", specimen: entry.id };
  if (kind === "beer-monograph") return { hall: "wine", wing: "beer", wsub: "taplist", specimen: entry.id };
  if (kind === "coffee-specimen" || kind === "coffee-bean") {
    return { hall: "coffee", csub: "beans-origins", specimen: entry.id };
  }
  if (kind === "coffee-origin") return { hall: "coffee", csub: "beans-origins", origin: entry.id };
  if (kind === "coffee-drink") return { hall: "coffee", csub: "beverages", drink: entry.id };
  if (kind === "coffee-brew") return { hall: "coffee", csub: "espresso-craft" };
  if (kind === "coffee-equipment") return { hall: "coffee", csub: "espresso-craft", gear: entry.id };
  if (kind === "coffee-brand") return { hall: "coffee", csub: "brands", brand: entry.id };
  if (kind === "coffee-ecology") return { hall: "coffee", csub: "brands" };
  if (kind === "grape-region") return { hall: "wine", wing: "grape", wsub: "terroir", wsec: "china-terroir", zone: entry.id };
  if (kind === "grape-oak-glass") {
    const isOak = ["allier-troncais-oak", "american-white-oak", "slavonian-botti", "toast-lab"].includes(entry.id);
    return { hall: "wine", wing: "grape", wsub: "sommelier", wsec: isOak ? "oak" : "stemware" };
  }
  if (kind === "spirit-glass-ritual") return { hall: "wine", wing: "spirits", wsub: "distill-ritual", wsec: "glassware" };
  if (kind === "craft-step") {
    if (entry.hall === "tea") return { hall: "tea", sub: "spectrum" };
    if (entry.hall === "coffee") return { hall: "coffee", csub: "beans-origins" };
    if (entry.id.includes("baijiu")) return { hall: "wine", wing: "baijiu", wsub: "craft", wsec: "steps" };
    if (entry.id.includes("beer")) return { hall: "wine", wing: "beer", wsub: "craft", wsec: "brewing" };
    if (entry.id.includes("grape")) return { hall: "wine", wing: "grape", wsub: "sommelier", wsec: "vinification" };
    if (entry.id.includes("spirits")) return { hall: "wine", wing: "spirits", wsub: "distill-ritual", wsec: "distillation" };
    if (entry.id.includes("cocktail")) return { hall: "wine", wing: "cocktails", wsub: "craft", wsec: "thermodynamics" };
  }
  if (kind.startsWith("grape")) {
    return { hall: "wine", wing: "grape", wsub: "monographs", specimen: entry.id };
  }
  if (kind.startsWith("spirit")) {
    return { hall: "wine", wing: "spirits", wsub: "monographs", specimen: entry.id };
  }
  return { hall: "wine", wing: "cocktails", wsub: "menu", specimen: entry.id };
}

export function PhotoCalibrationModal({ open, onClose, onNavigate, scopedHall }: Props) {
  const [items, setItems] = useState<LedgerEntry[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<LedgerEntry | null>(null);
  const [query, setQuery] = useState("");
  const [directUrl, setDirectUrl] = useState("");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [cacheVersion, setCacheVersion] = useState(Date.now());

  const loadLedger = async () => {
    const response = await fetch(`${assetUrl("/photos/semantic-ledger.json")}?v=${Date.now()}`);
    if (!response.ok) throw new Error("无法读取配图语义账本");
    const data = await response.json();
    setItems(Object.values(data.items ?? {}));
  };

  useEffect(() => {
    if (!open) return;
    loadLedger().catch((error) => setMessage(String(error)));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, onClose]);

  const scopedItems = useMemo(
    () => (scopedHall ? items.filter((item) => hallForEntry(item) === scopedHall) : items),
    [items, scopedHall],
  );

  const summary = useMemo(
    () => ({
      total: scopedItems.length,
      verified: scopedItems.filter((item) => item.status === "VERIFIED").length,
    }),
    [scopedItems],
  );

  const visible = useMemo(
    () =>
      scopedItems.filter((item) => {
        const warning = item.status !== "VERIFIED" || item.needsRecheck || (item.semanticScore ?? 0) < 65;
        if (filter === "warning" ? !warning : filter !== "all" && groupFor(item) !== filter) return false;
        const needle = search.trim().toLowerCase();
        return !needle || `${item.id} ${item.title} ${item.sourceTitle}`.toLowerCase().includes(needle);
      }),
    [scopedItems, filter, search],
  );

  const openEditor = (entry: LedgerEntry) => {
    setSelected(entry);
    setQuery(entry.query ?? entry.title ?? entry.id);
    setDirectUrl("");
    setCandidates([]);
    setMessage("");
  };

  const findCandidates = async () => {
    if (!selected) return;
    setBusy(true);
    setMessage("正在检索高清候选图…");
    try {
      const params = new URLSearchParams({ id: selected.id, q: query });
      const response = await fetch(`${assetUrl("__photo_audit/candidates")}?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "候选检索失败");
      setCandidates(data);
      setMessage(data.length ? `找到 ${data.length} 张候选图` : "未找到合格候选图，请调整关键词");
    } catch (error) {
      setMessage(String(error));
    } finally {
      setBusy(false);
    }
  };

  const applyUrl = async (url: string, title = "") => {
    if (!selected || !url) return;
    setBusy(true);
    setMessage("正在下载、验清晰度并写入语义账本…");
    try {
      const response = await fetch(assetUrl("__photo_audit/apply"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selected.id, url, title, query }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "校准写入失败");
      await loadLedger();
      setCacheVersion(data.timestamp ?? Date.now());
      setSelected((prev) => (prev ? { ...prev, ...data.entry } : prev));
      setMessage(`已校准：${data.entry.width} × ${data.entry.height} · ${Math.round(data.entry.bytes / 1024)} KB`);
    } catch (error) {
      setMessage(String(error));
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  const filters = scopedHall ? SCOPED_FILTERS[scopedHall] : ALL_FILTERS;
  const headingTitle =
    scopedHall === "tea"
      ? "茗典 · 茶志配图语义巡检与校准台"
      : scopedHall === "wine"
        ? "醺典 · 酒志配图语义巡检与校准台"
        : scopedHall === "coffee"
          ? "咖典 · 咖啡志配图语义巡检与校准台"
          : "全馆配图语义巡检与数据校准工作台";

  return (
    <div className="photo-calibration-modal" role="dialog" aria-modal="true" aria-label={headingTitle}>
      <header>
        <div>
          <small>PHOTO SEMANTIC AUDIT · LOCAL CURATION DESK</small>
          <h2>{headingTitle}</h2>
          <p>
            {summary.verified} / {summary.total} 张通过高清校验
          </p>
        </div>
        <button onClick={onClose} aria-label="关闭配图校准">
          ×
        </button>
      </header>
      <nav>
        {filters.map(([id, label]) => (
          <button key={id} className={filter === id ? "on" : ""} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索名称、工序或资产 ID…" />
      </nav>
      <main>
        <section className="photo-calibration-grid" aria-label={`当前显示 ${visible.length} 张配图`}>
          {visible.map((entry) => (
            <article
              key={entry.id}
              className={entry.status !== "VERIFIED" || (entry.semanticScore ?? 0) < 65 ? "warning" : ""}
            >
              <img src={`${assetUrl(`/photos/${entry.id}.jpg`)}?v=${cacheVersion}`} alt={entry.title ?? entry.id} loading="lazy" />
              <div>
                <small>
                  {entry.sourceKind} · {entry.id}
                </small>
                <h3>{entry.title ?? entry.id}</h3>
                <p>
                  {entry.width ?? 0} × {entry.height ?? 0} · {Math.round((entry.bytes ?? 0) / 1024)} KB
                </p>
                <p>
                  {entry.sourceProvider ?? "none"} · 语义 {entry.semanticScore ?? 0}
                </p>
                <em title={entry.sourceTitle}>{entry.sourceTitle || "暂无来源标题"}</em>
              </div>
              <button onClick={() => openEditor(entry)}>校准换图</button>
            </article>
          ))}
        </section>
        {selected && (
          <aside className="photo-calibration-drawer">
            <button className="drawer-close" onClick={() => setSelected(null)}>
              ×
            </button>
            <small>CALIBRATING · {selected.id}</small>
            <h3>{selected.title}</h3>
            <img
              className="current-photo"
              src={`${assetUrl(`/photos/${selected.id}.jpg`)}?v=${cacheVersion}`}
              alt={selected.title ?? selected.id}
            />
            <label>
              高精度检索词
              <textarea value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <button disabled={busy} onClick={findCandidates}>
              检索 8 张高清候选
            </button>
            <div className="photo-candidates">
              {candidates.map((candidate) => (
                <button
                  key={candidate.url}
                  disabled={busy}
                  onClick={() => applyUrl(candidate.url, candidate.title)}
                >
                  <img src={candidate.url} alt={candidate.title} />
                  <span>
                    {candidate.width} × {candidate.height} · {candidate.semanticScore} 分
                  </span>
                  <em>{candidate.title}</em>
                </button>
              ))}
            </div>
            <label>
              或粘贴图片直链
              <input
                value={directUrl}
                onChange={(e) => setDirectUrl(e.target.value)}
                placeholder="https://…/photo.jpg"
              />
            </label>
            <button disabled={busy || !directUrl} onClick={() => applyUrl(directUrl)}>
              下载并立即校准
            </button>
            <button
              className="navigate"
              onClick={() => {
                onNavigate(routeFor(selected));
                onClose();
              }}
            >
              跳转至所在展席
            </button>
            {message && <p className="calibration-message">{message}</p>}
          </aside>
        )}
      </main>
    </div>
  );
}
