import { useId } from "react";
import type { CocktailGlassKind, CocktailIngredientPart } from "../../types";

export interface CocktailGlassIllustrationProps {
  glassKind: CocktailGlassKind;
  ingredients?: CocktailIngredientPart[];
  liquorColorHex?: string;
  glassLabel?: string;
  iceSpec?: string;
  garnish?: string;
  compact?: boolean;
  className?: string;
}

interface GlassGeometry {
  bowlClipPath: string;
  outlinePaths: string[];
  liquidTopY: number;
  liquidBottomY: number;
  glossX: number;
  glossTopY: number;
  glossBottomY: number;
  defaultLabel: string;
}

const GLASS_GEOMETRIES: Record<CocktailGlassKind, GlassGeometry> = {
  rocks: {
    bowlClipPath: "M48 64 H152 L145 184 Q144 190 136 190 H64 Q56 190 55 184 Z",
    outlinePaths: [
      "M46 62 H154 L146 198 Q145 208 134 208 H66 Q55 208 54 198 Z",
      "M55 186 Q100 192 145 186",
    ],
    liquidTopY: 82,
    liquidBottomY: 189,
    glossX: 64,
    glossTopY: 74,
    glossBottomY: 178,
    defaultLabel: "古典杯 · Rocks",
  },
  martini: {
    bowlClipPath: "M34 46 H166 L104 128 Q100 133 96 128 Z",
    outlinePaths: [
      "M32 45 H168 L103 130 V201 H134 Q138 201 138 206 H62 Q62 201 66 201 H97 V130 Z",
    ],
    liquidTopY: 57,
    liquidBottomY: 131,
    glossX: 62,
    glossTopY: 56,
    glossBottomY: 96,
    defaultLabel: "马天尼三角杯 · Martini",
  },
  coupe: {
    bowlClipPath: "M38 56 H162 Q162 114 100 118 Q38 114 38 56 Z",
    outlinePaths: [
      "M36 55 H164 Q164 116 103 120 V201 H135 Q139 201 139 206 H61 Q61 201 65 201 H97 V120 Q36 116 36 55 Z",
    ],
    liquidTopY: 64,
    liquidBottomY: 118,
    glossX: 56,
    glossTopY: 64,
    glossBottomY: 102,
    defaultLabel: "高脚碟形杯 · Coupe",
  },
  highball: {
    bowlClipPath: "M64 28 H136 L132 194 Q131 198 125 198 H75 Q69 198 68 194 Z",
    outlinePaths: [
      "M62 26 H138 L133 203 Q132 210 124 210 H76 Q68 210 67 203 Z",
      "M68 196 Q100 200 132 196",
    ],
    liquidTopY: 44,
    liquidBottomY: 197,
    glossX: 76,
    glossTopY: 38,
    glossBottomY: 186,
    defaultLabel: "高球长饮杯 · Highball",
  },
  margarita: {
    bowlClipPath:
      "M32 50 H168 Q162 88 128 94 Q124 126 100 130 Q76 126 72 94 Q38 88 32 50 Z",
    outlinePaths: [
      "M30 49 H170 Q164 90 128 96 Q124 128 103 132 V201 H136 Q140 201 140 206 H60 Q60 201 64 201 H97 V132 Q76 128 72 96 Q36 90 30 49 Z",
    ],
    liquidTopY: 59,
    liquidBottomY: 130,
    glossX: 52,
    glossTopY: 58,
    glossBottomY: 84,
    defaultLabel: "玛格丽特杯 · Margarita",
  },
  "spritz-wine": {
    bowlClipPath:
      "M58 38 H142 Q158 90 144 126 Q130 148 100 150 Q70 148 56 126 Q42 90 58 38 Z",
    outlinePaths: [
      "M56 36 H144 Q160 90 146 128 Q132 150 103 152 V201 H135 Q139 201 139 206 H61 Q61 201 65 201 H97 V152 Q68 150 54 128 Q40 90 56 36 Z",
    ],
    liquidTopY: 64,
    liquidBottomY: 150,
    glossX: 66,
    glossTopY: 52,
    glossBottomY: 126,
    defaultLabel: "大肚开胃杯 · Spritz",
  },
};

