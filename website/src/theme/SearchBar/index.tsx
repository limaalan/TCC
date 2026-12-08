import React, {useEffect, useId, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type Entry = {title: string; section: string; heading: string; url: string; body: string};
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const termsFor = (value: string) => [...new Set(normalize(value).trim().split(/\s+/).filter(Boolean))];
const searchable = (entry: Entry) => ({entry, title: normalize(entry.title), heading: normalize(entry.heading), body: normalize(entry.body)});

function snippet(body: string, terms: string[]) {
  const normalized = normalize(body);
  const indices = terms.map(term => normalized.indexOf(term)).filter(i => i >= 0);
  const from = Math.max(0, (indices.length ? Math.min(...indices) : 0) - 50);
  let start = from;
  if (from > 0) {
    const space = body.indexOf(' ', from);
    if (space >= 0 && space - from < 20) start = space + 1;
  }
  const end = Math.min(body.length, start + 155);
  return (start > 0 ? '…' : '') + body.slice(start, end).trim() + (end < body.length ? '…' : '');
}

function SearchIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>;
}

export default function SearchBar() {
  const url = useBaseUrl('/search-index.json');
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const headingId = useId();

  useEffect(() => {
    if (!loading) return;
    const controller = new AbortController();
    fetch(url, {signal: controller.signal, cache: 'no-cache'})
      .then(response => {
        if (!response.ok) throw new Error('Índice indisponível');
        return response.json() as Promise<Entry[]>;
      })
      .then(data => {if (!controller.signal.aborted) {setEntries(data);setLoading(false);}})
      .catch(() => {if (!controller.signal.aborted) {setFailed(true);setLoading(false);}});
    return () => controller.abort();
  }, [loading, url]);

  function open() {
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
    if (!entries && !loading) {setFailed(false);setLoading(true);}
  }
  function close() {dialog.current?.close();}
  const indexed = useMemo(() => entries?.map(searchable) ?? [], [entries]);
  const terms = useMemo(() => termsFor(query), [query]);
  const results = useMemo(() => {
    if (!terms.length) return [];
    return indexed.flatMap(({entry,title,heading,body}) => {
      let score = 0;
      for (const term of terms) {
        const match = (title.includes(term) ? 8 : 0) + (heading.includes(term) ? 10 : 0) + (body.includes(term) ? 2 : 0);
        if (!match) return [];
        score += match;
      }
      const phrase = normalize(query.trim());
      if (heading.includes(phrase)) score += 8;
      if (title.includes(phrase)) score += 6;
      if (body.includes(phrase)) score += 2;
      return [{entry, score}];
    }).sort((a,b) => b.score - a.score).slice(0, 12);
  }, [indexed, terms, query]);

  // Docusaurus supplies the navbar slot; the native dialog handles focus and Escape.
  return <>
    <button type="button" className={styles.trigger} ref={trigger} onClick={open} aria-label="Buscar na documentação" aria-haspopup="dialog"><SearchIcon/><span>Buscar</span></button>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={headingId} onClick={event => {if (event.target === event.currentTarget) close();}} onClose={() => trigger.current?.focus({preventScroll:true})}>
      <div className={styles.panel}>
        <div className={styles.header}><strong id={headingId}>Buscar na documentação</strong><button type="button" onClick={close} className={styles.close} aria-label="Fechar busca">×</button></div>
        <label className={styles.field}><SearchIcon/><input ref={input} type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Pesquisar…" aria-label="Termos de busca" autoComplete="off"/></label>
        <div className={styles.results}>
          {loading ? <p role="status">Carregando índice de busca…</p> : failed ? <p role="status">Índice de busca indisponível. <button type="button" className={styles.retry} onClick={()=>{setFailed(false);setLoading(true);}}>Tentar novamente</button></p> : !terms.length ? <p>Pesquise no manual do jogador e na documentação técnica.</p> : !results.length ? <p role="status">Nenhum resultado encontrado.</p> : <ul aria-label="Resultados da busca">
            {results.map(({entry})=><li key={entry.url}><Link to={entry.url} onClick={close} className={styles.result}>
              <span className={styles.section}>{entry.section} · {entry.title}</span>
              <strong>{entry.heading || entry.title}</strong>
              {entry.body && <span className={styles.snippet}>{snippet(entry.body, terms)}</span>}
            </Link></li>)}
          </ul>}
        </div>
        <div className={styles.footer}>Busca local · <kbd>Esc</kbd> para fechar</div>
      </div>
    </dialog>
  </>;
}
