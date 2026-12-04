export function TeamForgeArt() {
  const size = 22;
  const pitch = 30;
  const cells = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if ((r + c) % 3 === 0) continue;
      cells.push({
        x: c * pitch,
        y: r * pitch,
        o: 0.3 + ((r * 3 + c * 5) % 4) * 0.2,
      });
    }
  }
  return (
    <svg viewBox="0 0 210 210" preserveAspectRatio="xMaxYMax slice" className="size-full" fill="currentColor">
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={size} height={size} opacity={c.o} />
      ))}
    </svg>
  );
}

export function AlexandriaArt() {
  const books = [
    { w: 16, h: 120 }, { w: 22, h: 150 }, { w: 14, h: 100 }, { w: 20, h: 135 },
    { w: 16, h: 160 }, { w: 24, h: 115 }, { w: 14, h: 140 }, { w: 20, h: 105 },
  ];
  let x = 6;
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax slice" className="size-full" fill="currentColor">
      {books.map((b, i) => {
        const bx = x;
        x += b.w + 4;
        return <rect key={i} x={bx} y={186 - b.h} width={b.w} height={b.h} rx="2" opacity={0.35 + (i % 3) * 0.2} />;
      })}
      <rect x="0" y="186" width="200" height="4" opacity="0.9" />
    </svg>
  );
}

export function DsaArt() {
  const values = [1, 3, 2, 7, 4, 5, 6, 9, 8, 12, 10, 15, 11, 14, 13];
  const highlighted = new Set([0, 2, 5, 11]);
  const levelY = [24, 70, 116, 162];

  const nodes = values.map((v, i) => {
    const level = Math.floor(Math.log2(i + 1));
    const slots = 2 ** level;
    const pos = i + 1 - slots;
    return {
      i,
      v,
      x: ((pos + 0.5) / slots) * 196 + 2,
      y: levelY[level],
    };
  });

  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="xMaxYMax slice"
      className="size-full"
      fill="currentColor"
    >
      {/* edges */}
      {nodes.slice(1).map((n) => {
        const p = nodes[Math.floor((n.i - 1) / 2)];
        const on = highlighted.has(n.i) && highlighted.has(p.i);
        return (
          <line
            key={`e${n.i}`}
            x1={p.x}
            y1={p.y}
            x2={n.x}
            y2={n.y}
            stroke="currentColor"
            strokeWidth={on ? 2.5 : 1.5}
            opacity={on ? 1 : 0.4}
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n) => {
        const on = highlighted.has(n.i);
        return (
          <g key={`n${n.i}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r="10"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ fill: on ? "currentColor" : "var(--surface)" }}
              opacity={on ? 1 : 0.8}
            />
            <text
              x={n.x}
              y={n.y}
              dy="3.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              style={{ fill: on ? "var(--surface)" : "currentColor" }}
            >
              {n.v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}