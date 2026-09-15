const { Client } = require('pg');

const connectionString = "postgres://postgres.othabwbyxgegubfevovu:CVeHnekKG5Cm8ZpN@aws-0-sa-east-1.pooler.supabase.com:6543/postgres";

async function addSettingsTable() {
  const client = new Client({ 
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  const sql = `
    CREATE TABLE IF NOT EXISTS store_settings (
      id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
      cost_per_product NUMERIC(10,2) DEFAULT 45.00,
      gateway_tax_percent NUMERIC(5,2) DEFAULT 4.99,
      gateway_fixed_tax NUMERIC(10,2) DEFAULT 0.00,
      platform_tax_percent NUMERIC(5,2) DEFAULT 2.00,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    INSERT INTO store_settings (id, cost_per_product, gateway_tax_percent, platform_tax_percent)
    VALUES ('default', 45.00, 4.99, 2.00)
    ON CONFLICT (id) DO NOTHING;
  `;

  await client.query(sql);
  console.log('Tabela store_settings criada com sucesso!');
  await client.end();
}

addSettingsTable().catch(console.error);
