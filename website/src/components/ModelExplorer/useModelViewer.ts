import {useCallback, useEffect, useRef, useState} from 'react';

export function useModelViewer() {
  const [status, setStatus] = useState('poster');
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
  useEffect(observe, [status, observe]);
  return {status, element, activate, close: () => setStatus('poster')};
}
