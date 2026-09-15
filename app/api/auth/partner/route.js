import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';
import { signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'E-mail e senha são obrigatórios' }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const { data: influencer, error } = await supabaseAdmin
      .from('influencers')
      .select('*')
      .eq('email', normalizedEmail)
      .eq('active', true)
      .single();

    if (error || !influencer) {
      return NextResponse.json({ error: 'Credenciais inválidas ou cadastro inativo' }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, influencer.password_hash);
    if (!isValid) {
      return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
    }

    const token = signToken({
      id: influencer.id,
      name: influencer.name,
      email: influencer.email,
      coupon_code: influencer.coupon_code,
      role: 'partner',
    });

    const response = NextResponse.json({
      success: true,
      partner: {
        id: influencer.id,
        name: influencer.name,
        email: influencer.email,
        coupon_code: influencer.coupon_code,
      },
    });

    response.cookies.set('gymgiants_partner_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    console.error('Erro no login partner:', err);
    return NextResponse.json({ error: 'Erro interno no servidor' }, { status: 500 });
  }
}
