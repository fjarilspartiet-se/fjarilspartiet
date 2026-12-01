import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import MainLayout from '../layouts/MainLayout';
import SEO from './SEO';
import DocumentViewer from './DocumentViewer';
import { documents, documentCategories, featuredDocumentIds, editorialLabels, getDocumentById, searchDocuments, documentHref, documentFileUrl, type Document, type EditorialStatus } from '../data/documentIndex';

const githubRoot = 'https://github.com/fjarilspartiet-se/fjarilspartiet/blob/main/public';
const policyAnchors = Array.from({ length: 10 }, (_, n) => `STR-${242 + n}`);
const PAGE_SIZE = 20;
const statusOptions: EditorialStatus[] = ['ideunderlag', 'utkast', 'historiskt'];
const categoryName = (id: string) => documentCategories.find(c => c.id === id)?.name || id;

function DocLink({ id }: { id: string }) {
  const doc = getDocumentById(id);
  return doc ? <Link className="text-blue-700 underline break-words" href={documentHref(doc.id)}>{doc.title} ({doc.id})</Link> : <span>{id}</span>;
}

function DocumentDetails({ doc }: { doc: Document }) {
  const related = Array.from(new Set([...(doc.successor ? [doc.successor] : []), ...(doc.relatedReading || []), ...doc.relatedDocs]));
  return <>
    <Link href="/dokument" className="btn-secondary inline-flex mb-6">← Till idébiblioteket</Link>
    <header className="card mb-6 space-y-3">
      <p className="text-sm text-gray-600">{doc.id} · {doc.function} · {editorialLabels[doc.editorialStatus]}</p>
      <h1 className="text-3xl font-bold break-words">{doc.title}</h1>
      <p className="text-gray-700">{doc.authority}</p>
      {doc.note && <p className="bg-amber-50 border border-amber-200 rounded p-3 text-gray-800">{doc.note}</p>}
      {doc.successor && <p>Senare dokument: <DocLink id={doc.successor} /></p>}
      <dl className="grid sm:grid-cols-2 gap-3 text-sm">
        <div><dt className="font-semibold">Version i källan</dt><dd>{doc.version || 'Ej angiven'}</dd></div>
        <div><dt className="font-semibold">Datum i källan</dt><dd>{doc.lastUpdated || 'Ej angivet'}</dd></div>
        <div><dt className="font-semibold">Ansvarig i källan</dt><dd>{doc.author || 'Ej angiven'}</dd></div>
        <div><dt className="font-semibold">Källans egen status</dt><dd>{doc.sourceStatus || 'Ej angiven'}</dd></div>
        <div><dt className="font-semibold">Kunskapsstatus</dt><dd>{doc.knowledgeStatus}</dd></div>
        {doc.role && <div><dt className="font-semibold">Historisk rollbeskrivning</dt><dd>{doc.role}</dd></div>}
        {doc.scope && <div><dt className="font-semibold">Omfattning</dt><dd>{doc.scope}</dd></div>}
      </dl>
      {doc.replaces && <p className="text-sm">Ersätter enligt källan: {doc.replaces}</p>}
      {doc.plannedConsolidation && <p className="text-sm">Planerad avstämning enligt källan (inte genomförd automatiskt): {doc.plannedConsolidation}</p>}
      <div className="flex flex-wrap gap-3">
        <a className="btn-secondary" href={documentFileUrl(doc.path)} download>Ladda ner Markdown</a>
        <a className="btn-secondary" href={`${githubRoot}${documentFileUrl(doc.path)}`} target="_blank" rel="noopener noreferrer">Original på GitHub</a>
      </div>
    </header>
    <DocumentViewer key={doc.id} doc={doc} />
    {(related.length > 0 || doc.referenceTexts.length > 0) && <section className="card mt-6 space-y-3">
      <h2 className="text-xl font-semibold">Läs vidare</h2>
      {related.length > 0 && <ul className="space-y-2">{related.map(id => <li key={id}><DocLink id={id}/></li>)}</ul>}
      {doc.referenceTexts.length > 0 && <details><summary className="cursor-pointer font-medium">Visa ursprungliga referenser och hänvisningar</summary><ul className="list-disc pl-5 mt-2 space-y-1 text-sm break-words">{doc.referenceTexts.map((t, i) => <li key={i}>{t}</li>)}</ul></details>}
      {doc.groupReferences.length > 0 && <p className="text-sm text-gray-600">Hänvisningar till dokumentgrupper: {doc.groupReferences.join(', ')}.</p>}
      {doc.unresolvedReferences.length > 0 && <p className="text-sm text-gray-700">Referenser utan säker träff: {doc.unresolvedReferences.join(', ')}. De är bevarade men inte länkade.</p>}
    </section>}
  </>;
}

