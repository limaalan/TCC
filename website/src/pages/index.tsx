import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function Home() {
  return <Layout title="Conheça, jogue, construa" description="Manual do jogador e documentação técnica do Jump’n’Shoot, FPS multijogador desenvolvido na UTFPR.">
    <main className="home">
      <section className="home-hero container">
        <div className="hero-copy"><p className="eyebrow"><span className="team-tab blue">Time azul</span><span className="team-tab red">Time vermelho</span> Uma arena em comum</p>
          <h1>Salte.<br/>Mire.<br/><span>Explore.</span></h1>
          <p className="hero-lead"><b>Jump’n’Shoot</b> é um jogo de tiro em primeira pessoa que combina combate em equipes e plataformas em uma arena 3D cheia de cor.</p>
          <div className="hero-actions"><Link className="button button--primary button--lg" href="https://github.com/limaalan/TCC/releases">Baixar o jogo</Link><Link className="button button--outline button--secondary button--lg" href="https://github.com/limaalan/TCC">Código-fonte</Link></div>
          <p className="hero-meta">Windows e Linux · Godot 4.5.1 · Servidor dedicado</p>
        </div>
        <figure className="hero-scene"><div className="scene-label">Dentro do jogo <span>Highrise</span></div><img src={useBaseUrl('/img/hud-geral-anotada.png')} alt="Partida em Highrise com plataformas coloridas, arma em espiral e personagens flutuantes" fetchPriority="high"/><figcaption>Combate em equipes, do chão ao topo da arena.</figcaption></figure>
      </section>
      <section className="container home-paths" aria-labelledby="choose-path"><div className="section-heading"><p className="eyebrow">Seu próximo passo</p><h2 id="choose-path">Entre no jogo. Ou entre no código.</h2><p>Do primeiro salto aos detalhes da comunicação em rede.</p></div>
        <div className="path-grid"><Link className="path-card player-path" to="/manual/overview"><span className="path-icon" aria-hidden="true">＋</span><div><span className="eyebrow">Para jogar</span><h3>Manual do jogador</h3><p>Instale, conecte-se e conheça armas, movimentos, recursos e modos de jogo.</p><span className="path-link">Começar pela arena</span></div></Link>
        <Link className="path-card developer-path" to="/technical/overview"><span className="path-icon" aria-hidden="true">⌘</span><div><span className="eyebrow">Para construir</span><h3>Documentação técnica</h3><p>Explore a arquitetura, experimente a rede e prepare o ambiente para contribuir.</p><span className="path-link">Conhecer a implementação</span></div></Link></div>
      </section>
      <section className="home-lab"><div className="container lab-content"><div><p className="eyebrow">Aprender experimentando</p><h2>O que acontece<br/>entre dois snapshots?</h2><p>Ajuste a latência, compare movimentos e descubra como o jogo aproxima o que cada jogador vê.</p><div className="lab-links"><Link to="/technical/interpolation">Experimentar a interpolação</Link><Link to="/technical/lag-compensation">Entender a compensação de latência</Link></div></div><div className="network-illustration" aria-hidden="true"><div><span>Servidor</span><i/><i/><i/><i/><i/></div><div><span>Snapshots</span><b/><b/><b/><b/><b/></div><div><span>Cliente</span><em/><em/><em/><em/><em/></div><p>Estados discretos. Movimento apresentado.</p></div></div></section>
      <section className="container about-project"><div><p className="eyebrow">Um projeto aberto para aprender</p><h2>Da universidade para a arena.</h2><p>Desenvolvido por Alan Lima Marques como Trabalho de Conclusão de Curso em Ciência da Computação na UTFPR, campus Campo Mourão. Este portal complementa o relatório acadêmico e abre caminhos para conhecer e continuar o projeto.</p></div><Link className="button button--outline button--primary" href="https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY">Ver demonstração em vídeo</Link></section>
    </main>
  </Layout>;
}
