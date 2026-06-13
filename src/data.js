// ============================================================
//  Byggmester BOB — site content
//  (real brand + scraped projects, supplemented with stock)
// ============================================================

export const company = {
  name: 'Byggmester BOB',
  slogan: 'Vi er best på tak',
  since: 2010,
  phone: '51 52 43 00',
  phoneHref: 'tel:+4751524300',
  email: 'salg@byggmester-bob.no',
  address: 'Ullandhaugveien 25, 4019 Stavanger',
  hours: 'Man–Fre 08:00–15:00',
  cta: 'Bestill gratis befaring',
};

export const nav = [
  { label: 'Tjenester', href: '#tjenester' },
  { label: 'Materialer', href: '#materialer' },
  { label: 'Prosjekter', href: '#prosjekter' },
  { label: 'Solceller', href: '#solceller' },
  { label: 'Om oss', href: '#om-oss' },
  { label: 'Kontakt', href: '#kontakt' },
];

export const stats = [
  { value: 300, suffix: '+', label: 'tak lagt i året' },
  { value: 33, suffix: '', label: 'fagfolk på laget' },
  { value: 2010, suffix: '', label: 'etablert', plain: true },
  { value: 5, suffix: '★', label: 'snitt på Mittanbud', decimals: 0 },
];

export const services = [
  {
    id: 'omlegging',
    no: '01',
    title: 'Takomlegging & rehabilitering',
    text: 'Komplett utskifting av tak — fra riving og ny lekt til membran, stein og beslag. Vi legger over 300 tak i året, trygt og etter alle forskrifter.',
    points: ['Skråtak­spesialist', 'Komplett prosjektledelse', '10 års garanti'],
    image: 'roofs/roof-08.jpg',
  },
  {
    id: 'materialer',
    no: '02',
    title: 'Alle typer takmateriale',
    text: 'Takstein, betongstein, skifer og metallplater — vi rådgir deg til riktig materiale for ditt hus, ditt strøk og ditt budsjett.',
    points: ['Takstein & betong', 'Skifer & metall', 'Originale beslag'],
    image: 'roofs/roof-02.jpg',
  },
  {
    id: 'solceller-svc',
    no: '03',
    title: 'Solceller på taket',
    text: 'Integrerte solcelleløsninger for bolig og næring — montert av takfolk som kjenner taket fra innsiden. Strøm fra eget tak, ferdig på dagen.',
    points: ['Bolig & næring', 'Integrert i taket', 'Søknad inkludert'],
    image: 'roofs/roof-06.jpg',
  },
  {
    id: 'befaring',
    no: '04',
    title: 'Gratis befaring & rådgivning',
    text: 'Vi kommer hjem til deg, vurderer tilstanden på taket og gir deg et uforpliktende tilbud — helt gratis. Trygghet, erfaring og kvalitet.',
    points: ['Uforpliktende', 'Tilbud på dagen', 'Hele Rogaland'],
    image: 'wide/about.jpg',
  },
];

export const materials = [
  {
    key: 'takstein',
    name: 'Takstein',
    tagline: 'Det klassiske norske taket',
    text: 'Brent tegl i varme jordtoner. Pustende, vedlikeholdsfritt og med en levetid som måles i generasjoner — det tradisjonelle valget for norske hjem.',
    spec: ['Levetid 80+ år', 'Brent tegl', 'Klassisk uttrykk'],
    image: 'roofs/roof-02.jpg',
  },
  {
    key: 'betong',
    name: 'Betongstein',
    tagline: 'Robust og rimelig',
    text: 'Solid betongtakstein som tåler det norske klimaet. Et prisgunstig og pålitelig alternativ med stort utvalg av profiler og farger.',
    spec: ['Værbestandig', 'Bredt fargevalg', 'God pris'],
    image: 'roofs/roof-05.jpg',
  },
  {
    key: 'skifer',
    name: 'Skifer',
    tagline: 'Naturstein med karakter',
    text: 'Ekte skifer gir taket en eksklusiv, tidløs karakter. Tungt, vakkert og praktisk talt evigvarende — håndlagt av våre mest erfarne taktekkere.',
    spec: ['Naturstein', 'Levetid 100+ år', 'Eksklusivt uttrykk'],
    image: 'roofs/roof-11.jpg',
  },
  {
    key: 'metall',
    name: 'Metalltak',
    tagline: 'Lett, tett og moderne',
    text: 'Moderne metallplater og båndtekking — lett, rask å montere og helt tett. Perfekt for slake tak, tilbygg og det rene, samtidige uttrykket.',
    spec: ['Lav egenvekt', 'Rask montering', 'Moderne linjer'],
    image: 'roofs/roof-04.jpg',
  },
];

