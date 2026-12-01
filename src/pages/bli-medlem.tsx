import MainLayout from '../layouts/MainLayout';
import SEO from '../components/SEO';
import Link from 'next/link';

export default function ParticipationPage() {
  return (
    <>
      <SEO title="Var med från början" description="Utforska idéerna och möjligheten att vara med och grunda Fjärilspartiet." canonical="/bli-medlem" />
      <MainLayout>
        <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6">
          <h1 className="text-4xl font-extrabold text-primary-dark mb-8">Var med från början</h1>
          <div className="prose prose-lg max-w-none">
            <p>Fjärilspartiet är ett frö till ett politiskt parti. Hittills har initiativet utvecklats av en aktiv grundare, Björn Kenneth Holmström, med bland annat AI som stöd. Det är inte registrerat som parti och har ännu ingen etablerad medlemsorganisation.</p>
            <p>Du behöver inte dela alla idéer här. Om människor vill skapa något tillsammans kan även den gemensamma grunden, politiken, stadgarna och organisationens form utvecklas gemensamt. Ett framtida grundande är en möjlighet, inte ett redan fattat beslut.</p>
          </div>
          <div className="grid gap-4 my-8">
            <div className="card"><h2 className="text-xl font-semibold mb-2">Utforska</h2><p>Läs och ifrågasätt idéerna, utan krav på att ansluta dig.</p><Link href="/dokument" className="underline">Öppna idébiblioteket</Link></div>
            <div className="card"><h2 className="text-xl font-semibold mb-2">Reflektera</h2><p>Formulera din egen samhällsvision för din egen skull.</p><Link href="/manifest" className="underline">Skapa ditt manifest</Link></div>
            <div className="card"><h2 className="text-xl font-semibold mb-2">Samtala och medskapa</h2><p>Har du frågor eller vill du utforska möjligheten till ett gemensamt grundande? Du kan kontakta grundaren direkt.</p><Link href="/kontakt" className="btn-primary mt-4 inline-flex">Kontakt och integritetsinformation</Link></div>
          </div>
          <p className="text-gray-600">Kontakt är frivillig och innebär inte medlemskap, aktivitetskrav eller något åtagande. Inga medlemsansökningar tas emot via webbplatsen i detta skede.</p>
        </div>
      </MainLayout>
    </>
  );
}
