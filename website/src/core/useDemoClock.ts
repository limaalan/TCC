import {useEffect, useState} from 'react';

export function useDemoClock() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let id: number;
    const tick = (time: number) => {
      const delta = Math.min(time - previous, 100);
      previous = time;
      setNow(value => value + delta);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  const reset = () => {setNow(0); setPlaying(false);};
  const toggle = () => setPlaying(value => !value);
  let label = 'Iniciar';
  if (playing) label = 'Pausar';
  return {now, playing, label, toggle, reset};
}
