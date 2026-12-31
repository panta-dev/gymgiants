import Link from 'next/link';

export const metadata = {
  title: 'Termos de Uso | Gym Giants',
  description: 'Condições de compra, entrega, troca e devolução da Gym Giants.',
};

export default function Termos() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-lg)' }}>Termos de Uso</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <section>
          <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>Produtos e produção</h2>
          <p className="text-body-md text-gray-600">
            As camisetas Gym Giants são produzidas sob demanda após a confirmação do pagamento.
            Por isso, o prazo total de entrega soma o tempo de produção ao prazo da transportadora,
            calculado no carrinho conforme o seu CEP.
          </p>
        </section>
        <section>
          <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>Preços e pagamento</h2>
          <p className="text-body-md text-gray-600">
            Os preços exibidos na loja são em reais (BRL). O pagamento é processado pela Yampi,
            com as formas disponíveis no checkout, como Pix, cartão de crédito e boleto.
          </p>
        </section>
        <section>
          <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>Frete</h2>
          <p className="text-body-md text-gray-600">
            O frete é calculado no carrinho conforme o CEP de destino.
            Compras acima de R$ 199 têm frete grátis.
          </p>
        </section>
        <section>
          <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>Troca e devolução</h2>
          <p className="text-body-md text-gray-600">
            Você pode solicitar troca ou devolução em até 7 dias corridos após o recebimento,
            conforme o Código de Defesa do Consumidor. As regras completas estão na página de{' '}
            <Link href="/trocas">Trocas e Devoluções</Link>.
          </p>
        </section>
        <section>
          <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>Contato</h2>
          <p className="text-body-md text-gray-600">
            Gym Giants é operada por GIANTS CORPORATIONS, CNPJ 55.019.851/0001-78. Dúvidas sobre pedidos, trocas ou estes termos: contato@gymgiants.com
            ou pela página de <Link href="/contato">Contato</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
