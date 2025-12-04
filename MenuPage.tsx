import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UtensilsCrossed, 
  Flame,
  Leaf,
  Fish,
  ChefHat,
  Soup,
  ArrowLeft,
  Search,
  X,
  Sparkles,
  ChevronDown
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  price: string;
  description?: string;
  pieces?: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  nameJp: string;
  icon: React.ReactNode;
  subcategories?: { name: string; items: MenuItem[] }[];
  items?: MenuItem[];
}

// --- Menu Data ---
const MENU_DATA: MenuCategory[] = [
  {
    id: 'appetizers',
    name: 'Appetizers',
    nameJp: '前菜',
    icon: <ChefHat size={20} />,
    subcategories: [
      {
        name: 'Warm',
        items: [
          { name: 'Dim sum mix', pieces: '6p', price: '€10', description: 'Vegetarian, chicken, scampi' },
          { name: 'Dim sum Vegi', pieces: '6p', price: '€9.50', isVegetarian: true },
          { name: 'Dim sum chicken', pieces: '6p', price: '€9.50' },
          { name: 'Dim sum scampi', pieces: '6p', price: '€10' },
          { name: 'Gyoza vegi', pieces: '6p', price: '€9.50', description: 'Fried snack with vegetables', isVegetarian: true },
          { name: 'Gyoza chicken', pieces: '6p', price: '€10', description: 'Fried snack with chicken' },
          { name: 'Ebi tempura', pieces: '5p', price: '€10', description: 'Fried scampi' },
          { name: 'Sea tempura', pieces: '8p', price: '€12', description: 'Fried combo of sea fruits' },
          { name: 'Karage', pieces: '6p', price: '€10', description: 'Fried chicken with sauce' },
          { name: 'Edamame', price: '€7.50', description: 'Japanese soja beans', isVegetarian: true },
          { name: 'Yashai tempura', pieces: '8p', price: '€10', description: 'Fried vegetables', isVegetarian: true },
          { name: 'Tempura mix', pieces: '12p', price: '€15', description: 'Fried combo' },
          { name: 'Miso soep', price: '€7', description: 'Soup of soja beans', isVegetarian: true },
          { name: 'Loempia chicken', pieces: '2p', price: '€6' },
          { name: 'Loempia vegi', pieces: '2p', price: '€6', isVegetarian: true },
        ]
      },
      {
        name: 'Cold',
        items: [
          { name: 'Surimi Salad', price: '€9.50', description: 'Crab, tempura massago, cucumber, scampi, mayonnaise' },
          { name: 'Maguro Butshu', price: '€15', description: 'Marinated tuna with coriander and garlic' },
          { name: 'Sake Butshu', price: '€14', description: 'Marinated salmon with coriander and garlic' },
          { name: 'Wakame', price: '€9', description: 'Seaweed salad with cucumber', isVegetarian: true },
          { name: 'Tanoshi salad', price: '€16', description: 'Marinated salmon, tuna, avocado and mango' },
          { name: 'Salmon tartare', price: '€15', description: 'Salmon, avocado, Japanese mayonnaise and salmon eggs' },
          { name: 'Tuna tartare', price: '€16', description: 'Tuna, apple, cucumber and cream cheese' },
        ]
      }
    ]
  },
  {
    id: 'noodles',
    name: 'Japanese Noodles',
    nameJp: '麺類',
    icon: <Soup size={20} />,
    items: [
      { name: 'Vegetarian', price: '€20', description: 'Noodles, broccoli, carrot, cabbage, paprika', isVegetarian: true },
      { name: 'Chicken', price: '€21', description: 'Noodles, chicken, carrot, cabbage, broccoli, paprika' },
      { name: 'Scampi', price: '€22', description: 'Noodles, scampi, broccoli, carrot, cabbage, paprika' },
    ]
  },
  {
    id: 'cuisine',
    name: 'Japanese Cuisine',
    nameJp: '日本料理',
    icon: <ChefHat size={20} />,
    items: [
      { name: 'Chicken teriyaki', price: '€23', description: 'Grilled chicken, rice and vegetables' },
      { name: 'Yaki ebi', pieces: '10p', price: '€26', description: 'Grilled scampi with salad' },
      { name: 'Sake passon', price: '€28', description: 'Grilled salmon, rice and vegetables' },
    ]
  },
  {
    id: 'crunch',
    name: 'Crunch',
    nameJp: 'クランチ',
    icon: <Sparkles size={20} />,
    items: [
      { name: 'Salmon crunch', pieces: '8p', price: '€12.50' },
      { name: 'Tuna crunch', pieces: '8p', price: '€13' },
      { name: 'Scampi crunch', pieces: '8p', price: '€13' },
      { name: 'Chicken crunch', pieces: '8p', price: '€12.50' },
      { name: 'Crab crunch', pieces: '8p', price: '€12' },
      { name: 'Vegetarian crunch', pieces: '8p', price: '€12', isVegetarian: true },
    ]
  },
  {
    id: 'nigiri',
    name: 'Nigiri',
    nameJp: '握り',
    icon: <Fish size={20} />,
    items: [
      { name: 'Salmon', pieces: '2p', price: '€6' },
      { name: 'Salmon eggs', pieces: '2p', price: '€7' },
      { name: 'Tuna', pieces: '2p', price: '€7' },
      { name: 'Scampi', pieces: '2p', price: '€5' },
      { name: 'Eel', pieces: '2p', price: '€6' },
      { name: 'Squid', pieces: '2p', price: '€5' },
      { name: 'Crab stick', pieces: '2p', price: '€5' },
      { name: 'Japanese omelette', pieces: '2p', price: '€5', isVegetarian: true },
    ]
  },
  {
    id: 'hosomaki',
    name: 'Hoso Maki',
    nameJp: '細巻き',
    icon: <UtensilsCrossed size={20} />,
    items: [
      { name: 'Avocado', pieces: '8p', price: '€7', isVegetarian: true },
      { name: 'Cucumber', pieces: '8p', price: '€7', isVegetarian: true },
      { name: 'Japanese omelette', pieces: '8p', price: '€7', isVegetarian: true },
      { name: 'Marinated radish', pieces: '8p', price: '€7', isVegetarian: true },
      { name: 'Salmon', pieces: '8p', price: '€8.50' },
      { name: 'Scampi', pieces: '8p', price: '€9' },
      { name: 'Tuna', pieces: '8p', price: '€9' },
      { name: 'Mango', pieces: '8p', price: '€7', isVegetarian: true },
    ]
  },
  {
    id: 'sashimi',
    name: 'Sashimi',
    nameJp: '刺身',
    icon: <Fish size={20} />,
    items: [
      { name: 'Salmon', pieces: '4p', price: '€9.50' },
      { name: 'Tuna', pieces: '4p', price: '€9' },
      { name: 'Scampi', pieces: '4p', price: '€7' },
      { name: 'Eel unagi', pieces: '4p', price: '€8' },
      { name: 'Japanese omelette', pieces: '4p', price: '€7', isVegetarian: true },
    ]
  },
  {
    id: 'futomaki',
    name: 'Futo Maki',
    nameJp: '太巻き',
    icon: <UtensilsCrossed size={20} />,
    items: [
      { name: 'Salmon', price: '€11', description: 'Salmon, tempura, avocado, spicy mayo', isSpicy: true },
      { name: 'Tuna', price: '€11.50', description: 'Tuna, tempura, avocado, spicy mayo', isSpicy: true },
      { name: 'Vegetarian', price: '€10.50', description: 'Vegetables, tempura, avocado, spicy mayo', isVegetarian: true, isSpicy: true },
      { name: 'Sumomaki', price: '€11', description: 'Crab, scampi, cucumber, salad, avocado, tamago, marinated radish' },
      { name: 'California', price: '€11', description: 'Crab, salmon, tuna, Japanese omelette, cucumber, avocado' },
      { name: 'Cali Special', pieces: '6p', price: '€12', description: 'Crab, salmon, tuna, Japanese omelette, cucumber and avocado' },
      { name: 'New York', pieces: '6p', price: '€11', description: 'Crab tempura, cucumber and marinated mayonnaise' },
      { name: 'Tempura kip', pieces: '6p', price: '€11', description: 'Tempura chicken with cucumber and marinated mayonnaise' },
      { name: 'Tempura Scampi', pieces: '6p', price: '€11.50', description: 'Tempura scampi with cucumber and marinated mayonnaise' },
      { name: 'Vegan', pieces: '6p', price: '€11', description: 'Cucumber, mango, salad and avocado', isVegetarian: true },
    ]
  },
  {
    id: 'special-rolls',
    name: 'Special Rolls',
    nameJp: 'スペシャルロール',
    icon: <Sparkles size={20} />,
    items: [
      { name: 'Volcano roll', price: '€15', description: 'Kani kama salad filling, tuna topping' },
      { name: 'Dynamic', price: '€14', description: 'Eel, tempura, cucumber, avocado with tobiko and massago topping' },
      { name: 'Empress roll', price: '€15', description: 'Spicy tempura, scampi, eel, avocado with tobiko topping', isSpicy: true },
      { name: 'Rainbow', price: '€14', description: 'Avocado, tuna, salmon, sea bass, California filling' },
      { name: 'Atlantic', price: '€15', description: 'Spicy salmon with avocado and salmon topping', isSpicy: true },
      { name: 'Cheesy salmon', price: '€15', description: 'Cheese filling, salmon, avocado and salmon topping' },
      { name: 'Dragon', price: '€15', description: 'Salmon roll, sea bass, tuna, spicy tuna filling', isSpicy: true },
      { name: 'Green dragon', price: '€15', description: 'Filling of spicy tuna with avocado topping', isSpicy: true },
      { name: 'Tanoshi roll', price: '€16', description: 'Spicy tuna with salmon and salmon egg topping', isSpicy: true },
      { name: 'Vegan vacation', price: '€15', description: 'Avocado, cucumber and mango topping', isVegetarian: true },
      { name: 'V for green', price: '€14', description: 'Avocado, sweet potato and avocado topping', isVegetarian: true },
      { name: 'Strawberry Twist', price: '€14', description: 'Cheese filling, avocado and strawberry topping' },
    ]
  },
  {
    id: 'temaki',
    name: 'Temaki',
    nameJp: '手巻き',
    icon: <UtensilsCrossed size={20} />,
    items: [
      { name: 'Kami salmon', price: '€9', description: 'Salmon, tempura, avocado, spicy mayo', isSpicy: true },
      { name: 'Kami tuna', price: '€10', description: 'Tuna, tempura, avocado, spicy mayo', isSpicy: true },
      { name: 'Vegetarian kami', price: '€8', description: 'Vegetables, tempura, avocado and spicy mayo', isVegetarian: true, isSpicy: true },
      { name: 'Tempura maki', price: '€10', description: 'Tempura scampi, cucumber and spicy mayo', isSpicy: true },
      { name: 'Tempura chicken', price: '€9', description: 'Tempura chicken, cucumber and spicy mayo', isSpicy: true },
    ]
  },
  {
    id: 'rolls-inout',
    name: 'Rolls In/Out',
    nameJp: 'インアウトロール',
    icon: <UtensilsCrossed size={20} />,
    items: [
      { name: 'Salmon and avocado', pieces: '8p', price: '€10.50', description: 'Salmon and avocado' },
      { name: 'Tuna and avocado', pieces: '8p', price: '€11.50', description: 'Tuna and avocado' },
      { name: 'Crab and avocado', pieces: '8p', price: '€10', description: 'Crab and avocado' },
      { name: 'Marinated salmon', pieces: '8p', price: '€11', description: 'Marinated salmon' },
      { name: 'Marinated tuna', pieces: '8p', price: '€11', description: 'Marinated tuna' },
      { name: 'Spicy scampi', pieces: '8p', price: '€11', description: 'Spicy scampi', isSpicy: true },
      { name: 'Vegetarian mix', pieces: '8p', price: '€10', description: 'Radishes, cucumber and avocado', isVegetarian: true },
      { name: 'Vegano', pieces: '8p', price: '€10', description: 'Mango, cucumber and avocado', isVegetarian: true },
      { name: 'Earth', pieces: '8p', price: '€10', description: 'Sweet potato, radishes and cucumber', isVegetarian: true },
    ]
  },
  {
    id: 'rolls-fried',
    name: 'Fried Rolls',
    nameJp: '揚げロール',
    icon: <Flame size={20} />,
    items: [
      { name: 'Chef special', pieces: '10p', price: '€15', description: 'Tuna, avocado and marinated mayonnaise' },
      { name: 'Dragon eyes', pieces: '8p', price: '€14', description: 'Salmon, crab, avocado, omelette, tempura and marinated mayonnaise', isSpicy: true },
      { name: 'Spicy zalm', pieces: '8p', price: '€15', description: 'Salmon, mango and marinated mayonnaise', isSpicy: true },
      { name: 'Sydney', pieces: '8p', price: '€14', description: 'Tuna, avocado, tempura and marinated mayonnaise' },
      { name: 'Sakura', price: '€15', description: 'Salmon, avocado, marinated mayo' },
      { name: 'Vegg Dragon eye', pieces: '8p', price: '€14', description: 'Avocado, mango and marinated mayonnaise', isVegetarian: true },
      { name: 'Dragon Scampi', pieces: '8p', price: '€14', description: 'Tempura scampi, cucumber and marinated mayonnaise' },
    ]
  },
  {
    id: 'sushi-combo',
    name: 'Sushi Combo',
    nameJp: 'コンボ',
    icon: <ChefHat size={20} />,
    subcategories: [
      {
        name: 'Tanoshi Combo',
        items: [
          { name: '1 person', pieces: '24 pieces', price: '€30', description: 'Combination of nigiri\'s, hoso maki\'s, rainbow rolls, sashimi\'s and fried rolls' },
          { name: '2 persons', pieces: '50 pieces', price: '€65', description: 'Combination of nigiri\'s, hoso maki\'s, rainbow rolls, sashimi\'s and fried rolls' },
          { name: '3 persons', pieces: '75 pieces', price: '€95', description: 'Combination of nigiri\'s, hoso maki\'s, rainbow rolls, sashimi\'s and fried rolls' },
          { name: '4 persons', pieces: '100 pieces', price: '€125', description: 'Combination of nigiri\'s, hoso maki\'s, rainbow rolls, sashimi\'s and fried rolls' },
        ]
      },
      {
        name: 'Vegi Combo',
        items: [
          { name: 'Kids combo', pieces: '16 pieces', price: '€20', isVegetarian: true },
          { name: '1 person', pieces: '26 pieces', price: '€30', isVegetarian: true },
          { name: '2 persons', pieces: '50 pieces', price: '€56', isVegetarian: true },
        ]
      },
      {
        name: 'Special Combos',
        items: [
          { name: 'Tanoshi Special Combo', pieces: '45p', price: '€75', description: 'Combination of special rolls and sashimi' },
          { name: 'Chef\'s choice', pieces: '45p', price: '€65', description: 'Inspiration from our chef' },
          { name: 'Gefrituurde combo', pieces: '12p', price: '€18.50', description: 'Combo of fried sushi' },
          { name: 'Gefrituurde combo', pieces: '24p', price: '€36', description: 'Combo of fried sushi' },
          { name: 'Maki combo', pieces: '16p', price: '€20', description: 'Combo of maki\'s' },
          { name: 'City combo', pieces: '15p', price: '€20', description: 'Combo of nigiri, hoso maki and rainbow roll' },
          { name: 'Nigiri combo', pieces: '12p', price: '€20', description: 'Combo of nigiri\'s' },
          { name: 'Nigiri combo salmon and tuna', pieces: '12p', price: '€25', description: 'Combo of salmon and tuna nigiri' },
          { name: 'Hoso maki combo', pieces: '24p', price: '€20', description: 'Combo of hoso maki' },
          { name: 'Sashimi combo', pieces: '16p', price: '€30', description: 'Combo of sashimi' },
          { name: 'Sashimi combo salmon and tuna', pieces: '16p', price: '€35', description: 'Combo of salmon and tuna sashimi' },
          { name: 'Salmon combo', pieces: '24p', price: '€35', description: 'Combo of salmon sushi' },
          { name: 'Tuna combo', pieces: '24p', price: '€38', description: 'Combo of tuna sushi' },
        ]
      }
    ]
  },
  {
    id: 'ramen',
    name: 'Japanese Ramen',
    nameJp: 'ラーメン',
    icon: <Soup size={20} />,
    items: [
      { name: 'Shio/Shoyu Ramen', price: '€23', description: 'Shio/shoyu, garlic oil, kimchi sauce, green garlic, ramen soup, pork chasu, menma, nori, bok choy' },
      { name: 'Asrabi Ramen', price: '€23', description: 'Shoyu base, garlic oil, kimchi sauce, green garlic, ramen soup, shrimps, egg, edamame, cherry tomatoes, lemon' },
      { name: 'Tori Paitan', price: '€22', description: 'Miso base, garlic oil, soya cream, kimchi sauce, green garlic, ramen soup, chicken, egg, cherry tomatoes, nori, bok choy' },
      { name: 'Veg Yasa', price: '€22', description: 'Miso base, garlic oil, kimchi sauce, ramen soup, tofu, cherry tomatoes, bok choy, edamame, green garlic, nori, lemon', isVegetarian: true },
    ]
  },
  {
    id: 'pokebowls',
    name: 'Poké Bowls',
    nameJp: 'ポケボウル',
    icon: <Leaf size={20} />,
    items: [
      { name: 'Poke Salmon', price: '€22', description: 'Rice, salmon cube, mango sauce, mayonnaise, sesame, spinach, edamame, mango, avocado, cream cheese, cucumber, fried onion, radish, massago, red onion' },
      { name: 'Poke Tuna', price: '€23', description: 'Rice, marinated tuna, mango, mayonnaise, sesame, avocado, edamame, spinach, fried onion, massago, radish, apple, red onion' },
      { name: 'Poke Veggi', price: '€21', description: 'Rice, tofu, mango, mayonnaise, sesame, avocado, apple, cucumber, edamame, spinach, avocado cream, fried onions, strawberries', isVegetarian: true },
      { name: 'Poke Chicken', price: '€21', description: 'Rice, chicken, mango, mayonnaise, sesame, avocado, mango sauce, cucumber, edamame, spinach, fried onions, massago, radish, seaweed, red onion' },
      { name: 'Poke Scampi', price: '€22', description: 'Rice, scampi, mango, mayonnaise, eel sauce, sesame, avocado, mango sauce, cucumber, edamame, spinach, fried onions, massago, radish, seaweed, lettuce, red onion' },
    ]
  },
];

