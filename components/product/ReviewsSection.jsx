'use client';

import styles from './ReviewsSection.module.css';

const REVIEWS = [
  { name: 'João S.', rating: 5, text: 'Qualidade absurda! O tecido é muito confortável e o caimento é perfeito. Não fica transparente no treino.', date: '12/04/2026' },
  { name: 'Pedro R.', rating: 5, text: 'As estampas são impecáveis. Material de primeira qualidade. Vale cada centavo.', date: '08/04/2026' },
  { name: 'Lucas M.', rating: 5, text: 'Entrega super rápida e o atendimento foi nota 10! Com certeza vou comprar mais.', date: '02/04/2026' },
  { name: 'Felipe A.', rating: 4, text: 'Camiseta branca não é transparente, ótimo material. Só achei o tamanho um pouco grande, mas gostei.', date: '28/03/2026' },
  { name: 'Carlos E.', rating: 5, text: 'Tecido excelente, não encolheu nada após a primeira lavagem. Aprovado!', date: '25/03/2026' },
  { name: 'Rodrigo T.', rating: 5, text: 'Gostei muito da estampa, bem viva e não parece que vai rachar. Top demais.', date: '20/03/2026' },
  { name: 'Marcos V.', rating: 4, text: 'Achei o tamanho M um pouco justo, recomendo pegar um maior se gostar de folgado. Mas a qualidade é foda.', date: '15/03/2026' },
  { name: 'Andre L.', rating: 5, text: 'Material premium de verdade. Vale o preço pela qualidade do algodão.', date: '10/03/2026' },
  { name: 'Fernando C.', rating: 4, text: 'Demorou um pouco pra chegar aqui no RS, mas a qualidade compensou a espera.', date: '05/03/2026' },
  { name: 'Gustavo H.', rating: 5, text: 'O tecido é bem fresco, ótimo pra treinar pesado. Não fica pesado com o suor.', date: '01/03/2026' },
  { name: 'Thiago S.', rating: 5, text: 'Comprei a preta e lavei várias vezes, não desbotou nada. Qualidade absurda.', date: '25/02/2026' },
  { name: 'Rafael B.', rating: 5, text: 'A costura é bem reforçada. Dá pra ver que é um produto feito pra durar.', date: '20/02/2026' },
  { name: 'Bruno M.', rating: 4, text: 'Achei a gola um pouco apertada no começo, mas depois laceou. O resto tá perfeito.', date: '15/02/2026' },
  { name: 'Alexandre P.', rating: 5, text: 'Estampa não racha de jeito nenhum. Já lavei na máquina e tá zero.', date: '10/02/2026' },
  { name: 'Eduardo F.', rating: 5, text: 'Comprei pro meu namorado e ele amou. Tecido super macio e confortável.', date: '05/02/2026' },
  { name: 'Marcelo G.', rating: 4, text: 'Podia ter mais opções de cores dessa coleção, mas a qualidade dessa preta é top.', date: '01/02/2026' },
  { name: 'Fabio D.', rating: 5, text: 'O tamanho P serviu certinho. Tenho 1,70m e 70kg. Ficou perfeita.', date: '25/01/2026' },
  { name: 'Daniel R.', rating: 5, text: 'Muito confortável para o dia a dia e estilosa pro treino. Recomendo.', date: '20/01/2026' },
  { name: 'Leandro S.', rating: 3, text: 'Achei que o tecido fosse mais grosso pelo valor, mas é confortável mesmo assim.', date: '15/01/2026' },
  { name: 'Vinicius K.', rating: 5, text: 'Caimento perfeito no corpo. Valoriza os ombros e o peitoral. Muito boa.', date: '10/01/2026' },
  { name: 'Gabriel N.', rating: 5, text: 'Melhor marca de roupa de anime que já comprei. O design é foda.', date: '05/01/2026' },
  { name: 'Samuel V.', rating: 5, text: 'Chegou antes do prazo! Bem embalado e com cheiro de roupa nova de verdade.', date: '01/01/2026' },
  { name: 'Douglas M.', rating: 4, text: 'A modelagem é um pouco diferente das marcas comuns, mas vestiu muito bem.', date: '25/12/2025' },
  { name: 'Arthur C.', rating: 5, text: 'Tecido não amassa fácil. Saio do treino e continuo arrumado. Excelente.', date: '20/12/2025' },
  { name: 'Murilo P.', rating: 4, text: 'Ficou um pouco longa em mim pq sou baixo, mas a qualidade é indiscutível.', date: '15/12/2025' },
  { name: 'Igor J.', rating: 5, text: 'Uso pra treinar e não fica com cheiro de suor. O tecido respira bem.', date: '10/12/2025' },
  { name: 'Vitor L.', rating: 5, text: 'A cor é exatamente igual a do site. Vermelho bem vivo e bonito.', date: '05/12/2025' },
  { name: 'Caio F.', rating: 4, text: 'Achei o preço um pouco alto, mas a qualidade do material justifica o investimento.', date: '01/12/2025' },
  { name: 'Renan D.', rating: 5, text: 'Comprei 3 camisas e vou comprar mais. Qualidade padrão gringo.', date: '25/11/2025' },
  { name: 'Leonardo W.', rating: 3, text: 'Um pouco transparente a branca se usar sem nada por baixo, mas o algodão é ótimo.', date: '20/11/2025' },
];

function StarRating({ rating }) {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const avgRating = (REVIEWS.reduce((acc, rev) => acc + rev.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Avaliações dos Clientes</h2>
      
      <div className={styles.reviewsSummary}>
        <div className={styles.avgScore}>
          <span className={styles.avgNumber}>{avgRating}</span>
          <div>
            <StarRating rating={Math.round(parseFloat(avgRating))} />
            <span className={styles.avgCount}>{REVIEWS.length} avaliações</span>
          </div>
        </div>
      </div>

      <div className={styles.reviewList}>
        {REVIEWS.map((review, index) => (
          <div key={index} className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <div className={styles.reviewAuthor}>
                <div className={styles.avatar}>
                  {review.name.split(' ')[0][0]}
                  {review.name.split(' ')[1] ? review.name.split(' ')[1][0] : ''}
                </div>
                <div>
                  <strong>{review.name}</strong>
                  <StarRating rating={review.rating} />
                </div>
              </div>
              <span className={styles.reviewDate}>{review.date}</span>
            </div>
            <p className={styles.reviewText}>{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
