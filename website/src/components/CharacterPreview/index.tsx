import React, {useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

function CharacterImage({playing}: {playing: boolean}) {
  const poster = useBaseUrl('/img/produced/character-idle-orbit-poster.webp');
  const animation = useBaseUrl('/img/produced/character-idle-orbit.webp');
  const alt = 'Personagem azul flutuante, com anéis abaixo do corpo';
  if (!playing) return <img src={poster} alt={alt} width="384" height="384"/>;
  return <picture><source media="(prefers-reduced-motion: reduce)" srcSet={poster}/><img src={animation} alt={alt} width="384" height="384" loading="lazy" decoding="async"/></picture>;
}

function MotionLabel({playing}: {playing: boolean}) {
  if (playing) return <>Pausar animação</>;
  return <>Reproduzir animação</>;
}

export function CharacterPreview() {
  const [playing, setPlaying] = useState(true);
  return <figure className={styles.preview} aria-label="Apresentação do personagem de Jump’n’Shoot">
    <CharacterImage playing={playing}/>
    <button type="button" className={styles.toggle} onClick={() => setPlaying(!playing)}><MotionLabel playing={playing}/></button>
  </figure>;
}
