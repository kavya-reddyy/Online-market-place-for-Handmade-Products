import React from "react";

export default function ProductList({ products = [] }) {
  if (!products.length) return <p>No products yet.</p>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
      {products.map(p => (
        <div key={p._id} style={{ border: "1px solid #ddd", padding: 10, borderRadius: 8 }}>
          {p.images && p.images[0] && <img src={`http://localhost:5000${p.images[0]}`} alt={p.title} style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 6 }} />}
          <h3>{p.title}</h3>
          <p style={{ color: "#666", fontSize: 14 }}>{p.description}</p>
          <strong>₹{p.price}</strong>
          <p style={{ fontSize: 12, color: "#999" }}>By: {p.seller?.name || "Unknown"}</p>
        </div>
      ))}
    </div>
  );
}