// ---- Projects: real BOB references + stock supplements ----
export const projects = [
  { title: 'Askje', material: 'Betongstein', location: 'Rennesøy', year: '2024', image: 'projects/askje.jpg',
    lead: 'Komplett omlegging på værhardt øyland.', real: true,
    description: 'Et fullstendig takbytte på Askje, der vi rev det gamle taket ned til lekten, etablerte ny undertekking og la robust betongstein som tåler vinden fra alle kanter.',
    specs: ['Ny undertekking', 'Betongstein', 'Nye beslag & renner', 'Ferdig på 9 dager'] },
  { title: 'Vigdelsveien', material: 'Takstein', location: 'Sola', year: '2024', image: 'projects/vigdelsveien.jpg',
    lead: 'Varm tegl til en klassisk Sola-bolig.', real: true,
    description: 'Eieren ønsket det klassiske, varme tegluttrykket tilbake. Vi la ny takstein i jordtoner, med nye beslag og snøfangere — et tak for de neste generasjonene.',
    specs: ['Brent takstein', 'Snøfangere', 'Nye takrenner', '10 års garanti'] },
  { title: 'Grannes', material: 'Skifer', location: 'Sola', year: '2023', image: 'projects/grannes.jpg',
    lead: 'Naturskifer lagt for hånd.', real: true,
    description: 'Et eksklusivt skifertak håndlagt av våre mest erfarne taktekkere. Hver stein er tilpasset og festet for hånd — naturstein som varer i over hundre år.',
    specs: ['Ekte naturskifer', 'Håndlagt', 'Levetid 100+ år', 'Skreddersydde beslag'] },
  { title: 'Finnes', material: 'Metalltak', location: 'Randaberg', year: '2023', image: 'projects/finnes.jpg',
    lead: 'Lett og tett båndtekking.', real: true,
    description: 'Moderne metalltekking på et utfordrende tak. Lett, fullstendig tett og med rene linjer som kler den samtidige arkitekturen.',
    specs: ['Båndtekking i metall', 'Lav egenvekt', 'Helt tett', 'Skjulte fester'] },
  { title: 'Randaberg', material: 'Takomlegging', location: 'Randaberg', year: '2024', image: 'roofs/roof-01.jpg',
    lead: 'Et helt nabolag fikk nye tak.', description: 'Et større prosjekt der vi la om tak på flere boliger i samme felt — effektiv logistikk og likt, vakkert resultat over hele rekka.',
    specs: ['Flere boliger', 'Samordnet logistikk', 'Ny undertekking', 'Enhetlig uttrykk'] },
  { title: 'Hafrsfjord', material: 'Skifer', location: 'Madla', year: '2023', image: 'roofs/roof-03.jpg',
    lead: 'Moderne villa med skifertekke.', description: 'Skifer på en moderne villa ved Hafrsfjord — der det tunge, naturlige materialet møter rene arkitektoniske linjer.',
    specs: ['Naturskifer', 'Moderne villa', 'Integrerte beslag', 'Skjult takrenne'] },
  { title: 'Tananger', material: 'Betongstein', location: 'Sola', year: '2024', image: 'roofs/roof-04.jpg',
    lead: 'Robust tak ut mot havet.', description: 'Værbestandig betongstein på en bolig ytterst i Tananger, dimensjonert for salt sjøsprøyt og kraftig vind.',
    specs: ['Betongstein', 'Værbestandig', 'Ekstra innfesting', 'Nye beslag'] },
  { title: 'Madla', material: 'Takstein', location: 'Stavanger', year: '2023', image: 'roofs/roof-05.jpg',
    lead: 'Klassisk tegl i etablert strøk.', description: 'Ny takstein på en velholdt bolig i Madla — vi matchet stil og farge til nabolagets karakter.',
    specs: ['Brent takstein', 'Tilpasset strøket', 'Nye snøfangere', '10 års garanti'] },
  { title: 'Forus Næringspark', material: 'Solceller', location: 'Forus', year: '2024', image: 'roofs/roof-06.jpg',
    lead: 'Næringstak fullt av sol.', description: 'Et stort næringsbygg på Forus dekket med integrerte solceller — egenprodusert strøm fra hver kvadratmeter takflate.',
    specs: ['Næringsbygg', 'Integrerte solceller', 'Egenprodusert strøm', 'Søknad inkludert'] },
  { title: 'Jåttåvågen', material: 'Solceller', location: 'Hinna', year: '2024', image: 'roofs/roof-07.jpg',
    lead: 'Solstrøm til en moderne bolig.', description: 'Solcelleanlegg integrert i taket på en ny bolig i Jåttåvågen — montert av takfolk, ferdig og søkt på dagen.',
    specs: ['Bolig', 'Takintegrert', 'Ferdig på dagen', 'Inkl. søknad'] },
  { title: 'Hinna', material: 'Takomlegging', location: 'Stavanger', year: '2022', image: 'roofs/roof-08.jpg',
    lead: 'Fra slitt til strålende.', description: 'En komplett rehabilitering av et eldre tak i Hinna — ny undertekking, ny stein og nye beslag ga huset et helt nytt ansikt.',
    specs: ['Full rehabilitering', 'Ny undertekking', 'Ny takstein', 'Nye beslag'] },
  { title: 'Stokka', material: 'Takstein', location: 'Stavanger', year: '2023', image: 'roofs/roof-11.jpg',
    lead: 'Tegltak med utsikt.', description: 'Ny takstein på en høytliggende bolig i Stokka, med ekstra fokus på tette beslag og god lufting under steinen.',
    specs: ['Brent takstein', 'Forbedret lufting', 'Tette beslag', 'Nye renner'] },
  { title: 'Revheim', material: 'Skifer', location: 'Stavanger', year: '2022', image: 'roofs/roof-12.jpg',
    lead: 'Skifer med sjøgløtt.', description: 'Et skifertak lagt for hånd på Revheim — tidløst og eksklusivt, med beslag skreddersydd til hver detalj.',
    specs: ['Naturskifer', 'Håndlagt', 'Skreddersydde beslag', 'Levetid 100+ år'] },
  { title: 'Bryne', material: 'Betongstein', location: 'Time', year: '2024', image: 'roofs/roof-13.jpg',
    lead: 'Solid tak på Jæren.', description: 'Betongstein på en bolig på Bryne, dimensjonert for det åpne, vindutsatte landskapet på Jæren.',
    specs: ['Betongstein', 'Ekstra innfesting', 'Vindsikret', 'Nye beslag'] },
  { title: 'Sandnes Sentrum', material: 'Metalltak', location: 'Sandnes', year: '2023', image: 'roofs/roof-14.jpg',
    lead: 'Moderne metall midt i byen.', description: 'Båndtekking i metall på et bygg i Sandnes sentrum — rask, tett og med et stramt, moderne uttrykk.',
    specs: ['Båndtekking', 'Sentrumsbygg', 'Helt tett', 'Rene linjer'] },
  { title: 'Hundvåg', material: 'Takomlegging', location: 'Stavanger', year: '2022', image: 'roofs/roof-09.jpg',
    lead: 'Nytt tak på øya.', description: 'Komplett takomlegging på Hundvåg — fra befaring til ferdig, tett tak på under to uker.',
    specs: ['Komplett omlegging', 'Ny undertekking', 'Nye beslag', 'Ferdig på 11 dager'] },
];

