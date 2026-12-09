import { EditorialPage, Intro, Section, TopicCard } from '../components/Editorial';

export default function ExplorePage() {
  return <EditorialPage title="Utforska idéerna" description="Reflektera själv, upptäck samhällssamband och läs vidare i Fjärilspartiets öppna idébibliotek." canonical="/utforska">
    <Intro eyebrow="Utforska · På dina egna villkor" title="Det finns flera vägar in."><p>Du behöver inte läsa allt eller dela någon särskild världsbild. Börja med det du undrar över.</p></Intro>
    <Section title="Tänk, läs och upptäck"><div className="fp-grid fp-grid-three">
      <TopicCard title="Ditt manifest" href="/manifest" linkLabel="Reflektera själv"><p>Vad värnar du? Hur ser ett gott samhälle ut för dig? Ett lokalt verktyg där du kan spara eller exportera din egen text.</p></TopicCard>
      <TopicCard title="Samhällets samband" href="/helhet" linkLabel="Utforska systemtänkandet"><p>Problemens rötter, återkoppling, möjliga positiva kedjeeffekter och målkonflikter.</p></TopicCard>
      <TopicCard title="Det öppna idébiblioteket" href="/dokument" linkLabel="Hitta en text"><p>Flera års idéarbete, från filosofiska visioner till politiska förslag, med vägledda läsingångar och dokumentstatus.</p></TopicCard>
      <TopicCard title="Bloggen" href="/blogg" linkLabel="Läs essäer och reflektioner"><p>Fjärilsmetaforen, självkritik, upptäckter och initiativets faktiska utveckling.</p></TopicCard>
      <TopicCard title="Fördjupade reformförslag" href="/forslag" linkLabel="Jämför möjliga reformer"><p>Åtta fördjupningar med möjliga vägar, förutsättningar, risker och öppna frågor.</p></TopicCard>
      <TopicCard title="Resurser och verktyg" href="/resurser" linkLabel="Se resurserna"><p>Digitala projekt och annat material. Fristående verktyg behöver inte vara del av en partiorganisation.</p></TopicCard>
      <TopicCard title="Ett möjligt grundande" href="/bli-medlem" linkLabel="Läs om fröstadiet"><p>En öppen ingång till samtal, frivilligt engagemang och gemensamt ägarskap.</p></TopicCard>
    </div></Section>
    <Section title="Vill du förstå den gemensamma grunden?" tone="green"><p className="fp-section-lead">STR-101 sammanför den existentiella visionen, de etiska principerna, politiska riktningar och ett öppet förhållningssätt till samhällsförändring.</p><TopicCard title="Förslag till gemensam grund" href="/dokument?doc=str-101"><p>En möjlig utgångspunkt för ett framtida gemensamt grundande, inte antagen partipolitik.</p></TopicCard><TopicCard title="Samlad politisk orientering" href="/dokument?doc=str-200"><p>De politiska idéunderlagen tillsammans: möjliga samband, målkonflikter och gemensam kapacitet.</p></TopicCard></Section>
  </EditorialPage>;
}
