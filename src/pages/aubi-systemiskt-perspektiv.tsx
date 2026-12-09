import { EditorialPage, Intro, Section, TextLink } from '../components/Editorial';

export default function AUBISystemicPage() {
  return <EditorialPage title="Äldre AUBI-skiss – ett systemiskt perspektiv" description="Historisk modellskiss om AUBI. Belopp, finansiering och effekter är inte fastställda." canonical="/aubi-systemiskt-perspektiv">
    <Intro eyebrow="Idéhistorik · Äldre antaganden" title="Den äldre kretsloppsidén">
      <p>Den här sidan är en historisk läsingång till tidigare idéarbete om adaptiv universell basinkomst (AUBI). Den återger inte en aktuell budget eller en antagen reform. Belopp och finansieringsmekanismer i den äldre skissen är antaganden, inte förslag eller en beräkning av tillräcklig trygghet.</p>
      <TextLink href="/det-har-star-vi-for#grundtrygghet">Nyare översikt över grundtrygghet och öppna frågor</TextLink>
    </Intro>
    <Section title="Vad undersökte den tidigare skissen?"><div className="fp-reading">
      <p>Skissen utgick från ett ekonomiskt kretslopp där grundtrygghet, automation, naturresurser och lokalt skapande kunde förstärka varandra. Den illustrerade ett grundbelopp och olika tillägg. Beloppen är inte fastställda och återges inte här som en reformkalkyl.</p>
      <p>Tryggare livsvillkor kan bidra till bättre hälsa. Storlek, kausalitet, tidsfördröjning och faktisk budgeteffekt är fortfarande öppna. Inga besparingar är här säkrad finansiering.</p>
      <p>Den tidigare skissen undersökte olika skatter och resursflöden. Intäkter och fördelning är inte validerade; samma intäkter eller besparingar får inte räknas flera gånger.</p>
      <TextLink href="/dokument?doc=str-204">Äldre fallstudie · historiskt underlag</TextLink><br/><TextLink href="/dokument?doc=str-230">Äldre illustrationer av värdeskapande</TextLink>
    </div></Section>
    <Section title="Aktuella diskussionsunderlag" tone="warm"><div className="fp-reading">
      <p>AUBI är en möjlig väg bland flera. De nya underlagen skiljer mellan grundtrygghet, finansiering, faktisk tillgång och institutionell genomförbarhet.</p>
      <TextLink href="/dokument?doc=str-245">STR-245 – Grundtrygghet</TextLink><br/><TextLink href="/dokument?doc=str-246">STR-246 – En möjliggörande ekonomi</TextLink><br/><TextLink href="/dokument?doc=str-252">STR-252 – Monetär rådighet</TextLink><br/><TextLink href="/monetar-reform-forskning">Forskningsnot</TextLink>
    </div></Section>
  </EditorialPage>;
}
