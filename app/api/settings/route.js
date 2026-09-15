import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';

function checkAdminAuth(request) {
  const token = request.cookies.get('gymgiants_admin_token')?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded && decoded.role === 'admin' ? decoded : null;
}

export async function GET(request) {
  const admin = checkAdminAuth(request);
  if (!admin) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const { data, error } = await supabaseAdmin
    .from('store_settings')
    .select('*')
    .eq('id', 'default')
    .single();

  if (error && error.code !== 'PGRST116') {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    settings: data || {
      cost_per_product: 45.00,
      gateway_tax_percent: 4.99,
      platform_tax_percent: 2.00,
    }
  });
}

export async function POST(request) {
  const admin = checkAdminAuth(request);
  if (!admin) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const body = await request.json();
  const { cost_per_product, gateway_tax_percent, platform_tax_percent } = body;

  const { data, error } = await supabaseAdmin
    .from('store_settings')
    .upsert({
      id: 'default',
      cost_per_product: Number(cost_per_product) || 0,
      gateway_tax_percent: Number(gateway_tax_percent) || 0,
      platform_tax_percent: Number(platform_tax_percent) || 0,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true, settings: data });
}
