export const metadata = {
  title: 'Política de Privacidade | Gym Giants',
  description: 'Como a Gym Giants coleta, usa e protege os dados dos clientes.',
};

const SECTIONS = [
  {
    title: 'Dados que coletamos',
    body: 'Coletamos os dados necessários para processar pedidos e atender você: nome, e-mail, telefone, endereço de entrega e informações do pedido. O pagamento é processado pela Yampi em ambiente seguro; não armazenamos os dados completos do seu cartão.',
  },
  {
    title: 'Como usamos seus dados',
    body: 'Usamos seus dados para confirmar e entregar pedidos, enviar atualizações de rastreamento, responder solicitações de troca e suporte e, apenas com o seu consentimento, enviar ofertas por e-mail.',
  },
  {
    title: 'Compartilhamento',
    body: 'Compartilhamos dados somente com os parceiros necessários para operar a loja, como a plataforma de checkout e pagamento (Yampi), transportadoras e o fornecedor responsável pela produção e envio das peças.',
  },
  {
    title: 'Cookies',
    body: 'Usamos cookies para manter seu carrinho, lembrar preferências e medir o desempenho da loja. Você pode desativar cookies no navegador, mas algumas funções podem deixar de funcionar.',
  },
  {
    title: 'Seus direitos',
    body: 'Você pode solicitar acesso, correção ou exclusão dos seus dados pessoais a qualquer momento pelo e-mail contato@gymgiants.com, conforme a Lei Geral de Proteção de Dados (LGPD).',
  },
];

export default function Privacidade() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-lg)' }}>Política de Privacidade</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-h3" style={{ marginBottom: 'var(--space-xs)' }}>{section.title}</h2>
            <p className="text-body-md text-gray-600">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
