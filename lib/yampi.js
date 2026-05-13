/**
 * Communicates with our internal API to get a Yampi checkout URL.
 * 
 * The API route builds a direct redirect URL using Yampi's SKU IDs
 * in the format: seguro.gymgiants.com.br/r?skus[]=SKUID:QTY
 */
export async function getCheckoutUrl(cartItems) {
  if (!cartItems || cartItems.length === 0) {
    return null;
  }

  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ items: cartItems }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Erro ao gerar URL de checkout');
  }
  
  return data.url;
}
