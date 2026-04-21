"use client";

import { useEffect, useState } from "react";

type Item = {
  id: number;
  name: string;
  quantity: number;
  price: number;
};

export default function InventoryPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/inventory");
    const data = await res.json();
    setItems(data);
  }

  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, quantity: Number(quantity), price: Number(price) }),
    });
    if (!res.ok) { setError("Failed to add item."); return; }
    setName(""); setQuantity(""); setPrice("");
    load();
  }

  async function remove(id: number) {
    await fetch(`/api/inventory/${id}`, { method: "DELETE" });
    load();
  }

  const totalValue = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  return (
    <main>
      <h1>Inventory</h1>

      <form onSubmit={add} style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          placeholder="Item name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          placeholder="Qty"
          type="number"
          min={0}
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          required
          style={{ ...inputStyle, width: 70 }}
        />
        <input
          placeholder="Price"
          type="number"
          min={0}
          step="0.01"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
          style={{ ...inputStyle, width: 90 }}
        />
        <button type="submit" style={btnStyle}>Add</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #333" }}>
            <th style={th}>Name</th>
            <th style={th}>Qty</th>
            <th style={th}>Price</th>
            <th style={th}>Subtotal</th>
            <th style={th}></th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan={5} style={{ padding: 12, color: "#888" }}>No items yet.</td></tr>
          )}
          {items.map(item => (
            <tr key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={td}>{item.name}</td>
              <td style={td}>{item.quantity}</td>
              <td style={td}>${item.price.toFixed(2)}</td>
              <td style={td}>${(item.quantity * item.price).toFixed(2)}</td>
              <td style={td}>
                <button onClick={() => remove(item.id)} style={{ ...btnStyle, background: "#c00" }}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr style={{ borderTop: "2px solid #333" }}>
            <td colSpan={3} style={{ ...td, textAlign: "right", fontWeight: "bold" }}>Total Value:</td>
            <td style={{ ...td, fontWeight: "bold" }}>${totalValue.toFixed(2)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "6px 10px",
  border: "1px solid #ccc",
  borderRadius: 4,
  fontFamily: "monospace",
};

const btnStyle: React.CSSProperties = {
  padding: "6px 14px",
  background: "#333",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
  fontFamily: "monospace",
};

const th: React.CSSProperties = { padding: "8px 12px", textAlign: "left" };
const td: React.CSSProperties = { padding: "8px 12px" };