// --- Components ---
const MenuItemCard = ({ item, index }: { item: MenuItem; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.03 }}
    className="group bg-tanoshi-dark/50 border border-white/5 p-5 hover:border-tanoshi-gold/30 transition-all duration-300 rounded-sm"
  >
    <div className="flex justify-between items-start gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="text-white font-serif text-lg group-hover:text-tanoshi-gold transition-colors">
            {item.name}
          </h4>
          {item.pieces && (
            <span className="text-stone-500 text-xs">({item.pieces})</span>
          )}
          {item.isVegetarian && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase border border-green-900/50 text-green-400/80 px-1.5 py-0.5 rounded">
              <Leaf size={10} /> Vegi
            </span>
          )}
          {item.isSpicy && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase border border-red-900/50 text-red-400/80 px-1.5 py-0.5 rounded">
              <Flame size={10} /> Spicy
            </span>
          )}
        </div>
        {item.description && (
          <p className="text-stone-500 text-sm mt-1 leading-relaxed">{item.description}</p>
        )}
      </div>
      <span className="text-tanoshi-gold font-serif text-lg whitespace-nowrap">{item.price}</span>
    </div>
  </motion.div>
);

const CategorySection = ({ category }: { category: MenuCategory }) => (
  <div id={category.id} className="scroll-mt-32">
    {/* Category Header */}
    <div className="flex items-center gap-4 mb-8 border-b border-tanoshi-gold/20 pb-4">
      <div className="w-12 h-12 rounded-full bg-tanoshi-gold/10 flex items-center justify-center text-tanoshi-gold">
        {category.icon}
      </div>
      <div>
        <h2 className="text-2xl md:text-3xl font-serif text-white">{category.name}</h2>
        <span className="text-tanoshi-gold/60 font-jp text-sm">{category.nameJp}</span>
      </div>
    </div>

    {/* Items or Subcategories */}
    {category.subcategories ? (
      <div className="space-y-10">
        {category.subcategories.map((sub, subIdx) => (
          <div key={subIdx}>
            <h3 className="text-tanoshi-red uppercase tracking-widest text-xs font-bold mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-tanoshi-red"></span>
              {sub.name}
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {sub.items.map((item, idx) => (
                <MenuItemCard key={idx} item={item} index={idx} />
              ))}
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="grid md:grid-cols-2 gap-3">
        {category.items?.map((item, idx) => (
          <MenuItemCard key={idx} item={item} index={idx} />
        ))}
      </div>
    )}
  </div>
);

// --- Main Menu Page ---
export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVegi, setFilterVegi] = useState(false);

  // Filter menu items based on search and vegetarian filter
  const filteredMenu = useMemo(() => {
    if (!searchQuery && !filterVegi) return MENU_DATA;

    return MENU_DATA.map(category => {
      const filterItems = (items: MenuItem[]) => {
        return items.filter(item => {
          const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesVegi = !filterVegi || item.isVegetarian;
          return matchesSearch && matchesVegi;
        });
      };

      if (category.subcategories) {
        const filteredSubs = category.subcategories
          .map(sub => ({
            ...sub,
            items: filterItems(sub.items)
          }))
          .filter(sub => sub.items.length > 0);

        return filteredSubs.length > 0 ? { ...category, subcategories: filteredSubs } : null;
      } else if (category.items) {
        const filteredItems = filterItems(category.items);
        return filteredItems.length > 0 ? { ...category, items: filteredItems } : null;
      }
      return category;
    }).filter(Boolean) as MenuCategory[];
  }, [searchQuery, filterVegi]);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-tanoshi-dark min-h-screen text-stone-100 font-sans selection:bg-tanoshi-red selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-tanoshi-dark/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <ArrowLeft size={20} className="text-tanoshi-gold group-hover:-translate-x-1 transition-transform" />
            <img src="/images/logo.png" alt="Tanoshi" className="h-10 w-10" />
            <span className="font-serif text-xl text-white tracking-wider hidden sm:inline">
              TANOSHI<span className="text-tanoshi-red">SUSHI</span>
            </span>
          </a>
          
          {/* Search */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                placeholder="Zoeken..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-tanoshi-charcoal border border-white/10 rounded-sm pl-9 pr-8 py-2 text-sm text-white placeholder-stone-500 focus:border-tanoshi-gold/50 outline-none w-40 md:w-64 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            
            <button
              onClick={() => setFilterVegi(!filterVegi)}
              className={`flex items-center gap-2 px-3 py-2 rounded-sm text-xs uppercase tracking-wider border transition-all ${
                filterVegi 
                  ? 'bg-green-900/30 border-green-700 text-green-400' 
                  : 'border-white/10 text-stone-400 hover:border-white/30'
              }`}
            >
              <Leaf size={14} />
              <span className="hidden sm:inline">Vegetarisch</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-seigaiha opacity-30 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-jp text-tanoshi-gold text-4xl mb-4 block">お品書き</span>
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">Ons Menu</h1>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg">
              Ontdek onze volledige selectie van verse sushi, warme gerechten en authentieke Japanse specialiteiten.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="sticky top-[73px] z-40 bg-tanoshi-charcoal/95 backdrop-blur-md border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          {/* Mobile Dropdown */}
          <div className="mobile-dropdown py-3">
            <div className="relative">
              <select
                value={activeCategory || ''}
                onChange={(e) => {
                  if (e.target.value) {
                    scrollToCategory(e.target.value);
                  }
                }}
                className="w-full appearance-none bg-tanoshi-dark border border-tanoshi-gold/30 text-white px-4 py-3 pr-10 rounded-sm text-sm uppercase tracking-wider focus:border-tanoshi-gold outline-none cursor-pointer"
              >
                <option value="" disabled>Kies een categorie...</option>
                {MENU_DATA.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} • {cat.nameJp}
                  </option>
                ))}
              </select>
              <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-tanoshi-gold pointer-events-none" />
            </div>
          </div>

          {/* Desktop Horizontal Navigation */}
          <div className="desktop-nav gap-1 py-3 overflow-x-auto">
            {MENU_DATA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider rounded-sm transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-tanoshi-gold text-black font-bold'
                    : 'text-stone-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="space-y-20">
          <AnimatePresence mode="wait">
            {filteredMenu.length > 0 ? (
              filteredMenu.map((category) => (
                <CategorySection key={category.id} category={category} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <Search size={48} className="mx-auto text-stone-600 mb-4" />
                <p className="text-stone-400 text-lg">Geen resultaten gevonden voor "{searchQuery}"</p>
                <button 
                  onClick={() => { setSearchQuery(''); setFilterVegi(false); }}
                  className="mt-4 text-tanoshi-gold hover:underline"
                >
                  Filters wissen
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer CTA */}
      <section className="bg-tanoshi-charcoal border-t border-white/5 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">Klaar om te bestellen?</h2>
          <p className="text-stone-400 mb-8">Reserveer een tafel of bestel online voor afhaal en bezorging.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/#reserve" 
              className="px-8 py-3 bg-tanoshi-red text-white font-serif tracking-widest hover:bg-red-900 transition-colors"
            >
              Reserveer Nu
            </a>
            <a 
              href="/#order" 
              className="px-8 py-3 border border-tanoshi-gold text-tanoshi-gold font-serif tracking-widest hover:bg-tanoshi-gold hover:text-black transition-all"
            >
              Bestel Online
            </a>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-black py-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-stone-600 text-xs uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Tanoshi Sushi Brugge</p>
          <a href="/" className="mt-4 md:mt-0 text-tanoshi-gold hover:text-white transition-colors">
            ← Terug naar Home
          </a>
        </div>
      </footer>
    </div>
  );
}

