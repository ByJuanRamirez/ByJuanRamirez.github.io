-- Se quitan páginas y tags; cada movimiento y cada cuota puede llevar una nota opcional
DROP TABLE IF EXISTS taggings;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS pages;
ALTER TABLE budget_entries ADD COLUMN note TEXT NULL AFTER description;
ALTER TABLE savings_installments ADD COLUMN note TEXT NULL AFTER paid_by;
