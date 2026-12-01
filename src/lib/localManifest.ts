// Only reflection fields are accepted, including when opening a legacy draft.
export const emptyManifest = {
  value1: '', value1Desc: '', value2: '', value2Desc: '', value3: '', value3Desc: '',
  meaning: '', change1: '', change2: '', change3: '', promise1: '', promise2: '', creative: ''
};
export type Manifest = typeof emptyManifest;
export const draftKey = 'manifestDraft';
export function readManifest(raw: string): Manifest {
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Ogiltigt utkast');
  const data = parsed as Record<string, unknown>;
  const result = { ...emptyManifest };
  for (const key of Object.keys(result) as (keyof Manifest)[]) {
    if (typeof data[key] === 'string') result[key] = data[key] as string;
  }
  return result;
}
export function manifestText(m: Manifest): string {
  const sections: string[] = [];
  const values = [[m.value1, m.value1Desc], [m.value2, m.value2Desc], [m.value3, m.value3Desc]]
    .filter(([name, desc]) => name.trim() || desc.trim()).map(([name, desc]) => [name, desc].filter(Boolean).join(': '));
  if (values.length) sections.push('Mina kärnvärden\n' + values.join('\n\n'));
  if (m.meaning.trim()) sections.push('Min definition av en meningsfull tillvaro\n' + m.meaning);
  const changes = [m.change1, m.change2, m.change3].filter(v => v.trim());
  if (changes.length) sections.push('Samhällets roll i min meningsskapelse\n' + changes.map(v => '- ' + v).join('\n'));
  const promises = [m.promise1, m.promise2].filter(v => v.trim());
  if (promises.length) sections.push('Mitt löfte till framtiden\n' + promises.map(v => '- ' + v).join('\n'));
  if (m.creative.trim()) sections.push('Mitt drömsamhälle\n' + m.creative);
  return sections.join('\n\n');
}
