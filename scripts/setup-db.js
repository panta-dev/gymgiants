const { Client } = require('pg');
const bcrypt = require('bcryptjs');

const connectionString = "postgres://postgres.othabwbyxgegubfevovu:CVeHnekKG5Cm8ZpN@aws-0-sa-east-1.pooler.supabase.com:6543/postgres";

async function setup() {
  const client = new Client({ 
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();
  console.log('Conectado ao Supabase PostgreSQL com sucesso!');

  // Criação das tabelas
  const schemaSql = `
    CREATE TABLE IF NOT EXISTS admins (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS influencers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      instagram VARCHAR(100),
      coupon_code VARCHAR(50) UNIQUE NOT NULL,
      discount_percent NUMERIC(5,2) DEFAULT 10.00,
      commission_percent NUMERIC(5,2) DEFAULT 10.00,
      pix_key_type VARCHAR(50) DEFAULT 'cpf',
      pix_key VARCHAR(255),
      active BOOLEAN DEFAULT true,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS sales (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      yampi_order_id VARCHAR(100) UNIQUE,
      coupon_code VARCHAR(50) NOT NULL,
      influencer_id UUID REFERENCES influencers(id) ON DELETE SET NULL,
      customer_name VARCHAR(255),
      customer_email VARCHAR(255),
      total_amount NUMERIC(10,2) NOT NULL,
      discount_amount NUMERIC(10,2) DEFAULT 0.00,
      commission_amount NUMERIC(10,2) NOT NULL,
      status VARCHAR(50) DEFAULT 'paid',
      payout_status VARCHAR(50) DEFAULT 'pending',
      payout_id UUID,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS payouts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      influencer_id UUID REFERENCES influencers(id) ON DELETE CASCADE,
      amount NUMERIC(10,2) NOT NULL,
      pix_key VARCHAR(255),
      receipt_url TEXT,
      notes TEXT,
      paid_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      paid_by VARCHAR(255)
    );
  `;

  await client.query(schemaSql);
  console.log('Tabelas admins, influencers, sales e payouts criadas com sucesso!');

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('$Gymgiants98', salt);

  const admin1 = {
    name: 'Luiz Felipe',
    email: 'luizfelipepantaleao@gmail.com',
    password_hash: passwordHash
  };

  const admin2 = {
    name: 'Sócio',
    email: 'lluizfelipepantaleao@gmail.com',
    password_hash: passwordHash
  };

  for (const admin of [admin1, admin2]) {
    await client.query(`
      INSERT INTO admins (name, email, password_hash)
      VALUES ($1, $2, $3)
      ON CONFLICT (email) 
      DO UPDATE SET password_hash = EXCLUDED.password_hash;
    `, [admin.name, admin.email, admin.password_hash]);
    console.log('Admin sincronizado com sucesso:', admin.email);
  }

  await client.end();
  console.log('Setup do Banco Finalizado com Sucesso!');
}

setup().catch(err => {
  console.error('Erro no setup do banco:', err);
  process.exit(1);
});
