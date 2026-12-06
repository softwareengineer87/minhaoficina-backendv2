
CREATE TABLE IF NOT EXISTS business (
  business_id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT,
  password TEXT,
  logo TEXT
);

CREATE TABLE IF NOT EXISTS customers (
  customer_id TEXT PRIMARY KEY,
  email TEXT,
  name TEXT,
  cpf TEXT,
  phone TEXT
);

CREATE TABLE IF NOT EXISTS notes (
  note_id TEXT PRIMARY KEY,
  business_id TEXT,
  customer_id TEXT,
  observation TEXT,
  date TIMESTAMP,

  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id),
  CONSTRAINT fk_customer FOREIGN KEY(customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE IF NOT EXISTS vehicles (
  vehicle_id TEXT PRIMARY KEY,
  customer_id TEXT,
  model TEXT,
  kilometer INTEGER,
  plate TEXT,

  CONSTRAINT fk_customer FOREIGN KEY(customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE IF NOT EXISTS parts (
  part_id TEXT PRIMARY KEY,
  note_id TEXT,
  name TEXT,
  price NUMERIC,
  quantity INTEGER,
  
  CONSTRAINT fk_notes FOREIGN KEY(note_id) REFERENCES notes(note_id)  
);

CREATE TABLE IF NOT EXISTS stocks (
  product_id TEXT PRIMARY KEY,
  business_id TEXT,
  title TEXT,
  price NUMERIC,
  quantity NUMERIC,
  minimum_stock INT,
  created_at TIMESTAMP,

  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)
);

CREATE TABLE IF NOT EXISTS photos (
  photo_id TEXT PRIMARY KEY,
  note_id TEXT,
  url TEXT,
  
  CONSTRAINT fk_notes FOREIGN KEY(note_id) REFERENCES notes(note_id)  
);

CREATE TABLE IF NOT EXISTS logos (
  logo_id TEXT PRIMARY KEY,
  business_id TEXT,
  url TEXT,
  public_id TEXT,
  
  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)  
);

CREATE TABLE IF NOT EXISTS notifications (
  notification_id TEXT PRIMARY KEY,
  business_id TEXT,
  title TEXT,
  
  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)  
);

CREATE TABLE IF NOT EXISTS os (
  os_id TEXT PRIMARY KEY,
  customer_id TEXT,
  business_id TEXT,
  description TEXT,
  date TIMESTAMP,

  CONSTRAINT fk_customer FOREIGN KEY(customer_id) REFERENCES customers(customer_id),
  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)  
);

CREATE TABLE IF NOT EXISTS payments (
  payment_id TEXT PRIMARY KEY,
  business_id TEXT,
  title TEXT,
  type VARCHAR(80),
  value NUMERIC,
  status BOOLEAN,
  created_at TIMESTAMP,

  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)  
);

CREATE TABLE IF NOT EXISTS entry_checklists (
  entry_checklist_id TEXT PRIMARY KEY,
  customer_id TEXT,
  vehicle_id TEXT,
  business_id TEXT,
  checkin_date TIMESTAMP,
  observations TEXT,

  CONSTRAINT fk_customer FOREIGN KEY(customer_id) REFERENCES customers(customer_id),
  CONSTRAINT fk_vehicle FOREIGN KEY(vehicle_id) REFERENCES vehicles(vehicle_id),
  CONSTRAINT fk_business FOREIGN KEY(business_id) REFERENCES business(business_id)  
);


CREATE UNIQUE INDEX IF NOT EXISTS note_idx ON notes(note_id);
CREATE UNIQUE INDEX IF NOT EXISTS os_idx ON os(os_id);
CREATE UNIQUE INDEX IF NOT EXISTS stock_idx ON stocks(product_id);
