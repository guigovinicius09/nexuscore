CREATE DATABASE test;

CREATE TABLE contratos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_arquivo TEXT,
  data_upload DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE compromissos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contrato_id INTEGER,
  descricao TEXT,
  data_vencimento DATE,
  valor DECIMAL(10,2),
  FOREIGN KEY (contrato_id) REFERENCES contratos(id)
);