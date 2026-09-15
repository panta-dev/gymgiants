import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';

function checkAdminAuth(request) {
  const token = request.cookies.get('gymgiants_admin_token')?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded && decoded.role === 'admin' ? decoded : null;
}

// GET: Listar vendas e resumo geral
export async function GET(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const { data: sales, error } = await supabaseAdmin
      .from('sales')
      .select(`
        id,
        yampi_order_id,
        coupon_code,
        customer_name,
        customer_email,
        total_amount,
        discount_amount,
        commission_amount,
        status,
        payout_status,
        created_at,
        influencers (
          id,
          name,
          instagram,
          pix_key,
          pix_key_type
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ sales });
  } catch (err) {
    console.error('Erro ao buscar vendas:', err);
    return NextResponse.json({ error: 'Erro ao buscar vendas' }, { status: 500 });
  }
}

// PUT: Marcar comissões como pagas
export async function PUT(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const { saleIds, influencerId, notes } = await request.json();

    if (!influencerId) {
      return NextResponse.json({ error: 'influencerId é obrigatório' }, { status: 400 });
    }

    // Busca vendas pendentes para liquidar
    let query = supabaseAdmin
      .from('sales')
      .update({ payout_status: 'paid' })
      .eq('influencer_id', influencerId)
      .eq('payout_status', 'pending');

    if (saleIds && saleIds.length > 0) {
      query = query.in('id', saleIds);
    }

    const { data, error } = await query.select();
    if (error) throw error;

    const totalLiquidado = (data || []).reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

    // Registra o payout
    if (totalLiquidado > 0) {
      await supabaseAdmin.from('payouts').insert([{
        influencer_id: influencerId,
        amount: totalLiquidado,
        notes: notes || 'Pagamento de comissões via dashboard',
        paid_by: admin.name || admin.email,
      }]);
    }

    return NextResponse.json({ success: true, totalLiquidado, count: data?.length || 0 });
  } catch (err) {
    console.error('Erro ao liquidar comissões:', err);
    return NextResponse.json({ error: 'Erro ao processar repasse' }, { status: 500 });
  }
}
