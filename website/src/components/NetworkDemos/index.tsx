import React, {useId} from 'react';
import {interpolationFrame, lagReplayFrame, lagTolerance, nextLagReplayPhase, interpolationParameters, lagParameters} from '../../core/network';
import {useDemoClock} from '../../core/useDemoClock';
import {seconds} from '../../core/presentation';
import styles from './styles.module.css';

const x = (position: number) => 25 + 590 * position;
const diamond = 'M0 -10L10 0L0 10L-10 0Z';

function Parameters({items}: {items: [string, string][]}) {
  return <dl className={styles.params} style={{gridTemplateColumns: `repeat(${items.length},minmax(0,1fr))`}}>{items.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
function Actions({clock, next}: {clock: ReturnType<typeof useDemoClock>; next?: () => void}) {
  return <div className={styles.actions}><button type="button" className={styles.primary} onClick={clock.toggle}>{clock.label}</button><button type="button" onClick={clock.reset}>Reiniciar</button>{next && <button type="button" onClick={next}>Próxima etapa</button>}</div>;
}
function Marker({position,y,kind}: {position: number; y: number; kind: 'server'|'client'|'history'}) {
  if (kind === 'client') return <rect x={x(position)-9} y={y-9} width="18" height="18" rx="2" className={styles.client}/>;
  if (kind === 'history') return <path d={diamond} transform={`translate(${x(position)} ${y})`} className={styles.history}/>;
  return <circle cx={x(position)} cy={y} r="10" className={styles.server}/>;
}
function Tracks({titles, subtitles}: {titles: string[]; subtitles: string[]}) {
  return <>
    <g className={styles.trackTitle}>{titles.map((title,i)=><text key={title} x="25" y={26+i*86}>{title}</text>)}</g>
    <g className={styles.mutedText}>{subtitles.map((subtitle,i)=><text key={subtitle} x="25" y={43+i*86}>{subtitle}</text>)}</g>
    <path d="M25 67H615M25 153H615M25 239H615" className={styles.track}/>
    <path d="M25 89H615M25 175H615" className={styles.separator}/>
  </>;
}
function BufferTimeline({clock}: {clock: ReturnType<typeof useDemoClock>}) {
  const {latency,buffer,hz}=interpolationParameters;
  const frame=interpolationFrame(clock.slowNow,latency,buffer,hz);
  const {pair,alpha}=frame.interpolated;
  const valid=pair.length===2 && alpha!==null;
  const dt=1000/hz, span=900;
  const tx=(time:number)=>615-(clock.slowNow-time)*590/span;
  const px=tx(frame.target);
  const dots=[];
  for(let i=Math.max(0,Math.ceil((clock.slowNow-span)/dt));i<=Math.floor(clock.slowNow/dt);i++) {
    const time=i*dt;
    const selected=valid && pair.some(state=>state.time===time);
    const received=time+latency<=clock.slowNow;
    dots.push(<circle key={i} cx={tx(time)} cy="65" r={selected?6:4} className={selected?styles.history:received?styles.received:styles.transit}/>);
  }
  return <div className={styles.timeline}>
    <div className={styles.timelineHeader}><strong>Buffer de snapshots</strong><span>Câmera lenta · 0,25×</span></div>
    <div className={styles.legend}><span><i className={styles.receivedKey}/>Recebido</span><span><i className={styles.historyKey}/>Par utilizado</span><span><i className={styles.transitKey}/>Em trânsito</span></div>
    <svg viewBox="0 0 640 137" role="img" aria-label="Linha temporal independente do buffer em câmera lenta">
      <rect x={px} y="32" width={615-px} height="65" rx="4" className={styles.bufferZone}/>
      <path d="M25 65H615" className={styles.track}/>
      <line x1={px} x2={px} y1="21" y2="103" className={styles.presentationLine}/>
      <text x={px} y="14" textAnchor="middle" className={styles.historyText}>Apresentação</text>
      {dots}
      {valid && <><path d={`M${tx(pair[0].time)} 76V83H${tx(pair[1].time)}V76`} className={styles.rewindLine}/><text x={(tx(pair[0].time)+tx(pair[1].time))/2} y="99" textAnchor="middle" className={styles.historyText}>Par utilizado</text></>}
      <line x1="615" x2="615" y1="22" y2="103" className={styles.nowLine}/>
      <text x="615" y="120" textAnchor="end" className={styles.serverText}>Agora</text>
      <text x="25" y="120" className={styles.mutedText}>Passado</text>
    </svg>
    {!clock.playing && valid && <p className={styles.detail}>Snapshot A: {seconds(pair[0].time)} · Snapshot B: {seconds(pair[1].time)} · α = {alpha!.toFixed(2)}</p>}
  </div>;
}
export function InterpolationDemo() {
  const {latency,buffer,hz}=interpolationParameters;
  const clock=useDemoClock(1800);
  const frame=interpolationFrame(clock.now,latency,buffer,hz);
  const {pair,position}=frame.interpolated;
  const valid=position!==null && pair.length===2;
  return <section className={styles.demo} aria-label="Simulação de interpolação">
    <h3>Interpolação entre snapshots</h3>
    <p className={styles.muted}>Compare a posição no servidor, os estados recebidos pela rede e o movimento interpolado no cliente.</p>
    <Parameters items={ [['Latência de ida',latency+' ms'],['Buffer de apresentação',buffer+' ms'],['Snapshots',hz+' Hz']] }/>
    <Actions clock={clock}/>
    <div className={styles.viewport}><svg viewBox="0 0 640 280" role="img" aria-label="Comparação de movimento em três trilhas">
      <Tracks titles={['Servidor','Pacotes enviados pela rede','Cliente com interpolação']} subtitles={['Posição atual do objeto','Posição do último snapshot recebido','Posição calculada entre dois snapshots']}/>
      <Marker position={frame.server} y={67} kind="server"/>
      <g>{frame.states.slice(-6).map((state,i)=><circle key={state.time} cx={x(state.position)} cy="153" r="3" className={styles.trail} opacity={.2+i*.1}/>)}</g>
      {frame.latest && <Marker position={frame.latest.position} y={153} kind="client"/>}
      {valid && <><path d={`M${x(pair[0].position)} 239H${x(pair[1].position)}`} className={styles.segment}/>
        {pair.map(state=><circle key={state.time} cx={x(state.position)} cy="239" r="5" className={styles.endpoint}/>)}
        <Marker position={position!} y={239} kind="history"/></>}
      {!valid && <text x="320" y="265" textAnchor="middle" className={styles.clientText}>Aguardando snapshots</text>}
    </svg></div>
    <p className={`${styles.status} ${valid?styles.success:styles.pending}`} role="status">{valid?'Interpolando entre os dois snapshots destacados.':'Aguardando os primeiros snapshots.'}</p>
    <BufferTimeline clock={clock}/>
    <p className={styles.foot}>O buffer atrasa intencionalmente a apresentação para permitir o cálculo de posições intermediárias. A linha temporal inferior é reproduzida separadamente em câmera lenta.</p>
  </section>;
}

function Result({label,finished,hit,waiting,description}: {label:string;finished:boolean;hit:boolean;waiting:string;description:string}) {
  return <div className={styles.result}><div className={styles.resultLabel}>{label}</div><div className={`${styles.resultState} ${finished?(hit?styles.success:styles.miss):''}`}>{finished?(hit?'✓ Acerto':'× Erro'):'Aguardando'}</div><div className={styles.muted}>{finished?description:waiting}</div></div>;
}
export function LagCompensationDemo() {
  const {latency,buffer}=lagParameters;
  const clock=useDemoClock();
  const replay=lagReplayFrame(clock.now,latency,buffer);
  const {result}=replay;
  const finished=replay.phase==='result';
  const phase=replay.phase==='approach'?0:replay.phase==='flight'?1:2;
  const aimX=x(replay.aim), currentX=x(result.current), historicX=x(result.historical.position);
  const arrowId=useId(),directionId=useId();
  const status=phase===0?'O alvo se aproxima da linha de disparo. O servidor apresenta uma posição mais adiantada.':phase===1?'Disparo enviado. A mira permanece fixa enquanto o alvo avança no servidor.':'Disparo recebido. O servidor consulta o histórico para validar o acerto.';
  return <section className={styles.demo} aria-label="Simulação de compensação de latência">
    <h3>Compensação de latência dos disparos</h3>
    <p className={styles.muted}>Observe por que um disparo que acerta na tela do jogador pode errar no estado atual do servidor.</p>
    <Parameters items={ [['Latência de ida',latency+' ms'],['Buffer de apresentação',buffer+' ms']] }/>
    <Actions clock={clock} next={()=>clock.pauseAt(nextLagReplayPhase(clock.now,latency))}/>
    <ol className={styles.phases}>{['1. Aproximação','2. Disparo enviado','3. Validação'].map((label,i)=><li key={label} className={i===phase?styles.activePhase:undefined} aria-current={i===phase?'step':undefined}>{label}</li>)}</ol>
    <div className={styles.viewport}><svg viewBox="0 0 640 316" role="img" aria-label="Posição corrente, posição vista pelo atirador e consulta histórica">
      <defs><marker id={directionId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" className={styles.directionLine}/></marker><marker id={arrowId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" className={styles.rewindLine}/></marker></defs>
      <text x="25" y="21" className={styles.mutedText}>DIREÇÃO DO MOVIMENTO</text>
      <path d="M167 17H220" className={styles.directionLine} markerEnd={`url(#${directionId})`}/>
      <path d="M25 108H615M25 204H615" className={styles.separator}/>
      <rect x={aimX-lagTolerance*590} y="43" width={lagTolerance*1180} height="247" className={styles.aimZone}/>
      <line x1={aimX} y1="43" x2={aimX} y2="290" className={styles.aimLine}/>
      <g transform={`translate(${aimX} 0)`}><rect x="-53" y="25" width="106" height="18" rx="4" className={styles.aimLabelBackground}/><text x="0" y="37.5" textAnchor="middle" className={styles.aimLabel}>Linha de disparo</text></g>
      <g className={styles.trackTitle}><text x="25" y="62">Servidor — posição atual</text><text x="25" y="144">Cliente — posição vista pelo atirador</text><text x="25" y="241">Servidor — consulta ao histórico</text></g>
      <path d="M25 84H615M25 170H615M25 267H615" className={styles.track}/>
      <Marker position={replay.current} y={84} kind="server"/>
      <Marker position={replay.presented} y={170} kind="client"/>
      {phase>0 && <path d="M-16 0H16M0 -16V16" transform={`translate(${aimX} 170)`} className={styles.shotMark}/>}
      {finished ? <>
        <circle cx={currentX} cy="267" r="9" className={styles.ghost}/>
        <path d={`M${currentX} 254 Q${(currentX+historicX)/2} 234 ${historicX} 254`} className={styles.rewindLine} markerEnd={`url(#${arrowId})`}/>
        <Marker position={result.historical.position} y={267} kind="history"/>
        <text x={(currentX+historicX)/2} y="297" textAnchor="middle" className={styles.historyText}>Consulta ao passado</text>
      </> : <text x="320" y="285" textAnchor="middle" className={styles.mutedText}>Aguardando recepção do disparo</text>}
    </svg></div>
    <p className={styles.status} role="status">{status}</p>
    <div className={styles.results}>
      <Result label="SEM COMPENSAÇÃO" finished={finished} hit={result.currentHit} waiting="Verifica a posição atual do alvo." description={result.currentHit?'O alvo ainda está dentro da tolerância.':'O alvo já está fora da linha de disparo.'}/>
      <Result label="COM COMPENSAÇÃO" finished={finished} hit={result.historicalHit} waiting="Verifica a posição histórica do alvo." description={result.historicalHit?'A posição histórica está dentro da tolerância do disparo.':'A amostra histórica está fora da tolerância.'}/>
    </div>
    {!clock.playing && finished && <p className={styles.detail}>Disparo: {seconds(result.shot)} · Consulta: {seconds(result.target)} · Amostra histórica: {seconds(result.historical.time)}</p>}
    <p className={styles.foot}>Demonstração em câmera lenta. O histórico utiliza amostras a cada 50 ms e uma tolerância de acerto ilustrativa.</p>
  </section>;
}
