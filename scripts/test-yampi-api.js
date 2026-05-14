const YAMPI_TOKEN = 'WoKrRkAsc85JHmk5TAykUgOU0SgCs5uVrEOKl16C';
const YAMPI_SECRET = 'sk_ZrPzi2BvRzfoKnmTfUN88ILnGlqmuV5GtdIR1';
const ALIAS = 'gym-giants';
const BASE_URL = `https://api.yampi.io/v2/${ALIAS}`;

async function test() {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      headers: {
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      }
    });
    
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2).substring(0, 2000)); // Limit output
  } catch (error) {
    console.error('Error:', error);
  }
}

test();
