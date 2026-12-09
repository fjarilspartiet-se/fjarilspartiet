import { EditorialPage, Section, TopicCard, TextLink, Action } from '../components/Editorial';
import Logo from '../components/Logo';

const directions = [
  { title: 'Ett gott liv', text: 'Frihet att forma sitt eget liv. Trygghet när vi behöver hjälp. Rum för kärlek, lek, mening och gemenskap.', href: '/vision#livet' },
  { title: 'Ett fungerande samhälle', text: 'Demokrati med verklig makt över beslut och resurser. Ansvar nära människor, gemensam samordning när den behövs.', href: '/vision#samhallet' },
  { title: 'En möjliggörande ekonomi', text: 'Pengarna ska tjäna livet. Vi vill förändra penningordningen och låta verkliga resurser, mänskliga behov och ekologiska gränser vägleda ekonomin.', href: '/vision#ekonomin' },
  { title: 'En levande värld', text: 'Omsorg om människor, djur, natur och kommande generationer. Ett samhälle som vårdar den värld det självt är en del av.', href: '/vision#varlden' },
];

const questions = [
  ['Vad ser vi inte?', 'Problem kan växa under ytan, även när människor i vardagen redan märker dem.'],
  ['Vem hör vi inte?', 'Formella rättigheter behöver följas av verkliga möjligheter att bli hörd och påverka.'],
  ['Vad ligger bakom problemen?', 'Akut hjälp behövs, men vi kan också undersöka vad som gör att problemen återkommer.'],
  ['Vilka möjligheter förbiser vi?', 'Olika ideologier rymmer värdefulla insikter. Nya idéer kan behöva prövas, utan att för den skull förlora det som fungerar.'],
  ['Vad hindrar handling?', 'Kunskap räcker inte alltid. Resurser, mandat, makt och motstridiga intressen kan vara avgörande.'],
  ['Vad vill vi egentligen skapa?', 'Ett effektivare samhälle behöver inte automatiskt ge oss bättre liv. Vilka mål vill vi att det ska tjäna?'],
];

