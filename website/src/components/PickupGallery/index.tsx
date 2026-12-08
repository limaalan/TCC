import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const pickups = [
  {id: 'pickup-health', name: 'Vida', alt: 'Caixa verde de vida com símbolo de cruz'},
  {id: 'pickup-ammo', name: 'Munição', alt: 'Caixa azul de munição'},
  {id: 'grenade', name: 'Granada', alt: 'Granada em forma de tomate com folhas verdes'},
  {id: 'pickup-damage', name: 'Melhoria de dano', alt: 'Estrela vermelha e laranja com rosto amarelo'},
  {id: 'pickup-fire-rate', name: 'Melhoria de cadência', alt: 'Raio azul com rosto'},
];

function PickupCard({id, name, alt}: typeof pickups[number]) {
  const image = useBaseUrl(`/img/produced/${id}.webp`);
  return <li className={styles.card}>
    <a href={image} target="_blank" rel="noreferrer" aria-label={`Ampliar: ${name}`}>
      <img className={styles.image} src={image} alt={alt} width="1200" height="900" loading="lazy"/>
      <span className={styles.name}>{name}</span>
    </a>
  </li>;
}

export default function PickupGallery() {
  return <div className={styles.gallery}>
    <ul className={styles.grid} aria-label="Coletáveis da arena">
      {pickups.map(pickup => <PickupCard key={pickup.id} {...pickup}/>)}
    </ul>
    <p className={styles.help}>Selecione uma imagem para ampliar.</p>
  </div>;
}
