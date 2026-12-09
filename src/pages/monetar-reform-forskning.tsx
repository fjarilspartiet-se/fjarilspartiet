import { EditorialPage, Intro, Section, TextLink } from '../components/Editorial';

export default function MonetaryResearchPage() {
  return <EditorialPage title="Den monetära reformundersökningen" description="Vad initiativets modell- och institutionsundersökning visar och inte visar." canonical="/monetar-reform-forskning">
    <Intro eyebrow="Forskningsnot · 9 december 2026" title="Vad visar den monetära reformundersökningen – och vad visar den inte?"><p>MR är initiativets modell- och institutionsundersökning med AI-stöd, inte sakkunniggranskad nationalekonomisk forskning eller en färdig proposition.</p></Intro>
    <Section title="Två illustrativa resultat"><div className="fp-reading">
      <p>I MR-6E6c:s syntetiska tvillingprov tilldelades B+ en finansieringskanal med samma volym som C faktiskt använde. I alla 38 matchade fall blev betalningsutfallen identiska. Det visar att modellens tidigare likviditetsfördel för C berodde på antagandet om tillgänglig finansiering. Det visar inte att motsvarande B+-finansiering är tillgänglig i verkliga kriser. Kostnad och rangordning beror bland annat på ränta, löptid och villkor; marginalkostnadsproven är inte en fullständig jämförelse av risker eller effekter på inflation och valuta.</p>
      <p>I en syntetisk vårdpool kombinerades tidigare separata resursanspråk. Vid den valda periodomräkningen blev anspråket 27 vårdenheter per kvartal mot kapacitet 25. Modellen begränsar den samlade leveransen till kapaciteten; prioritering avgör vem som får vänta. Periodiseringen är en uttrycklig enhetshypotes. Detta är inte svenska vårddata, en nationell prognos eller ett resultat för hela ekonomin.</p>
    </div></Section>
    <Section title="Granskning och status"><div className="fp-reading">
      <p>Det ursprungliga registret hade 63 externa och 12 interna fynd. Den riktade granskningen A/B tillförde 38 fyndposter. Totalt 113 fynd har fått en dokumenterad disposition i E6c. Disposition betyder inte att ett fynd har stängts. De externa granskningarna A och B genomfördes av Claude Opus 5.5, samma modellfamilj som tidigare externa granskningar. Utvecklingsarbetet skedde med ChatGPT. Detta är inte oberoende mänsklig sakkunniggranskning. Begränsade granskningsutdrag försvårade vissa reproduktionskontroller. Vid framtagandet av denna version har E6c intern verifiering, men inte oberoende slutacceptans.</p>
      <p>Kvarstående frågor omfattar faktisk jämförbar finansieringstillgång och full kostnads-/riskjämförelse, gemensam redovisning av kassaflöden och reala resurser, rättelse vid felaktig programidentitet eller institutionell vägran, empirisk kalibrering samt juridisk konsolidering och rättslig validering. Rådgivande granskning (G1) och en förbättrad befintlig finansieringsordning (B+) är arbetsreferenser; uppskovsmakt (G2R-U) och direkt penningfinansiering (C-R/C-O) är villkorade kandidater. Avvägningen mellan behovsgolv och marginalintäkter i kommunal grundfinansiering (KGF) är öppen. Inget belopp för AUBI eller förväntad besparing har fastställts.</p>
    </div></Section>
    <Section title="Källor och läsvägar" tone="warm"><div className="fp-reading">
      <p>Noten bygger på MR-6E6c:s huvudrapport, de matchade finansieringsproven, vårdpoolen, fyndregistret och publiceringsvillkoren samt MR-7A:s syntes. Fullständiga forskningsarkiv har ännu ingen verifierad publik läsväg här. Resultaten ska därför inte betraktas som självständigt reproducerbara från denna sida.</p>
      <TextLink href="/dokument?doc=str-252">Monetär rådighet – fördjupning</TextLink><br/><TextLink href="/dokument?doc=str-246">En möjliggörande ekonomi</TextLink><br/><TextLink href="/forslag?tab=ekonomi">Ekonomiska reformalternativ</TextLink>
    </div></Section>
  </EditorialPage>;
}
