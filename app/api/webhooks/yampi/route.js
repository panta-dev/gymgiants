import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Webhook da Yampi para registrar vendas com cupom de influenciador
export async function POST(request) {
  try {
    const body = await request.json();
    console.log('[Webhook Yampi] Evento recebido:', body.event || 'desconhecido');

    // Suporta tanto o formato nativo da Yampi quanto payloads customizados
    const resource = body.resource || body.data || body;
    const event = body.event || 'order.paid';

    // Apenas pedidos pagos geram comissão
    if (event !== 'order.paid' && resource.status?.alias !== 'paid' && resource.status?.name !== 'Pago') {
      return NextResponse.json({ message: 'Evento ignorado (não é order.paid)' });
    }

    const orderId = String(resource.id || resource.number || Date.now());
    const promocode = resource.promocode?.code || resource.coupon?.code || resource.discount_coupon || '';

    if (!promocode) {
      return NextResponse.json({ message: 'Pedido sem cupom aplicado' });
    }

    const cleanCoupon = promocode.toUpperCase().trim();

    // Busca influenciador dono do cupom
    const { data: influencer } = await supabaseAdmin
      .from('influencers')
      .select('*')
      .eq('coupon_code', cleanCoupon)
      .eq('active', true)
      .single();

    if (!influencer) {
      console.log(`[Webhook Yampi] Cupom ${cleanCoupon} não pertence a nenhum influenciador ativo`);
      return NextResponse.json({ message: 'Cupom não vinculado a influenciador' });
    }

    const totalAmount = Number(resource.value_total || resource.total || resource.amount || 0);
    const discountAmount = Number(resource.value_discount || resource.discount || 0);
    
    // Comissão calculada com base na porcentagem cadastrada do influenciador
    const commissionPercent = Number(influencer.commission_percent || 10);
    const commissionAmount = Number(((totalAmount * commissionPercent) / 100).toFixed(2));

    const customerName = resource.customer?.name || resource.customer?.full_name || 'Cliente';
    const customerEmail = resource.customer?.email || '';

    // Insere ou atualiza o pedido na tabela de vendas
    const { data: sale, error } = await supabaseAdmin
      .from('sales')
      .upsert({
        yampi_order_id: orderId,
        coupon_code: cleanCoupon,
        influencer_id: influencer.id,
        customer_name: customerName,
        customer_email: customerEmail,
        total_amount: totalAmount,
        discount_amount: discountAmount,
        commission_amount: commissionAmount,
        status: 'paid',
        payout_status: 'pending',
      }, { onConflict: 'yampi_order_id' })
      .select()
      .single();

    if (error) {
      console.error('[Webhook Yampi] Erro ao salvar venda:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log(`[Webhook Yampi] Venda registrada com sucesso! Pedido: ${orderId}, Influenciador: ${influencer.name}, Comissão: R$ ${commissionAmount}`);

    return NextResponse.json({ success: true, saleId: sale.id });
  } catch (err) {
    console.error('[Webhook Yampi] Erro interno:', err);
    return NextResponse.json({ error: 'Erro no webhook' }, { status: 500 });
  }
}
