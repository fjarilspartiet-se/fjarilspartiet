import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import SEO from '../components/SEO';
import { draftKey, emptyManifest, manifestText, readManifest } from '../lib/localManifest';

export default function ManifestPage() {
  const [formData, setFormData] = useState({ ...emptyManifest });
  const [activeTab, setActiveTab] = useState('create');
  const [notice, setNotice] = useState('');
  const inputStyles = "w-full p-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const textareaStyles = inputStyles + ' min-h-[120px]';
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(old => ({ ...old, [name]: value }));
  };
  const text = manifestText(formData);
  const saveDraft = () => {
    try { localStorage.setItem(draftKey, JSON.stringify(formData)); setNotice('Utkastet är sparat i denna webbläsare.'); }
    catch { setNotice('Utkastet kunde inte sparas. Du kan istället ladda ner texten.'); }
  };
  const loadDraft = () => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) { setNotice('Inget sparat utkast hittades.'); return; }
      if (text && !window.confirm('Ersätta nuvarande text med det sparade utkastet?')) return;
      setFormData(readManifest(raw));
      setNotice('Utkastet har laddats. Äldre kontakt- och delningsfält används inte.');
    } catch { setNotice('Utkastet kunde inte läsas. Befintliga uppgifter har inte skrivits över.'); }
  };
  const clearDraft = () => {
    if (!window.confirm('Radera texten på sidan och det sparade utkastet i denna webbläsare?')) return;
    setFormData({ ...emptyManifest });
    try { localStorage.removeItem(draftKey); setNotice('Texten och det sparade utkastet är raderade här.'); }
    catch { setNotice('Texten på sidan är raderad, men webbläsarens lagring kunde inte rensas. Rensa webbplatsdata i webbläsaren.'); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'mitt-manifest.txt';
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <SEO title="Skapa ditt personliga manifest" description="Utforska dina egna värderingar och din samhällsvision, utan att skicka din text till initiativet." canonical="/manifest" />
      <MainLayout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-4xl font-bold mb-4">Ditt personliga manifest</h1>
          <p className="text-xl text-gray-600 mb-6">Utforska vad ett meningsfullt liv och ett gott samhälle betyder för dig. Alla frågor är frivilliga.</p>
          <div className="card mb-8">
            <h2 className="text-xl font-semibold mb-2">Din text stannar hos dig</h2>
            <p>Verktyget skickar inte manifestet till någon tjänst och sparar inget utkast automatiskt. Om du väljer att spara ett utkast ligger det kvar i denna webbläsare tills du raderar det eller rensar webbplatsdata. Undvik lokal lagring på delade datorer. Nedladdade filer behöver raderas separat. Du väljer själv om du vill dela texten utanför verktyget.</p>
            <div className="flex flex-wrap gap-3 mt-4">
              <button type="button" className="btn-secondary" onClick={saveDraft} disabled={!text}>Spara utkast lokalt</button>
              <button type="button" className="btn-secondary" onClick={loadDraft}>Ladda sparat utkast</button>
              <button type="button" className="btn-secondary" onClick={clearDraft}>Radera text och utkast</button>
            </div>
            <p role="status" className="mt-3 text-sm">{notice}</p>
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            <button type="button" className="btn-secondary" aria-pressed={activeTab === 'create'} onClick={() => setActiveTab('create')}>Redigera</button>
            <button type="button" className="btn-secondary" aria-pressed={activeTab === 'preview'} onClick={() => setActiveTab('preview')}>Förhandsgranska</button>
            <button type="button" className="btn-primary" disabled={!text} onClick={download}>Ladda ner som text</button>
          </div>
          {activeTab === 'create' ? (
            <div className="space-y-8">
                  <div className="card">
                    <h2 className="text-2xl font-semibold mb-4">1. Min värdegrund</h2>
                    <p className="text-gray-600 mb-4"><em>Kärnvärden som styr mitt liv (fyll i upp till tre värden som definierar din väg)</em></p>
                    
                    <div className="mb-6">
                      <label htmlFor="value1" className="block text-gray-700 mb-2 text-lg">Värde 1</label>
                      <input 
                        type="text" 
                        id="value1" 
                        name="value1" 
                        value={formData.value1}
                        onChange={handleChange}
                        placeholder="t.ex. Autonomi" 
                        className={`${inputStyles} mb-3`}
                      />
                      <textarea 
                        aria-label="Beskriv värde 1" id="value1Desc"
                        name="value1Desc" 
                        value={formData.value1Desc}
                        onChange={handleChange}
                        rows={3} 
                        placeholder="Beskriv varför detta är viktigt för dig"
                        className={textareaStyles}
                      ></textarea>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="value2" className="block text-gray-700 mb-2 text-lg">Värde 2</label>
                      <input 
                        type="text" 
                        id="value2" 
                        name="value2" 
                        value={formData.value2}
                        onChange={handleChange}
                        placeholder="t.ex. Regenerering" 
                        className={`${inputStyles} mb-3`}
                      />
                      <textarea 
                        aria-label="Beskriv värde 2" id="value2Desc"
                        name="value2Desc" 
                        value={formData.value2Desc}
                        onChange={handleChange}
                        rows={3} 
                        placeholder="Beskriv varför detta är viktigt för dig"
                        className={textareaStyles}
                      ></textarea>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="value3" className="block text-gray-700 mb-2 text-lg">Värde 3</label>
                      <input 
                        type="text" 
                        id="value3" 
                        name="value3" 
                        value={formData.value3}
                        onChange={handleChange}
                        placeholder="t.ex. Skapande" 
                        className={`${inputStyles} mb-3`}
                      />
                      <textarea 
                        aria-label="Beskriv värde 3" id="value3Desc"
                        name="value3Desc" 
                        value={formData.value3Desc}
                        onChange={handleChange}
                        rows={3} 
                        placeholder="Beskriv varför detta är viktigt för dig"
                        className={textareaStyles}
                      ></textarea>
                    </div>
                  </div>

                  <div className="card">
                    <h2 className="text-2xl font-semibold mb-4">2. Min Definition av en Meningsfull Tillvaro</h2>
                    <p className="text-gray-600 mb-4"><em>För mig handlar ett meningsfullt liv om...</em></p>
                    
                    <textarea 
                      aria-label="Min definition av en meningsfull tillvaro" id="meaning"
                      name="meaning" 
                      value={formData.meaning}
                      onChange={handleChange}
                      rows={6} 
                      placeholder="Skriv fritt. Det kan vara en vision, en metafor eller en konkret beskrivning."
                      className={textareaStyles}
                    ></textarea>
                  </div>

                  <div className="card">
                    <h2 className="text-2xl font-semibold mb-4">3. Samhällets Roll i Min Meningsskapelse</h2>
                    <p className="text-gray-600 mb-4"><em>Vad behöver förändras för att du ska kunna leva fullt ut?</em></p>
                    
                    <div className="mb-6">
                      <label htmlFor="change1" className="block text-gray-700 mb-2 text-lg">Förändring 1</label>
                      <input 
                        type="text" 
                        id="change1" 
                        name="change1" 
                        value={formData.change1}
                        onChange={handleChange}
                        placeholder="t.ex. Ekonomi: En AUBI som möjliggör sabbatsår för omskolning" 
                        className={inputStyles}
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="change2" className="block text-gray-700 mb-2 text-lg">Förändring 2</label>
                      <input 
                        type="text" 
                        id="change2" 
                        name="change2" 
                        value={formData.change2}
                        onChange={handleChange}
                        placeholder="t.ex. Miljö: Självförsörjande bygder för lokal matproduktion"
                        className={inputStyles}
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="change3" className="block text-gray-700 mb-2 text-lg">Förändring 3</label>
                      <input 
                        type="text" 
                        id="change3" 
                        name="change3" 
                        value={formData.change3}
                        onChange={handleChange}
                        placeholder="t.ex. Gemenskap: 'Tredje platser' där kultur växer organisk, inte kommersiellt" 
                        className={inputStyles}
                      />
                    </div>
                  </div>

                  <div className="card">
                    <h2 className="text-2xl font-semibold mb-4">4. Mitt Löfte till Framtiden</h2>
                    <p className="text-gray-600 mb-4"><em>Vad skulle du vilja göra, om något? (Inget behöver vara stort – bara äkta)</em></p>
                    
                    <div className="mb-6">
                      <label htmlFor="promise1" className="block text-gray-700 mb-2 text-lg">Löfte 1</label>
                      <input 
                        type="text" 
                        id="promise1" 
                        name="promise1" 
                        value={formData.promise1}
                        onChange={handleChange}
                        placeholder="t.ex. Jag engagerar mig i ett lokalt matkooperativ för att skapa motståndskraft"
                        className={inputStyles}
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="promise2" className="block text-gray-700 mb-2 text-lg">Löfte 2</label>
                      <input 
                        type="text" 
                        id="promise2" 
                        name="promise2" 
                        value={formData.promise2}
                        onChange={handleChange}
                        placeholder="t.ex. Jag lär ut poesi i förorterna som ett sätt att bryta isolering" 
                        className={inputStyles}
                      />
                    </div>
                  </div>

                  <div className="card">
                    <h2 className="text-2xl font-semibold mb-4">5. Mitt Drömsamhälle (Valfritt)</h2>
                    <p className="text-gray-600 mb-4"><em>Beskriv, måla, dikta - uttryck din vision kreativt</em></p>
                    
                    <textarea 
                      aria-label="Mitt drömsamhälle" id="creative"
                      name="creative" 
                      value={formData.creative}
                      onChange={handleChange}
                      rows={8} 
                      placeholder="Skriv en dikt, beskrivning eller tankar om ditt drömsamhälle..."
                      className={textareaStyles}
                    ></textarea>
                  </div>
            </div>
          ) : (
            <div className="card"><h2 className="text-2xl font-semibold mb-4">Förhandsgranskning</h2>
              <div className="whitespace-pre-wrap break-words">{text || 'Inget innehåll ännu.'}</div>
            </div>
          )}
          <div className="card mt-8"><h2 className="text-xl font-semibold mb-2">Varför ett personligt manifest?</h2>
            <p>För att förtydliga dina egna värderingar, utforska en samhällsvision och kanske inspirera andra till samtal. Du behöver inte dela initiativets perspektiv eller skicka in något för att använda verktyget.</p>
          </div>
        </div>
      </MainLayout>
    </>
  );
}
