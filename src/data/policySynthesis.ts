// H8-E6: illustrative connections, not forecasts or adopted policy.
export interface PolicyCase {
  id: string;
  label: string;
  title: string;
  question: string;
  approaches: string[];
  chain: string[];
  conditions: string;
  limits: string[];
  review: string;
  documents: { id: string; label: string }[];
}

// Keep the five original query keys. Additional cases connect the newer anchors.
export const policyCases: PolicyCase[] = [
  {
    id: 'framtidskommuner', label: 'Framtidskommuner', title: 'När stöd behöver hålla ihop',
    question: 'Hur kan en person få sammanhängande stöd när flera verksamheter är inblandade?',
    approaches: ['Förbättra befintliga överlämningar och ansvar.', 'Pröva lokal eller regional samverkan där det finns mandat.', 'Undersök särskilt försöksutrymme först om en regel verkligen hindrar en lämplig lösning.'],
    chain: ['Tydligare ansvar och tillgängliga kontaktvägar', 'Möjligen färre avbrott och mindre dubbelarbete', 'Mer tid till faktisk hjälp'],
    conditions: 'Kompetens, bemanning, skydd för personuppgifter och en behörig mottagare av signaler.',
    limits: ['Personalen kan redan vara fullt belastad.', 'Samverkan kan bli ett extra administrativt lager.', 'Lokala försök avgör inte alla nationella frågor.'],
    review: 'Följ faktisk tillgång, avbrott, väntan, personalens tid och vilka som inte nås. Behåll fungerande stöd under förändringen.',
    documents: [{ id: 'STR-237', label: 'Framtidskommuner' }, { id: 'STR-213', label: 'Styrningens evolution' }, { id: 'STR-110', label: 'Adaptiv styrningsmodell' }, { id: 'STR-218', label: 'Flernivåstyrning' }, { id: 'STR-243', label: 'Vård och omsorg' }],
  },
  {
    id: 'aubi', label: 'Grundtrygghet', title: 'En trygg grund för livet',
    question: 'Hur kan försörjning och faktisk tillgång till nödvändiga tjänster bli mer förutsägbara?',
    approaches: ['Jämför förbättrade befintliga stöd, inkomstgaranti och AUBI.', 'Skilj grundtrygghet, behovsstöd och frivillig ersättning för värdeskapande.', 'Undersök bostadstillgång, arbetsvillkor och kontinuitet vid övergång.'],
    chain: ['Minskad ekonomisk otrygghet', 'Möjligen stabilare boende och färre avbrott', 'Mer handlingsutrymme för arbete, omsorg, lärande eller vila'],
    conditions: 'Tillräcklig nettoinkomst, tillgänglig finansiering, faktisk bostads- och tjänstekapacitet, samtidiga anspråk från övriga reformer och skydd för särskilda behov.',
    limits: ['Högre köpkraft kan möta ett begränsat bostadsutbud.', 'Arbetsutbud och priser kan förändras.', 'Framtida preventionsvinster är inte tillgängliga anslag i dag.'],
    review: 'Jämför disponibel inkomst, tillgång, arbetsvillkor, budget och reala resurser mot en tydlig baslinje. Följ faktisk leverans och avbrott, även när pengar betalats ut. Inga belopp är fastställda.',
    documents: [{ id: 'STR-245', label: 'Grundtrygghet' }, { id: 'STR-203', label: 'AUBI' }, { id: 'STR-246', label: 'Ekonomi och finansiering' }, { id: 'STR-252', label: 'Monetär rådighet' }, { id: 'STR-231', label: 'Arbete och tid' }, { id: 'STR-234', label: 'Trygg övergång' }, { id: 'STR-238', label: 'Hearts och Leaves' }, { id: 'STR-249', label: 'Bostäder' }],
  },
  {
    id: 'hallbarhet', label: 'En levande värld', title: 'Natur och trygg försörjning',
    question: 'Hur kan ekologisk återhämtning förenas med tillgång till mat, energi, vatten och levande orter?',
    approaches: ['Undersök skydd och restaurering av svårersättliga miljöer.', 'Jämför lokala och gemensamma försörjningslösningar efter deras faktiska funktion.', 'Pröva reparation, återbruk, energieffektivitet och minskat svinn.'],
    chain: ['Bättre jordhälsa och vattenhushållning', 'Möjligen mindre sårbar produktion', 'Mindre undvikbara förluster och mer utrymme för natur'],
    conditions: 'Ekologiskt lämpliga metoder, mark, kompetens, fungerande lagring, energi och fördelning av kostnader.',
    limits: ['Lokal produktion kan bero på importerade insatsvaror.', 'Energi, bostäder och mat kan konkurrera om samma mark.', 'Effektivisering kan följas av ökad total konsumtion.'],
    review: 'Följ ekosystemens tillstånd, tillgängliga tjänster, försörjningskedjor och total resursanvändning, inte bara lokal produktion.',
    documents: [{ id: 'STR-400', label: 'En levande värld' }, { id: 'STR-248', label: 'Klimat och energi' }, { id: 'STR-401', label: 'Mat och jord' }, { id: 'STR-402', label: 'Natur och vatten' }, { id: 'STR-403', label: 'Naturetik' }, { id: 'TAK-501', label: 'Landsbygd' }, { id: 'TAK-502', label: 'Försörjningsberedskap' }],
  },
  {
    id: 'demokrati', label: 'Demokrati', title: 'Från erfarenhet till legitimt beslut',
    question: 'Var i kedjan mellan observation, beslut och genomförande fastnar en fråga?',
    approaches: ['Undersök om befintliga vägar till inflytande och rättelse fungerar.', 'Pröva tillgängligare dialog, återkoppling och eventuellt rådgivande medborgarpaneler.', 'Skilj observation, representation och behörigt beslut.'],
    chain: ['Fler relevanta erfarenheter kommer fram', 'Möjligen bättre problembild och alternativ', 'Bättre underlag för legitimt beslut'],
    conditions: 'Oberoende granskning, representativitet, frivillighet, mandat och verklig handlingsförmåga.',
    limits: ['Fler deltagare behöver inte ge mer representativt deltagande.', 'En känd intressekonflikt löses inte automatiskt genom dialog.', 'Digitalt deltagande kan utestänga och öka integritetsrisker.'],
    review: 'Följ vilka som hörs, om beslut påverkas, om åtgärder faktiskt genomförs och hur rättigheter skyddas.',
    documents: [{ id: 'STR-250', label: 'Demokrati och inflytande' }, { id: 'STR-251', label: 'Observatörsmångfald' }, { id: 'STR-218', label: 'Flernivådemokrati' }, { id: 'STR-110', label: 'Lärandemetod' }, { id: 'STR-220', label: 'Digital autonomi' }],
  },
  {
    id: 'utbildning', label: 'Lärande', title: 'Kunskap, stöd och frihet genom livet',
    question: 'Hur kan undervisning, lek, kreativitet och självständigt lärande rymmas tillsammans?',
    approaches: ['Säkra gemensam kunskapsgrund och stöd som når fram.', 'Jämför pedagogiska arbetssätt efter behov och kontext.', 'Skydda professionell tid, lek och lärande utan krav på ekonomisk nytta.'],
    chain: ['Tidigt stöd och ändamålsenlig undervisning', 'Möjligen färre undvikbara svårigheter', 'Mer utrymme för fördjupning, lek och lärande'],
    conditions: 'Lärarkompetens, fungerande stöd, trygg miljö och resurser som räcker även för elever med stora behov.',
    limits: ['Fler bedömningar hjälper inte om stöd saknas.', 'Reformer kan störa kontinuitet och belasta lärare.', 'Självstyrning kan bli en börda om undervisning och stöd försvinner.'],
    review: 'Följ lärande, faktisk tillgång till hjälp, elevers erfarenheter, fördelning och arbetsmiljö, inte ett enda sammanvägt mått.',
    documents: [{ id: 'STR-244', label: 'Lärande och utbildning' }, { id: 'STR-223', label: 'Frihet att lära' }, { id: 'STR-217', label: 'Barns livsvillkor' }, { id: 'TAK-304', label: 'Psykisk hälsa' }, { id: 'TAK-403', label: 'Kultur' }],
  },
  {
    id: 'trygghet', label: 'Trygghet och tillhörighet', title: 'Skydd, rättvisa och vägar vidare',
    question: 'Hur kan omedelbart skydd förenas med förebyggande insatser och verkliga vägar ur utsatthet?',
    approaches: ['Skydda drabbade och upprätthåll rättssäker utredning.', 'Jämför riktade insatser mot påverkbara risker, boendestabilitet och fungerande hjälp.', 'Skilj humanitärt skydd, juridisk behörighet och långsiktig integration.'],
    chain: ['Tillgängligt skydd och stabilt stöd', 'Möjligen färre återkommande avbrott och utsatthet', 'Bättre förutsättningar att välja en annan livsväg'],
    conditions: 'Oberoende vägar till hjälp, professionell kapacitet, trygghet, rättssäkerhet och skydd för integritet.',
    limits: ['Prevention får inte tränga undan akut skydd.', 'Områdessignaler är inte individuell bevisning.', 'Färre anmälningar kan bero på minskad tillit.'],
    review: 'Följ faktisk utsatthet, tillgång till skydd, rättelse, mörkertal och om de med störst behov nås.',
    documents: [{ id: 'STR-242', label: 'Trygghet' }, { id: 'TAK-402', label: 'Rättvisa' }, { id: 'STR-247', label: 'Migration och integration' }, { id: 'STR-209', label: 'Delaktighet' }, { id: 'STR-241', label: 'Grundläggande hjälp' }, { id: 'STR-249', label: 'Bostäder' }],
  },
  {
    id: 'framtid', label: 'Gemensam framtid', title: 'Robusta tjänster och frihet i förändring',
    question: 'Hur bevaras grundläggande tjänster och rättigheter när teknik, säkerhetsläge eller försörjning förändras?',
    approaches: ['Identifiera kritiska funktioner och deras faktiska beroenden.', 'Jämför tekniska och manuella reservvägar, underhåll och riskanpassad AI-granskning.', 'Pröva samverkan och avtal på rätt nivå, med legitimt mandat.'],
    chain: ['Fungerande reservförmåga och rättelse', 'Möjligen färre skadliga avbrott', 'Bevarad trygghet och handlingsfrihet'],
    conditions: 'Verklig uthållighet, behörig personal, finansiering, säker återställning och ansvar.',
    limits: ['Flera reservsystem kan dela samma el- och personalberoende.', 'Öppen teknik kan innebära oåterkallelig spridning av farliga förmågor.', 'Krisbefogenheter kan permanentas utan kontroll.'],
    review: 'Pröva faktisk tjänstekontinuitet, rättigheter, förmåga att avbryta och återgå till normal ordning. Freds- och säkerhetsval behöver egna underlag.',
    documents: [{ id: 'STR-506', label: 'Beredskap' }, { id: 'STR-220', label: 'Digital autonomi' }, { id: 'STR-505', label: 'AI-styrning' }, { id: 'STR-226', label: 'Etiskt försvar' }, { id: 'STR-305', label: 'Fred' }, { id: 'STR-306', label: 'Global ekonomisk rättvisa' }],
  },
  {
    id: 'ekonomi', label: 'Ekonomisk rådighet', title: 'Pengarna ska tjäna livet',
    question: 'Hur kan samhället använda sin verkliga kapacitet för människors behov utan att fastna i onödiga ekonomiska hinder?',
    approaches: ['Förbättra grundtrygghet, finansieringsberedskap och kommunal rådighet inom dagens regler.', 'Utveckla en gemensam real resursbudget inom dagens regler; den långsiktiga riktningen är att ersätta överordnad saldostyrning, inte avskaffa finansiell redovisning.', 'Verka på sikt för en rättsligt reglerad möjlighet till direkt offentlig penningfinansiering. Reservinstrument och ordinarie instrument måste jämföras med en stark förbättrad befintlig ordning.'],
    chain: ['Tydligare kunskap om verkliga hinder', 'Möjligen bättre val av finansiering, resurser och institutioner', 'Mer utrymme för trygghet, skapande och ekologisk återhämtning'],
    conditions: 'Behörigt mandat, faktisk kapacitet, finansiering, fördelningsanalys, oberoende granskning och fungerande rättelse.',
    limits: ['Betalningsmöjlighet skapar inte nödvändiga varor.', 'Flera reformer kan konkurrera om samma resurser.', 'Valuta-, ränte- och kreditrisker kan förskjutas snarare än försvinna.', 'En ny institution kan själv bli en källa till maktkoncentration.'],
    review: 'Jämför samma utfall och verklig tillgänglighet, kostnad, prisutveckling, resursanspråk, faktisk leverans och fördelning. Ingen finansieringsform är verifierad som generellt överlägsen. Detta är reformalternativ, inte ett finansierat program.',
    documents: [{ id: 'STR-246', label: 'En möjliggörande ekonomi' }, { id: 'STR-252', label: 'Monetär rådighet' }, { id: 'STR-245', label: 'Grundtrygghet' }, { id: 'STR-237', label: 'Kommuner' }, { id: 'STR-250', label: 'Demokrati' }, { id: 'STR-200', label: 'Politisk helhet' }],
  },
];

