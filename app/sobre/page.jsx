export const metadata = {
  title: 'Sobre a Marca | Gym Giants',
  description: 'Conheça a história e o manifesto da Gym Giants. A marca que nasceu para quem não aceita a mediocridade no treino.',
};

export default function Sobre() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h1" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
        A MARCA DOS <span className="text-primary">GIGANTES</span>
      </h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <p className="text-body-lg text-gray-800">
          A Gym Giants não é apenas mais uma marca de roupas de academia. Nós somos a manifestação física da sua vontade de vencer. 
        </p>
        <p className="text-body-md text-gray-600">
          Nascemos da frustração com as roupas fitness comuns, que não expressam a verdadeira identidade de quem treina pesado. Queríamos algo que refletisse nossa paixão por superação, inspirada nos grandes heróis dos animes que nos ensinaram a nunca desistir, não importa quão forte seja o adversário ou quão pesada seja a barra.
        </p>
        <p className="text-body-md text-gray-600">
          Cada estampa, cada tecido e cada costura são pensados para quem não vai para a academia apenas para "fazer exercício", mas sim para <strong>evoluir</strong>.
        </p>

        <h2 className="text-h2" style={{ marginTop: 'var(--space-lg)', marginBottom: 'var(--space-sm)' }}>
          Nosso Manifesto
        </h2>
        <div style={{ backgroundColor: 'var(--color-gray-100)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', fontStyle: 'italic' }}>
          "O suor de hoje é a força de amanhã.<br />
          Não aceitamos limites. Não celebramos a mediocridade.<br />
          Nós somos aqueles que ficam quando todos já foram embora.<br />
          Nós somos a dor que se transforma em poder.<br />
          Vista a sua obsessão. Seja um Gigante."
        </div>
      </div>
    </div>
  );
}
