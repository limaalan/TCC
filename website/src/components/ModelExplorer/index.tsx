import React, {useId, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import models from '../../data/models.json';
import {useModelViewer} from './useModelViewer';
import {modelAccessibility} from './accessibility';
import styles from './styles.module.css';

type Model = typeof models[number];
type Audience = 'player' | 'developer';

function ModelPoster({src, alt}: {src: string; alt: string}) {
  return <img src={src} alt={alt} loading="lazy"/>;
}

function CloseModel({automatic, close}: {automatic: boolean; close: () => void}) {
  if (automatic) return null;
  return <button className="button button--secondary" onClick={close}>Voltar à imagem</button>;
}

function ModelSurface({model, automatic, compact}: {model: Model; automatic: boolean; compact: boolean}) {
  const {status, element, activate, close} = useModelViewer(automatic);
  const src = useBaseUrl(`/models/${model.id}.glb`);
  const poster = useBaseUrl(`/img/produced/${model.id}.webp`);
  if (status === 'active') return <>
    {React.createElement('model-viewer', {
      ref: element, src, poster, alt: model.alt, a11y: modelAccessibility, 'camera-controls': '',
      'camera-orbit': '-35deg 78deg 4m', 'field-of-view': '45deg',
      'max-camera-orbit': 'auto auto 8m', 'max-field-of-view': '45deg',
      'camera-target': '0m 0m 0m', 'touch-action': 'pan-y',
      'interaction-prompt': 'none', 'shadow-intensity': '0',
      'aria-label': `${model.title}: modelo 3D interativo`, className: styles.viewer,
    })}
    {!compact && <p className={styles.help}>Arraste para girar; use a roda ou dois dedos para aproximar. Pelo teclado, use as setas com o modelo em foco.</p>}
    <CloseModel automatic={automatic} close={close}/>
  </>;
  if (status === 'loading') return <div className={styles.pending}><ModelPoster src={poster} alt={model.alt}/><p role="status">Preparando visualização 3D…</p></div>;
  if (status === 'error') return <div className={styles.fallback}><ModelPoster src={poster} alt={model.alt}/><p role="status">Não foi possível abrir o 3D neste navegador.</p><button className="button button--secondary" onClick={activate}>Tentar novamente</button></div>;
  return <div className={styles.fallback}><img src={poster} alt={model.alt} loading="lazy"/><button className="button button--secondary" onClick={activate}>Explorar em 3D</button></div>;
}

function ModelCaption({model, audience}: {model: Model; audience: Audience}) {
  const download = useBaseUrl(`/models/${model.id}.glb`);
  if (audience === 'player') return <figcaption><b>{model.title}.</b> </figcaption>;
  return <figcaption><b>{model.title}.</b> {model.note} <a href={download} download>Baixar GLB</a></figcaption>;
}

function ModelNotice({audience, automatic}: {audience: Audience; automatic: boolean}) {
  if (automatic && audience === 'player') return <p className={styles.help}>Escolha pistola, submetralhadora, escopeta ou granada na seleção acima para observar o modelo.</p>;
  if (automatic) return <p className={styles.help}>Geometria real do projeto, preparada no Blender para consulta estática. Escala normalizada; não executa física, animações ou regras do jogo.</p>;
  if (audience === 'player') return <p className={styles.help}>Escolha um modelo e use Explorar em 3D para girá-lo. Voltar à imagem encerra a visualização interativa.</p>;
  return <p className={styles.help}>Geometria real do projeto, preparada no Blender para consulta estática. Escala normalizada; não executa física, animações ou regras do jogo. O 3D só é carregado ao acionar o botão.</p>;
}

export function ModelExplorer({group, audience = 'developer', modelId, compact = false}: {group: string; audience?: Audience; modelId?: string; compact?: boolean}) {
  const automatic = group === 'weapons' || group === 'map';
  const options = models.filter(model => model.group === group);
  const [selected, setSelected] = useState(modelId ?? options[0].id);
  const labelId = useId();
  const model = options.find(item => item.id === (modelId ?? selected)) ?? options[0];
  return <figure className={compact ? styles.compact : styles.explorer}>
    {!modelId && options.length > 1 && <><label htmlFor={labelId}>Modelo</label>
    <select id={labelId} value={selected} onChange={event => setSelected(event.target.value)}>{options.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></>}
    <ModelSurface key={model.id} model={model} automatic={automatic} compact={compact}/>
    {!compact && <ModelCaption model={model} audience={audience}/>}
    {!compact && !modelId && options.length > 1 && <ModelNotice audience={audience} automatic={automatic}/>}
  </figure>;
}
