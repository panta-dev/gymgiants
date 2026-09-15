import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';

export async function GET(request) {
  const token = request.cookies.get('gymgiants_partner_token')?.value;
  if (!token) {
    return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== 'partner') {
    return NextResponse.json({ error: 'Sessão inválida' }, { status: 401 });
  }

  try {
    const { data: influencer, error } = await supabaseAdmin
      .from('influencers')
      .select(`
        id,
        name,
        email,
        instagram,
        coupon_code,
        discount_percent,
        commission_percent,
        pix_key_type,
        pix_key,
        sales (
          id,
          yampi_order_id,
          total_amount,
          commission_amount,
          status,
          payout_status,
          created_at
        )
      `)
      .eq('id', decoded.id)
      .single();

    if (error || !influencer) {
      return NextResponse.json({ error: 'Influenciador não encontrado' }, { status: 404 });
    }

    const validSales = (influencer.sales || []).filter(s => s.status === 'paid');
    const totalSalesCount = validSales.length;
    const totalRevenue = validSales.reduce((acc, s) => acc + Number(s.total_amount || 0), 0);
    const totalCommission = validSales.reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

    const pendingCommission = validSales
      .filter(s => s.payout_status === 'pending')
      .reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

    const paidCommission = validSales
      .filter(s => s.payout_status === 'paid')
      .reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

    // Histórico de repasses recebidos
    const { data: payouts } = await supabaseAdmin
      .from('payouts')
      .select('*')
      .eq('influencer_id', decoded.id)
      .order('paid_at', { ascending: false });

    return NextResponse.json({
      influencer: {
        id: influencer.id,
        name: influencer.name,
        email: influencer.email,
        instagram: influencer.instagram,
        coupon_code: influencer.coupon_code,
        discount_percent: influencer.discount_percent,
        commission_percent: influencer.commission_percent,
        pix_key_type: influencer.pix_key_type,
        pix_key: influencer.pix_key,
      },
      metrics: {
        totalSalesCount,
        totalRevenue,
        totalCommission,
        pendingCommission,
        paidCommission,
      },
      sales: validSales,
      payouts: payouts || [],
    });
  } catch (err) {
    console.error('Erro ao buscar dados do parceiro:', err);
    return NextResponse.json({ error: 'Erro no servidor' }, { status: 500 });
  }
}
