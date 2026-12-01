import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ShareButtons from './ShareButtons';
import { documentFileUrl, type Document } from '../data/documentIndex';
import { documentAssetUrl, splitDocument } from '../lib/documentMarkdown';

export default function DocumentViewer({ doc }: { doc: Document }) {
  const [result, setResult] = useState<{ path: string; body: string; error?: string } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const url = documentFileUrl(doc.path);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setResult(null);
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Document unavailable');
        const text = await response.text();
        if (response.headers.get('content-type')?.includes('text/html') || /^\s*<!doctype html/i.test(text)) throw new Error('Not Markdown');
        const { metadata, body } = splitDocument(text);
        if (metadata.dokumentid && metadata.dokumentid !== doc.id) throw new Error('Document ID mismatch');
        if (doc.version && (metadata.version !== doc.version || metadata.titel !== doc.title || (metadata.status || '') !== (doc.sourceStatus || ''))) {
          throw new Error('Document and index disagree');
        }
        if (active) setResult({ path: doc.path, body });
      } catch {
        if (active) setResult({ path: doc.path, body: '', error: 'Dokumentet kunde inte laddas eller stämmer inte med indexet. Prova igen eller öppna originalfilen.' });
      }
    }
    void load();
    return () => { active = false; controller.abort(); };
  }, [doc.path, doc.id, doc.version, doc.title, doc.sourceStatus, url, attempt]);
  if (!result || result.path !== doc.path) return <p role="status" className="card">Laddar dokument…</p>;
  if (result.error) return <div role="alert" className="card"><p>{result.error}</p><button className="btn-secondary mt-3" onClick={() => setAttempt(n => n + 1)}>Försök igen</button></div>;
  return (
    <div className="card">
      <article className="prose prose-lg max-w-none break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ node, ...props }) => {
            void node;
            return (
              <div
                className="fp-table-scroll"
                tabIndex={0}
                role="region"
                aria-label="Dokumenttabell"
              >
                <table {...props} />
              </div>
            );
          },
          a: ({ node, href, ...props }) => {
            void node;
            return <a {...props} href={documentAssetUrl(href, url)} />;
          },
          img: ({ node, src, alt, ...props }) => {
            void node;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                {...props}
                src={documentAssetUrl(
                  typeof src === 'string' ? src : undefined,
                  url
                )}
                alt={alt || ''}
              />
            );
          },
        }}>{result.body}</ReactMarkdown>
      </article>
      <div className="mt-12 border-t pt-8"><ShareButtons title={doc.title} description="Öppet idéunderlag från Fjärilspartiets fröstadium – inte antagen partipolitik." /></div>
    </div>
  );
}
