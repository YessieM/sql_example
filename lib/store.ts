// Temporary in-memory store — replace every function body with real SQL queries

export type Item = { id: number; name: string; quantity: number; price: number };

let items: Item[] = [];
let nextId = 1;

export function getAll(): Item[] {
  // Replace with: return db.query("SELECT * FROM inventory ORDER BY id")
  return items;
}

export function insert(name: string, quantity: number, price: number): Item {
  // Replace with: return db.query("INSERT INTO inventory (name, quantity, price) VALUES ($1,$2,$3) RETURNING *", [name, quantity, price])
  const item: Item = { id: nextId++, name, quantity, price };
  items.push(item);
  return item;
}

export function remove(id: number): boolean {
  // Replace with: db.query("DELETE FROM inventory WHERE id = $1", [id])
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return false;
  items.splice(idx, 1);
  return true;
}
