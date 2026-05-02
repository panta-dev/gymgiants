export const metadata = {
  title: 'Rastrear Pedido | Gym Giants',
};

export default function Rastreamento() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '600px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-md)', textAlign: 'center' }}>Rastrear Pedido</h1>
      <p className="text-body-md text-gray-600" style={{ marginBottom: 'var(--space-xl)', textAlign: 'center' }}>
        Digite o código de rastreio enviado para o seu e-mail para acompanhar a entrega.
      </p>
      
      <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Código de Rastreio</label>
          <input type="text" className="input" placeholder="Ex: GG123456789BR" style={{ width: '100%' }} />
        </div>
        <button type="button" className="btn btn--primary btn--lg">Buscar Encomenda</button>
      </form>
      
      <div style={{ marginTop: 'var(--space-xl)', textAlign: 'center' }}>
        <p className="text-small text-gray-400">
          Não recebeu o código? Verifique a caixa de spam ou entre em contato com nosso suporte.
        </p>
      </div>
    </div>
  );
}
