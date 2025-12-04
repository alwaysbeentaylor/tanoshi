import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  UtensilsCrossed, 
  Star, 
  ChevronRight, 
  Menu, 
  X,
  ShoppingBag,
  CalendarCheck,
  Bike,
  Quote
} from 'lucide-react';

// --- Types & Interfaces ---

interface MenuItem {
  category: string;
  name: string;
  jpName?: string;
  price: string;
  description: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  Illustration?: React.FC<{ className?: string }>;
  image?: string;
}

interface Review {
  name: string;
  rating: number;
  text: string;
  source: 'Google' | 'Tripadvisor';
}

// --- Hand-Drawn SVG Components (Ink Style) ---

const SakuraPetal = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="currentColor">
    <path d="M25,2 C18,15 5,20 2,28 C5,35 18,38 25,48 C32,38 45,35 48,28 C45,20 32,15 25,2 Z" />
  </svg>
);

const ToriiGateIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor" fillOpacity="0.9">
    <path d="M10,25 Q50,15 90,25 L90,20 Q50,10 10,20 Z" />
    <path d="M5,35 Q50,25 95,35 L95,30 Q50,20 5,30 Z" />
    <path d="M20,30 L18,90 M80,30 L82,90" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M20,30 L20,90 M80,30 L80,90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-black/30" />
    <rect x="42" y="32" width="16" height="12" rx="1" />
  </svg>
);

// Specific Dish Illustrations for Menu Highlights

const DragonEyesIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Fried Crust Texture */}
    <path d="M20,40 Q25,30 35,35 T50,30 T65,35 T80,30" strokeDasharray="3 2" opacity="0.8" />
    <path d="M20,60 Q25,70 35,65 T50,70 T65,65 T80,70" strokeDasharray="3 2" opacity="0.8" />
    {/* Roll Shape */}
    <ellipse cx="20" cy="50" rx="10" ry="15" strokeWidth="3" />
    <path d="M20,35 L80,35" strokeWidth="2" />
    <path d="M20,65 L80,65" strokeWidth="2" />
    <ellipse cx="80" cy="50" rx="10" ry="15" strokeWidth="3" />
    {/* Filling */}
    <circle cx="80" cy="50" r="4" fill="currentColor" opacity="0.5" />
    {/* Sauce Drizzle */}
    <path d="M30,30 Q40,40 50,30 T70,30" strokeWidth="1.5" opacity="0.6" />
  </svg>
);

const VolcanoRollIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 90" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {/* Base Rolls */}
    <ellipse cx="30" cy="70" rx="12" ry="8" strokeWidth="2" />
    <ellipse cx="50" cy="75" rx="12" ry="8" strokeWidth="2" />
    <ellipse cx="70" cy="70" rx="12" ry="8" strokeWidth="2" />
    {/* Topping Pile */}
    <path d="M35,65 Q50,40 65,65" fill="currentColor" fillOpacity="0.1" />
    <path d="M40,55 Q50,30 60,55" strokeWidth="1" />
    <path d="M45,50 L55,45 L50,60" /> {/* Crab flakes */}
    {/* Explosion/Spicy */}
    <path d="M50,30 L50,20 M40,35 L35,25 M60,35 L65,25" opacity="0.6" />
  </svg>
);

const RamenBowlIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Bowl */}
    <path d="M15,40 Q50,85 85,40" strokeWidth="3" />
    <path d="M15,40 L85,40" strokeWidth="1" />
    <path d="M30,75 L70,75" strokeWidth="2" />
    {/* Steam */}
    <path d="M35,25 Q40,10 35,5" strokeOpacity="0.6" />
    <path d="M50,25 Q55,10 50,2" strokeOpacity="0.6" />
    <path d="M65,25 Q70,10 65,5" strokeOpacity="0.6" />
    {/* Ingredients */}
    <circle cx="65" cy="40" r="6" fill="currentColor" stroke="none" opacity="0.6" /> {/* Egg */}
    <path d="M25,35 Q35,20 45,35" /> {/* Noodles */}
    <path d="M45,35 Q55,20 65,35" />
    <path d="M30,15 L50,35" strokeWidth="3" /> {/* Chopsticks */}
  </svg>
);

const GyozaIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {/* Dumpling Shape */}
    <path d="M10,40 Q50,60 90,40" strokeWidth="2" />
    <path d="M10,40 Q25,10 50,10 Q75,10 90,40" />
    {/* Pleats */}
    <path d="M25,42 Q30,25 35,43" />
    <path d="M40,44 Q45,25 50,44" />
    <path d="M55,43 Q60,25 65,42" />
    <path d="M70,41 Q75,25 80,41" />
  </svg>
);

const PokeBowlIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M20,45 Q50,80 80,45" strokeWidth="3" />
    <ellipse cx="50" cy="45" rx="30" ry="10" />
    {/* Cubes */}
    <rect x="40" y="38" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.3" />
    <rect x="52" y="40" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.3" />
    <rect x="45" y="48" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.3" />
    {/* Leaves */}
    <path d="M30,40 Q25,30 35,35" />
    <path d="M70,40 Q75,30 65,35" />
  </svg>
);

const SushiPlatterIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="10" y="40" width="100" height="10" rx="2" fill="currentColor" fillOpacity="0.1" />
    {/* Nigiri 1 */}
    <path d="M20,40 Q25,25 40,25 Q55,25 60,40" fill="currentColor" fillOpacity="0.2" />
    {/* Nigiri 2 */}
    <path d="M65,40 Q70,25 85,25 Q100,25 105,40" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

const InkBrushStroke = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 60" className={className} preserveAspectRatio="none">
    <path d="M10,30 Q50,5 150,25 T300,20 T390,35" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="35" 
          strokeLinecap="round" 
          opacity="0.15" />
    <path d="M20,35 Q60,15 160,30 T310,25 T380,40" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="15" 
          strokeLinecap="round" 
          opacity="0.3" />
  </svg>
);

const BambooDecoration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 200" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M25,190 L25,10" />
    <path d="M15,160 Q25,155 35,160" />
    <path d="M15,120 Q25,115 35,120" />
    <path d="M15,80 Q25,75 35,80" />
    <path d="M15,40 Q25,35 35,40" />
    <path d="M25,140 Q40,130 45,110" strokeWidth="1" /> {/* Leaf */}
    <path d="M25,90 Q10,80 5,60" strokeWidth="1" /> {/* Leaf */}
  </svg>
);

// --- Data Constants ---

const MENU_HIGHLIGHTS: MenuItem[] = [
  {
    category: "Signature Rolls",
    name: "Dragon Eyes",
    jpName: "ドラゴンアイ",
    price: "€14.00",
    description: "Onze signatuur gefrituurde roll. Zalm, krab, avocado, tamago & pikante mayo.",
    isSpicy: true,
    image: "/images/sushi-roll-5.png"
  },
  {
    category: "Signature Rolls",
    name: "Volcano Roll",
    jpName: "火山ロール",
    price: "€15.00",
    description: "Een explosie van smaak met tempura krab en een topping van kanikama salade.",
    isSpicy: false,
    image: "/images/sushi-roll-2.png"
  },
  {
    category: "Authentieke Ramen",
    name: "Tori Paitan Ramen",
    jpName: "鶏白湯",
    price: "€22.00",
    description: "Rijke, romige kippenbouillon met lookolie, zacht gegaard ei, nori & paksoi.",
    isSpicy: false,
    image: "/images/ramen.png"
  },
  {
    category: "Warm & Krokant",
    name: "Tempura Ebi",
    jpName: "天ぷら海老",
    price: "€12.00",
    description: "Krokante tempura garnalen, licht en luchtig gefrituurd met huisgemaakte saus.",
    isSpicy: false,
    image: "/images/tempura.png"
  },
  {
    category: "Sharing Experience",
    name: "Tanoshi Special",
    jpName: "楽しいスペシャル",
    price: "€75.00",
    description: "De ultieme ervaring. 45 stuks selectie van de chef, inclusief special rolls en sashimi.",
    isSpicy: false,
    image: "/images/sashimi.png"
  },
  {
    category: "Verse Poké",
    name: "Salmon Poké",
    jpName: "サーモンポケ",
    price: "€22.00",
    description: "Sushirijst met verse zalm, mango, edamame, avocado en Japanse sesam.",
    isSpicy: false,
    image: "/images/poke.png"
  }
];

