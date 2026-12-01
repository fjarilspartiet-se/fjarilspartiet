import MainLayout from '../layouts/MainLayout';
import SEO from '../components/SEO';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <>
      <SEO title="Kontakt – Fjärilspartiet" description="Kontakt med grundaren av det politiska initiativet Fjärilspartiet." canonical="/kontakt" />
      <MainLayout>
        <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6">
          <h1 className="section-header">Kontakt</h1>
          <div className="card prose prose-lg max-w-none">
            <h2>En väg till samtal</h2>
            <p>Fjärilspartiet är ännu ett initiativ med en aktiv grundare. Frågor, kritik och tankar om ett möjligt gemensamt grundande är välkomna. Kontakt innebär inte att du blir medlem.</p>
            <p><strong>Kontaktperson:</strong> Björn Kenneth Holmström</p>
            <p><a href="mailto:fjarilspartiet@gmail.com">fjarilspartiet@gmail.com</a></p>
            <p><a href="https://bjornkennethholmstrom.org/contact" target="_blank" rel="noopener noreferrer">Grundarens personliga kontaktsida</a></p>
            <h2>Om integritet</h2>
            <p>Det finns inget kontakt- eller medlemsformulär på denna sida. E-post är frivilligt och öppnas i ditt eget e-postprogram. Om du skriver till adressen ovan går meddelandet via e-posttjänster, däribland Gmail, till grundarens inkorg. E-post är inte en anonym kontaktväg.</p>
            <p>Skicka helst bara det som behövs för din fråga eller för att inleda ett samtal. Undvik att skicka känsliga personuppgifter, detaljerade politiska övertygelser eller uppgifter om andra personer. För frågor om tidigare inskickade uppgifter eller önskemål om radering kan du använda samma kontaktadress.</p>
            <p>Du kan använda manifestet och reflektionsverktygen utan att skicka din text till initiativet.</p>
          </div>
          <div className="flex flex-wrap gap-4 mt-8"><Link href="/bli-medlem" className="btn-primary">Var med från början</Link><Link href="/dokument" className="btn-secondary">Utforska idéerna</Link><Link href="/resurser" className="btn-secondary">Resurser och verktyg</Link></div>
        </div>
      </MainLayout>
    </>
  );
}
