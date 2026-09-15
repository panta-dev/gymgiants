import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';

// Helper para validar se o requisitante é admin
function checkAdminAuth(request) {
  const token = request.cookies.get('gymgiants_admin_token')?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  return decoded && decoded.role === 'admin' ? decoded : null;
}

// GET: Listar todos os influenciadores e métricas de vendas
export async function GET(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const { data: influencers, error } = await supabaseAdmin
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
        active,
        created_at,
        sales (
          id,
          total_amount,
          commission_amount,
          payout_status,
          status
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Calcula métricas consolidadas por influenciador
    const enriched = influencers.map(inf => {
      const validSales = (inf.sales || []).filter(s => s.status === 'paid');
      const totalSalesCount = validSales.length;
      const totalRevenue = validSales.reduce((acc, s) => acc + Number(s.total_amount || 0), 0);
      const totalCommission = validSales.reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);
      
      const pendingCommission = validSales
        .filter(s => s.payout_status === 'pending')
        .reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

      const paidCommission = validSales
        .filter(s => s.payout_status === 'paid')
        .reduce((acc, s) => acc + Number(s.commission_amount || 0), 0);

      return {
        ...inf,
        totalSalesCount,
        totalRevenue,
        totalCommission,
        pendingCommission,
        paidCommission,
        sales: undefined, // remove array pesado
      };
    });

    return NextResponse.json({ influencers: enriched });
  } catch (err) {
    console.error('Erro ao buscar influenciadores:', err);
    return NextResponse.json({ error: 'Erro ao buscar dados' }, { status: 500 });
  }
}

// POST: Criar novo influenciador
export async function POST(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      name,
      email,
      password,
      instagram,
      coupon_code,
      discount_percent,
      commission_percent,
      pix_key_type,
      pix_key,
    } = body;

    if (!name || !email || !password || !coupon_code) {
      return NextResponse.json({ error: 'Nome, e-mail, senha e cupom são obrigatórios' }, { status: 400 });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const cleanCoupon = coupon_code.toUpperCase().trim();

    const { data: newInfluencer, error } = await supabaseAdmin
      .from('influencers')
      .insert([
        {
          name,
          email: email.toLowerCase().trim(),
          password_hash,
          instagram: instagram || '',
          coupon_code: cleanCoupon,
          discount_percent: Number(discount_percent) || 10,
          commission_percent: Number(commission_percent) || 10,
          pix_key_type: pix_key_type || 'cpf',
          pix_key: pix_key || '',
          active: true,
        }
      ])
      .select('id, name, email, coupon_code, instagram')
      .single();

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: 'E-mail ou Cupom já cadastrado' }, { status: 409 });
      }
      throw error;
    }

    return NextResponse.json({ success: true, influencer: newInfluencer });
  } catch (err) {
    console.error('Erro ao cadastrar influenciador:', err);
    return NextResponse.json({ error: err.message || 'Erro ao criar influenciador' }, { status: 500 });
  }
}

// PUT: Atualizar influenciador existente
export async function PUT(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, name, email, password, instagram, coupon_code, discount_percent, commission_percent, pix_key_type, pix_key, active } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID é obrigatório' }, { status: 400 });
    }

    const updates = {
      name,
      email: email ? email.toLowerCase().trim() : undefined,
      instagram,
      coupon_code: coupon_code ? coupon_code.toUpperCase().trim() : undefined,
      discount_percent: discount_percent !== undefined ? Number(discount_percent) : undefined,
      commission_percent: commission_percent !== undefined ? Number(commission_percent) : undefined,
      pix_key_type,
      pix_key,
      active,
      updated_at: new Date().toISOString(),
    };

    if (password && password.trim() !== '') {
      const salt = await bcrypt.genSalt(10);
      updates.password_hash = await bcrypt.hash(password, salt);
    }

    // Remove campos undefined
    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

    const { data: updated, error } = await supabaseAdmin
      .from('influencers')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, influencer: updated });
  } catch (err) {
    console.error('Erro ao atualizar influenciador:', err);
    return NextResponse.json({ error: 'Erro ao atualizar influenciador' }, { status: 500 });
  }
}

// DELETE: Remover influenciador
export async function DELETE(request) {
  const admin = checkAdminAuth(request);
  if (!admin) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID é obrigatório' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('influencers')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Erro ao deletar influenciador:', err);
    return NextResponse.json({ error: 'Erro ao deletar influenciador' }, { status: 500 });
  }
}
