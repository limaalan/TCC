import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import weapons from '../../data/weapons.json';
import {sourceUrl} from '../../core/presentation';

export function Source({paths}: {paths: string[]}) {
  return <aside className="source-note"><b>Confira na implementação</b><ul>{paths.map(path => <li key={path}><a href={sourceUrl(path)}>{path}</a></li>)}</ul></aside>;
}

export function GameImage({src, alt, caption}: {src: string; alt: string; caption: string}) {
  const url = useBaseUrl(src);
  return <figure className="game-image"><a href={url} target="_blank" rel="noreferrer" aria-label={`Ampliar: ${alt}`}><img src={url} alt={alt} loading="lazy"/></a><figcaption>{caption} <span>Abra a imagem para ampliar.</span></figcaption></figure>;
}

export function ImageGallery({images}: {images: {src: string; alt: string; caption: string}[]}) {
  return <div className="image-gallery">{images.map(image => <GameImage key={image.src} {...image}/>)}</div>;
}

export function AudioPreview({src, title, description}: {src: string; title: string; description: string}) {
  return <figure className="audio-preview"><figcaption><b>{title}</b><p>{description}</p></figcaption><audio controls preload="none" src={useBaseUrl(src)} aria-label={title}>Seu navegador não suporta áudio.</audio></figure>;
}

export function VideoPlayer() {
  const [active, setActive] = useState(false);
  if (active) return <div className="video-frame"><iframe title="Jump’n’Shoot — demonstração do projeto" src="https://www.youtube-nocookie.com/embed/zsKubjGAzS4" allow="fullscreen; picture-in-picture" allowFullScreen/></div>;
  return <div className="video-placeholder"><p className="eyebrow">Veja o jogo em movimento</p><h3>Uma volta pela arena</h3><p>Vídeo de demonstração indicado pelo autor no README do projeto.</p><button className="button button--primary" onClick={() => setActive(true)}>Carregar vídeo do YouTube</button><p><a href="https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY">Assistir no YouTube</a></p><small>O player externo só é carregado ao clicar.</small></div>;
}

function AutomaticLabel({automatic}: {automatic: boolean}) {
  if (automatic) return <>Automática</>;
  return <>Semiautomática</>;
}

function WeaponPicture({slug, name}: {slug: string; name: string}) {
  return <img className="weapon-picture" src={useBaseUrl(`/img/produced/${slug}.webp`)} alt={`Modelo da ${name.toLowerCase()}`} loading="lazy"/>;
}

function WeaponSource({show, source}: {show: boolean; source: string}) {
  if (!show) return null;
  return <Link href={sourceUrl(source)}>Ver definição no código</Link>;
}

export function WeaponStats({showSources = false}: {showSources?: boolean}) {
  return <div className="weapon-grid">{weapons.map(weapon => <article className="weapon-card" key={weapon.slug}>
    <WeaponPicture slug={weapon.slug} name={weapon.name}/>
    <div className="weapon-title"><span className="eyebrow">Slot {weapon.slot}</span><h3>{weapon.name}</h3><span className="weapon-mode"><AutomaticLabel automatic={weapon.automatic}/></span></div>
    <dl><div><dt>Dano base / impacto</dt><dd>{weapon.damage}</dd></div><div><dt>Impactos possíveis / disparo</dt><dd>{weapon.projectiles}</dd></div><div><dt>Intervalo</dt><dd>{weapon.cooldown} s</dd></div><div><dt>Munição inicial / máxima</dt><dd>{weapon.startAmmo} / {weapon.maxAmmo}</dd></div></dl>
    <WeaponSource show={showSources} source={weapon.source}/>
  </article>)}</div>;
}
