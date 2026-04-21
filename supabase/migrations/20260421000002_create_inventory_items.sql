-- Migration: create inventory_items table

CREATE TABLE inventory_items (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT      NOT NULL,
  quantity    INT       NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  price       NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  category_id BIGINT    REFERENCES categories (id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-update updated_at on every row change
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER inventory_items_updated_at
  BEFORE UPDATE ON inventory_items
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
