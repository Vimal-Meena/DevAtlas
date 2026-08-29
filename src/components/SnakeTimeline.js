import React, { useRef, useState, useLayoutEffect } from "react";

export default function SnakeTimeline({
  items,
  itemsPerRow = 8,
  curveRadius = 35,
}) {
  const containerRef = useRef(null);
  const dotRefs = useRef([]);
  const [path, setPath] = useState("");

  useLayoutEffect(() => {
    const containerRect = containerRef.current.getBoundingClientRect();
    const points = dotRefs.current.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2,
      };
    });
    if (points.length < 2) return;

    let d = `M ${points[0].x} ${points[0].y}`;

    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const sameRow = Math.abs(prev.y - curr.y) < 2;

      if (sameRow) {
        d += ` L ${curr.x} ${curr.y}`;
      } else {
        // Rounded elbow: stop short before the turn, curve, then continue.
        // Direction of the incoming horizontal segment (from the point before prev)
        const beforePrev = points[i - 2] || prev;
        const goingRight = prev.x >= beforePrev.x;
        const stopX = goingRight ? prev.x - curveRadius : prev.x + curveRadius;

        // pull the line back slightly before the corner, then curve down/up into next row
        d += ` L ${stopX} ${prev.y}`;
        d += ` Q ${prev.x} ${prev.y}, ${prev.x} ${prev.y + (curr.y > prev.y ? curveRadius : -curveRadius)}`;
        d += ` L ${curr.x} ${curr.y - (curr.y > prev.y ? curveRadius : -curveRadius)}`;
        d += ` Q ${curr.x} ${curr.y}, ${curr.x + (goingRight ? curveRadius : -curveRadius)} ${curr.y}`;
        d += ` L ${curr.x} ${curr.y}`;
      }
    }
    setPath(d);
  }, [items, itemsPerRow, curveRadius]);

  const rows = [];
  for (let i = 0; i < items.length; i += itemsPerRow) {
    rows.push(items.slice(i, i + itemsPerRow));
  }

  let flatIndex = 0;

  return (
    <div ref={containerRef} style={{ position: "relative", padding: "2rem 0" }}>
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <path
          d={path}
          stroke='#999'
          strokeWidth='2'
          fill='none'
          strokeLinecap='round'
        />
      </svg>

      {rows.map((row, rowIndex) => {
        const reversed = rowIndex % 2 === 1;
        return (
          <div
            key={rowIndex}
            style={{
              display: "flex",
              flexDirection: reversed ? "row-reverse" : "row",
              justifyContent: "space-between",
              marginBottom: "3.5rem",
            }}
          >
            {row.map((item) => {
              const idx = flatIndex++;
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      marginBottom: "0.4rem",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.version}
                  </span>
                  <div
                    ref={(el) => (dotRefs.current[idx] = el)}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "#2e8555",
                    }}
                  />
                  <span
                    style={{
                      marginTop: "0.4rem",
                      fontSize: "0.75rem",
                      color: "#999",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.date}
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
