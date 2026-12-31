export const metadata = {
  title: 'Contato | Gym Giants',
};

export default function Contato() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '600px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-md)' }}>Fale Conosco</h1>
      <p className="text-body-md" style={{ marginBottom: 'var(--space-xl)' }}>
        Precisa de ajuda? Escreva para{' '}
        <a href="mailto:contato@gymgiants.com"><strong>contato@gymgiants.com</strong></a>{' '}
        ou chame no Instagram{' '}
        <a href="https://instagram.com/gymgiantscorp" target="_blank" rel="noopener noreferrer"><strong>@gymgiantscorp</strong></a>.
        Respondemos em dias úteis.
      </p>
      
      <form action="mailto:contato@gymgiants.com" method="post" encType="text/plain" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Nome</label>
          <input type="text" className="input" name="nome" placeholder="Seu nome completo" style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>E-mail</label>
          <input type="email" className="input" name="email" placeholder="seu@email.com" style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 'var(--space-xs)' }}>Mensagem</label>
          <textarea className="input" name="mensagem" placeholder="Como podemos ajudar?" rows="5" style={{ width: '100%' }}></textarea>
        </div>
        <button type="submit" className="btn btn--primary btn--lg">Enviar Mensagem</button>
      </form>
    </div>
  );
}
