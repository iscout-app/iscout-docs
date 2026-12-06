import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Times e elencos',
    description:
      'Cadastre times com sigla, escudo e cores, monte o elenco com posição e número da camisa e registre transferências entre times.',
    link: '/docs/guia-do-usuario/primeiros-passos',
  },
  {
    title: 'Estatísticas de partidas',
    description:
      'Registre gols, assistências e cartões de cada atleta por partida e acompanhe o histórico e a evolução do desempenho.',
    link: '/docs/guia-do-usuario/primeiros-passos#registre-e-consulte-estatísticas',
  },
  {
    title: 'Relatórios em PDF',
    description:
      'Gere relatórios individuais ou compare dois ou mais jogadores em um relatório coletivo, pronto para baixar em PDF.',
    link: '/docs/guia-do-usuario/primeiros-passos#registre-e-consulte-estatísticas',
  },
];

function Feature({title, description, link}) {
  return (
    <article className={styles.feature}>
      <Heading as="h2">{title}</Heading>
      <p>{description}</p>
      <Link to={link}>Saiba como usar</Link>
    </article>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features} aria-label="Recursos do iScout">
      {FeatureList.map((props) => (
        <Feature key={props.title} {...props} />
      ))}
    </section>
  );
}
