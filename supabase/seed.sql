-- Sample data — run after all migrations

INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Office Supplies'),
  ('Furniture');

INSERT INTO inventory_items (name, quantity, price, category_id) VALUES
  ('Laptop',        10, 999.99, 1),
  ('Mouse',         50,  19.99, 1),
  ('Desk Chair',     5, 249.00, 3),
  ('Notebook',     200,   3.50, 2),
  ('HDMI Cable',    30,  12.99, 1);

-- Seed a few transaction records to match the inserts above
INSERT INTO inventory_transactions (item_id, action, quantity_change, note) VALUES
  (1, 'add',  10, 'Initial stock'),
  (2, 'add',  50, 'Initial stock'),
  (3, 'add',   5, 'Initial stock'),
  (4, 'add', 200, 'Initial stock'),
  (5, 'add',  30, 'Initial stock');
