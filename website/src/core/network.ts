export type Snapshot = {time: number; position: number};
export type PairResult = {position: number | null; pair: Snapshot[]; alpha: number | null; status: string};
export const positionAt = (time: number): number => 0.5 + 0.38 * Math.sin(time / 1050);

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

// Linear trajectory makes the difference between the three positions visible.
export const lagPositionAt = (time: number): number => 0.52 + (time - 9900) * 0.00042;
export const lagTolerance = 0.027;
export const interpolationParameters = {latency: 100, buffer: 200, hz: 10} as const;
export const lagParameters = {latency: 200, buffer: 100} as const;

export function rewind(shot: number, latency: number, buffer: number) {
  const target = shot - buffer;
  const received = shot + latency;
  // Strictly older, as in calculate_shot_results; 50 ms timestamp quantization.
  const time = (Math.ceil(target / 50) - 1) * 50;
  const historical = {time, position: lagPositionAt(time)};
  const presented = lagPositionAt(target);
  const current = lagPositionAt(received);
  return {shot, received, target, historical, presented, current,
    currentHit: Math.abs(current - presented) <= lagTolerance,
    historicalHit: Math.abs(historical.position - presented) <= lagTolerance};
}

export function lagReplayTiming(latency: number) {
  const approach = 2400, flight = Math.max(0, latency) * 7, hold = 3300;
  return {approach, flight, hold, cycle: approach + flight + hold};
}

export function lagReplayFrame(elapsed: number, latency: number, buffer: number) {
  const shot = 10000;
  const {approach, flight, cycle} = lagReplayTiming(latency);
  const phaseTime = Math.max(0, elapsed) % cycle;
  const result = rewind(shot, latency, buffer);
  const phase = phaseTime < approach ? 'approach' : phaseTime < approach + flight ? 'flight' : 'result';
  const now = phase === 'approach' ? shot - 1000 + 1000 * phaseTime / approach
    : phase === 'flight' ? shot + latency * (phaseTime - approach) / flight
    : result.received;
  return {
    phase, result,
    current: lagPositionAt(now),
    presented: phase === 'approach' ? lagPositionAt(now - buffer) : result.presented,
    aim: result.presented,
    historical: phase === 'result' ? result.historical.position : null,
  };
}

export function nextLagReplayPhase(elapsed: number, latency: number): number {
  const {approach, flight, cycle} = lagReplayTiming(latency);
  const phaseTime = Math.max(0, elapsed) % cycle;
  return phaseTime < approach ? approach : phaseTime < approach + flight ? approach + flight : 0;
}
