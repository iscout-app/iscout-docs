import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Layout from '@theme/Layout';

import styles from './index.module.css';

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout description={siteConfig.tagline}>
      <main className={styles.home}>
        <header className={styles.hero}>
          <h1>{siteConfig.title}</h1>
          <p>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              Ler a documentação
            </Link>
            <Link
              className="button button--secondary button--outline button--lg"
              to="/docs/arquitetura/visao-geral">
              Ver a arquitetura
            </Link>
          </div>
        </header>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