export function CocktailGlassIllustration({
  glassKind,
  ingredients,
  liquorColorHex = "#155E58",
  glassLabel,
  iceSpec,
  garnish = "",
  compact = false,
  className = "",
}: CocktailGlassIllustrationProps) {
  const uid = useId().replace(/:/g, "");
  const geo = GLASS_GEOMETRIES[glassKind];
  const clipId = `cocktail-clip-${uid}`;
  const sheenId = `cocktail-sheen-${uid}`;
  const fallbackGradId = `cocktail-grad-${uid}`;
  const iceGradId = `cocktail-ice-${uid}`;

  const totalLiquidHeight = geo.liquidBottomY - geo.liquidTopY;
  const activeIngredients = (ingredients ?? []).filter((item) => item.amountMl > 0);
  const totalMl = activeIngredients.reduce((sum, item) => sum + item.amountMl, 0);

  // Stack ingredients proportionally from bottom to top inside the glass bowl
  const bands: Array<{ name: string; colorHex: string; y: number; h: number }> = [];
  if (activeIngredients.length > 0 && totalMl > 0) {
    // Give very small amounts (like 1–3ml bitters) a subtle visible sliver while scaling the rest accurately
    const weights = activeIngredients.map((item) =>
      Math.max(item.amountMl / totalMl, 0.055)
    );
    const weightSum = weights.reduce((acc, w) => acc + w, 0);
    let cursorBottom = geo.liquidBottomY;
    activeIngredients.forEach((item, idx) => {
      const bandHeight = (weights[idx] / weightSum) * totalLiquidHeight;
      const topY = cursorBottom - bandHeight;
      bands.push({
        name: item.name,
        colorHex: item.colorHex,
        y: topY,
        h: bandHeight + 0.6, // slight overlap prevents subpixel hairlines
      });
      cursorBottom = topY;
    });
  }

  const hasSaltRim = glassKind === "margarita" || garnish.includes("盐");
  const hasMint = garnish.includes("薄荷");
  const hasOlive = garnish.includes("橄榄");
  const hasCoffeeBeans = garnish.includes("咖啡豆");
  const hasCherry = garnish.includes("樱桃");
  const hasEggFoam =
    ingredients?.some((i) => i.name.includes("蛋清")) || garnish.includes("苦精滴花");
  const hasOrangeSlice = garnish.includes("橙片") || garnish.includes("甜橙");
  const hasBubbles =
    glassKind === "highball" ||
    glassKind === "spritz-wine" ||
    ingredients?.some(
      (i) =>
        i.name.includes("苏打") ||
        i.name.includes("汤力") ||
        i.name.includes("起泡") ||
        i.name.includes("香槟") ||
        i.name.includes("姜汁")
    );
  const showRocksIce =
    glassKind === "rocks" && (!iceSpec || !iceSpec.includes("无冰"));
  const showSpritzIce =
    glassKind === "spritz-wine" && (!iceSpec || !iceSpec.includes("无冰"));

  const displayCaption = glassLabel ?? geo.defaultLabel;

  return (
    <figure className={`cocktail-glass-figure ${compact ? "is-compact" : ""} ${className}`.trim()}>
      <svg
        className="cocktail-glass-svg"
        viewBox="0 0 200 226"
        role="img"
        aria-label={`${displayCaption} 液态分层杯型图`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={geo.bowlClipPath} />
          </clipPath>
          <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="0.22" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="0.78" stopColor="#12302D" stopOpacity="0.06" />
            <stop offset="1" stopColor="#0E2523" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id={fallbackGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={liquorColorHex} stopOpacity="0.88" />
            <stop offset="1" stopColor={liquorColorHex} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={iceGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.68" />
            <stop offset="0.55" stopColor="#E4F4F1" stopOpacity="0.32" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Ground shadow under glass */}
        <ellipse cx="100" cy="211" rx="46" ry="7" fill="#155E58" opacity="0.11" />

        {/* Mint sprig behind/above rim */}
        {hasMint && (
          <g aria-hidden="true">
            <path
              d={
                glassKind === "rocks"
                  ? "M128 74 Q140 50 156 42"
                  : "M118 42 Q132 18 148 12"
              }
              fill="none"
              stroke="#1E6B47"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <ellipse
              cx={glassKind === "rocks" ? 137 : 128}
              cy={glassKind === "rocks" ? 56 : 24}
              rx="10"
              ry="5.5"
              transform={
                glassKind === "rocks" ? "rotate(-32 137 56)" : "rotate(-34 128 24)"
              }
              fill="#358C5A"
            />
            <ellipse
              cx={glassKind === "rocks" ? 148 : 140}
              cy={glassKind === "rocks" ? 49 : 19}
              rx="9"
              ry="5"
              transform={
                glassKind === "rocks" ? "rotate(12 148 49)" : "rotate(14 140 19)"
              }
              fill="#4EA86F"
            />
            <ellipse
              cx={glassKind === "rocks" ? 127 : 119}
              cy={glassKind === "rocks" ? 61 : 31}
              rx="8.5"
              ry="4.5"
              transform={
                glassKind === "rocks" ? "rotate(-58 127 61)" : "rotate(-54 119 31)"
              }
              fill="#2B774D"
            />
          </g>
        )}

        {/* Clipped interior liquid bands + ice + foam + bubbles */}
        <g clipPath={`url(#${clipId})`}>
          {bands.length > 0 ? (
            bands.map((band, idx) => (
              <rect
                key={`${band.name}-${idx}`}
                x="24"
                y={band.y}
                width="152"
                height={band.h}
                fill={band.colorHex}
              />
            ))
          ) : (
            <rect
              x="24"
              y={geo.liquidTopY}
              width="152"
              height={totalLiquidHeight + 2}
              fill={`url(#${fallbackGradId})`}
            />
          )}

          {/* Subtle liquid top meniscus */}
          <ellipse
            cx="100"
            cy={geo.liquidTopY}
            rx="68"
            ry="4.5"
            fill="#FFFFFF"
            opacity="0.28"
          />

          {/* Egg white or espresso crema foam cap */}
          {(hasEggFoam || hasCoffeeBeans) && (
            <g aria-hidden="true">
              <rect
                x="24"
                y={geo.liquidTopY - 4}
                width="152"
                height="13"
                fill={hasCoffeeBeans ? "#C58F5B" : "#FFFDF6"}
                opacity="0.95"
              />
              {hasEggFoam && (
                <>
                  <circle cx="88" cy={geo.liquidTopY + 2} r="2.2" fill="#9E2D24" />
                  <circle cx="100" cy={geo.liquidTopY + 3} r="2.5" fill="#9E2D24" />
                  <circle cx="112" cy={geo.liquidTopY + 2} r="2.2" fill="#9E2D24" />
                </>
              )}
              {hasCoffeeBeans && (
                <>
                  <ellipse cx="92" cy={geo.liquidTopY + 2} rx="4" ry="2.4" fill="#3B1E10" />
                  <ellipse cx="100" cy={geo.liquidTopY + 3} rx="4" ry="2.4" fill="#3B1E10" />
                  <ellipse cx="108" cy={geo.liquidTopY + 2} rx="4" ry="2.4" fill="#3B1E10" />
                </>
              )}
            </g>
          )}

          {/* Hand-carved big ice cube for rocks glass */}
          {showRocksIce && (
            <g aria-hidden="true">
              <rect
                x="68"
                y="98"
                width="64"
                height="64"
                rx="9"
                fill={`url(#${iceGradId})`}
                stroke="#FFFFFF"
                strokeOpacity="0.72"
                strokeWidth="1.6"
              />
              <path
                d="M78 108 H118 M78 116 L98 136 M122 146 L108 154"
                stroke="#FFFFFF"
                strokeOpacity="0.62"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Stacked crystal ice cubes for highball */}
          {glassKind === "highball" && (
            <g aria-hidden="true">
              {[56, 98, 140].map((cy, idx) => (
                <rect
                  key={cy}
                  x={idx % 2 === 0 ? 74 : 80}
                  y={cy}
                  width="44"
                  height="36"
                  rx="7"
                  transform={`rotate(${idx % 2 === 0 ? -5 : 6} 100 ${cy + 18})`}
                  fill={`url(#${iceGradId})`}
                  stroke="#FFFFFF"
                  strokeOpacity="0.68"
                  strokeWidth="1.4"
                />
              ))}
            </g>
          )}

          {/* Ice cubes & orange half-slice inside spritz wine bowl */}
          {showSpritzIce && (
            <g aria-hidden="true">
              <rect
                x="72"
                y="74"
                width="30"
                height="28"
                rx="6"
                transform="rotate(-10 87 88)"
                fill={`url(#${iceGradId})`}
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
              <rect
                x="100"
                y="96"
                width="30"
                height="28"
                rx="6"
                transform="rotate(11 115 110)"
                fill={`url(#${iceGradId})`}
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
            </g>
          )}

          {hasOrangeSlice && (
            <g aria-hidden="true">
              <path
                d="M114 72 A22 22 0 0 1 138 106 Z"
                fill="#F58D2E"
                stroke="#FFF3D6"
                strokeWidth="2"
              />
            </g>
          )}

          {/* Effervescent rising carbonation bubbles */}
          {hasBubbles && (
            <g aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                <circle
                  key={n}
                  className={`cocktail-bubble cocktail-bubble--${n % 4}`}
                  cx={76 + ((n * 17) % 48)}
                  cy={geo.liquidBottomY - 12 - n * 16}
                  r={1.7 + (n % 2) * 0.9}
                  fill="#FFFFFF"
                  fillOpacity="0.72"
                />
              ))}
            </g>
          )}

          {/* Subtle glass cylindrical shading */}
          <rect x="24" y="20" width="152" height="190" fill={`url(#${sheenId})`} />

          {/* Crisp vertical glass highlight reflection */}
          <path
            d={`M${geo.glossX} ${geo.glossTopY} V${geo.glossBottomY}`}
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
        </g>

        {/* Garnish accents on rim / brass pick */}
        {hasOlive && (
          <g aria-hidden="true">
            <line
              x1="78"
              y1="82"
              x2="132"
              y2="34"
              stroke="#B0822D"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="132" cy="34" r="3" fill="#B0822D" />
            <ellipse
              cx="94"
              cy="68"
              rx="8.5"
              ry="6.5"
              transform="rotate(-38 94 68)"
              fill="#6C8C3A"
              stroke="#4C6425"
              strokeWidth="1.2"
            />
            <circle cx="91" cy="70" r="2.2" fill="#C73E3A" />
          </g>
        )}

        {hasCherry && !hasOlive && (
          <g aria-hidden="true">
            <line
              x1="96"
              y1="96"
              x2="138"
              y2="44"
              stroke="#B0822D"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx="138" cy="44" r="2.8" fill="#B0822D" />
            <circle cx="101" cy="90" r="7" fill="#6F161D" stroke="#420A0E" strokeWidth="1" />
            <circle cx="99" cy="87.5" r="1.8" fill="#F29B9E" opacity="0.65" />
          </g>
        )}

        {/* Half salt rim for Margarita */}
        {hasSaltRim && (
          <g aria-hidden="true">
            {[34, 42, 50, 58, 66, 74, 82, 90, 98].map((sx, i) => (
              <circle
                key={sx}
                cx={sx}
                cy={48 + (i % 2) * 2.5}
                r={1.9}
                fill="#FFFFFF"
                stroke="#B8CFC9"
                strokeWidth="0.6"
              />
            ))}
            <circle
              cx="166"
              cy="50"
              r="11"
              fill="#8FBD48"
              stroke="#4F7B24"
              strokeWidth="2"
            />
            <circle cx="166" cy="50" r="7.5" fill="#DDF094" />
          </g>
        )}

        {/* Citrus peel twist accent when no olive/salt/mint/coffee */}
        {!hasSaltRim && !hasOlive && !hasMint && !hasCoffeeBeans && !hasCherry && (
          <path
            d={
              glassKind === "rocks"
                ? "M138 56 Q156 54 152 72 Q148 82 138 78"
                : glassKind === "highball"
                  ? "M128 20 Q146 18 143 36 Q139 45 129 41"
                  : "M138 40 Q158 38 152 58 Q146 66 136 60"
            }
            fill="none"
            stroke={garnish.includes("橙") ? "#E07A22" : "#E4C638"}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        )}

        {/* Crisp glass vector contour */}
        {geo.outlinePaths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="#2D5550"
            strokeWidth={idx === 0 ? "2.6" : "1.5"}
            strokeOpacity={idx === 0 ? "0.78" : "0.42"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      {!compact && (
        <figcaption>
          <strong>{displayCaption}</strong>
          {iceSpec && <small>{iceSpec}</small>}
        </figcaption>
      )}
    </figure>
  );
}
