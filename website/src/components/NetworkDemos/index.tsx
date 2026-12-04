import React, {useState} from 'react';
import {interpolationFrame, lagReplayFrame, type Snapshot} from '../../core/network';
import {useDemoClock} from '../../core/useDemoClock';
import {svgX, seconds, hitLabel} from '../../core/presentation';

function Range({id, label, value, max, min = 0, step = 10, unit = 'ms', change}: {
  id: string; label: string; value: number; max: number; min?: number; step?: number; unit?: string; change: (value: number) => void;
}) {
  return <label className="demo-range" htmlFor={id}><span>{label} <strong>{value} {unit}</strong></span>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={event => change(Number(event.target.value))}/></label>;
}

function Marker({position, y, className}: {position: number | null | undefined; y: number; className: string}) {
  if (position == null) return null;
  if (className === 'marker-latest') return <g className={className}><rect x={svgX(position) - 10} y={y - 10} width="20" height="20" rx="2"/><ellipse cx={svgX(position)} cy={y + 17} rx="19" ry="4" fill="none"/></g>;
  if (className === 'marker-interpolated') return <g className={className}><path d={`M${svgX(position)} ${y - 13}l13 13 -13 13 -13 -13z`}/><ellipse cx={svgX(position)} cy={y + 17} rx="19" ry="4" fill="none"/></g>;
  return <g className={className}><circle cx={svgX(position)} cy={y} r="11"/><ellipse cx={svgX(position)} cy={y + 17} rx="19" ry="4" fill="none"/></g>;
}

function SnapshotDots({states}: {states: Snapshot[]}) {
  return <g className="demo-dots">{states.slice(-8).map(state => <circle key={state.time} cx={svgX(state.position)} cy="137" r="3"/>)}</g>;
}

function PairInfo({pair, alpha}: {pair: Snapshot[]; alpha: number | null}) {
  if (pair.length < 2 || alpha == null) return <p className="demo-detail">Sem par válido. O marcador de interpolação fica oculto; a simulação não extrapola.</p>;
  return <p className="demo-detail">Estados: <b>{seconds(pair[0].time)}</b> e <b>{seconds(pair[1].time)}</b> · fator α = {alpha.toFixed(2)}.</p>;
}

export function InterpolationDemo() {
  const [latency, setLatency] = useState(60);
  const [buffer, setBuffer] = useState(150);
  const [hz, setHz] = useState(20);
  const clock = useDemoClock();
  const frame = interpolationFrame(clock.now, latency, buffer, hz);
  return <section className="network-demo" aria-label="Simulação de interpolação">
    <div className="demo-heading"><span className="eyebrow">Simulação didática</span><h3>Interpolação entre snapshots</h3><p>Compare os mesmos estados discretos, com e sem interpolação.</p></div>
    <div className="demo-controls">
      <Range id="interp-latency" label="Latência de ida" value={latency} max={300} change={setLatency}/>
      <Range id="interp-buffer" label="Buffer de apresentação" value={buffer} max={500} change={setBuffer}/>
      <Range id="interp-rate" label="Snapshots" value={hz} min={5} max={40} step={5} unit="Hz" change={setHz}/>
    </div>
    <div className="demo-actions"><button className="button button--primary" onClick={clock.toggle}>{clock.label}</button><button className="button button--secondary" onClick={clock.reset}>Reiniciar</button></div>
    <div className="demo-legend"><span>● Servidor</span><span>■ Último recebido</span><span>◇ Interpolação</span></div>
    <div className="demo-viewport" tabIndex={0} role="region" aria-label="Trilhas da simulação; role horizontalmente em telas pequenas"><svg className="demo-track" viewBox="0 0 700 240" role="img" aria-label="Três trilhas de posição: servidor, último snapshot e interpolação">
      <path d="M32 35H668 M32 115H668 M32 195H668" className="track-line"/>
      <text x="32" y="18">Servidor · agora</text><text x="32" y="98">Cliente · último snapshot</text><text x="32" y="178">Cliente · par de snapshots</text>
      <Marker position={frame.server} y={35} className="marker-server"/>
      <Marker position={frame.latest?.position} y={115} className="marker-latest"/>
      <SnapshotDots states={frame.states}/>
      <Marker position={frame.interpolated.position} y={195} className="marker-interpolated"/>
    </svg></div>
    <p className="demo-status" role="status">{frame.interpolated.status}</p>
    {!clock.playing && <PairInfo pair={frame.interpolated.pair} alpha={frame.interpolated.alpha}/>}
    <p className="demo-note">Simulação sintética: sem perda de pacotes, jitter ou desvio de relógio. Pause para inspecionar os valores; reinicie para observar a chegada dos primeiros snapshots.</p>
  </section>;
}

