import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import MainLayout from '../layouts/MainLayout';
import Tabs from '../components/Tabs';
import ContentSection from '../components/ContentSection';
import EvidenceCard from '../components/EvidenceCard';
import AUBIKMSIEffectsDiagram from '../components/AUBIKMSIEffectsDiagram'; 
import ReferenceSection from '../components/ReferenceSection';
import CuriosityCard from '../components/CuriosityCard';
import ShareButtons from '../components/ShareButtons';
import { ArrowRight } from 'lucide-react';
import { 
  TABS, FRAMTIDSKOMMUNER_CONTENT, AUBI_CONTENT, HALLBARHET_CONTENT, 
  DEMOKRATI_CONTENT, UTBILDNING_CONTENT, REFERENCES 
} from '../data/solutions';
import SEO from '../components/SEO';

// SEO configurations for each tab
const tabSEO = {
  framtidskommuner: {
    title: "Närmare människorna – Framtidskommuner",
    description: "Ett förslag om lokal handlingsförmåga och institutionellt lärande."
  },
  aubi: {
    title: "Trygghet när jobben förändras",
    description: "AUBI – ett tidigare förslag till ekonomisk grundtrygghet, med öppna frågor om utformning och finansiering."
  },
  hallbarhet: {
    title: "Hållbarhet – ett samhälle som klarar kriser",
    description: "Från lokala matsystem till digital resiliens – förslag för ett samhälle som står starkare när kriser slår till."
  },
  demokrati: {
    title: "Mer inflytande mellan valen",
    description: "Trygga och transparenta sätt för fler att påverka besluten som rör deras vardag – inte bara vart fjärde år."
  },
  utbildning: {
    title: "En skola som ser varje elev",
    description: "Ett lärande som ger trygghet och en stark grund för alla, samtidigt som varje elevs nyfikenhet och talang får växa."
  }
};

// Curiosity questions for different tabs
const curiosityQuestions = {
  aubi: "Vad är det första du skulle ägna din tid åt om din grundtrygghet var garanterad?",
  hallbarhet: "Vilken är den viktigaste relationen mellan människan och naturen som du tycker vi behöver läka?"
};

