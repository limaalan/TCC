import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export function CharacterPreview() {
  const poster = useBaseUrl('/img/produced/character-idle-orbit-poster.webp');
  const animation = useBaseUrl('/img/produced/character-idle-orbit.webp');
  const alt = 'Personagem azul flutuante, com anéis abaixo do corpo';
  return <figure className={styles.preview} aria-label="Apresentação do personagem de Jump’n’Shoot">
    <picture><source media="(prefers-reduced-motion: reduce)" srcSet={poster}/><img src={animation} alt={alt} width="384" height="384" loading="lazy" decoding="async"/></picture>
  </figure>;
}
