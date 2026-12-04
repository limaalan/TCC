export type Snapshot = {time: number; position: number};
export type PairResult = {position: number | null; pair: Snapshot[]; alpha: number | null; status: string};
export const positionAt = (time: number): number => 0.5 + 0.36 * Math.sin(time / 1100);

export function interpolate(states: Snapshot[], target: number): PairResult {
  const missing = (status: string): PairResult => ({position: null, pair: [], alpha: null, status});
  if (states.length < 2) return missing('Aguardando dois snapshots recebidos.');
  for (let i = 1; i < states.length; i++) {
    const a = states[i - 1];
    const b = states[i];
    if (a.time <= target && target <= b.time && b.time > a.time) {
      const alpha = (target - a.time) / (b.time - a.time);
      return {position: a.position + (b.position - a.position) * alpha, pair: [a, b], alpha, status: 'Par disponível: interpolação entre estados recebidos.'};
    }
  }
  if (target < states[0].time) return missing('O instante de apresentação antecede o primeiro estado recebido.');
  return missing('Falta um snapshot futuro para envolver o instante de apresentação. Aumente o buffer.');
}

export function snapshotsReceived(now: number, latency: number, hz: number): Snapshot[] {
  const interval = 1000 / hz;
  const last = Math.floor((now - latency) / interval);
  const states: Snapshot[] = [];
  // The demo needs only recent history, not an unbounded growing buffer.
  for (let i = Math.max(0, last - 80); i <= last; i++) {
    const time = i * interval;
    states.push({time, position: positionAt(time)});
  }
  return states;
}

export function interpolationFrame(now: number, latency: number, buffer: number, hz: number) {
  const states = snapshotsReceived(now, latency, hz);
  return {now, target: now - buffer, states, server: positionAt(now), latest: states.at(-1),
    interpolated: interpolate(states, now - buffer)};
}

export function rewind(shot: number, latency: number, buffer: number) {
  const target = shot - buffer;
  const received = shot + latency;
  // Strictly older, as in calculate_shot_results; 20 Hz timestamp quantization
  // approximates WORLD_TIME_MS, which changes once every three physics ticks.
  const time = (Math.ceil(target / 50) - 1) * 50;
  const historical = {time, position: positionAt(time)};
  const presented = positionAt(target);
  const current = positionAt(received);
  const tolerance = 0.022;
  return {shot, received, target, historical, presented, current,
    currentHit: Math.abs(current - presented) <= tolerance,
    historicalHit: Math.abs(historical.position - presented) <= tolerance};
}

// A repeating, slowed-down replay of one shot. The shot and rewind calculation
// stay fixed while the presentation clock advances through the three phases.
export function lagReplayFrame(elapsed: number, latency: number, buffer: number) {
  const shot = 10000;
  const approach = 2200;
  const flight = latency > 0 ? 1200 : 0;
  const hold = 2300;
  const phaseTime = Math.max(0, elapsed) % (approach + flight + hold);
  const result = rewind(shot, latency, buffer);
  const phase = phaseTime < approach ? 'approach' : phaseTime < approach + flight ? 'flight' : 'result';
  const now = phase === 'approach' ? shot - approach + phaseTime
    : phase === 'flight' ? shot + latency * (phaseTime - approach) / flight
    : result.received;
  return {
    phase, result,
    current: positionAt(now),
    presented: phase === 'approach' ? positionAt(now - buffer) : result.presented,
    aim: phase === 'approach' ? null : result.presented,
    historical: phase === 'result' ? result.historical.position : null,
  };
}