export default function SolutionsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('framtidskommuner');

  const getReferencesForTab = (tabId: string) => {
    switch (tabId) {
      case 'aubi':
        return [REFERENCES.aubiStats];
      case 'demokrati':
        return [REFERENCES.digitalDemocracy];
      default:
        return [];
    }
  };

  // Update active tab based on URL query
  useEffect(() => {
    const { tab } = router.query;
    setActiveTab(typeof tab === 'string' && Object.prototype.hasOwnProperty.call(tabSEO, tab) ? tab : 'framtidskommuner');
  }, [router.query]);

  // Get SEO data for current tab
  const currentSEO = tabSEO[activeTab as keyof typeof tabSEO] || tabSEO.framtidskommuner;

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    router.push(`/forslag?tab=${tabId}`, undefined, { shallow: true });
  };

  return (
    <>
      <SEO 
        title={currentSEO.title}
        description={currentSEO.description}
        canonical={`/forslag${activeTab === 'framtidskommuner' ? '' : `?tab=${activeTab}`}`}
      />
      <MainLayout>
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {/* Framing intro */}
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4">
              Fördjupade reformförslag
            </h1>
            <p className="text-lg text-[var(--color-text-muted)]">
              Här finns tidigare idéspår om Framtidskommuner, AUBI, hållbarhet, demokrati och utbildning.
              De har utvecklats vid olika tillfällen och är under fortsatt sakpolitisk omprövning.
              Läs exemplen och effektillustrationerna som möjliga vägar, inte som antagen politik,
              genomförda piloter eller verifierade prognoser. Se även den nyare översikten över riktningar och öppna frågor.
            </p>
            <p className="mt-4 text-base">
              <Link href="/det-har-star-vi-for" className="text-[var(--color-primary)] underline underline-offset-2 hover:opacity-80">
                Till översikten över politiska idéer →
              </Link>
            </p>
            <p className="mt-3 text-base">
              Nyare underlag: <Link href="/dokument?doc=str-237" className="underline">Framtidskommuner</Link> · <Link href="/dokument?doc=str-250" className="underline">Demokrati och inflytande</Link> · <Link href="/dokument?doc=str-213" className="underline">Styrningens evolution</Link>
            </p>
          </div>
          <Tabs 
            tabs={TABS}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />

          {/* Framtidskommuner Section */}
          <div className={`transition-opacity duration-300 ${activeTab === 'framtidskommuner' ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <ContentSection
              id="framtidskommuner"
              title={FRAMTIDSKOMMUNER_CONTENT.title}
              contents={FRAMTIDSKOMMUNER_CONTENT.sections}
            />
          </div>

          {/* AUBI Section */}
          <div className={`transition-opacity duration-300 ${activeTab === 'aubi' ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <div className="mb-8 rounded-lg border border-green-200 bg-green-50 p-5">
              <h3 className="text-xl font-semibold mb-2">Nyare ekonomiska idéunderlag</h3>
              <p className="mb-3">Grundtrygghet, behovsstöd och frivillig ersättning för värdeskapande skiljs nu åt. AUBI är en möjlig reformmodell bland flera. Belopp, finansiering och effekter är öppna frågor.</p>
              <p className="flex flex-wrap gap-3">
                <Link href="/dokument?doc=str-245" className="underline">Grundtrygghet</Link>
                <Link href="/dokument?doc=str-203" className="underline">AUBI</Link>
                <Link href="/dokument?doc=str-246" className="underline">Ekonomi och finansiering</Link>
                <Link href="/dokument?doc=str-231" className="underline">Arbete och tid</Link>
                <Link href="/dokument?doc=str-238" className="underline">Hearts och Leaves</Link>
              </p>
            </div>
            <details className="mb-8 rounded-lg border border-gray-200 p-4">
              <summary className="cursor-pointer font-semibold">Tidigare AUBI-skisser och illustrationer</summary>
              <p className="my-4">Det äldre innehållet nedan bevaras som idéhistoria. Belopp, effektpåståenden och finansiering är inte verifierade eller aktuella åtaganden. Diagrammen visar hypoteser, inte uppmätta effekter.</p>
            <ContentSection
              id="aubi"
              title={AUBI_CONTENT.title}
              contents={AUBI_CONTENT.sections}
            />

            {/* AUBI Curiosity Card */}
            <div className="mb-12">
              <CuriosityCard 
                question={curiosityQuestions.aubi}
                category="Fråga att fundera på"
                className="max-w-3xl mx-auto"
              />
            </div>

            {/* New KMSI Effects Diagram */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center mb-6">
                Möjliga samband mellan AUBI och välbefinnande
              </h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8 text-center">
                Utforska hypoteser om hur ekonomisk grundtrygghet kan påverka kärlek, mening och sammanhang.
                Klicka på de olika delarna för att lära dig mer.
              </p>
              <AUBIKMSIEffectsDiagram className="max-w-4xl mx-auto" />
            </div>

            <EvidenceCard items={AUBI_CONTENT.evidence} />
            </details>
          </div>

          {/* Hållbarhet Section */}
          <div className={`transition-opacity duration-300 ${activeTab === 'hallbarhet' ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <div className="mb-8 rounded-lg border border-green-200 bg-green-50 p-5">
              <h3 className="text-xl font-semibold mb-2">Nyare underlag om en levande värld</h3>
              <p className="mb-3">Naturens egenvärde, klimat, energi, matsystem och landsbygd behöver förstås tillsammans utan att målkonflikter försvinner. Lokala initiativ kan komplettera regional och nationell försörjning.</p>
              <p className="flex flex-wrap gap-3">
                <Link href="/dokument?doc=str-400" className="underline">En levande värld</Link>
                <Link href="/dokument?doc=str-248" className="underline">Klimat och energi</Link>
                <Link href="/dokument?doc=str-401" className="underline">Mat och jord</Link>
                <Link href="/dokument?doc=str-402" className="underline">Natur och vatten</Link>
                <Link href="/dokument?doc=str-403" className="underline">Naturetik</Link>
                <Link href="/dokument?doc=tak-501" className="underline">Landsbygd</Link>
                <Link href="/dokument?doc=tak-502" className="underline">Försörjningsberedskap</Link>
              </p>
            </div>
            <details className="mb-8 rounded-lg border border-gray-200 p-4">
              <summary className="cursor-pointer font-semibold">Tidigare hållbarhetsskisser och illustrationer</summary>
              <p className="my-4">Det äldre materialet är idéhistoria. Effektpåståenden och metodval är inte nygranskade. Lokal produktion är inte automatiskt mer hållbar eller robust.</p>
            <ContentSection
              id="hallbarhet"
              title={HALLBARHET_CONTENT.title}
              contents={HALLBARHET_CONTENT.sections}
            />

            </details>

            {/* Hållbarhet Curiosity Card */}
            <div className="mb-12">
              <CuriosityCard 
                question={curiosityQuestions.hallbarhet}
                category="Fråga att fundera på"
                className="max-w-3xl mx-auto"
              />
            </div>
          </div>

          {/* Demokrati Section */}
          <div className={`transition-opacity duration-300 ${activeTab === 'demokrati' ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <ContentSection
              id="demokrati"
              title={DEMOKRATI_CONTENT.title}
              contents={DEMOKRATI_CONTENT.sections}
            />
          </div>

          {/* Utbildning Section */}
          <div className={`transition-opacity duration-300 ${activeTab === 'utbildning' ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <div className="mb-8 rounded-lg border border-green-200 bg-green-50 p-5">
              <h3 className="text-xl font-semibold mb-2">Nyare underlag om lärande och livsvillkor</h3>
              <p className="mb-3">En gemensam kunskapsgrund, stöd som når fram och utrymme för lek och självständigt utforskande genom hela livet. Skolans organisation och metodval är öppna frågor.</p>
              <p className="flex flex-wrap gap-3">
                <Link href="/dokument?doc=str-244" className="underline">Skola och utbildning</Link>
                <Link href="/dokument?doc=str-223" className="underline">Frihet att lära</Link>
                <Link href="/dokument?doc=str-217" className="underline">Barn och unga</Link>
                <Link href="/dokument?doc=tak-403" className="underline">Kultur och skapande</Link>
              </p>
            </div>
            <details className="mb-8 rounded-lg border border-gray-200 p-4">
              <summary className="cursor-pointer font-semibold">Tidigare utbildningsskisser och illustrationer</summary>
              <p className="my-4">Det äldre innehållet bevaras som idéhistoria. Metodval, forskningshänvisningar och effektpåståenden är inte nygranskade eller antagen politik.</p>
            <ContentSection
              id="utbildning"
              title={UTBILDNING_CONTENT.title}
              contents={UTBILDNING_CONTENT.sections}
            />
            <EvidenceCard items={UTBILDNING_CONTENT.evidence} />
            </details>
          </div>

          {/* References Section - Only show if there are references for the active tab */}
          {getReferencesForTab(activeTab).length > 0 && (
            <section className="bg-gray-50 p-8 rounded-lg mb-20">
              <h3 className="text-xl font-semibold mb-4">Läs mer</h3>
              <div className="space-y-4">
                {getReferencesForTab(activeTab).map((reference, index) => (
                  <ReferenceSection key={index} {...reference} />
                ))}
              </div>
            </section>
          )}

          {/* Öppna idéer */}
          <div className="max-w-3xl mx-auto mb-12 bg-gray-50 border border-gray-100 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[var(--color-primary)] mb-2">Öppna idéer, inte partiprodukter</h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-4">
              Grundaren har skissat på öppna verktyg i den här riktningen. De är fristående, öppna
              projekt som vem som helst får bygga vidare på – Fjärilspartiet äger eller driver dem inte.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://github.com/BjornKennethHolmstrom/DPOP" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline">
                DPOP – öppen plattform för digitalt deltagande <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://github.com/BjornKennethHolmstrom/DiDiS" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline">
                DiDiS – digital direktdemokrati <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://github.com/BjornKennethHolmstrom/MU" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline">
                MU – öppet utbildningsupplägg <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <ShareButtons 
              title="Förslag att pröva – Fjärilspartiet"
              description="Fördjupade reformidéer från olika perioder, under fortsatt omprövning."
            />
          </div>
        </div>
      </MainLayout>
    </>
  );
}
