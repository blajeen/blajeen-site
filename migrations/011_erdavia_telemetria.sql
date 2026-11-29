-- Telemetria do Erdavia Wars (Unity Cloud Save do projeto do Erdavia). Separada do Morvelio: tabelas e sal do hash próprios.
-- Sem ids nem nomes: hash sha256 do id e o resumo anônimo do registro erdavia_telemetria_v1.
CREATE TABLE IF NOT EXISTS erdavia_accounts (
  hash text PRIMARY KEY,
  created_at bigint NOT NULL,
  last_login_at bigint NOT NULL,
  linked boolean NOT NULL,
  summary jsonb,
  read_at bigint,
  read_login_at bigint
);
CREATE TABLE IF NOT EXISTS erdavia_snapshots (
  taken_at timestamptz PRIMARY KEY,
  payload jsonb NOT NULL
);
