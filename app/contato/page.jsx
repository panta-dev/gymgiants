export const metadata = {
  title: 'Contato | Gym Giants',
};

export default function Contato() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '600px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-md)' }}>Fale Conosco</h1>
      <p className="text-body-md" style={{ marginBottom: 'var(--space-xl)' }}>
        Precisa de ajuda? Entre em contato pelo e-mail ou WhatsApp.
      </p>
      
      <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Nome</label>
          <input type="text" className="input" placeholder="Seu nome completo" style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>E-mail</label>
          <input type="email" className="input" placeholder="seu@email.com" style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Mensagem</label>
          <textarea className="input" placeholder="Como podemos ajudar?" rows="5" style={{ width: '100%' }}></textarea>
        </div>
        <button type="button" className="btn btn--primary btn--lg">Enviar Mensagem</button>
      </form>
    </div>
  );
}
