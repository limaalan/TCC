import {useCallback, useEffect, useRef, useState} from 'react';

export function useModelViewer(automatic = false) {
  const [status, setStatus] = useState(automatic ? 'loading' : 'poster');
  const element = useRef<HTMLElement>(null);
  const activate = useCallback(async () => {
    setStatus('loading');
    try {
      await import('@google/model-viewer');
      setStatus('active');
    } catch {
      setStatus('error');
    }
  }, []);
  const observe = useCallback(() => {
    const model = element.current;
    if (!model) return;
    const failed = () => setStatus('error');
    model.addEventListener('error', failed);
    return () => model.removeEventListener('error', failed);
  }, []);
  const startAutomatically = useCallback(() => {
    if (automatic) void activate();
  }, [automatic, activate]);
  useEffect(startAutomatically, [startAutomatically]);
  useEffect(observe, [status, observe]);
  return {status, element, activate, close: () => setStatus('poster')};
}
