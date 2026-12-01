import { useRouter } from 'next/router';
import Link from 'next/link';
import { EditorialPage, Intro, Section, TextLink } from '../components/Editorial';
import SystemMap from '../components/SystemMap';
import SystemEffects from '../components/SystemEffects';

const views = [
  { id: 'systemmap', label: 'Samband och problem' },
  { id: 'systemeffects', label: 'Möjliga kedjeeffekter' },
  { id: 'wellbeing', label: 'Välbefinnande' },
  { id: 'yourrole', label: 'Din egen roll' },
];
const loops = [
  { title: 'Grundtrygghet', possible: ['Minskad ekonomisk otrygghet', 'Färre förebyggbara problem', 'Frigjord tid och kapacitet'], limits: ['Omställning och finansiering kräver resurser', 'Efterfrågan och arbetsval kan förändras', 'Kapacitet och priser behöver följas upp'] },
  { title: 'Lokala matsystem', possible: ['Lokal kunskap och samverkan', 'Stärkt kompletterande försörjning', 'Möjlig ekologisk och social nytta'], limits: ['Mark, arbete, vatten och energi är begränsade', 'Lokal produktion är inte alltid effektivast', 'Regionala och nationella beroenden kvarstår'] },
  { title: 'Demokratiskt deltagande', possible: ['Fler erfarenheter kommer fram', 'Bättre förståelse för vissa problem', 'Möjlighet till bättre förankrade beslut'], limits: ['Deltagande kan vara snedfördelat', 'Fler processer kan öka arbetsbördan', 'Mandat, resurser och ansvarsutkrävande behövs'] },
];

export default function HelhetPage() {
  const { query } = useRouter();
  const view = views.find(item => item.id === query.tab)?.id || 'systemmap';
  return <EditorialPage title="Samhällets samband" description="Utforska problemens rötter, återkoppling, möjliga kedjeeffekter och mänskligt välbefinnande." canonical="/helhet">
    <Intro eyebrow="Utforska · Systemisk förståelse" title="Se sambanden utan att förlora delarna."><p>En förändring på ett område kan påverka många andra. Det öppnar möjligheter, men också risker och målkonflikter. Systemtänkande hjälper oss att ställa frågor, inte att förutsäga alla svar.</p></Intro>
    <div className="fp-wrap fp-view-nav"><nav className="fp-inline-nav" aria-label="Fördjupningsområden">{views.map(item => <Link key={item.id} href={`/helhet?tab=${item.id}`} shallow aria-current={view === item.id ? 'page' : undefined}>{item.label}</Link>)}</nav></div>
    {view === 'systemmap' && <>
      <Section title="När problemen återkommer"><p className="fp-section-lead">Driftloopen visar ett möjligt mönster: problem uppmärksammas eller hanteras för sent och kommer sedan tillbaka.</p><ol className="fp-loop">{['Problem byggs upp', 'Krisen blir synlig', 'Akuta åtgärder', 'Bakomliggande orsaker kvarstår'].map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol><p>Problemen kan då återkomma. Men ibland är problemet redan känt och hindret är i stället intressen, mandat, resurser eller målkonflikter. Det behövs olika svar beroende på vad som faktiskt hindrar förändringen.</p><TextLink href="/dokument?doc=str-110">Adaptiv styrningsmodell – metod för lärande</TextLink><br/><TextLink href="/dokument?doc=str-213">Styrningens evolution – från förståelse till legitim handling</TextLink></Section>
      <Section title="Förändring nära och långt bort" tone="green"><div className="fp-reading"><p>En idé är att ge kommuner utrymme att undersöka och pröva reformer inom lämpliga ramar. Framtidskommuner är ett förslag, inte ett pågående pilotprogram. Rättigheter, mandat, resurser och övergångsskydd behöver finnas på plats.</p><p>Alla reformer kan inte testas lokalt. Samordning över gränser behövs när konsekvenser, beroenden eller kapacitet kräver det.</p><TextLink href="/dokument?doc=str-237">Fördjupa Framtidskommuner</TextLink></div></Section>
      <Section title="Äldre systemkarta"><p>Den interaktiva kartan nedan visar tidigare idéspår. Kopplingar och effekter är tänkta möjligheter, inte uppmätta orsakssamband eller bindande systemarkitektur.</p><details className="fp-details"><summary>Öppna systemkartan</summary><SystemMap /></details></Section>
    </>}
    {view === 'systemeffects' && <>
      <Section title="Positiva kedjeeffekter och deras förutsättningar"><p className="fp-section-lead">Om problem löses vid roten kan resurser frigöras. Det kan ge nya möjligheter att förbättra livsvillkor, minska belastning eller ge plats för vila. Men vinsterna är inte garanterade.</p><div className="fp-grid fp-grid-three">{loops.map(loop => <article key={loop.title} className="fp-topic"><h3>{loop.title}</h3><h4>Möjlig kedja</h4><ol className="fp-chain">{loop.possible.map(item => <li key={item}>{item}</li>)}</ol><h4>Risker och begränsningar</h4><ul className="fp-limit-list">{loop.limits.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div><p className="fp-small">Illustrativa hypoteser, inte uppmätta effekter. Omställningskostnader, tid, fördelning och alternativ behöver beaktas.</p></Section>
      <Section title="Tidigare illustrationer" tone="warm"><p>De äldre effektkedjorna fokuserar på positiva möjligheter. De är inte prognoser eller bevis för att en viss reform fungerar.</p><details className="fp-details"><summary>Öppna äldre effektillustrationer</summary><SystemEffects /></details></Section>
    </>}
    {view === 'wellbeing' && <Section title="Kärlek, mening och sammanhang"><div className="fp-reading"><p>Idén om KMSI, Kärlek, Mening, Sammanhang-Index, är en tankelek om samhällelig framgång bortom ekonomiska mått. Den ställer frågan om hur våra institutioner påverkar det som gör livet värt att leva.</p><h3>Kärlek och omsorg</h3><p>Trygghet, tid för relationer och möjlighet till närvaro. Ingen kan tvingas känna kärlek eller enighet.</p><h3>Mening och sammanhang</h3><p>Frihet att finna sin egen väg, tillgång till kultur, natur, kunskap och gemenskap – även möjlighet att välja ett annat liv än vad omgivningen förväntar sig.</p><h3>Lekfullhet</h3><p>Lek, glädje och kreativitet har ett värde i sig, inte bara som verktyg för innovation eller produktivitet.</p><p>KMSI är inte ett validerat index. Upplevelser får aldrig användas för att rangordna människor eller villkora rättigheter.</p><TextLink href="/vision#kmsi">Visionens resonemang om KMSI</TextLink></div></Section>}
    {view === 'yourrole' && <Section title="Förändring utan prestationskrav"><div className="fp-reading"><p>Det går att utforska samhällsfrågor genom samtal, kunskapsdelning, praktiska initiativ och egna reflektioner. Det behöver inte ske inom Fjärilspartiet eller innebära politiskt engagemang.</p><p>Att lyssna på en granne, delta i föreningsliv eller göra något som har mening för en själv kan ha värde även utan en större plan.</p><TextLink href="/manifest">Ditt manifest</TextLink><br/><TextLink href="/blogg/forandra-pa-fjarilars-vis">Att förändra världen på fjärilars vis</TextLink></div></Section>}
  </EditorialPage>;
}
