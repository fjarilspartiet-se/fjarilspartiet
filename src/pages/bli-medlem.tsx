import { EditorialPage, Intro, Section, TopicCard, Action, TextLink } from '../components/Editorial';

export default function ParticipationPage() {
  return <EditorialPage title="Var med från början" description="Om att utforska idéer, ta kontakt och möjligheten till ett framtida gemensamt grundande." canonical="/bli-medlem">
    <Intro eyebrow="Fröstadiet · Möjligt medgrundande" title="Det som ännu inte finns får formas."><p>Fjärilspartiet är ett initiativ med en aktiv grundare, Björn Kenneth Holmström, och ännu ingen etablerad medlemsorganisation. Det är inte registrerat som parti.</p><p>En framtida gemensam grund, politik och organisation behöver växa fram tillsammans med dem som väljer att delta. Det är möjligt att resultatet blir något annat än ett parti.</p></Intro>
    <Section title="Olika sätt att möta idéerna"><div className="fp-grid fp-grid-three">
      <TopicCard title="Utforska" href="/utforska"><p>Läs, ifrågasätt och tänk vidare. Det finns inget krav att hålla med eller ansluta sig.</p></TopicCard>
      <TopicCard title="Reflektera" href="/manifest"><p>Formulera din egen samhällsvision. Verktyget går att använda utan att skicka texten någonstans.</p></TopicCard>
      <TopicCard title="Samtala" href="/kontakt" linkLabel="Kontakt och integritetsinformation"><p>Om du har en fråga, kritik eller intresse av ett möjligt gemensamt grundande finns en direkt kontaktväg till grundaren.</p></TopicCard>
    </div></Section>
    <Section title="Ett möjligt grundande" tone="warm"><div className="fp-reading"><p>Idébiblioteket och förslaget till gemensam grund är material att arbeta vidare med, inte villkor för att få delta. Om en organisation bildas behöver de som deltar själva fatta beslut om dess stadgar, mandat, gemensamma politik och verksamhet.</p><p>Ingen viss aktivitetsnivå eller personlig utveckling förutsätts. Uppdrag, om sådana uppstår, behöver däremot ha tydligt ansvar och kunna lämnas över.</p><TextLink href="/dokument?doc=str-101">Förslaget till gemensam grund</TextLink></div></Section>
    <Section title="Kontakt, utan åtagande" tone="green"><div className="fp-reading"><p>Det finns inget medlemsformulär i detta skede. Kontakt är frivillig och innebär inte medlemskap, aktivitetskrav eller något åtagande. På kontaktsidan står också hur e-post och personuppgifter hanteras.</p><div className="fp-actions"><Action href="/kontakt">Kontaktinformation</Action><Action href="/om-oss" secondary>Om initiativet</Action></div></div></Section>
  </EditorialPage>;
}
