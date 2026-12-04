import React, {useRef} from 'react';
import lightboxStyles from './lightbox.module.css';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ModelExplorer} from '../ModelExplorer';
import weapons from '../../data/weapons.json';
import {sourceUrl} from '../../core/presentation';

const sourceDescriptions: Record<string, string> = {
  'Client/server/lobby.gd': 'Lobby do cliente — envio de estados e apresentação remota',
  'Server/server/lobby.gd': 'Lobby do servidor — salas, replicação e combate',
  'Client/server/server.gd': 'Conexão e relógio do cliente',
  'Server/server/server.gd': 'Conexões e gerenciamento de salas',
  'Client/player/local/player_local.gd': 'Jogador local — entrada e deslocamento',
  'Client/player/remote/player_remote.gd': 'Jogador remoto — apresentação dos estados',
  'Server/player/player_server_real.gd': 'Representação corrente do jogador no servidor',
  'Server/player/player_server_dummy.gd': 'Representação histórica para colisões',
  'shared/net/net_payloads.gd': 'Contratos e validação de mensagens',
  'shared/net/net_keys.gd': 'Chaves compartilhadas do protocolo',
  'shared/weapons/weapon_catalog.gd': 'Catálogo de armas',
  'shared/weapons/weapon_ammo_inventory.gd': 'Inventário de munição',
  'Client/player/weapons/weapon_registry.gd': 'Registro de apresentação das armas',
  'shared/match_preset_registry.gd': 'Configurações de partida',
  'Server/game_modes/base_game_mode.gd': 'Contrato dos modos de jogo',
  'Client/game/client_names.gd': 'Grupos e métodos de integração do cliente',
  'Server/game_modes': 'Implementações dos modos de jogo',
  'Client/game/audio': 'Biblioteca e gerenciador de áudio',
  'Client/project.godot': 'Configuração do projeto cliente',
  'Server/project.godot': 'Configuração do servidor dedicado',
  'Client/game/local_game_scene_manager.gd': 'Gerenciamento de cenas locais',
  'Client/platforms/jump_pad.gd': 'Plataforma de impulso',
  'Server/game_modes/team_deathmatch_mode.gd': 'Regras de Team Deathmatch',
  'Server/game_modes/king_of_the_hill_mode.gd': 'Regras de King of the Hill',
  'Server/game_modes/objectives/hill_zone.gd': 'Zona de controle e ocupação',
  'Client/maps/map_registry.gd': 'Catálogo de mapas do cliente',
  'Server/maps/map_registry.gd': 'Catálogo de mapas do servidor',
  'generate_highrise_server_map.ps1': 'Geração da cena funcional de Highrise',
  'Server/maps/highrise/server_map_highrise.tscn': 'Cena funcional de Highrise',
  'shared/network_entity.gd': 'Identificação de entidades de rede',
  'Client/assets/meus_assets/char/complete_char.tscn': 'Montagem do personagem',
  'Client/assets/materials/blue_team_material.tres': 'Material da equipe azul',
  'Client/assets/materials/red_team_material.tres': 'Material da equipe vermelha',
  'Client/player/character/face_controller.gd': 'Controle das expressões faciais',
  'Client/player/weapons/weapon_presentation_data.gd': 'Dados de apresentação das armas',
  'Client/player/weapons': 'Cenas e scripts de armas',
  'Server/player/grenade/grenade.gd': 'Simulação da granada',
  'Server/player/pickups/pickup.gd': 'Ciclo e aplicação dos coletáveis',
  'Server/player/pickups/data': 'Configurações de coletáveis',
  'shared/powerups': 'Definições de melhorias temporárias',
  'Server/player/powerups/player_powerup_controller.gd': 'Controle de melhorias ativas',
  'Server/server/server_metrics_collector.gd': 'Coleta de métricas do servidor',
  'Client/ui': 'Cenas da interface',
  'Client/assets/audio/sfx': 'Arquivos de efeitos sonoros',
  'Client/game/settings_manager.gd': 'Persistência das configurações',
  'Client/default_settings.cfg': 'Preferências padrão do cliente',
  'Client/player/local_weapon_holder.gd': 'Controle local da arma',
  'shared': 'Código e contratos compartilhados',
  'setup_shared_links.ps1': 'Preparação dos links compartilhados',
  'scripts/run_loadtest.py': 'Launcher de partidas com bots',
  'scripts/build_release.py': 'Exportação de cliente e servidor',
  'docs/build.md': 'Guia de build',
  'docs/configuration.md': 'Referência de configuração',
  'docs/how_to/run-load-pilot.md': 'Guia completo do piloto com bots',
  'docs/report/capitulos/cap-desenvolvimento-resultados.tex': 'Desenvolvimento e resultados do relatório',
  'THIRD_PARTY_NOTICES.md': 'Avisos e licenças de terceiros',
  'shared/network_config.gd': 'Configuração de rede',

};
function sourceLabel(path: string) {
  const relative = path.replace(/^initial_project\//, '');
  return sourceDescriptions[relative] ?? relative.split('/').at(-1) ?? relative;
}
export function Source({paths}: {paths: string[]}) {
  return <aside className="source-note"><b>Arquivos relacionados</b><ul>{paths.map(path => <li key={path}><a href={sourceUrl(path)}><span aria-hidden="true" className="source-file-icon"/> {sourceLabel(path)}</a><span className="source-path">{path.replace(/^initial_project\//, '')}</span></li>)}</ul></aside>;
}

export function GameImage({src, alt, caption}: {src: string; alt: string; caption: React.ReactNode}) {
  const url = useBaseUrl(src);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const open = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const modal = dialog.current;
    // Keep the original image link usable without JS, in older browsers,
    // and when the reader explicitly requests a new tab.
    if (!modal || typeof modal.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (!modal.open) modal.showModal();
  };
  const close = () => dialog.current?.close();
  return <figure className="game-image">
    <a ref={trigger} href={url} target="_blank" rel="noreferrer" onClick={open} className={lightboxStyles.trigger} aria-label={`Ampliar: ${alt}`}><img src={url} alt={alt} loading="lazy"/></a>
    <dialog ref={dialog} className={lightboxStyles.dialog} aria-label={`Imagem ampliada: ${alt}`} onClick={event => {if (event.target === event.currentTarget) close();}} onClose={() => trigger.current?.focus({preventScroll: true})}>
      <div className={lightboxStyles.content}>
        <button type="button" className={lightboxStyles.close} onClick={close} aria-label="Fechar imagem ampliada">Fechar <span aria-hidden="true">×</span></button>
        <img src={url} alt={alt} loading="lazy" className={lightboxStyles.image}/>
        <div className={lightboxStyles.caption}>{caption}</div>
      </div>
    </dialog>
    <figcaption>{caption} <span>Clique na imagem para ampliar.</span></figcaption>
  </figure>;
}

export function ImageGallery({images}: {images: {src: string; alt: string; caption: string}[]}) {
  return <div className="image-gallery">{images.map(image => <GameImage key={image.src} {...image}/>)}</div>;
}

export function AudioPreview({src, title, description}: {src: string; title: string; description: string}) {
  return <figure className="audio-preview"><figcaption><b>{title}</b><p>{description}</p></figcaption><audio controls preload="none" src={useBaseUrl(src)} aria-label={title}>Seu navegador não suporta áudio.</audio></figure>;
}

export function VideoPlayer() {
  return <figure className="video-preview">
    <div className="video-frame"><iframe title="Jump’n’Shoot — demonstração do projeto" src="https://www.youtube-nocookie.com/embed/zsKubjGAzS4" referrerPolicy="strict-origin-when-cross-origin" allow="fullscreen; picture-in-picture" allowFullScreen/></div>
    <figcaption><a href="https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY">Assistir no YouTube</a></figcaption>
  </figure>;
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

function StatBar({label, value, max}: {label: string; value: number; max: number}) {
  const percent = Math.round(Math.max(0, Math.min(1, value / max)) * 100);
  return <div className="weapon-stat"><span>{label}</span><div className="weapon-stat-track" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{width: percent + '%'}}/></div></div>;
}

export function WeaponStats({showSources = false}: {showSources?: boolean}) {
  const maxDamage = Math.max(...weapons.map(weapon => weapon.damage * weapon.projectiles));
  const maxRate = Math.max(...weapons.map(weapon => 1 / weapon.cooldown));
  const maxAccuracy = Math.max(...weapons.map(weapon => weapon.accuracy));
  return <div className={showSources ? "weapon-grid" : "weapon-grid weapon-grid-player"}>{weapons.map(weapon => <article className="weapon-card" key={weapon.slug}>
    <div className="weapon-title"><h3>{weapon.name}</h3><span className="weapon-mode"><AutomaticLabel automatic={weapon.automatic}/></span></div>
    {showSources ? <><WeaponPicture slug={weapon.slug} name={weapon.name}/><dl><div><dt>Dano base / impacto</dt><dd>{weapon.damage}</dd></div><div><dt>Projéteis / disparo</dt><dd>{weapon.projectiles}</dd></div><div><dt>Intervalo</dt><dd>{weapon.cooldown} s</dd></div><div><dt>Precisão</dt><dd>{weapon.accuracy}</dd></div><div><dt>Munição inicial / máxima</dt><dd>{weapon.startAmmo} / {weapon.maxAmmo}</dd></div></dl><WeaponSource show source={weapon.source}/></> :
      <><ModelExplorer group="weapons" modelId={weapon.slug} audience="player" compact/><StatBar label="Dano" value={weapon.damage * weapon.projectiles} max={maxDamage}/><StatBar label="Cadência" value={1 / weapon.cooldown} max={maxRate}/><StatBar label="Precisão" value={weapon.accuracy} max={maxAccuracy}/></>}
  </article>)}</div>;
}