export function selectPolicyCase(tab: unknown): PolicyCase {
  return policyCases.find(item => item.id === tab) || policyCases[0];
}

export const tradeoffs = [
  { title: 'Prevention och akut hjälp', question: 'Vad behöver skyddas nu, och vilka insatser kan minska framtida behov?', detail: 'Räkna inte framtida besparingar som tillgängliga i dag. Låt också lindring och omsorg ha eget värde.' },
  { title: 'Frihet, tid och bemanning', question: 'Hur kan människor få mer handlingsutrymme samtidigt som nödvändiga tjänster fungerar?', detail: 'Beakta lön, arbetsvillkor, kompetens, faktisk efterfrågan och övergångsskydd.' },
  { title: 'Mark, energi, mat och natur', question: 'Vilka värden är utbytbara och vilka kan gå oåterkalleligt förlorade?', detail: 'Pröva alternativa platser, sätt att möta behoven och fördelning av bördor. Ett enda nyttomått räcker inte.' },
  { title: 'Lokal frihet och gemensamt ansvar', question: 'Vilken nivå har förmågan och det legitima mandatet att hantera följderna?', detail: 'Jämför stöd, samverkan, gemensamma standarder och avgränsade befogenheter.' },
  { title: 'Information, integritet och säkerhet', question: 'Vilken information behöver verkligen delas, med vem och varför?', detail: 'Skilj insyn i makt från insyn i privatliv och granskning av teknik från spridning av farliga förmågor.' },
  { title: 'Fred, skydd och gemensamma resurser', question: 'Hur förhåller sig långsiktig fred till människors säkerhet här och nu?', detail: 'Avvägningar behöver rättsliga, materiella och demokratiska underlag. Skydd, medling och fördelning kan inte alltid ersätta varandra.' },
];
