
import { useState, useEffect } from 'react';
import {
Shield,
User,
Lock,
Users,
Globe,
Scale,
Mail,
Phone,
ChevronUp,
Menu,
X,
Wrench,
Euro,
HelpCircle,
MapPin,
Info
} from 'lucide-react';

// ===================================
// TVOJA ORIGINÁLNA NAVBAR
// ===================================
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
<a href="/" className="text-white font-bold text-xl">
Fixanto
</a>

{/* Desktop menu */}
<div className="hidden md:flex space-x-4">
{navItems.map(({ id, label, icon, highlight }) => (
<a
key={id}
href={id === 'pravne-informacie' ? '/privacy' : `/#${id}`}
className={`
flex items-center gap-2 px-5 py-2 rounded-full font-semibold shadow-lg transition-all duration-300
${(highlight || id === 'pravne-informacie')
? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 hover:scale-110 animate-pulse'
: 'bg-blue-700 hover:bg-blue-600 text-white hover:scale-105'
}
`}
>
{icon}
{label}
</a>
))}
</div>

{/* Mobile hamburger */}
<div className="md:hidden">
<button
onClick={() => setIsOpen(!isOpen)}
className="text-white focus:outline-none"
>
{isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
</button>
</div>
</div>
</div>

{/* Mobile menu */}
{isOpen && (
<div className="md:hidden bg-blue-900 border-t border-blue-700">
<div className="flex flex-col space-y-2 px-4 py-3">
{navItems.map(({ id, label, icon, highlight }) => (
<a
key={id}
href={id === 'pravne-informacie' ? '/privacy' : `/#${id}`}
onClick={() => setIsOpen(false)}
className={`
flex items-center gap-3 w-full px-3 py-2 rounded-lg font-semibold transition-all
${(highlight || id === 'pravne-informacie')
? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300'
: 'bg-blue-800 hover:bg-blue-700 text-white'
}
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

// ===================================
// COOKIE BANNER
// ===================================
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
<button
onClick={handleAccept}
className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition"
>
Rozumiem
</button>
</div>
</div>
);
}

// ===================================
// PRIVACY PAGE – HLAVNÝ KOMPONENT
// ===================================
export default function PrivacyPage() {
const [showBackToTop, setShowBackToTop] = useState(false);

// VŽDY SKOK NA VRCH PRI NAČÍTANÍ STRÁNKY
useEffect(() => {
window.scrollTo(0, 0);
}, []);

// ZOBRAZENIE TLAČIDLA SPÄŤ HORE
useEffect(() => {
const handleScroll = () => {
setShowBackToTop(window.scrollY > 400);
};
window.addEventListener('scroll', handleScroll);
return () => window.removeEventListener('scroll', handleScroll);
}, []);

const scrollToTop = () => {
window.scrollTo(0, 0);
};

return (
<>
<Navbar />

<div className="min-h-screen bg-gray-50 pt-20 pb-24">
<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

<h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 flex items-center justify-center gap-4 text-blue-800">
<Shield className="w-10 h-10 sm:w-12 sm:h-12" />
Ochrana osobných údajov (GDPR)
</h1>
<p className="text-center text-gray-600 mb-12 text-sm sm:text-base">
Platné od 30. novembra 2025 | Verzia 2.0
</p>

{/* Úvod */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 text-blue-700">Zásady ochrany osobných údajov</h2>
<p className="text-gray-700 leading-relaxed">
Bezpečnosť vašich osobných údajov a ich spracúvanie v súlade so zákonom je pre nás prvoradé. Tieto zásady vám poskytujú detailný prehľad o tom, ako nakladáme s vašimi osobnými údajmi.
</p>
<p className="text-gray-700 leading-relaxed mt-4">
Všetky osobné údaje spracúvame v súlade s Nariadením Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR) a zákonom č. 18/2018 Z. z. o ochrane osobných údajov.
</p>
<p className="text-gray-700 leading-relaxed mt-4">
V tomto dokumente sa dozviete, aké údaje spracúvame, prečo a na ako dlho, komu ich môžeme poskytnúť a aké sú vaše práva.
</p>
</section>

{/* Prevádzkovateľ */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<User className="w-8 h-8" />
Identifikácia prevádzkovateľa
</h2>
<div className="space-y-2 text-gray-700">
<p><strong>Štefan Hupčík – Fixanto (živnostník, neplatiteľ DPH)</strong></p>
<p>Sídlo: Dolná Súča 877, 913 32 Dolná Súča</p>
<p>IČO: 57 310 990</p>
<p>Zápis: Živnostenský register Okresného úradu Trenčín</p>
<p className="mt-4 font-medium">Kontakt na GDPR:</p>
<p>E-mail: phoneservissk@gmail.com</p>
<p>Telefón/WhatsApp: 0949 344 600</p>
<p>Web: fixanto.sk</p>
<p className="mt-4 text-sm text-gray-600">
Prevádzkovateľ nemá určenú zodpovednú osobu (DPO), nakoľko nespĺňa podmienky podľa čl. 37 GDPR.
</p>
</div>
</section>

{/* Aké údaje, prečo, ako dlho */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<Lock className="w-8 h-8" />
Aké údaje spracúvame, prečo a ako dlho?
</h2>
<div className="space-y-10 text-gray-700">
<div className="border-l-4 border-blue-600 pl-6">
<h3 className="text-xl font-semibold mb-3 text-blue-800">1. Plnenie zmluvy (oprava, predaj repasovaného zariadenia)</h3>
<p><strong>Právny základ:</strong> čl. 6 ods. 1 písm. b) GDPR – plnenie zmluvy</p>
<p><strong>Spracúvané údaje:</strong> meno, priezvisko, adresa, e-mail, telefón, fakturačné/platobné údaje, typ zariadenia, závada, sériové číslo, fotky</p>
<p><strong>Účel:</strong> vybavenie objednávky, oprava, dodanie, záruka, komunikácia o stave opravy</p>
<p><strong>Doba uchovávania:</strong> trvanie zmluvy + 3 roky (premlčacia lehota)</p>
<p className="text-sm text-gray-600 mt-2">Bez týchto údajov nie je možné službu poskytnúť.</p>
</div>

<div className="border-l-4 border-green-600 pl-6">
<h3 className="text-xl font-semibold mb-3 text-green-800">2. Plnenie zákonných povinností (účtovníctvo, dane)</h3>
<p><strong>Právny základ:</strong> čl. 6 ods. 1 písm. c) GDPR – zákonná povinnosť</p>
<p><strong>Spracúvané údaje:</strong> fakturačné údaje podľa zákona</p>
<p><strong>Doba uchovávania:</strong> 10 rokov nasledujúcich po roku, ktorého sa doklad týka</p>
</div>

<div className="border-l-4 border-purple-600 pl-6">
<h3 className="text-xl font-semibold mb-3 text-purple-800">3. Marketing a zasielanie noviniek</h3>
<p><strong>Právny základ:</strong> súhlas (čl. 6 ods. 1 písm. a)) alebo oprávnený záujem (čl. 6 ods. 1 písm. f)) u existujúcich zákazníkov</p>
<p><strong>Spracúvané údaje:</strong> e-mail, telefón (WhatsApp), meno</p>
<p><strong>Odhlásenie:</strong> kedykoľvek cez odkaz v e-maily, správou „ODHLÁSIŤ“ na WhatsApp alebo e-mailom</p>
</div>
</div>
</section>

{/* Príjemcovia */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<Users className="w-8 h-8" />
Komu poskytujeme vaše údaje?
</h2>
<ul className="space-y-3 text-gray-700 list-disc pl-6">
<li><strong>MailerLite</strong> (EÚ) – rozosielanie newsletterov</li>
<li><strong>Netlify</strong> (USA) – webhosting</li>
<li>Orgány verejnej moci – len ak to vyžaduje zákon</li>
</ul>
</section>

{/* Prenos do tretích krajín */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<Globe className="w-8 h-8" />
Prenos údajov do tretích krajín
</h2>
<p className="text-gray-700 leading-relaxed">
Pri Netlify (USA) môžu byť údaje prenášané do USA. Prenos je zabezpečený štandardnými zmluvnými doložkami (SCC) schválenými Európskou komisiou.
</p>
</section>

{/* Vaše práva */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<Scale className="w-8 h-8" />
Vaše práva ako dotknutej osoby
</h2>
<div className="grid md:grid-cols-2 gap-6 text-gray-700">
<div className="flex gap-3"><div className="w-6 h-6 text-blue-600 mt-1">✓</div><div><strong>Právo na prístup</strong> – získať kópiu údajov</div></div>
<div className="flex gap-3"><div className="w-6 h-6 text-blue-600 mt-1">✓</div><div><strong>Právo na opravu</strong> – opraviť nesprávne údaje</div></div>
<div className="flex gap-3"><div className="w-6 h-6 text-red-600 mt-1">✗</div><div><strong>Právo na vymazanie</strong> („na zabudnutie“)</div></div>
<div className="flex gap-3"><div className="w-6 h-6 text-blue-600 mt-1">✓</div><div><strong>Právo na obmedzenie a prenosnosť</strong></div></div>
<div className="flex gap-3"><div className="w-6 h-6 text-blue-600 mt-1">✓</div><div><strong>Právo namietať</strong> – najmä proti marketingu (okamžite prestaneme)</div></div>
<div className="flex gap-3"><div className="w-6 h-6 text-blue-600 mt-1">✓</div><div><strong>Právo podať sťažnosť</strong> na Úrad na ochranu osobných údajov SR</div></div>
</div>
</section>

{/* Ako uplatniť práva + ďalšie info */}
<section className="mb-10 bg-white rounded-2xl shadow-lg p-6 sm:p-8">
<h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-blue-700">
<Mail className="w-8 h-8" />
Ako si uplatniť práva a ďalšie informácie
</h2>
<div className="space-y-4 text-gray-700">
<div>
<p className="font-medium">Kontaktujte nás:</p>
<p>E-mail: phoneservissk@gmail.com</p>
<p>WhatsApp/telefón: 0949 344 600</p>
<p>Pošta: Štefan Hupčík, Dolná Súča 877, 913 32 Dolná Súča</p>
</div>
<p>• Nepoužívame automatizované rozhodovanie ani profilovanie</p>
<p>• Osobné údaje osôb mladších ako 16 rokov aktívne nespracúvame</p>
<p>• Všetky údaje získavame priamo od vás</p>
</div>
</section>

{/* Záver */}
<section className="mb-16 bg-blue-800 text-white rounded-2xl shadow-lg p-8 text-center">
<p className="text-lg">
Tieto zásady môžeme kedykoľvek aktualizovať. O významných zmenách vás budeme informovať.
</p>
<p className="mt-4 text-sm opacity-90">
Ďakujeme, že dôverujete Fixantu so svojimi zariadeniami aj údajmi.
</p>
</section>

</div>
</div>

<CookieBanner />

{/* Tlačidlo späť hore – okamžité */}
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