import React from "react";

export default function DotList({ items, columns = 4 }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, auto)`,
        gap: "0.75rem 2rem",
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#2e8555",
              flexShrink: 0,
            }}
          />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
