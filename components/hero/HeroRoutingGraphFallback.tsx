"use client";

/**
 * Lightweight static isometric SVG routing graph shown:
 * - Immediately during SSR/first paint before Three.js loads
 * - When WebGL is unavailable or fails
 * - On prefers-reduced-motion devices
 * Strictly decorative fallback with identical visual language — zero added text.
 */
const NODES = [
  { id: 0, x: 96, y: 248, r: 8, role: "source" },
  { id: 1, x: 162, y: 158, r: 6.5, role: "base" },
  { id: 2, x: 194, y: 282, r: 6.5, role: "path" },
  { id: 3, x: 248, y: 198, r: 7.5, role: "path" },
  { id: 4, x: 238, y: 102, r: 5.5, role: "base" },
  { id: 5, x: 320, y: 132, r: 6.5, role: "path" },
  { id: 6, x: 318, y: 266, r: 6, role: "base" },
  { id: 7, x: 374, y: 204, r: 5.5, role: "base" },
  { id: 8, x: 404, y: 118, r: 8.5, role: "target" },
  { id: 9, x: 122, y: 116, r: 5, role: "base" },
  { id: 10, x: 284, y: 318, r: 5, role: "base" },
  { id: 11, x: 392, y: 294, r: 5, role: "base" },
] as const;

const EDGES: Array<[number, number, boolean]> = [
  [0, 1, false],
  [0, 2, true],
  [0, 9, false],
  [1, 3, false],
  [1, 4, false],
  [1, 9, false],
  [2, 3, true],
  [2, 6, false],
  [2, 10, false],
  [3, 4, false],
  [3, 5, true],
  [3, 6, false],
  [3, 7, false],
  [4, 5, false],
  [4, 8, false],
  [5, 7, false],
  [5, 8, true],
  [6, 7, false],
  [6, 10, false],
  [6, 11, false],
  [7, 8, false],
  [7, 11, false],
];

export function HeroRoutingGraphFallback() {
  return (
    <div className="routing-graph-fallback" aria-hidden="true">
      <svg
        viewBox="0 0 490 390"
        className="routing-graph-svg"
        role="presentation"
      >
        {/* Subtle isometric ground lattice */}
        <g className="rg-grid" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.09">
          <path d="M58 290 L245 362 L438 282 L252 214 Z" />
          <path d="M105 272 L292 343" />
          <path d="M153 253 L341 323" />
          <path d="M202 234 L390 303" />
          <path d="M104 308 L299 231" />
          <path d="M152 326 L345 248" />
          <path d="M198 344 L391 265" />
        </g>

        {/* Secondary architectural edges */}
        <g fill="none" strokeWidth="1.4" strokeLinecap="round">
          {EDGES.filter(([, , active]) => !active).map(([a, b]) => {
            const na = NODES[a];
            const nb = NODES[b];
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                className="rg-edge"
              />
            );
          })}
        </g>

        {/* Shortest-path highlight route */}
        <g fill="none" strokeWidth="2.6" strokeLinecap="round">
          {EDGES.filter(([, , active]) => active).map(([a, b]) => {
            const na = NODES[a];
            const nb = NODES[b];
            return (
              <line
                key={`p-${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                className="rg-edge-active"
              />
            );
          })}
        </g>

        {/* Nodes */}
        {NODES.map((n) => (
          <g key={n.id}>
            {(n.role === "source" || n.role === "target") && (
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r + 7}
                className="rg-node-ring"
              />
            )}
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              className={
                n.role === "target"
                  ? "rg-node-highlight"
                  : n.role === "source" || n.role === "path"
                    ? "rg-node-active"
                    : "rg-node-base"
              }
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