export function LagCompensationDemo() {
  const [latency, setLatency] = useState(160);
  const [buffer, setBuffer] = useState(100);
  const clock = useDemoClock();
  const replay = lagReplayFrame(clock.now, latency, buffer);
  const frame = replay.result;
  const finished = replay.phase === 'result';
  const status = replay.phase === 'approach' ? 'Alvo em movimento: o atirador observa uma posição atrasada.'
    : replay.phase === 'flight' ? 'Disparo enviado: a mira permanece fixa enquanto o alvo se move.'
    : 'Disparo recebido: compare a posição corrente com a posição histórica.';
  return <section className="network-demo" aria-label="Simulação de compensação de latência">
    <div className="demo-heading"><span className="eyebrow">Simulação didática</span><h3>Compensação de latência dos disparos</h3><p>Acompanhe o alvo, o disparo e a consulta ao histórico. O ciclo se repete automaticamente.</p></div>
    <div className="demo-controls"><Range id="lag-latency" label="Latência de ida" value={latency} max={300} change={value => {setLatency(value); clock.reset();}}/><Range id="lag-buffer" label="Buffer de apresentação" value={buffer} max={250} change={value => {setBuffer(value); clock.reset();}}/></div>
    <div className="demo-actions"><button className="button button--primary" onClick={clock.toggle}>{clock.label}</button><button className="button button--secondary" onClick={clock.reset}>Reiniciar</button></div>
    <div className="demo-legend"><span>● Posição corrente</span><span>■ Alvo visto pelo atirador</span><span>◇ Estado histórico</span></div>
    <div className="demo-viewport" tabIndex={0} role="region" aria-label="Trilhas do disparo; role horizontalmente em telas pequenas"><svg className="demo-track" viewBox="0 0 700 240" role="img" aria-label="Comparação da posição corrente, posição vista e estado histórico do alvo">
      <path d="M32 35H668 M32 115H668 M32 195H668" className="track-line"/>
      {replay.aim != null && <path d={`M${svgX(replay.aim)} 22V225`} className="aim-line"/>}
      <text x="32" y="18">Servidor · posição corrente</text><text x="32" y="98">Atirador · posição vista</text><text x="32" y="178">Servidor · estado histórico consultado</text>
      <Marker position={replay.current} y={35} className="marker-server"/><Marker position={replay.presented} y={115} className="marker-latest"/><Marker position={replay.historical} y={195} className="marker-interpolated"/>
    </svg></div>
    <p className="demo-status" role="status">{status}</p>
    <div className="demo-results"><p><b>Estado corrente</b><br/>{finished ? hitLabel(frame.currentHit) : 'Aguardando disparo'}</p><p><b>Estado histórico</b><br/>{finished ? hitLabel(frame.historicalHit) : 'Aguardando consulta'}</p></div>
    {finished && !clock.playing && <p className="demo-detail">Consulta: {seconds(frame.shot)} − {buffer} ms = <b>{seconds(frame.target)}</b>. Estado discreto selecionado: <b>{seconds(frame.historical.time)}</b>.</p>}
    <p className="demo-note">Simulação sintética em câmera lenta durante o trânsito do disparo. A linha tracejada indica a mira congelada. O histórico usa amostras de 50 ms e tolerância geométrica ilustrativa; o jogo usa buffer fixo de 100 ms.</p>
  </section>;
}
