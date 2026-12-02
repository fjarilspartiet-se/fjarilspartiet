import { EditorialPage, Intro, Section, TextLink, Action } from '../components/Editorial';

export default function SocialMediaKitPage() {
  return <EditorialPage title="Äldre delningsmaterial" description="Om tidigare illustrationer och delningsmallar från Fjärilspartiets idéarbete." canonical="/social-media-kit">
    <Intro eyebrow="Idéhistorik" title="Tidigare illustrationer och delningsmallar."><p>Det äldre delningskitet togs fram under tidigare skeden av idéarbetet. Materialet behöver granskas mot den reviderade politiken och fröstadiets faktiska organisation innan det används som aktuell presentation.</p><p>Den äldre katalogen är därför pausad. Detta innebär inte att tidigare grafik raderas.</p></Intro>
    <Section title="Aktuella läsingångar"><div className="fp-reading"><p>De nuvarande texterna skiljer visioner, reformförslag och öppna frågor åt. De är inte ett demokratiskt antaget program.</p><TextLink href="/dokument?doc=str-101">Förslag till gemensam grund</TextLink><br/><TextLink href="/dokument?doc=str-200">Samlad politisk orientering</TextLink><br/><TextLink href="/dokument?doc=med-101">Fröstadiet och möjligheten till medgrundande</TextLink></div></Section>
    <Section title="Utforska vidare" tone="green"><div className="fp-actions"><Action href="/utforska">Utforska idéerna</Action><Action href="/kontakt" secondary>Kontakt</Action></div></Section>
  </EditorialPage>;
}