export default function Home() {
  return <EditorialPage title="Ett samhälle som både fungerar och är värt att leva i" description="Fjärilspartiet är ett politiskt initiativ i fröstadiet. Utforska idéer om mänsklig blomstring, demokrati, grundtrygghet och en levande värld." canonical="/">
    <section className="fp-home-hero">
      <div className="fp-wrap fp-hero-grid">
        <div>
          <p className="fp-kicker">Fjärilspartiet · Ett frö till ett politiskt parti</p>
          <h1>Ett samhälle som både fungerar <em>och är värt att leva i.</em></h1>
          <p className="fp-lead">Vi vill förändra samhällets spelregler, inte bara spela bättre inom dem.</p>
          <p>Vår föreslagna riktning är att angripa problemen vid deras rötter, integrera insikter bortom höger och vänster och förena frihet, omsorg och verklig rådighet. Idéerna har hittills utvecklats av en grundare, med bland annat AI-stöd. Fjärilspartiet är ännu inte ett registrerat parti.</p>
          <div className="fp-actions"><Action href="/vision">Utforska visionen</Action><Action href="/det-har-star-vi-for" secondary>Se de politiska idéerna</Action></div>
        </div>
        <div className="fp-hero-art" aria-hidden="true"><div className="fp-orbit fp-orbit-one"/><div className="fp-orbit fp-orbit-two"/><Logo className="fp-hero-butterfly"/><span>Hjälper Sverige att blomstra.</span></div>
      </div>
    </section>
    <Section title="Fyra sammanvävda riktningar">
      <p className="fp-section-lead">Ingen av dem är hela svaret. Tillsammans uttrycker de vad idéerna försöker möjliggöra.</p>
      <div className="fp-grid fp-grid-four">{directions.map((d, i) => <TopicCard key={d.title} title={d.title} href={d.href} number={`0${i + 1}`} linkLabel="Fördjupa"><p>{d.text}</p></TopicCard>)}</div>
    </Section>
    <Section title="Tre förändringar av spelreglerna" tone="green">
      <p className="fp-section-lead">Det här är föreslagna politiska mål, inte ett antaget partiprogram eller en färdig finansieringsplan.</p>
      <div className="fp-grid fp-grid-three">
        <TopicCard title="En annan penningordning" href="/vision#ekonomin"><p>Vi vill att en realekonomisk och ekologisk budgetordning på sikt ska ersätta överordnad saldostyrning, och att direkt offentlig penningfinansiering ska bli ett ordinarie tillgängligt demokratiskt instrument under rättsliga och ekonomiska skydd.</p></TopicCard>
        <TopicCard title="Grundtrygghet utan prestationskrav" href="/det-har-star-vi-for#grundtrygghet"><p>Vi vill skilja rätten till en värdig existens från kravet att sälja sitt arbete. Hur tryggheten bäst utformas är en öppen reformfråga.</p></TopicCard>
        <TopicCard title="Fraktal maktdelning" href="/vision#samhallet"><p>Vi vill att beslutanderätt och resurser följs åt på varje nivå. Gemensam makt ska användas där den behövs, med rättighetsskydd och möjlighet att återföra befogenheter.</p></TopicCard>
      </div>
      <TextLink href="/det-har-star-vi-for">Politiska mål och öppna konstruktionsfrågor</TextLink>
    </Section>
    <Section title="Frågor värda att ställa" tone="warm">
      <p className="fp-section-lead">Systemtänkande är en bärande del av vår ansats: att upptäcka återkopplingar, rotorsaker, makt och samband mellan politikområden. Frågorna hjälper oss att pröva diagnoser och reformer i stället för att ta dem för givna.</p>
      <div className="fp-question-grid">{questions.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div>
      <TextLink href="/helhet">Utforska samhällets samband och förmåga att förändras</TextLink>
    </Section>
    <Section title="Vad kan idéerna innebära i praktiken?">
      <div className="fp-grid fp-grid-three">
        <TopicCard title="Grundtrygghet" href="/det-har-star-vi-for#grundtrygghet" linkLabel="Ekonomisk frihet"><p>Hur skulle ett tryggare ekonomiskt golv kunna ge större frihet att arbeta, skapa, vårda andra och vila?</p></TopicCard>
        <TopicCard title="Framtidskommuner" href="/dokument?doc=str-237" linkLabel="Läs det nya idéunderlaget"><p id="framtidskommun">Kan lokala försök ge nya lärdomar när rätt mandat, resurser och skydd finns på plats? Idén är inte ett pågående pilotprogram.</p></TopicCard>
        <TopicCard title="Vård, skola och natur" href="/det-har-star-vi-for" linkLabel="Alla politikområden"><p>Vad kan förbättras, vad måste bevaras, och vilka intressen och behov behöver vägas samman?</p></TopicCard>
      </div>
    </Section>
    <Section title="Ett frö, inte ett färdigt system" tone="green">
      <div className="fp-split"><div><p>Idéerna här är inte ett demokratiskt antaget program. En framtida gemensam grund, organisation och politik får formas av de människor som väljer att delta. Det är också möjligt att idéer får liv i andra sammanhang.</p><div className="fp-actions"><Action href="/om-oss">Om initiativet</Action><Action href="/bli-medlem" secondary>Kontakt och medskapande</Action></div></div><div className="fp-aside"><h3>Metamorfosen pågår</h3><p>Vad har förändrats i idéarbetet, och varför?</p><TextLink href="/blogg/ett-fro-till-ett-parti">Ett frö till ett parti – och en öppen framtid</TextLink></div></div>
    </Section>
    <Section title="Fortsätt där du är nyfiken">
      <div className="fp-grid fp-grid-three"><TopicCard title="Ditt eget manifest" href="/manifest"><p>Utforska dina egna värderingar och din samhällsvision. Texten behöver inte delas med någon.</p></TopicCard><TopicCard title="Idébiblioteket" href="/dokument"><p>Fördjupning, idéhistorik, öppna frågor och förslag till gemensam grund.</p></TopicCard><TopicCard title="Utforska vidare" href="/utforska"><p>Blogg, samhällssamband och fristående resurser, på dina egna villkor.</p></TopicCard></div>
    </Section>
  </EditorialPage>;
}
