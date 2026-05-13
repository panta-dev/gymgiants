import { NextResponse } from 'next/server';

const YAMPI_TOKEN = process.env.YAMPI_TOKEN;
const YAMPI_SECRET = process.env.YAMPI_SECRET_KEY;
const ALIAS = 'gym-giants';
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

export async function POST(request) {
  try {
    const { items } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Carrinho vazio' }, { status: 400 });
    }

    // Build SKU array for the Payment Link API
    const skus = [];
    const missingSkus = [];

    for (const item of items) {
      if (!item.yampiSkuId) {
        missingSkus.push(item.name || item.id);
        continue;
      }
      skus.push({
        id: item.yampiSkuId,
        quantity: item.quantity || 1
      });
    }

    if (skus.length === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Nenhum produto com SKU válido encontrado',
        missing: missingSkus
      }, { status: 400 });
    }

    // Create a Payment Link via Yampi API
    // POST https://api.dooki.com.br/v2/{alias}/checkout/payment-link
    const linkName = `Checkout ${Date.now()}`;
    
    const apiResponse = await fetch(`${BASE_URL}/checkout/payment-link`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      },
      body: JSON.stringify({
        name: linkName,
        active: true,
        skus: skus
      })
    });

    const responseText = await apiResponse.text();
    
    console.log('[Checkout] API Status:', apiResponse.status);
    console.log('[Checkout] API Response:', responseText.substring(0, 500));

    if (!apiResponse.ok) {
      console.error('[Checkout] Yampi API Error:', responseText);
      return NextResponse.json({ 
        success: false, 
        error: 'Erro ao criar link de pagamento',
        details: responseText.substring(0, 200)
      }, { status: apiResponse.status });
    }

    const data = JSON.parse(responseText);
    const checkoutUrl = data.data?.link_url || data.link_url;

    if (!checkoutUrl) {
      console.error('[Checkout] No link_url in response:', data);
      return NextResponse.json({ 
        success: false, 
        error: 'Link de pagamento não retornado pela API'
      }, { status: 500 });
    }

    console.log('[Checkout] Generated URL:', checkoutUrl);

    return NextResponse.json({ 
      url: checkoutUrl,
      success: true 
    });

  } catch (error) {
    console.error('Checkout API Error:', error);
    return NextResponse.json({ 
      error: 'Erro interno no checkout',
      details: error.message 
    }, { status: 500 });
  }
}
