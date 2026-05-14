'use client';

import styles from './ProductTabs.module.css';

export default function ProductTabs({ product }) {
  return (
    <div className={styles.container}>
      <div className={styles.tabContent}>
        <div className={styles.infoGrid}>
          <div className={styles.infoBlock}>
            <h4>Composição</h4>
            <ul>
              <li>100% Algodão penteado premium</li>
              <li>Gramatura: 160g/m²</li>
              <li>Estampa em DTF de alta resolução</li>
              <li>Gola reforçada com ribana</li>
            </ul>
          </div>
          <div className={styles.infoBlock}>
            <h4>Cuidados</h4>
            <ul>
              <li>Lavar à máquina com água fria</li>
              <li>Não usar alvejante</li>
              <li>Secar à sombra do avesso</li>
              <li>Passar em temperatura baixa</li>
            </ul>
          </div>
          <div className={styles.infoBlock}>
            <h4>Medidas (cm)</h4>
            <table className={styles.sizeTable}>
              <thead>
                <tr>
                  <th>Tam.</th>
                  <th>Largura</th>
                  <th>Comprimento</th>
                  <th>Manga</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>P</td><td>52</td><td>70</td><td>19</td></tr>
                <tr><td>M</td><td>54</td><td>72</td><td>20</td></tr>
                <tr><td>G</td><td>56</td><td>74</td><td>21</td></tr>
                <tr><td>GG</td><td>58</td><td>76</td><td>22</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
