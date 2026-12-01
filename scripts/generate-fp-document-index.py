#!/usr/bin/env python3
"""Deterministic index for Fjärilspartiet's Markdown corpus. Python 3, stdlib only.
Run from any directory; --check verifies generated files without writing.
The header dialect is deliberately limited to the existing corpus, not general YAML.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'public/docs/svenska'
CONFIG = json.loads((ROOT / 'scripts/fp-document-library.json').read_text(encoding='utf-8'))
DELIM = re.compile(r'^---[ \t]*$', re.M)
FIELD = re.compile(r'^\s*(?:\*\*)?([\w-]+):(?:\*\*)?[ \t]*(.*?)\s*$')
ID = re.compile(r'(?<![\w-])(?:FALLSTUDIE-GGF-\d+|(?:STR|TAK|OPS|MED)-\d{3})(?![\w-])')


def split_document(text):
    text = text.removeprefix('\ufeff').replace('\r\n', '\n').replace('\r', '\n')
    matches = list(DELIM.finditer(text))
    if len(matches) < 2:
        return {}, text
    a, b = matches[:2]
    prefix = text[:a.start()]
    # Only an opening block (possibly preceded by Markdown title/subtitle).
    if len(prefix.splitlines()) > 5 or any(line.strip() and not re.match(r'^#{1,6}\s', line) for line in prefix.splitlines()):
        return {}, text
    metadata = {}
    key = None
    for line in text[a.end():b.start()].splitlines():
        if not line.strip():
            continue
        m = FIELD.match(line)
        if m:
            key, value = m.groups()
            if key in metadata:
                raise ValueError(f'Duplicate metadata field: {key}')
            metadata[key] = value
        elif key and line.lstrip().startswith('- '):
            metadata[key] += '\n' + line.strip()
        else:
            # Not a metadata header; keep all content.
            return {}, text
    if not {'dokumentid', 'titel'} <= metadata.keys():
        return {}, text
    # Keep headings and all body text. Never trim away content at later dividers.
    return metadata, prefix + text[b.end():]


def encode(x):
    return json.dumps(x, ensure_ascii=False, indent=2)


def description(body):
    for paragraph in re.split(r'\n\s*\n', body):
        p = paragraph.strip()
        if not p or p.startswith(('#', '-', '* ', '```', '|', '---', '!', '>', '<')):
            continue
        p = re.sub(r'[*_`]', '', ' '.join(p.split()))
        if len(p) >= 55:
            return p[:237] + '…' if len(p) > 237 else p
    return ''


def collect():
    rows = []
    for path in sorted(DOCS.rglob('*.md')):
        rel = path.relative_to(DOCS).as_posix()
        m, body = split_document(path.read_text(encoding='utf-8-sig'))
        if rel in CONFIG['rootDocuments']:
            entry = dict(CONFIG['rootDocuments'][rel])
            if m:
                raise ValueError(f'Unexpected metadata in root document {rel}')
        else:
            ident = re.match(r'((?:STR|TAK|OPS|MED)-\d{3}|FALLSTUDIE-GGF-\d+)-', path.name)
            if not ident or not m:
                raise ValueError(f'Missing supported ID/header: {rel}')
            ident = ident[1]
            if m['dokumentid'] != ident:
                raise ValueError(f'ID mismatch {rel}: {m["dokumentid"]}')
            cat = 'FALLSTUDIE' if ident.startswith('FALLSTUDIE-') else ident[:3]
            entry = {'id': ident, 'title': m['titel'], 'category': cat}
            if cat == 'FALLSTUDIE':
                entry['subcategory'] = 'GGF'
            elif len(path.relative_to(DOCS).parts) >= 3:
                entry['subcategory'] = path.relative_to(DOCS).parts[1][:7]
        entry['path'] = rel
        entry['description'] = description(body)
        for k, v in [('version','version'),('senast-uppdaterad','lastUpdated'),('ansvarig','author'),('roll','role'),('status','sourceStatus'),('ersätter','replaces'),('ersätter-på-sikt','plannedConsolidation'),('omfattning','scope')]:
            if m.get(k):
                entry[v] = m[k]
        entry['editorialStatus'] = 'utkast' if m.get('status','').lower().startswith('utkast') else 'ideunderlag'
        entry['authority'] = 'Grundarens idéunderlag – inte antagen partipolitik'
        entry['function'] = {'STR':'Strategiskt idéunderlag','TAK':'Taktiskt ramverk / förslag','OPS':'Operativt underlag','MED':'Guide för möjligt engagemang','FALLSTUDIE':'Fallbeskrivning','other':'Övrigt material'}[entry['category']]
        entry['knowledgeStatus'] = 'Inte bedömd för dokumentet som helhet'
        entry['referenceTexts'] = [line.strip().removeprefix('- ').strip() for line in m.get('relaterade-dokument','').splitlines() if line.strip()]
        entry.update(CONFIG['overrides'].get(entry['id'],{}))
        rows.append(entry)
    ids = {x['id'] for x in rows}
    if len(ids) != len(rows):
        raise ValueError('Duplicate document ID')
    unknown = (set(CONFIG['overrides']) | set(CONFIG['featured']) | {e['id'] for e in CONFIG['rootDocuments'].values()}) - ids
    if unknown:
        raise ValueError(f'Unknown configured IDs: {unknown}')
    categories = {c['id']:c for c in CONFIG['categories']}
    groups = {g for c in categories.values() for g in c.get('subcategories',{})}
    for e in rows:
        c=categories[e['category']]
        if e.get('subcategory') and e['subcategory'] not in c.get('subcategories',{}):
            raise ValueError(f'Unknown subcategory: {e}')
        # Preserve text of every reference; separate links from non-resolved references.
        refs = list(dict.fromkeys(i for t in e['referenceTexts'] for i in ID.findall(t)))
        e['relatedDocs'] = [i for i in refs if i in ids and i != e['id']]
        e['groupReferences'] = [i for i in refs if i not in ids and i in groups]
        e['unresolvedReferences'] = [i for i in refs if i not in ids and i not in groups]
        e['unlinkedReferenceTexts'] = [t for t in e['referenceTexts'] if not ID.search(t) or any(i not in ids for i in ID.findall(t))]
        for key in ['successor']:
            if e.get(key) and e[key] not in ids:
                raise ValueError(f'Broken {key}: {e["id"]}')
        if any(i not in ids for i in e.get('relatedReading',[])):
            raise ValueError(f'Broken reading link: {e["id"]}')
    return sorted(rows,key=lambda x:x['id'])


HEADER = '''// Generated by scripts/generate-fp-document-index.py. Do not edit by hand.
export type EditorialStatus = 'utkast' | 'ideunderlag' | 'historiskt';
export interface Document {
  id: string;
  title: string;
  path: string;
  category: string;
  subcategory?: string;
  description?: string;
  version?: string;
  lastUpdated?: string;
  author?: string;
  role?: string;
  sourceStatus?: string;
  editorialStatus: EditorialStatus;
  authority: string;
  function: string;
  knowledgeStatus: string;
  note?: string;
  successor?: string;
  relatedReading?: string[];
  replaces?: string;
  plannedConsolidation?: string;
  scope?: string;
  referenceTexts: string[];
  relatedDocs: string[];
  groupReferences: string[];
  unresolvedReferences: string[];
  unlinkedReferenceTexts: string[];
}
export interface DocumentCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  subcategories?: Record<string, { name: string; description: string }>;
}
'''
HELPERS = '''
export const editorialLabels: Record<EditorialStatus, string> = {
  ideunderlag: 'Idéunderlag – ej omprövat',
  utkast: 'Utkast för diskussion',
  historiskt: 'Historiskt material',
};
export function getDocumentById(id: string): Document | undefined {
  return documents.find(doc => doc.id.toUpperCase() === id.toUpperCase());
}
export function getDocumentsByCategory(category: string): Document[] {
  return documents.filter(doc => doc.category === category);
}
export function getDocumentsBySubcategory(subcategory: string): Document[] {
  return documents.filter(doc => doc.subcategory === subcategory);
}
export function searchDocuments(query: string): Document[] {
  const terms = query.toLocaleLowerCase('sv-SE').trim().split(/\\s+/).filter(Boolean);
  return documents.filter(doc => {
    const haystack = [doc.id, doc.title, doc.description, doc.function, doc.sourceStatus, doc.note, doc.version, doc.lastUpdated, doc.author, doc.path].join(' ').toLocaleLowerCase('sv-SE');
    return terms.every(term => haystack.includes(term));
  });
}
export function documentHref(id: string): string {
  return `/dokument?doc=${encodeURIComponent(id.toLowerCase())}`;
}
export function documentFileUrl(path: string): string {
  return `/docs/svenska/${path.split('/').map(encodeURIComponent).join('/')}`;
}
'''


def hierarchy(rows):
    lines = ['# Dokumenthierarki för Fjärilspartiet','', 'Genererad förteckning över idébibliotekets Markdown-filer. Fjärilspartiet är ett politiskt initiativ i fröstadiet. Texterna är inte antagen partipolitik.','', 'Dokumentens ursprungliga datum och versioner bevaras. En redaktionell klassificering är inte en kvalitetsbedömning.','']
    for cat in CONFIG['categories']:
        lines += [f'## {cat["name"]} ({cat["id"]})','']
        keys = list(cat.get('subcategories',{})) + [None]
        for k in keys:
            subset = [e for e in rows if e['category']==cat['id'] and e.get('subcategory')==k]
            if not subset: continue
            if k: lines += [f'### {k} – {cat["subcategories"][k]["name"]}','']
            for e in subset:
                suffix = ' (historiskt)' if e['editorialStatus']=='historiskt' else ' (utkast)' if e['editorialStatus']=='utkast' else ''
                lines.append(f'- {e["id"]} – {e["title"]}{suffix}')
            lines.append('')
    lines += ['## Filstruktur och metadata','', 'Numrerade dokument ligger kvar i STR, TAK, OPS och MED. Filnamnens ID är stabila; länkar i tidigare material ska fortsätta fungera. Dokumenthuvudet ligger först, eventuellt efter titel/subtitel. Vanliga Markdown-avdelare i brödtexten är inte metadata.','', 'Exempel (inte metadata för denna förteckning):','', '```markdown','---','dokumentid: STR-101','titel: Förslag till gemensam grund','version: 1.0','senast-uppdaterad: ÅÅÅÅ-MM-DD','ansvarig: [Namn]','status: Utkast för diskussion','relaterade-dokument:','  - STR-001','---','```','', 'Namngivning: `[NIVÅ]-[NUMMER]-kortnamn.md`. Fristående introduktioner och mallar har stabila äldre index-ID:n.','', 'Förteckning och webbindex genereras med `python3 scripts/generate-fp-document-index.py`. Redaktionella undantag och rekommenderade läsingångar finns i `scripts/fp-document-library.json`.','']
    return '\n'.join(lines)


def main():
    ap=argparse.ArgumentParser();ap.add_argument('--check',action='store_true');args=ap.parse_args()
    rows=collect()
    outputs={ROOT/'src/data/documentIndex.ts':HEADER+'\nexport const documentCategories: DocumentCategory[] = '+encode(CONFIG['categories'])+';\n\nexport const documents: Document[] = '+encode(rows)+';\n\nexport const featuredDocumentIds: string[] = '+encode(CONFIG['featured'])+';\n'+HELPERS, DOCS/'dokumenthierarki.md':hierarchy(rows)}
    # The hierarchy is generated and indexed itself; keep its teaser independent of old content.
    # First generation may update its own description; force stable source-independent teaser.
    for row in rows:
        if row['id']=='DOKUMENTHIERARKI': row['description']='Fullständig förteckning över idébibliotekets Markdown-dokument och namngivningsprinciper.'
    outputs[ROOT/'src/data/documentIndex.ts']=HEADER+'\nexport const documentCategories: DocumentCategory[] = '+encode(CONFIG['categories'])+';\n\nexport const documents: Document[] = '+encode(rows)+';\n\nexport const featuredDocumentIds: string[] = '+encode(CONFIG['featured'])+';\n'+HELPERS
    for p,s in outputs.items():
        if args.check:
            if not p.exists() or p.read_text(encoding='utf-8')!=s: raise SystemExit(f'STALE: {p.relative_to(ROOT)}; run generator')
        else: p.write_text(s,encoding='utf-8')
    print(f'{len(rows)} dokument, {sum(bool(e.get("sourceStatus")) for e in rows)} med explicit källstatus; {sum(len(e["unresolvedReferences"]) for e in rows)} oklassificerade ID-referenser.')
    for e in rows:
        if e['unresolvedReferences']: print(e['id'], ', '.join(e['unresolvedReferences']))

if __name__=='__main__': main()
