-- Migration: audit log — every add/remove/update recorded here

CREATE TYPE transaction_action AS ENUM ('add', 'remove', 'update');

CREATE TABLE inventory_transactions (
  id              BIGSERIAL PRIMARY KEY,
  item_id         BIGINT    NOT NULL REFERENCES inventory_items (id) ON DELETE CASCADE,
  action          transaction_action NOT NULL,
  quantity_change INT       NOT NULL,   -- positive = added, negative = removed
  note            TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
