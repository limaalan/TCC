import {test} from 'node:test';
import assert from 'node:assert/strict';
import {interpolate, snapshotsReceived, rewind, lagReplayFrame, lagPositionAt, lagReplayTiming, nextLagReplayPhase, interpolationFrame, interpolationParameters, lagParameters} from './network.ts';

test('interpola somente entre dois snapshots recebidos que envolvem o instante alvo', () => {
  const frame = interpolate([{time: 100, position: 0.2}, {time: 200, position: 0.8}], 125);
  assert.ok(Math.abs(frame.position! - 0.35) < 1e-10);
  assert.equal(frame.alpha, 0.25);
  assert.deepEqual(frame.pair.map(s => s.time), [100, 200]);
});
test('sinaliza ausência de par e não extrapola silenciosamente', () => {
  for (const states of [[], [{time: 100, position: 0.2}]]) assert.equal(interpolate(states, 100).position, null);
  const states = [{time: 100, position: 0.2}, {time: 200, position: 0.8}];
  assert.equal(interpolate(states, 250).position, null);
  assert.equal(interpolate(states, 50).position, null);
});
test('recepção exclui snapshots em trânsito e preserva a frequência discreta', () => {
  const states = snapshotsReceived(1000, 120, 20);
  assert.equal(states.at(-1)!.time, 850);
  assert.equal(states[1].time - states[0].time, 50);
  assert.ok(states.every(state => state.time + 120 <= 1000));
});
test('sem snapshots recebidos durante o aquecimento', () => {
  assert.deepEqual(snapshotsReceived(40, 60, 20), []);
});
test('compensação usa disparo menos buffer, independente do trânsito até o servidor', () => {
  const a = rewind(10000, 60, 100);
  const b = rewind(10000, 200, 100);
  assert.equal(a.target, 9900);
  assert.equal(a.received, 10060);
  assert.equal(a.target, b.target);
  assert.ok(a.historical.time < a.target);
  assert.ok(a.target - a.historical.time <= 1000 / 20 + 1e-8);
});
test('verificação histórica preserva o alvo visto e difere da posição corrente', () => {
  const frame = rewind(10000, 160, 100);
  assert.equal(frame.historicalHit, true);
  assert.equal(frame.currentHit, false);
});


test('replay linear tem mira fixa desde o início e congela a posição vista durante o trânsito', () => {
  const a = lagReplayFrame(0, 200, 100);
  const b = lagReplayFrame(1200, 200, 100);
  assert.equal(a.phase, 'approach');
  assert.ok(b.current > a.current);
  assert.ok(b.presented > a.presented);
  assert.equal(a.aim, b.aim);
  const shot = lagReplayFrame(2400, 200, 100);
  const flight = lagReplayFrame(3100, 200, 100);
  assert.equal(flight.phase, 'flight');
  assert.equal(shot.aim, flight.aim);
  assert.equal(shot.presented, flight.presented);
  assert.equal(shot.presented, shot.aim);
  assert.ok(shot.current > shot.aim);
  assert.ok(flight.current > shot.current);
  assert.equal(flight.historical, null);
});
test('replay mostra histórico somente na recepção e reinicia o ciclo', () => {
  const {latency, buffer} = lagParameters;
  const {approach, flight, cycle} = lagReplayTiming(latency);
  const frame = lagReplayFrame(approach + flight, latency, buffer);
  const result = rewind(10000, latency, buffer);
  assert.equal(frame.phase, 'result');
  assert.equal(frame.current, result.current);
  assert.equal(frame.historical, result.historical.position);
  assert.equal(frame.aim, result.presented);
  assert.equal(result.currentHit, false);
  assert.equal(result.historicalHit, true);
  assert.equal(lagReplayFrame(cycle, latency, buffer).phase, 'approach');
  const immediate = lagReplayFrame(approach, 0, 100);
  assert.equal(immediate.phase, 'result');
  assert.equal(immediate.current, lagPositionAt(10000));
  assert.equal(nextLagReplayPhase(0, latency), approach);
  assert.equal(nextLagReplayPhase(approach, latency), approach + flight);
  assert.equal(nextLagReplayPhase(approach + flight, latency), 0);
});
test('cenário fixo de interpolação possui par recebido após o aquecimento', () => {
  const {latency, buffer, hz} = interpolationParameters;
  assert.equal(interpolationFrame(0, latency, buffer, hz).interpolated.position, null);
  for (let now = 300; now < 3000; now += 7) {
    const frame = interpolationFrame(now, latency, buffer, hz);
    assert.notEqual(frame.interpolated.position, null);
    assert.ok(frame.interpolated.pair.every(s => s.time + latency <= now));
  }
});
