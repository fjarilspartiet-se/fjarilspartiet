# STR-506
---
dokumentid: STR-506
titel: Beredskap, digital resiliens och kontinuitet
version: 2.0
status: Utkast för diskussion – H8-E5, inte antagen politik
senast-uppdaterad: 2026-12-01
ansvarig: Björn Kenneth Holmström
roll: Grundare
ersätter: 1.0
relaterade-dokument:
  - STR-220
  - STR-226
  - TAK-502
  - STR-248
  - STR-245
  - STR-243
  - STR-213
  - STR-225
---

# Beredskap, digital resiliens och kontinuitet

Beredskap är förmågan att hålla livet och samhällets nödvändiga funktioner igång när det vanliga inte längre fungerar. Det handlar om mat och vatten, energi, kommunikation, vård, betalningar, trygghet och mänsklig hjälp. Ett fungerande digitalt system är en viktig del av detta, men inte en ersättning för de resurser och människor som verksamheten faktiskt behöver.

## 1. Börja med funktionen

| Funktion | Exempel på beroenden | Fråga vid avbrott |
|---|---|---|
| Vård och omsorg | Personal, el, läkemedel, journalinformation | Kan nödvändiga insatser ges med säkra reservrutiner? |
| Försörjning | Betalning, identitet, transporter, lager | Kan människor få det nödvändiga trots avbrott i betalnings- eller stödsystem? |
| Vatten och energi | Fysisk infrastruktur, driftkompetens, reservdelar | Hur länge kan säker leverans upprätthållas? |
| Kommunikation | El, nät, utrustning, tillgängliga kanaler | Når rätt information även den som inte är uppkopplad? |

För varje kritisk funktion: fastställ minsta acceptabla tjänst, tolererbar avbrottstid, återställningsmål, ansvarig verksamhet, beroenden, reservväg, bemanning och kostnad. Öva på att reservvägen faktiskt fungerar. En sådan prövning behöver även omfatta återgång till normal drift.

## 2. Digital autonomi som praktisk kapacitet

Den tidigare visionen om offline-först, distribuerad kontroll, lokal lagring, öppen källkod och gradvis försämring bevaras som en uppsättning möjliga arkitekturer. De är inte samma sak som beredskap i sig. Lokalt lagrade uppgifter kan bli inaktuella, en förlorad nyckel kan låsa ute en användare och en decentraliserad tjänst kan fortfarande bero på gemensamma programvaruleverantörer eller strömförsörjning.

Jämför lokala reservrutiner, regional samverkan, redundanta centrala tjänster och distribuerade system. Beakta säker återställning, autentisering när nätet är nere, uppdatering, behörighetsändringar och konflikter mellan samtidiga ändringar. En enkel senast-skrivna-vinner-regel är inte lämplig för alla data; en viktig ordination eller behörighetsändring får inte försvinna tyst. En markering om radering innebär inte att alla kopior verkligen har raderats. Kryptering, öppen kod eller P2P gör inte dataskyddet automatiskt lagenligt.

## 3. Upphandling och kompetens

Ett funktionsbaserat krav kan vara att en viss tjänst upprätthåller ett definierat minimum under ett realistiskt avbrott, återställs säkert och kan byta leverantör med bibehållna data och kompetens. Testets längd behöver härledas ur konsekvensanalysen, inte fastställas till 72 timmar för varje system. Pröva total kostnad, underhåll, reservdelar, energiberoende, jurisdiktion, underleverantörer och faktisk kontroll. Nationellt ägande i sig garanterar inte säkerhet, och internationellt samarbete kan ge viktig redundans.

De äldre reformspåren om kommunal upphandling, statligt stöd till alternativa arkitekturer, gemensam beredskapsstandard och utbildning behålls. Börja med befintliga kontinuitets- och cybersäkerhetsfunktioner och identifiera vilken förmåga som behöver förstärkas. Separat rättslig prövning krävs för upphandlingsvillkor, certifieringsmandat och nya anslag.

## 4. Grundläggande hjälp under störning

En kris ska inte göra tillgång till mat, skydd och vård beroende av att alla har en fungerande app eller att en modell kan verifiera deras behörighet. Berörda verksamheter behöver ha lagliga reservförfaranden, rimlig information och sätt att hantera fel utan att skapa nya akuta behov. Det gäller även personer som behöver hjälpmedel, tolkning eller personlig assistans. Ansvar ska vara fördelat före krisen; frivilliga kompletterar men ersätter inte nödvändig kapacitet.

Vid höga priser men fungerande fysisk leverans krävs andra verktyg än vid faktisk brist. Ekonomiskt stöd och leveranskapacitet måste bedömas separat, med återkoppling till STR-245, STR-248 och TAK-502.

## 5. Teknikexempel utan påstådda resultat

CivicBase, Stuga, DPOP och DidiS är namngivna i tidigare material. De kan inspirera frågor om lokal samordning, öppna standarder, kommunikation och tekniska reservvägar. De är inte här verifierade produktionssystem eller bevis för genomförda försök. Tidigare uppgifter om finansiering från myndigheter, kommunala piloter, etablerade samarbeten, prestanda, molnandelar och hypotetisk kollaps efter kabelavbrott har inte bekräftats och används inte som underlag för detta förslag. Händelseorsaker vid konkreta kabelavbrott behöver beläggas separat.

## 6. Beredskap utan permanent undantagstillstånd

Krisbefogenheter behöver lagligt mandat, tydlig uppgift, tidsgräns och möjlighet till ansvarsutkrävande. Dokumentera avvikelser och återgång. Ändamålsbegränsning och dataskydd ska fortfarande ha betydelse. Offentlig information ska vara tillräcklig för att människor ska kunna agera, utan att sprida känsliga säkerhetsuppgifter. Lokal handlingsförmåga och gemensam samordning kompletterar varandra. Den långsiktiga frågan är om samhällsfunktioner kan skyddas på ett sätt som också bevarar ett öppet samhälle.

Detta är en policyorientering, inte ett drift- eller säkerhetsgodkännande av något system. Verksamhetsspecifika krav, befintliga svenska beredskapsregler och ansvarsförhållanden behöver kartläggas inför ett konkret försök.

Källankare: [Myndigheten för civilt försvar – metodstöd för kontinuitetshantering](https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/beredskap-for-aktorer/samhallsviktig-verksamhet/verktygslador/kontinuitetshantering/jobba-med-kontinuitetshantering---metodstod/). Befintligt stöd ska användas som utgångspunkt, inte tillskrivas effekter som inte har undersökts.
