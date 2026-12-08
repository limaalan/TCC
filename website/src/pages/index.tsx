import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

function ControllerIcon() {
  return (
    <svg className={styles.playerIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 5h10a4 4 0 0 1 4 3.5l1 8a2 2 0 0 1-3.4 1.7L16 16H8l-2.6 2.2A2 2 0 0 1 2 16.5l1-8A4 4 0 0 1 7 5Z"/>
      <path d="M7.5 8v6m-3-3h6m6-1h.01m2 3h.01"/>
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className={styles.technicalIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 7 3 12 7 17M17 7 21 12 17 17M14 5 10 19"/>
    </svg>
  );
}

export default function Home() {
  return (
    <Layout title="Documentação" description="Manual do jogador e documentação técnica do Jump’n’Shoot.">
      <main className={styles.main}>
        <header className={styles.introduction}>
          <h1>Jump’n’Shoot</h1>
          <p>
            Jogo de tiro em primeira pessoa multijogador, com combate em equipes e
            movimentação por plataformas. Desenvolvido como Trabalho de Conclusão
            de Curso em Ciência da Computação na UTFPR, campus Campo Mourão.
          </p>
          <ul className={styles.projectLinks} aria-label="Recursos do projeto">
            <li><Link href="https://github.com/limaalan/TCC/releases">Download do jogo</Link></li>
            <li><Link href="https://github.com/limaalan/TCC">Código-fonte</Link></li>
            <li><Link href="https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY">Vídeos de demonstração</Link></li>
          </ul>
        </header>
        <nav className={styles.sections} aria-label="Seções da documentação">
          <Link className={styles.card} to="/manual/overview">
            <ControllerIcon />
            <h2>Manual do jogador</h2>
            <p>Instalação, controles, armas, mapas e modos de jogo.</p>
            <span className={styles.cardLink}>Aprenda a jogar</span>
          </Link>
          <Link className={styles.card} to="/technical/overview">
            <CodeIcon />
            <h2>Documentação técnica</h2>
            <p>Arquitetura, implementação, produção e contribuição.</p>
            <span className={styles.cardLink}>Explore o desenvolvimento</span>
          </Link>
        </nav>
      </main>
    </Layout>
  );
}
