import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { items } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const YAMPI_TOKEN = process.env.YAMPI_TOKEN;
    const YAMPI_SECRET_KEY = process.env.YAMPI_SECRET_KEY;
    const YAMPI_ALIAS = process.env.YAMPI_ALIAS; // Your store alias in Yampi

    // Prepare data for Yampi API
    // Note: In a real production scenario, you'd match your item.id with Yampi SKU/Variant ID
    const yampiItems = items.map(item => ({
      sku: item.sku || item.id,
      quantity: item.quantity,
      price: item.price,
      title: item.name,
      image_url: item.image
    }));

    // For External Checkout, Yampi usually has a specific endpoint or we can use a redirect pattern.
    // Most custom implementations use the "Checkout Transparente" API or the "Checkout Externo" redirect.
    // Here we simulate the creation of a checkout session if using their API.
    
    /* 
    const response = await fetch(`https://api.yampi.com.br/v2/checkouts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Token': YAMPI_TOKEN,
        'X-Secret-Key': YAMPI_SECRET_KEY
      },
      body: JSON.stringify({
        items: yampiItems,
        // Optional: customer info, shipping info, etc.
      })
    });
    const data = await response.json();
    */

    const YAMPI_ALIAS = process.env.YAMPI_ALIAS || 'gym-giants';

    // Build the External Checkout URL for Yampi
    // Documentation for redirect-based checkout:
    // https://help.yampi.com.br/pt-br/article/checkout-externo-via-url-1x0x0/
    
    const checkoutUrl = `https://checkout.yampi.com.br/c/${YAMPI_ALIAS}`;
    const url = new URL(checkoutUrl);
    
    items.forEach((item, index) => {
      // Yampi External Checkout prefers variant_id if available
      const id = item.variant_id || item.id;
      url.searchParams.append(`items[${index}][variant_id]`, id);
      url.searchParams.append(`items[${index}][quantity]`, item.quantity);
    });

    return NextResponse.json({ url: url.toString() });
  } catch (error) {
    console.error('Checkout API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
