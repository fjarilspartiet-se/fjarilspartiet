/** Limited document header dialect. Keep in sync with split_document in the generator. */
export function splitDocument(text: string): { metadata: Record<string, string>; body: string } {
  const normalized = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const delimiters = /^---[ \t]*$/gm;
  const a = delimiters.exec(normalized);
  const b = delimiters.exec(normalized);
  const unchanged = { metadata: {}, body: normalized };
  if (!a || !b) return unchanged;
  const prefix = normalized.slice(0, a.index);
  const lines = prefix.replace(/\n$/, '').split('\n');
  if (lines.length > 5 || lines.some(line => line.trim() && !/^#{1,6}\s/.test(line))) return unchanged;
  const metadata: Record<string, string> = Object.create(null);
  let key = '';
  for (const line of normalized.slice(a.index + a[0].length, b.index).split('\n')) {
    if (!line.trim()) continue;
    const field = line.match(/^\s*(?:\*\*)?([\wåäöÅÄÖ-]+):(?:\*\*)?[ \t]*(.*?)\s*$/);
    if (field) {
      key = field[1];
      if (Object.prototype.hasOwnProperty.call(metadata, key)) return unchanged;
      metadata[key] = field[2];
    } else if (key && line.trimStart().startsWith('- ')) {
      metadata[key] += '\n' + line.trim();
    } else return unchanged;
  }
  if (!metadata.dokumentid || !metadata.titel) return unchanged;
  return { metadata, body: prefix + normalized.slice(b.index + b[0].length) };
}

/** Resolve relative Markdown assets against the document, not /dokument. */
export function documentAssetUrl(url: string | undefined, documentUrl: string): string | undefined {
  if (!url || url.startsWith('#')) return url;
  // ReactMarkdown applies its default URL sanitization before invoking components.
  // Do not turn external/absolute URLs into local document paths.
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('/') || url.startsWith('//')) return url;
  try {
    const resolved = new URL(url, 'https://local.invalid' + documentUrl);
    return resolved.pathname + resolved.search + resolved.hash;
  } catch { return url; }
}
