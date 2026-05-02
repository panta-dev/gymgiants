/**
 * Communicates with our internal API to get a Yampi checkout URL.
 */
export async function getCheckoutUrl(cartItems) {
  if (!cartItems || cartItems.length === 0) {
    return null;
  }

  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ items: cartItems }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate checkout URL');
    }

    const data = await response.json();
    return data.url;
  } catch (error) {
    console.error('Error generating Yampi checkout URL:', error);
    return null;
  }
}
