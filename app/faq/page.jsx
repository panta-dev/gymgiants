export const metadata = {
  title: 'Dúvidas Frequentes (FAQ) | Gym Giants',
};

export default function FAQ() {
  const faqs = [
    { q: 'Qual o prazo de entrega?', a: 'O prazo varia de acordo com o seu CEP e a modalidade de frete escolhida. Você pode calcular no carrinho.' },
    { q: 'Como funciona a troca?', a: 'Você tem até 7 dias após o recebimento para solicitar a troca grátis. A peça deve estar sem marcas de uso.' },
    { q: 'Qual o material das camisetas?', a: 'Usamos algodão penteado premium, respirável e com elastano para maior conforto no treino.' },
    { q: 'Vocês têm loja física?', a: 'No momento, somos uma marca 100% digital, entregando para todo o Brasil.' },
  ];

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>Dúvidas Frequentes</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {faqs.map((faq, idx) => (
          <div key={idx} style={{ backgroundColor: 'var(--color-gray-50)', padding: 'var(--space-md)', borderRadius: 'var(--radius-sm)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-xs)' }}>{faq.q}</h3>
            <p className="text-gray-600">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