export const process = [
  { no: '01', title: 'Gratis befaring', text: 'Vi kommer hjem til deg, klatrer opp og vurderer tilstanden på taket — helt uforpliktende.' },
  { no: '02', title: 'Tilbud & rådgivning', text: 'Du får et tydelig, skriftlig tilbud og råd om materiale, farge og løsning som passer ditt hus.' },
  { no: '03', title: 'Utførelse', text: 'Vårt eget faglag river, tetter og legger nytt tak — ryddig, trygt og etter alle forskrifter.' },
  { no: '04', title: 'Garanti & oppfølging', text: 'Vi rydder etter oss, går over taket sammen med deg og gir deg 10 års garanti på arbeidet.' },
];

export const team = [
  { name: 'Kristian', role: 'Daglig leder', image: '/team/kristian.jpg' },
  { name: 'Elisabeth', role: 'Administrasjon', image: '/team/elisabeth.jpg' },
];

export const reviews = [
  { quote: 'BOB la nytt tak på huset vårt på under to uker. Ryddige, presise og hyggelige folk fra første befaring til siste spiker.', name: 'Marit', place: 'Sola', stars: 5 },
  { quote: 'Beste avgjørelsen vi tok. De ga god rådgivning om materialvalg og holdt akkurat det de lovet — både på pris og tid.', name: 'Geir', place: 'Randaberg', stars: 5 },
  { quote: 'Fagfolk som kan taket sitt. Solcellene ble montert sammen med det nye taket, og alt det praktiske rundt søknad ordnet de selv.', name: 'Ingrid', place: 'Stavanger', stars: 5 },
];

export const partners = ['Mittanbud', 'Google Reviews', 'Mesterbrev', 'Sentral Godkjenning'];
