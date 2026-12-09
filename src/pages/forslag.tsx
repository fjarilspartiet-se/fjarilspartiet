import { useRouter } from 'next/router';
import Link from 'next/link';
import { EditorialPage, Intro, Section, TextLink, Action } from '../components/Editorial';
import { documentHref } from '../data/documentIndex';
import { policyCases, selectPolicyCase } from '../data/policySynthesis';

export default function SolutionsPage() {
  const { query } = useRouter();
  const item = selectPolicyCase(query.tab);
  return <EditorialPage title="Fördjupade idéer och reformalternativ" description="Jämför möjliga reformer, deras förutsättningar, risker och öppna frågor i Fjärilspartiets idébibliotek." canonical="/forslag">
    <Intro eyebrow="Idéer · Möjliga reformer" title="Från en fråga till flera möjliga vägar.">
      <p>Här finns exempel på hur olika politikområden kan mötas i konkreta frågor. De är diskussionsunderlag, inte antagen partipolitik, finansierade projekt eller uppmätta effekter.</p>
      <p>Utgå från vad som faktiskt behövs, jämför med det som redan fungerar och undersök även mindre omfattande alternativ.</p>
    </Intro>
    <div className="fp-wrap fp-view-nav"><nav className="fp-inline-nav" aria-label="Fördjupade reformområden">
      {policyCases.map(entry => <Link key={entry.id} href={`/forslag?tab=${entry.id}`} shallow aria-current={item.id === entry.id ? 'page' : undefined}>{entry.label}</Link>)}
    </nav></div>
    <Section title={item.title} id={item.id}>
      <p className="fp-section-lead">{item.question}</p>
      <div className="fp-grid fp-grid-two">
        <article className="fp-topic"><h3>Alternativ att undersöka</h3><ul className="fp-limit-list">{item.approaches.map(text => <li key={text}>{text}</li>)}</ul><h4>Förutsättningar</h4><p>{item.conditions}</p></article>
        <article className="fp-topic"><h3>Möjlig kedja</h3><ol className="fp-chain">{item.chain.map(text => <li key={text}>{text}</li>)}</ol><h4>Vad kan gå annorlunda?</h4><ul className="fp-limit-list">{item.limits.map(text => <li key={text}>{text}</li>)}</ul></article>
      </div>
      <div className="fp-reading"><h3>Vad behöver följas upp?</h3><p>{item.review}</p><p className="fp-small">En illustrativ hypotes. En kedja behöver inte bli en självförstärkande återkoppling, och nyttan är inte en finansieringsgaranti.</p></div>
    </Section>
    <Section title="Fördjupa i idébiblioteket" tone="warm"><ul className="fp-limit-list">{item.documents.map(doc => <li key={doc.id}><TextLink href={documentHref(doc.id)}>{doc.label} · {doc.id}</TextLink></li>)}</ul>{item.id === 'ekonomi' && <p><TextLink href="/monetar-reform-forskning">Forskningsnot – vad undersökningen visar och inte visar</TextLink></p>}<p>Äldre skisser och fallillustrationer finns kvar i dokumentbiblioteket och källhistoriken. Den tidigare webbsidans effektillustrationer har ersatts; de är inte aktuella evidensredovisningar.</p></Section>
    <Section title="Hur hänger frågorna ihop?" tone="green"><p className="fp-section-lead">Den samlade orienteringen beskriver möjliga synergier, målkonflikter och gemensamma resursbegränsningar.</p><div className="fp-actions"><Action href="/dokument?doc=str-200">Samlad politisk orientering</Action><Action href="/helhet?tab=systemeffects" secondary>Samhällets samband</Action><Action href="/det-har-star-vi-for" secondary>Alla politikområden</Action></div></Section>
  </EditorialPage>;
}
