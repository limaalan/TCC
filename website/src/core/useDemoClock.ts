import {useEffect, useState} from 'react';

export function useDemoClock(initial = 0) {
  const [time, setTime] = useState({now: initial, slowNow: initial});
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let id: number;
    const tick = (timestamp: number) => {
      const delta = Math.max(0, Math.min(timestamp - previous, 80));
      previous = timestamp;
      setTime(value => ({now: value.now + delta, slowNow: value.slowNow + delta * .25}));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  const reset = () => setTime({now: 0, slowNow: 0});
  const toggle = () => setPlaying(value => !value);
  const pauseAt = (now: number) => {setPlaying(false); setTime({now, slowNow: now});};
  return {...time, playing, label: playing ? 'Pausar' : 'Continuar', toggle, reset, pauseAt};
}