export default function DocumentBrowser() {
  const router = useRouter();
  const selectedId = typeof router.query.doc === 'string' ? router.query.doc : undefined;
  const selectedDoc = selectedId ? getDocumentById(selectedId) : undefined;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [status, setStatus] = useState('nonhistorical');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const currentCategory = documentCategories.find(c => c.id === category);
  const filtered = searchDocuments(query).filter(d => (!category || d.category === category) && (!subcategory || d.subcategory === subcategory) && (status === 'all' || (status === 'nonhistorical' ? d.editorialStatus !== 'historiskt' : d.editorialStatus === status)));
  const reset = () => { setQuery(''); setCategory(''); setSubcategory(''); setStatus('all'); setLimit(PAGE_SIZE); };
  const historicalCount = documents.filter(d => d.editorialStatus === 'historiskt').length;
  return <>
    <SEO title={selectedDoc ? `${selectedDoc.title} (${selectedDoc.id})` : 'Öppet idébibliotek'} description={selectedDoc ? `${selectedDoc.title}. Öppet idéunderlag, inte antagen politik.` : 'Utforska Fjärilspartiets idéhistoria, visioner, politiska förslag och metoder.'} canonical={selectedDoc ? documentHref(selectedDoc.id) : '/dokument'} />
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {selectedDoc ? <DocumentDetails doc={selectedDoc} /> : <>
          {selectedId && <p role="alert" className="bg-amber-50 border rounded p-4 mb-5">Dokument-ID {selectedId} hittades inte. Sök i förteckningen nedan. <Link className="underline" href="/dokument">Rensa dokumentlänk</Link></p>}
          <header className="mb-8 space-y-3">
            <p className="text-sm text-gray-600">Fjärilspartiet · Fröstadiet</p>
            <h1 className="text-4xl font-bold">Ett öppet idébibliotek</h1>
            <p className="text-lg max-w-3xl">Här finns visioner, frågor, reformidéer och ramverk som vuxit fram sedan 2024. Du behöver inte läsa allt för att delta, och du behöver inte hålla med.</p>
            <p className="max-w-3xl text-gray-700">Dokumenten är grundarens idéarbete, till stor del utvecklat med AI-stöd. De tillhör olika idégenerationer och kan motsäga varandra. Inget är antagen partipolitik. Version och datum är källuppgifter, inte kvalitetsbetyg.</p>
          </header>
          <section aria-labelledby="start-reading" className="mb-8 rounded-xl border bg-blue-50 p-5 space-y-3">
            <h2 id="start-reading" className="text-xl font-semibold">Börja där du är nyfiken</h2>
            <p className="text-sm">Ett urval av centrala texter, inte en obligatorisk läsordning. Även dessa kan behöva revideras.</p>
            <ul className="grid md:grid-cols-2 gap-3">{featuredDocumentIds.map(id => <li key={id}><DocLink id={id}/></li>)}</ul>
            <details><summary className="cursor-pointer font-medium">Nyare policyankare och observatörsmångfald (2026)</summary><ul className="mt-3 space-y-2">{policyAnchors.map(id => <li key={id}><DocLink id={id}/></li>)}</ul></details>
          </section>
          <section aria-labelledby="find-document" className="space-y-4">
            <h2 id="find-document" className="text-2xl font-semibold">Hela samlingen</h2>
            <p className="text-sm text-gray-600">{documents.length} Markdown-dokument. Historiskt material visas när du väljer det eller visar alla. Redaktionell status beskriver dokumentets funktion i biblioteket – inte om innehållet är sant eller antaget.</p>
            <div className="grid md:grid-cols-2 gap-3">
              <label className="space-y-1"><span className="block font-medium">Sök i titel, ID och metadata</span><input type="search" value={query} onChange={e => { setQuery(e.target.value); setLimit(PAGE_SIZE); }} className="w-full border rounded p-2" placeholder="Exempel: AUBI, frihet, STR-110" /></label>
              <label className="space-y-1"><span className="block font-medium">Redaktionell status</span><select value={status} onChange={e => { setStatus(e.target.value); setLimit(PAGE_SIZE); }} className="w-full border rounded p-2"><option value="nonhistorical">Idéunderlag och utkast</option><option value="all">Alla, även historiska ({historicalCount})</option>{statusOptions.map(s => <option value={s} key={s}>{editorialLabels[s]}</option>)}</select></label>
              <label className="space-y-1"><span className="block font-medium">Dokumentfamilj</span><select value={category} onChange={e => { setCategory(e.target.value); setSubcategory(''); setLimit(PAGE_SIZE); }} className="w-full border rounded p-2"><option value="">Alla familjer</option>{documentCategories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}</select></label>
              {currentCategory?.subcategories && <label className="space-y-1"><span className="block font-medium">Underkategori</span><select value={subcategory} onChange={e => { setSubcategory(e.target.value); setLimit(PAGE_SIZE); }} className="w-full border rounded p-2"><option value="">Alla underkategorier</option>{Object.entries(currentCategory.subcategories).map(([id,c]) => <option value={id} key={id}>{c.name}</option>)}</select></label>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-sm text-gray-700">{filtered.length} träffar · visar {Math.min(limit,filtered.length)}</p><button onClick={reset} className="btn-secondary">Visa alla dokument</button></div>
            {filtered.length === 0 && <p>Inga träffar. Prova en annan sökning eller visa alla inklusive historiskt material.</p>}
            <div className="grid gap-3">{filtered.slice(0,limit).map(doc => <article key={doc.id} className="border rounded-lg p-4 space-y-2 bg-white">
              <p className="text-xs text-gray-600">{doc.id} · {categoryName(doc.category)} · {editorialLabels[doc.editorialStatus]}</p>
              <h3 className="font-semibold text-lg"><Link className="text-blue-700 hover:underline break-words" href={documentHref(doc.id)}>{doc.title}</Link></h3>
              {doc.note && <p className="text-sm text-gray-800">{doc.note}</p>}
              {doc.description && <p className="text-sm text-gray-600">{doc.description}</p>}
              <p className="text-xs text-gray-600">{doc.function} · {doc.version ? `v${doc.version}` : 'Version ej angiven'} · {doc.lastUpdated || 'Datum ej angivet'}</p>
            </article>)}</div>
            {limit < filtered.length && <button className="btn-secondary" onClick={() => setLimit(n => n + PAGE_SIZE)}>Visa fler dokument</button>}
          </section>
          <footer className="mt-10 border-t pt-5 space-y-2 text-sm"><p>Vill du läsa den fullständiga förteckningen? <DocLink id="DOKUMENTHIERARKI" /></p><a className="underline text-blue-700" href="https://github.com/fjarilspartiet-se/fjarilspartiet/tree/main/public/docs/svenska">Dokument på GitHub</a><p><Link className="underline text-blue-700" href="/bli-medlem">Var med från början</Link> – dela en fråga eller ett perspektiv.</p></footer>
        </>}
      </div>
    </MainLayout>
  </>;
}
