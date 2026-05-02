export const metadata = {
  title: 'Trocas e Devoluções | Gym Giants',
};

export default function Trocas() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>Trocas e Devoluções</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <p className="text-body-lg text-gray-800">
          A Gym Giants garante a troca fácil. Se a peça não serviu ou você não gostou, o processo é simples e rápido.
        </p>
        
        <h3 className="text-h3" style={{ marginTop: 'var(--space-sm)' }}>Como solicitar uma troca?</h3>
        <p className="text-body-md text-gray-600">
          Você tem até <strong>7 dias corridos</strong> após o recebimento do pedido para solicitar a troca ou devolução. 
          Basta enviar um e-mail para <strong>contato@gymgiants.com</strong> informando o número do pedido e o motivo da troca.
        </p>

        <h3 className="text-h3" style={{ marginTop: 'var(--space-sm)' }}>Regras Básicas</h3>
        <ul className="text-body-md text-gray-600" style={{ listStyle: 'disc', paddingLeft: 'var(--space-md)' }}>
          <li>A peça deve estar com a etiqueta original fixada.</li>
          <li>Não deve conter indícios de uso, lavagem ou odores.</li>
          <li>A primeira troca é por nossa conta! Enviaremos um código de logística reversa.</li>
        </ul>
      </div>
    </div>
  );
}
