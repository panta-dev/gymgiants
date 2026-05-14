export const metadata = {
  title: 'Guia de Tamanhos | Gym Giants',
};

export default function GuiaTamanhos() {
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px' }}>
      <h1 className="text-h2" style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>Guia de Tamanhos</h1>
      
      <div style={{ backgroundColor: 'var(--color-gray-50)', padding: 'var(--space-xl)', borderRadius: 'var(--radius-md)' }}>
        <p className="text-body-md" style={{ marginBottom: 'var(--space-md)' }}>
          Nossas peças possuem modelagem **Oversized**. Se preferir um caimento mais justo, recomendamos escolher um tamanho menor que o de costume.
        </p>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-gray-200)' }}>
              <th style={{ padding: 'var(--space-sm) 0' }}>Tamanho</th>
              <th style={{ padding: 'var(--space-sm) 0' }}>Comprimento (cm)</th>
              <th style={{ padding: 'var(--space-sm) 0' }}>Largura (cm)</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--color-gray-200)' }}>
              <td style={{ padding: 'var(--space-sm) 0', fontWeight: 'bold' }}>P</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>70</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>52</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-gray-200)' }}>
              <td style={{ padding: 'var(--space-sm) 0', fontWeight: 'bold' }}>M</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>72</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>54</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-gray-200)' }}>
              <td style={{ padding: 'var(--space-sm) 0', fontWeight: 'bold' }}>G</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>74</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>56</td>
            </tr>
            <tr>
              <td style={{ padding: 'var(--space-sm) 0', fontWeight: 'bold' }}>GG</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>76</td>
              <td style={{ padding: 'var(--space-sm) 0' }}>58</td>
            </tr>
          </tbody>
        </table>
        
        <p className="text-small text-gray-400" style={{ marginTop: 'var(--space-md)' }}>
          * Pode haver uma variação de até 2cm para mais ou para menos.
        </p>
      </div>
    </div>
  );
}