const REVIEWS: Review[] = [
  {
    name: "Sarah D.",
    rating: 5,
    text: "De beste sushi in Brugge, zonder twijfel. Een verborgen parel met zo'n intieme, Japanse sfeer. De Dragon Eyes zijn een absolute must!",
    source: "Tripadvisor"
  },
  {
    name: "Michiel V.",
    rating: 5,
    text: "Kleinschalig, authentiek en super vriendelijk. Je voelt dat er met liefde gekookt wordt. Echt een aanrader voor koppels.",
    source: "Google"
  },
  {
    name: "Emma & Tom",
    rating: 5,
    text: "Perfecte plek voor een date night. De ramen soep bracht ons direct terug naar Tokyo. Wij komen zeker terug!",
    source: "Tripadvisor"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Over Ons', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Sfeer', href: '#experience' },
    { name: 'Reserveer', href: '#reserve', primary: true },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-tanoshi-dark/95 backdrop-blur-md py-3 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="group flex items-center gap-4">
          <img 
            src="/images/logo.png" 
            alt="Tanoshi Sushi Logo" 
            className={`transition-all duration-300 ${isScrolled ? 'h-10 w-10' : 'h-14 w-14'}`}
          />
          <div className="flex flex-col items-start">
            <span className="font-serif text-xl md:text-2xl tracking-[0.2em] text-white font-semibold flex items-center gap-2">
               TANOSHI<span className="text-tanoshi-red">SUSHI</span>
            </span>
            <span className="text-stone-400 font-jp text-xs tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
              楽しい寿司 • ブルージュ
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-all duration-300 relative group font-sans ${link.primary ? 'px-8 py-2.5 border border-tanoshi-gold text-tanoshi-gold hover:bg-tanoshi-gold hover:text-black' : 'text-stone-300 hover:text-white'}`}
            >
              {link.name}
              {!link.primary && (
                <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-tanoshi-red transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              )}
            </a>
          ))}
          <a href="#order" className="flex items-center gap-2 text-sm tracking-widest uppercase text-tanoshi-red hover:text-white transition-colors border-l border-white/10 pl-6">
            <ShoppingBag size={16} /> Bestel
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-tanoshi-gold" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-tanoshi-charcoal border-b border-tanoshi-gold/20 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-seigaiha opacity-10 pointer-events-none"></div>
            <div className="flex flex-col p-8 space-y-6 relative z-10 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-xl font-serif ${link.primary ? 'text-tanoshi-gold' : 'text-stone-300'}`}
                >
                  {link.name}
                </a>
              ))}
              <a href="#order" onClick={() => setIsOpen(false)} className="text-xl font-serif text-tanoshi-red pt-4 border-t border-white/10">
                Online Bestellen
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0 bg-tanoshi-dark">
        <img 
          src="/images/sushi-roll-4.png" 
          alt="Tanoshi Sushi Sfeer" 
          className="w-full h-full object-cover opacity-30 scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tanoshi-dark via-tanoshi-dark/70 to-black/40" />
        <div className="absolute inset-0 bg-paper mix-blend-overlay opacity-30"></div>
      </div>

      {/* Decorative Japanese Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Vertical Text Left */}
        <div className="absolute left-10 top-1/4 hidden lg:flex flex-col gap-8 opacity-10 writing-vertical text-5xl text-white font-jp font-bold border-l border-white/20 pl-4 py-8">
           <span>伝統的な味</span>
           <span>心からのおもてなし</span>
        </div>
        
        {/* Floating Petals */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-tanoshi-red/30 drop-shadow-lg"
            initial={{ y: -100, x: Math.random() * 100 + "%", opacity: 0, rotate: 0 }}
            animate={{ 
              y: "120vh", 
              x: `calc(${Math.random() * 100}% + ${Math.random() * 400 - 200}px)`, 
              opacity: [0, 0.8, 0], 
              rotate: 360 
            }}
            transition={{ 
              duration: 10 + Math.random() * 20, 
              repeat: Infinity, 
              delay: Math.random() * 15, 
              ease: "linear" 
            }}
          >
            <SakuraPetal className={`w-${Math.floor(Math.random() * 4) + 4} h-${Math.floor(Math.random() * 4) + 4}`} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="mb-6 flex justify-center">
             <div className="relative">
                <img 
                  src="/images/logo.png" 
                  alt="Tanoshi Sushi Logo" 
                  className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl"
                />
                <div className="absolute inset-0 border border-tanoshi-gold/20 rounded-full scale-125 animate-pulse"></div>
             </div>
          </div>

          <h2 className="text-tanoshi-gold tracking-[0.4em] uppercase text-sm md:text-base mb-6 font-semibold">
            Sinds 2020 • Hartje Brugge
          </h2>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-tanoshi-cream mb-8 leading-none relative inline-block">
            <span className="relative z-10">Tanoshi Sushi</span> <br/>
            <span className="text-3xl md:text-5xl lg:text-6xl text-stone-300 font-light block mt-4">Authentiek Japans</span>
            
            {/* Japanese Text Decor */}
            <span className="absolute -right-12 -top-12 font-jp text-tanoshi-red opacity-20 text-9xl -z-10 writing-vertical hidden md:block">寿司</span>

            {/* Ink Stroke Background */}
            <InkBrushStroke className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[110%] text-tanoshi-red/20 -z-0 h-28" />
          </h1>

          <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Ontdek de verfijnde smaken van verse sushi en warme ramen in een intieme setting. 
            Een verborgen parel waar traditie en gezelligheid samenkomen.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a 
              href="#reserve" 
              className="group relative px-10 py-4 bg-tanoshi-red overflow-hidden text-white font-serif tracking-widest transition-shadow shadow-lg hover:shadow-tanoshi-red/30 w-full md:w-auto"
            >
              <span className="relative z-10 group-hover:text-white transition-colors">Reserveer Nu</span>
              <div className="absolute inset-0 bg-red-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
            </a>
            <a 
              href="#order" 
              className="group px-10 py-4 border border-white/20 text-white font-serif tracking-widest hover:bg-white hover:text-black transition-all w-full md:w-auto backdrop-blur-sm"
            >
              Bestel Online
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-tanoshi-gold/50"
      >
        <span className="text-[10px] uppercase tracking-widest mb-2 block text-center">Ontdek</span>
        <ChevronRight className="rotate-90 mx-auto" />
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-tanoshi-dark relative overflow-hidden">
      {/* Japanese Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-seigaiha opacity-50 pointer-events-none fade-l-mask"></div>
      <div className="absolute left-10 top-20 hidden lg:block opacity-5 pointer-events-none">
        <BambooDecoration className="h-[500px] text-stone-600" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="h-[600px] w-full relative z-10 rounded-sm overflow-hidden shadow-2xl bg-stone-900">
            <img 
              src="/images/sushi-roll-6.png" 
              alt="Tanoshi Sushi Platter" 
              className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
               <span className="font-jp text-3xl mb-2 block text-tanoshi-gold">品質と情熱</span>
               <p className="text-sm font-serif tracking-widest uppercase">Toewijding aan Kwaliteit</p>
            </div>
          </div>
          {/* Decorative frame behind */}
          <div className="absolute -top-4 -left-4 w-full h-full border border-tanoshi-gold/20 -z-0"></div>
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-tanoshi-red/20 -z-0"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3">
             <div className="h-px w-12 bg-tanoshi-red"></div>
             <span className="text-tanoshi-gold uppercase tracking-[0.2em] text-xs font-bold">Onze Filosofie</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-serif text-tanoshi-cream leading-tight">
            Tanoshi betekent <br/>
            <span className="relative inline-block text-tanoshi-red font-jp text-6xl mt-2 pb-4">
              楽しい
              <InkBrushStroke className="absolute bottom-0 left-0 w-full h-6 text-tanoshi-gold opacity-30" />
            </span>
          </h2>
          
          <div className="space-y-6 text-stone-400 text-lg font-light leading-relaxed">
            <p>
              Opgericht in 2020 met een simpele missie: de authentieke Japanse eetcultuur naar het historische Brugge brengen. 
              <span className="text-white font-normal"> "Tanoshi"</span> betekent <span className="italic">plezier</span> en <span className="italic">genieten</span>.
            </p>
            <p>
              Wij zijn geen snelle keten, maar een intiem restaurant waar tijd en aandacht centraal staan. Van de temperatuur van onze rijst tot de snit van de sashimi; alles wordt met de hand bereid door ons gepassioneerde team.
            </p>
            <p>
              Tanoshi Sushi is die "verborgen plek" waar je naartoe gaat voor écht eten, warme gesprekken en een sfeer die je even doet vergeten dat je in Europa bent.
            </p>
          </div>

          <div className="pt-6 border-l-2 border-tanoshi-red pl-6 mt-8">
            <span className="font-serif text-xl text-white block mb-2 italic">"Klein, gezellig en compromisloos lekker."</span>
            <span className="text-tanoshi-gold font-sans text-xs tracking-widest uppercase">- Het Tanoshi Team</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-tanoshi-charcoal relative">
      <div className="absolute inset-0 bg-paper opacity-5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 relative"
        >
          <div className="text-tanoshi-red mb-4 mx-auto w-max">
             <UtensilsCrossed size={24} />
          </div>
          <h2 className="relative inline-block text-4xl md:text-6xl font-serif text-tanoshi-cream mb-6">
            Menu Hoogtepunten
            <span className="absolute -top-12 -right-12 font-jp text-7xl text-white/5 pointer-events-none">お品書き</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto text-lg">
            Een selectie van onze meest geliefde gerechten. <br/>Bereid met verse ingrediënten en Japanse precisie.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_HIGHLIGHTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-tanoshi-dark/50 backdrop-blur-sm border border-white/5 p-8 hover:border-tanoshi-red/30 transition-all group relative overflow-hidden rounded-sm hover:-translate-y-1 duration-300"
            >
              {/* Background Glow */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-tanoshi-red/5 rounded-full blur-3xl group-hover:bg-tanoshi-red/10 transition-colors"></div>

              {/* Japanese Name Background */}
              <div className="absolute top-4 right-4 text-4xl font-jp font-bold text-white/5 pointer-events-none select-none writing-vertical">
                {item.jpName}
              </div>

              {/* Image and Price Header */}
              <div className="flex justify-between items-start mb-6">
                 {/* Real Photo */}
                 <div className="w-24 h-20 -ml-2 rounded-md overflow-hidden">
                   {item.image ? (
                     <img 
                       src={item.image} 
                       alt={item.name} 
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                     />
                   ) : item.Illustration ? (
                     <item.Illustration className="w-full h-full drop-shadow-md text-stone-300 group-hover:text-tanoshi-red transition-colors duration-500" />
                   ) : null}
                 </div>
                 <span className="text-tanoshi-gold font-serif text-xl border-b border-tanoshi-gold/30 pb-1">{item.price}</span>
              </div>

              {/* Content */}
              <div className="relative z-10 pt-2">
                <span className="text-tanoshi-red text-xs uppercase tracking-widest font-bold mb-2 block">{item.category}</span>
                <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-tanoshi-red transition-colors">
                  {item.name}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 min-h-[40px] border-l border-white/10 pl-3">
                  {item.description}
                </p>
                
                <div className="flex gap-2">
                  {item.isSpicy && (
                    <span className="flex items-center gap-1 text-[10px] uppercase border border-red-900/50 text-red-400/80 px-2 py-1 rounded tracking-wider">
                      Pikant
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span className="flex items-center gap-1 text-[10px] uppercase border border-green-900/50 text-green-400/80 px-2 py-1 rounded tracking-wider">
                      Vegi
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#/menu" className="inline-flex items-center gap-3 px-8 py-3 bg-transparent border border-tanoshi-gold text-tanoshi-gold hover:bg-tanoshi-gold hover:text-black transition-all uppercase tracking-widest text-xs font-bold">
            Bekijk Volledige Kaart <ChevronRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-tanoshi-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 relative">
          <div className="flex items-center gap-2 mb-6">
            <span className="font-jp text-tanoshi-red text-3xl font-bold">雰囲気</span>
            <span className="h-px w-10 bg-stone-700"></span>
            <span className="text-stone-400 uppercase text-xs tracking-widest">Onze Sfeer</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-serif text-white mb-8">
            Een rustpunt in de <br/>
            <span className="text-tanoshi-gold italic">Philipstockstraat</span>
          </h2>
          
          <div className="space-y-6 text-stone-400 text-lg leading-relaxed">
            <p>
              Tanoshi Sushi is bewust kleinschalig. Geen grote zalen, maar knusse hoekjes, zachte verlichting en een interieur geïnspireerd door de Japanse <span className="text-white italic">'Izakaya'</span> cultuur.
            </p>
            <p>
              Of je nu komt voor een intiem diner voor twee of een gezellige avond met vrienden, onze setting nodigt uit tot onthaasten. Gelegen op wandelafstand van de Markt, maar ver weg van de toeristische drukte.
            </p>
          </div>

          <div className="mt-10 p-8 bg-tanoshi-charcoal border border-tanoshi-gold/10 relative">
            <Quote className="absolute -top-4 -left-4 bg-tanoshi-dark text-tanoshi-gold p-1 border border-tanoshi-gold/20" size={40} />
            <p className="text-stone-300 italic font-serif">
              "De perfecte setting voor wie houdt van kwaliteit boven kwantiteit. Reserveer tijdig, onze plaatsen zijn beperkt."
            </p>
          </div>
        </div>
        
        <div className="md:col-span-7 grid grid-cols-2 gap-4 h-[600px] relative">
          {/* Decorative Pattern behind images */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-seigaiha opacity-30 z-0"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h-full bg-cover bg-center rounded-sm relative z-10 shadow-lg group overflow-hidden"
            style={{ backgroundImage: 'url(/images/voordeur.png)' }}
          >
             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
          </motion.div>
          
          <div className="flex flex-col gap-4 h-full z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-3/5 bg-cover bg-center rounded-sm shadow-lg group overflow-hidden"
              style={{ backgroundImage: 'url(/images/sashimi.png)' }}
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="h-2/5 bg-tanoshi-charcoal flex items-center justify-center border border-white/5 rounded-sm p-8 text-center relative overflow-hidden"
            >
              <ToriiGateIcon className="absolute opacity-5 w-40 h-40 -bottom-10 -right-10 text-white" />
              <div className="relative z-10">
                <UtensilsCrossed className="mx-auto text-tanoshi-red mb-4" size={28} />
                <p className="font-serif text-white text-xl">Authentiek & Warm</p>
                <p className="font-jp text-stone-500 mt-2 text-sm tracking-widest">本物の雰囲気</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-tanoshi-charcoal border-y border-white/5 relative overflow-hidden">
      {/* Background Japanese Calligraphy */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
         <span className="absolute top-10 right-10 text-[15rem] font-jp font-bold text-white leading-none">美味しい</span>
         <span className="absolute bottom-10 left-10 text-[10rem] font-jp font-bold text-white leading-none">寿司</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16">
          <div>
            <span className="text-tanoshi-red uppercase tracking-[0.2em] text-xs font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-tanoshi-red rounded-full"></span>
              Ervaringen
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mt-4">Geliefd door <br/>Locals & Bezoekers</h2>
          </div>
          <div className="flex items-center gap-4 mt-6 md:mt-0 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-tanoshi-gold/20">
            <div className="flex gap-1">
               {[...Array(5)].map((_, j) => (
                 <Star key={j} size={18} fill="#d4af37" className="text-tanoshi-gold" />
               ))}
            </div>
            <div className="flex flex-col">
              <span className="text-white font-serif text-lg leading-none">4.5/5</span>
              <span className="text-stone-500 text-[10px] uppercase tracking-wider">Google & Tripadvisor</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-tanoshi-dark p-8 md:p-10 border-t-2 border-tanoshi-dark hover:border-tanoshi-red transition-colors duration-300 relative shadow-xl"
            >
              <Quote className="text-tanoshi-gold/20 absolute top-6 right-6" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="#991b1b" className="text-tanoshi-red" />
                ))}
              </div>
              
              <p className="text-stone-300 italic mb-8 relative z-10 leading-relaxed text-lg">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center text-tanoshi-gold font-serif">
                   {review.name.charAt(0)}
                </div>
                <div>
                  <span className="text-white font-serif block text-sm">{review.name}</span>
                  <span className="text-stone-600 text-xs uppercase tracking-wider block">{review.source}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReservationSection = () => {
  return (
    <section id="reserve" className="py-24 bg-tanoshi-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-seigaiha opacity-20 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <CalendarCheck className="mx-auto text-tanoshi-gold mb-4" size={32} />
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Reserveer Uw Tafel</h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Door onze intieme setting zijn plaatsen beperkt. <br/>Wij raden aan tijdig te reserveren voor de volledige Tanoshi ervaring.
          </p>
        </div>

        <form className="bg-tanoshi-charcoal p-8 md:p-12 shadow-2xl border border-white/5 relative">
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-tanoshi-gold"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-tanoshi-gold"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-tanoshi-gold"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-tanoshi-gold"></div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Naam</label>
              <input type="text" className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white focus:border-tanoshi-red outline-none transition-colors placeholder-stone-700" placeholder="Uw volledige naam" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Telefoon</label>
              <input type="tel" className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white focus:border-tanoshi-red outline-none transition-colors placeholder-stone-700" placeholder="+32 4..." />
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
            <div className="space-y-2 col-span-2 md:col-span-1">
              <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Datum</label>
              <input type="date" className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white focus:border-tanoshi-red outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Tijd</label>
              <select className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white focus:border-tanoshi-red outline-none transition-colors appearance-none cursor-pointer">
                <option>17:30</option>
                <option>18:00</option>
                <option>18:30</option>
                <option>19:00</option>
                <option>19:30</option>
                <option>20:00</option>
                <option>20:30</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Personen</label>
              <select className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white focus:border-tanoshi-red outline-none transition-colors appearance-none cursor-pointer">
                <option>2 Personen</option>
                <option>3 Personen</option>
                <option>4 Personen</option>
                <option>5 Personen</option>
                <option>6 Personen</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 mb-10">
            <label className="text-xs uppercase tracking-widest text-tanoshi-gold/80">Notities</label>
            <textarea className="w-full bg-tanoshi-dark border-b border-stone-700 p-3 text-white h-24 focus:border-tanoshi-red outline-none transition-colors resize-none placeholder-stone-700" placeholder="Allergieën, speciale gelegenheid..."></textarea>
          </div>

          <button type="button" className="w-full bg-tanoshi-red text-white font-serif py-4 hover:bg-red-900 transition-colors uppercase tracking-[0.2em] flex items-center justify-center gap-4 group text-sm font-bold">
             Aanvraag Versturen
             <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </button>
          
          <div className="text-center mt-6">
            <p className="text-stone-500 text-sm">
              Direct contact? Bel <a href="tel:+3250000000" className="text-white hover:text-tanoshi-gold transition-colors">+32 50 00 00 00</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

const OrderingSection = () => {
  return (
    <section id="order" className="py-24 bg-gradient-to-br from-black to-tanoshi-charcoal relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute -left-20 top-20 opacity-10">
         <img src="/images/logo.png" className="w-[400px] h-[400px]" alt="" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="order-2 md:order-1 relative group">
          <div className="absolute inset-0 bg-tanoshi-red/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-1000"></div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="relative z-10"
          >
             {/* Mockup Phone */}
             <div className="border-8 border-stone-800 rounded-[3rem] overflow-hidden shadow-2xl mx-auto max-w-xs bg-tanoshi-dark">
                <img src="/images/sushi-roll-6.png" alt="Tanoshi Sushi Selection" className="w-full h-auto opacity-90" />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-white/20 rounded-full"></div>
             </div>
          </motion.div>
        </div>
        
        <div className="order-1 md:order-2 space-y-8">
          <div className="inline-flex items-center gap-3 text-tanoshi-red border-b border-tanoshi-red/30 pb-2">
            <Bike size={20} />
            <span className="text-xs uppercase tracking-[0.2em] font-bold">Afhaal & Bezorging</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
            Tanoshi Thuis <br/>
            <span className="text-stone-500 text-3xl md:text-4xl">Authentiek genieten op de bank</span>
          </h2>
          
          <p className="text-stone-400 text-lg">
            Geen zin om de deur uit te gaan? Via onze eigen app bestel je eenvoudig jouw favoriete sushi en warme gerechten. 
            Volg je bestelling live van onze keuken tot aan jouw voordeur.
          </p>
          
          <ul className="space-y-4 text-stone-300 pt-4">
            <li className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-tanoshi-gold/10 flex items-center justify-center text-tanoshi-gold font-bold text-sm">1</span>
              Exclusieve deals in de app
            </li>
            <li className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-tanoshi-gold/10 flex items-center justify-center text-tanoshi-gold font-bold text-sm">2</span>
              Spaar punten voor gratis sushi
            </li>
            <li className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-tanoshi-gold/10 flex items-center justify-center text-tanoshi-gold font-bold text-sm">3</span>
              Ook beschikbaar via Deliveroo
            </li>
          </ul>

          <div className="flex flex-wrap gap-4 pt-8">
            <button className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-lg hover:bg-stone-200 transition-colors shadow-lg shadow-white/5">
               <div className="bg-black text-white p-1 rounded-sm"><ShoppingBag size={16} /></div>
               <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-stone-500">Download in de</div>
                <div className="text-base font-bold leading-none font-sans">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-stone-900 border border-stone-700 text-white px-6 py-3 rounded-lg hover:bg-stone-800 transition-colors">
               <div className="bg-white text-black p-1 rounded-sm"><ShoppingBag size={16} /></div>
               <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-stone-400">Ontdek het op</div>
                <div className="text-base font-bold leading-none font-sans">Google Play</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const InstagramSection = () => {
  const images = [
    "/images/sushi-roll-1.png",
    "/images/sushi-roll-2.png",
    "/images/sushi-roll-3.png",
    "/images/sashimi.png",
    "/images/ramen.png",
    "/images/poke.png",
  ];

  return (
    <section className="py-20 bg-tanoshi-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-stone-500 uppercase tracking-widest text-sm flex items-center gap-2">
              <Instagram size={16} /> Social Media
            </span>
            <h2 className="text-3xl font-serif text-white mt-2">@tanoshi___sushi</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-tanoshi-red hover:text-white transition-colors uppercase text-xs font-bold tracking-widest border border-tanoshi-red px-4 py-2 rounded-sm hover:bg-tanoshi-red">
            Volg Ons
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1">
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="aspect-square relative group overflow-hidden bg-stone-900"
            >
              <img src={src} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-tanoshi-red/80 opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="text-white drop-shadow-md" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="md:hidden text-center mt-8">
           <a href="#" className="inline-block text-tanoshi-red border-b border-tanoshi-red pb-1 uppercase text-xs tracking-widest">
             Volg ons op Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-stone-800 relative overflow-hidden">
      {/* Subtle Minimalist Sushi Pattern Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none grid grid-cols-8 md:grid-cols-12 gap-8 p-4">
         {[...Array(48)].map((_, i) => {
            // Randomly select one of the minimalist icons
            const Icon = [DragonEyesIllustration, GyozaIllustration, SakuraPetal][i % 3];
            return (
              <div key={i} className="flex justify-center items-center transform rotate-12 scale-50">
                <Icon className="w-10 h-10" />
              </div>
            );
         })}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20 relative z-10">
        <div className="space-y-6">
          <a href="#" className="flex items-center gap-4">
            <img 
              src="/images/logo.png" 
              alt="Tanoshi Sushi Logo" 
              className="w-16 h-16"
            />
            <div className="flex flex-col">
              <span className="font-serif text-2xl text-white tracking-wider">TANOSHI SUSHI</span>
              <span className="text-xs font-jp text-stone-600 tracking-normal mt-1 opacity-50">本格的な寿司</span>
            </div>
          </a>
          <p className="text-stone-500 leading-relaxed text-sm">
            Authentieke Japanse gastronomie in het hart van Brugge. 
            Wij brengen passie, vakmanschap en de echte smaken van Japan naar uw tafel.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-white hover:border-tanoshi-red hover:bg-tanoshi-red transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-white hover:border-tanoshi-red hover:bg-tanoshi-red transition-all"><Facebook size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif mb-6 tracking-widest text-sm uppercase">Navigatie</h4>
          <ul className="space-y-3 text-stone-400 text-sm">
            <li><a href="#/menu" className="hover:text-tanoshi-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-stone-600 rounded-full"></span> Volledige Menu Kaart</a></li>
            <li><a href="#about" className="hover:text-tanoshi-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-stone-600 rounded-full"></span> Ons Verhaal</a></li>
            <li><a href="#reserve" className="hover:text-tanoshi-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-stone-600 rounded-full"></span> Tafel Reserveren</a></li>
            <li><a href="#order" className="hover:text-tanoshi-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-stone-600 rounded-full"></span> Bestel App</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif mb-6 tracking-widest text-sm uppercase">Locatie</h4>
          <div className="space-y-4 text-stone-400 text-sm">
            <div className="flex items-start gap-3 group">
              <MapPin size={16} className="mt-1 text-tanoshi-red group-hover:text-white transition-colors" />
              <p>Philipstockstraat 27,<br/>8000 Brugge, België</p>
            </div>
            <div className="flex items-start gap-3 group">
              <Phone size={16} className="mt-1 text-tanoshi-red group-hover:text-white transition-colors" />
              <p>+32 50 12 34 56</p>
            </div>
            <div className="flex items-start gap-3 group">
              <div className="w-4 mt-1 flex justify-center"><span className="text-tanoshi-red font-bold">@</span></div>
              <p className="group-hover:text-white transition-colors">info@tanoshisushi.be</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif mb-6 tracking-widest text-sm uppercase">Openingstijden</h4>
          <ul className="space-y-3 text-stone-400 text-sm">
            <li className="flex justify-between border-b border-stone-900 pb-2">
              <span>Ma - Do</span>
              <span>11:30 - 22:00</span>
            </li>
            <li className="flex justify-between border-b border-stone-900 pb-2 text-white">
              <span>Vr - Za</span>
              <span>11:30 - 22:30</span>
            </li>
            <li className="flex justify-between border-b border-stone-900 pb-2">
              <span>Zondag</span>
              <span>11:30 - 22:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-900 pt-8 text-center md:text-left max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-stone-600 text-xs uppercase tracking-wider">
        <p>&copy; {new Date().getFullYear()} Tanoshi Sushi Brugge. Alle rechten voorbehouden.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Voorwaarden</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-tanoshi-dark min-h-screen text-stone-100 font-sans selection:bg-tanoshi-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <ExperienceSection />
        <ReviewsSection />
        <ReservationSection />
        <OrderingSection />
        <InstagramSection />
      </main>
      <Footer />
    </div>
  );
}