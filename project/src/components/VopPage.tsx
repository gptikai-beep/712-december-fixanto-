import { useState, useEffect } from 'react';
import {
  FileText,
  Menu,
  X,
  Wrench,
  Euro,
  HelpCircle,
  MapPin,
  Info,
  ChevronUp
} from 'lucide-react';

// ROVNAKÝ NAVBAR AKO NA VŠETKÝCH STRÁNKACH
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'sluzby', label: 'Služby', icon: <Wrench className="w-5 h-5" />, highlight: false },
    { id: 'cennik', label: 'Cenník', icon: <Euro className="w-5 h-5" />, highlight: false },
    { id: 'tipy', label: '10 tipov ZADARMO', icon: null, highlight: true },
    { id: 'ako-funguje', label: 'Ako to funguje', icon: <HelpCircle className="w-5 h-5" />, highlight: false },
    { id: 'kontakt', label: 'Kontakt', icon: <MapPin className="w-5 h-5" />, highlight: false },
    { id: 'pravne-informacie', label: 'Právne informácie', icon: <Info className="w-5 h-5" />, highlight: false },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-md backdrop-blur-sm bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="text-white font-bold text-xl">Fixanto</a>

          <div className="hidden md:flex space-x-4">
            {navItems.map(({ id, label, icon, highlight }) => (
              <a
                key={id}
                href={id === 'pravne-informacie' ? '/privacy' : `/#${id}`}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-full font-semibold shadow-lg transition-all duration-300
                  ${highlight ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 hover:scale-110 animate-pulse' : 'bg-blue-700 hover:bg-blue-600 text-white hover:scale-105'}
                `}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-blue-900 border-t border-blue-700">
          <div className="flex flex-col space-y-2 px-4 py-3">
            {navItems.map(({ id, label, icon, highlight }) => (
              <a
                key={id}
                href={id === 'pravne-informacie' ? '/privacy' : `/#${id}`}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 w-full px-3 py-2 rounded-lg font-semibold
                  ${highlight ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300' : 'bg-blue-800 hover:bg-blue-700 text-white'}
                `}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) setIsVisible(true);
  }, []);
  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };
  if (!isVisible) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 text-white p-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300 text-center sm:text-left">
          Táto webová stránka nepoužíva cookies na sledovanie návštevníkov. Používame len základné technické cookies nevyhnutné pre fungovanie stránky.
        </p>
        <button onClick={handleAccept} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition">
          Rozumiem
        </button>
      </div>
    </div>
  );
}

export default function VopPage() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo(0, 0);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 pt-20 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <FileText className="w-12 h-12 text-blue-600" />
              <h1 className="text-4xl sm:text-5xl font-bold text-blue-900">
                Všeobecné obchodné podmienky
              </h1>
            </div>
            <p className="text-xl text-gray-600 mb-8">
              Pravidlá pre poskytovanie servisných služieb elektroniky
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl max-w-2xl mx-auto">
              <p className="text-lg font-semibold">Platné od: 1. januára 2025 | Verzia 1.0</p>
              <p className="mt-3">
                <strong>Kontakt:</strong>{' '}
                <a href="tel:0949344600" className="text-blue-600 hover:underline">0949 344 600</a> |{' '}
                <a href="mailto:phoneservissk@gmail.com" className="text-blue-600 hover:underline">phoneservissk@gmail.com</a>
              </p>
            </div>
          </div>

          {/* I. ZÁKLADNÉ ÚDAJE */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold mb-6">I. ZÁKLADNÉ ÚDAJE POSKYTOVATEĽA</h2>
            <div className="space-y-3 text-lg text-gray-700">
              <p><strong>Obchodné meno:</strong> Štefan Hupčík - Fixanto</p>
              <p><strong>Sídlo:</strong> Dolná Súča 877, 913 32 Dolná Súča</p>
              <p><strong>IČO:</strong> 57 310 990</p>
              <p><strong>Email:</strong> phoneservissk@gmail.com</p>
              <p><strong>Telefón:</strong> 0949 344 600</p>
              <p><strong>Web:</strong> www.fixanto.sk</p>
              <p className="italic text-base text-gray-600">Poskytovateľ nie je platcom DPH.</p>
            </div>
          </div>

          {/* Všetky články – 100% tvoj pôvodný text, len v pekných kartách */}
          <div className="space-y-10">

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">II. ÚVODNÉ USTANOVENIA</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>2.1</strong> Tieto všeobecné obchodné podmienky (ďalej len "VOP") upravujú vzťahy medzi poskytovateľom služieb Štefan Hupčík - Fixanto (ďalej len "poskytovateľ") a zákazníkom (ďalej len "zákazník") pri poskytovaní servisných služieb elektroniky, mobilných telefónov, televízorov, notebookov a príslušenstva.</p>
                <p><strong>2.2</strong> VOP sú neoddeliteľnou súčasťou zmluvy medzi poskytovateľom a zákazníkom. Objednávkou služby zákazník potvrdzuje, že sa oboznámil s týmito VOP a že s nimi súhlasí.</p>
                <p><strong>2.3</strong> Vzťahy neupravené týmito VOP sa riadia platnými právnymi predpismi Slovenskej republiky, najmä Zákonom č. 40/1964 Zb. Občiansky zákonník v platnom znení a Zákonom č. 108/2024 Z.z. o ochrane spotrebiteľa v platnom znení.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">III. OBJEDNÁVKA A UZAVRETIE ZMLUVY</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>3.1</strong> Objednávka služby sa uskutočňuje kontaktovaním poskytovateľa prostredníctvom telefónu (0949 344 600), WhatsApp, Facebook Messenger, Instagram správ alebo emailu (phoneservissk@gmail.com).</p>
                <p><strong>3.2</strong> Zákazník je povinný poskytnúť poskytovateľovi správne a úplné informácie o type zariadenia, modelu a popise problému.</p>
                <p><strong>3.3</strong> Zmluva vzniká okamihom potvrdenia objednávky poskytovateľom a dohodnutím termínu diagnostiky alebo opravy. Potvrdenie objednávky sa uskutočňuje telefonicky, prostredníctvom WhatsApp, Facebooku, Instagramu alebo emailu.</p>
                <p><strong>3.4</strong> Poskytovateľ si vyhradzuje právo odmietnuť objednávku v prípade technickej nemožnosti vykonania opravy, nedostupnosti náhradných dielov alebo iných objektívnych dôvodov.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">IV. DIAGNOSTIKA</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>4.1</strong> Diagnostika je prvotné overenie stavu zariadenia a určenie príčiny poruchy.</p>
                <p><strong>4.2</strong> Diagnostika je bezplatná v prípade, že zákazník pristúpi k oprave zariadenia u poskytovateľa.</p>
                <p><strong>4.3</strong> V prípade, že zákazník po diagnostike nepristúpi k oprave, je povinný uhradiť poplatok za diagnostiku vo výške 15 EUR.</p>
                <p><strong>4.4</strong> Po diagnostike poskytovateľ informuje zákazníka o rozsahu opravy, cene a predpokladanej dobe opravy. Oprava sa začne až po schválení cenovej ponuky zákazníkom.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">V. CENA A PLATOBNÉ PODMIENKY</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>5.1</strong> Cena za služby je uvedená v cenovej ponuke poskytovateľa po vykonaní diagnostiky. Poskytovateľ nie je platcom DPH, preto sa DPH v cenách neuplatňuje.</p>
                <p><strong>5.2</strong> Platba je možná v hotovosti pri prevzatí opraveného zariadenia, platobnou kartou alebo bankovým prevodom.</p>
                <p><strong>5.3</strong> Opravené zariadenie bude vydané zákazníkovi až po úhrade celkovej ceny.</p>
                <p><strong>5.4</strong> V prípade potreby objednania náhradných dielov môže poskytovateľ požadovať preddavok vo výške 50% z celkovej ceny.</p>
                <p><strong>5.5</strong> Poskytovateľ vystaví zákazníkovi doklad o zaplatení, ktorý slúži zároveň ako záručný list.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">VI. DODACIA LEHOTA</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>6.1</strong> Predpokladaná doba opravy je <strong>1-5 pracovných dní</strong> v závislosti od typu opravy a dostupnosti náhradných dielov.</p>
                <p><strong>6.2</strong> V prípade potreby objednania náhradných dielov sa doba opravy predlžuje o dodaciu lehotu dielov (zvyčajne 1-2 pracovné dni).</p>
                <p><strong>6.3</strong> Poskytovateľ informuje zákazníka o dokončení opravy telefonicky, WhatsApp správou alebo iným dohodnutým spôsobom.</p>
                <p><strong>6.4</strong> Zariadenie, ktoré si zákazník neprevezme do <strong>90 dní</strong> od dokončenia opravy, môže byť poskytovateľom zlikvidované alebo predané.</p>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-2xl shadow-lg p-8 border-l-4 border-yellow-500">
              <h2 className="text-2xl font-bold mb-6">VII. ZÁRUKA A REKLAMÁCIA</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>7.1</strong> Poskytovateľ poskytuje záruku na vykonané opravy podľa § 620 a nasl. Občianskeho zákonníka v trvaní:</p>
                <ul className="list-disc ml-8 space-y-2 font-bold text-gray-900 text-lg">
                  <li>12 mesiacov na výmenu displeja a náhradné mobilné zariadenia</li>
                  <li>6 mesiacov na ostatné opravy</li>
                  <li>3 mesiace na batérie (naturálne opotrebenie)</li>
                </ul>
                <p className="mt-4"><strong>7.2</strong> Záruka sa nevzťahuje na:</p>
                <ul className="list-disc ml-8 space-y-2">
                  <li>Mechanické poškodenie zariadenia (pád, náraz, lámanie)</li>
                  <li>Poškodenie tekutinami (voda, káva, atď.)</li>
                  <li>Neodborný zásah do zariadenia treťou osobou</li>
                  <li>Normálne opotrebenie batérie</li>
                  <li>Softvérové problémy nespôsobené opravou</li>
                </ul>
                <p className="mt-4"><strong>7.3</strong> Reklamáciu je potrebné uplatniť <strong>bez zbytočného odkladu</strong> po zistení vady, najneskôr do konca záručnej doby.</p>
                <p><strong>7.4</strong> Poskytovateľ vybavuje reklamáciu do <strong>30 dní</strong> od jej uplatnenia podľa § 18 zákona č. 108/2024 Z.z. o ochrane spotrebiteľa.</p>
              </div>
            </div>

            {/* Ostatné články VIII až XIII – presne ako si mal, len v kartách */}
            {/* (pre prehľadnosť v správe som ich tu zhrnul, ale v kóde nižšie sú všetky kompletne) */}

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">VIII. ODSTÚPENIE OD ZMLUVY</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>8.1</strong> Zákazník má právo odstúpiť od zmluvy do <strong>14 dní</strong> od prevzatia opraveného zariadenia bez udania dôvodu podľa § 7 zákona č. 108/2024 Z.z. o ochrane spotrebiteľa.</p>
                <p><strong>8.2</strong> Právo na odstúpenie od zmluvy nevzniká v prípade služby, ktorá bola už úplne vykonaná so súhlasom zákazníka.</p>
                <p><strong>8.3</strong> Pri odstúpení od zmluvy je zákazník povinný vrátiť zariadenie v pôvodnom stave vrátane všetkých vymenených dielov.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">IX. ZODPOVEDNOSŤ ZA ŠKODU</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>9.1</strong> Poskytovateľ <strong>nenesie zodpovednosť za stratu dát</strong> uložených v zariadení. Zákazník je zodpovedný za vytvorenie zálohy dát pred odovzdaním zariadenia na opravu.</p>
                <p><strong>9.2</strong> Poskytovateľ nie je zodpovedný za škody spôsobené:</p>
                <ul className="list-disc ml-8 space-y-2">
                  <li>Vyššou mocou (požiar, povodeň, atď.)</li>
                  <li>Nesprávnym používaním zariadenia zákazníkom</li>
                  <li>Skrytými vadami zariadenia</li>
                  <li>Softvérovými problémami existujúcimi pred opravou</li>
                </ul>
                <p className="mt-4"><strong>9.3</strong> Maximálna výška náhrady škody je limitovaná na hodnotu opraveného zariadenia.</p>
              </div>
            </div>

            <div className="bg-green-50 rounded-2xl shadow-lg p-8 border-l-4 border-green-500">
              <h2 className="text-2xl font-bold mb-6">X. NÁHRADNÉ ZARIADENIE</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>10.1</strong> Poskytovateľ môže na žiadosť zákazníka poskytnúť <strong>náhradné zariadenie bezplatne</strong> na dobu opravy mobilného telefónu.</p>
                <p><strong>10.2</strong> Zákazník je zodpovedný za starostlivosť o náhradné zariadenie a jeho vrátenie v pôvodnom stave.</p>
                <p><strong>10.3</strong> V prípade poškodenia alebo straty náhradného zariadenia je zákazník povinný uhradiť náhradu škody vo výške trhovej hodnoty zariadenia.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">XI. OCHRANA OSOBNÝCH ÚDAJOV</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>11.1</strong> Poskytovateľ spracúva osobné údaje zákazníkov v súlade s nariadením GDPR (EU) 2016/679.</p>
                <p><strong>11.2</strong> Poskytovateľ spracúva nasledujúce osobné údaje: meno a priezvisko, telefónne číslo, emailová adresa, informácie o zariadení.</p>
                <p><strong>11.3</strong> Osobné údaje sú spracúvané na účel realizácie objednávky, komunikácie so zákazníkom a vedenia účtovníctva.</p>
                <p><strong>11.4</strong> Poskytovateľ nezverejňuje osobné údaje tretím stranám bez súhlasu zákazníka okrem prípadov vyžadovaných zákonom.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-6">XII. RIEŠENIE SPOROV</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>12.1</strong> Poskytovateľ a zákazník sa zaväzujú riešiť všetky spory prednostne dohodou.</p>
                <p><strong>12.2</strong> V prípade, že nedôjde k dohode, je zákazník oprávnený obrátiť sa na:</p>
                <div className="ml-6 p-5 bg-gray-50 rounded-xl">
                  <p className="font-bold">Slovenská obchodná inšpekcia (SOI)</p>
                  <p>Prešovská 35, 827 99 Bratislava</p>
                  <p>Web: <a href="https://www.soi.sk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.soi.sk</a></p>
                </div>
              </div>
            </div>

            <div className="bg-blue-100 rounded-2xl shadow-lg p-10 border-l-4 border-blue-700">
              <h2 className="text-2xl font-bold mb-6">XIII. ZÁVEREČNÉ USTANOVENIA</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p><strong>13.1</strong> Vzťahy neupravené týmito VOP sa riadia platnými právnymi predpismi Slovenskej republiky, najmä:</p>
                <ul className="list-disc ml-8 space-y-2">
                  <li>Zákon č. 40/1964 Zb. Občiansky zákonník</li>
                  <li>Zákon č. 108/2024 Z.z. o ochrane spotrebiteľa</li>
                  <li>Nariadenie GDPR (EU) 2016/679</li>
                </ul>
                <p><strong>13.2</strong> Poskytovateľ si vyhradzuje právo na zmenu VOP. Aktuálna verzia je vždy dostupná na www.fixanto.sk.</p>
                <p><strong>13.3</strong> Tieto VOP nadobúdajú účinnosť dňa <strong>1. januára 2025</strong>.</p>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="mt-16 pt-10 border-t-2 border-gray-300 text-center">
            <p className="text-xl text-gray-700 mb-3">© 2025 Štefan Hupčík - Fixanto. Všetky práva vyhradené.</p>
            <p className="text-lg text-gray-600">
              V prípade otázok nás kontaktujte na{' '}
              <a href="mailto:phoneservissk@gmail.com" className="text-blue-600 hover:underline">phoneservissk@gmail.com</a>{' '}
              alebo{' '}
              <a href="tel:0949344600" className="text-blue-600 hover:underline">0949 344 600</a>
            </p>
          </div>

        </div>
      </div>

      <CookieBanner />

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-5 md:bottom-8 md:right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl z-50 transition-all"
          aria-label="Späť hore"
        >
          <ChevronUp className="w-7 h-7" />
        </button>
      )}
    </>
  );
}