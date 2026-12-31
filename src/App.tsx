/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingBag, 
  MessageCircle, 
  MapPin, 
  Phone, 
  ChevronRight, 
  Star, 
  X, 
  Menu, 
  Sparkles, 
  ArrowRight,
  Truck,
  Copy,
  CheckCircle2
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  sizes: string[];
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Burgundy Vertical Stripe Casual Set',
    category: 'Casual Wear',
    price: '₦48,500',
    image: '/images/burgundy-stripe.jpeg',
    description: 'Premium summer button-down shirt with matching tailored trousers. Crafted for breathable elegance and exceptional comfort in Abuja and Port Harcourt.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '2',
    name: 'Rose Pink Palm Tree Summer Set',
    category: 'Resort Wear',
    price: '₦45,000',
    image: '/images/pink-palm.jpeg',
    description: 'Relaxed fit short-sleeve resort shirt featuring subtle palm tree embroidery paired with matching pink drawstring trousers.',
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: '3',
    name: 'Royal Blue Willious Senator Wear',
    category: 'Bespoke Natives',
    price: '₦72,000',
    image: '/images/royal-blue.jpeg',
    description: 'Masterfully tailored royal blue traditional senator native attire with intricate inner collar paisley print and metallic pocket button details.',
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: '4',
    name: 'Teal Diagonal Stripe Senator Set',
    category: 'Bespoke Natives',
    price: '₦68,000',
    image: '/images/teal-stripe.jpeg',
    description: 'Contemporary teal traditional wear featuring bold diagonal contrast stripes, tailored fit, and immaculate structural finish.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '5',
    name: 'Sky Blue Diamond Embroidered Senator',
    category: 'Bespoke Natives',
    price: '₦75,000',
    image: '/images/sky-blue.jpeg',
    description: 'Exquisite sky blue senator native wear adorned with delicate chest embroidery, buttoned placket, and side utility pockets.',
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: '6',
    name: 'Artistic Empire Blue Senator Masterpiece',
    category: 'Luxury Natives',
    price: '₦85,000',
    image: '/images/hero-senator.jpeg',
    description: 'Flagship luxury collection piece featuring stunning artistic portrait graphic panel and immaculate tailoring for high-profile gatherings.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<{ product: Product; size: string; quantity: number }[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [promptModalOpen, setPromptModalOpen] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const whatsappNumber = "2349123322999";
  const whatsappFormatted = "0912 332 2999";

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.size === size);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setCartOpen(true);
    setSelectedProduct(null);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => {
    const num = parseInt(item.product.price.replace(/[^\d]/g, ''));
    return sum + num * item.quantity;
  }, 0);

  const checkoutWhatsApp = () => {
    const itemsList = cart.map(i => `${i.quantity}x ${i.product.name} (Size: ${i.size}) - ${i.product.price}`).join('\n');
    const totalText = `₦${totalCartPrice.toLocaleString()}`;
    const message = encodeURIComponent(`Hello Yemi Casual Fashion World! I would like to place an order for:\n\n${itemsList}\n\nTotal: ${totalText}\n\nDelivery Location in Nigeria: [Please specify Abuja / Port Harcourt / Other]`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const aiStudioPromptText = `Generate a minimalist luxury single-landing page website for "Yemi Casual Fashion World", an upscale apparel and clothing business based in Gwarinpa Estate, Abuja with fulfillment presence in Port Harcourt, Nigeria. 
Design requirements:
- Minimalist luxury aesthetic with warm neutral stone and charcoal color palette.
- Exactly 7 rich and full content sections: 1. Hero Section with text overlay on background image, 2. Featured Collections & Product Catalog, 3. Craftsmanship & Heritage (Abuja & Port Harcourt), 4. Lookbook & Style Editorial, 5. Size Guide & Custom Fitting, 6. Client Testimonials & Verified Reviews, 7. Contact & Store Locations.
- Floating WhatsApp widget linked to 0912 332 2999 (+2349123322999).
- Stable button positioning (no shifting on click).
- Fully interactive shopping cart, product details modal, and WhatsApp instant checkout using user's real apparel photographs.`;

  const copyPromptToClipboard = () => {
    navigator.clipboard.writeText(aiStudioPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A] font-sans selection:bg-[#2C2C2C] selection:text-[#FAFAF8]">
      
      {/* Top Announcement Bar */}
      <div className="bg-[#1A1A1A] text-[#FAFAF8] py-2.5 px-4 text-xs tracking-wider text-center font-medium flex items-center justify-center gap-4">
        <span>📍 Flagship: Gwarinpa Estate, Abuja &nbsp;|&nbsp; 🚚 Delivery Hub: Port Harcourt</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">Instant WhatsApp Orders: <strong>{whatsappFormatted}</strong></span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#EAE6DF] px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          
          {/* Brand Logo */}
          <a href="#" className="flex flex-col">
            <span className="text-lg lg:text-xl font-bold tracking-tight uppercase">Yemi Casual</span>
            <span className="text-[10px] tracking-[0.25em] text-[#6B6B6B] uppercase">Fashion World</span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A4A4A]">
            <a href="#collections" className="hover:text-[#1A1A1A] transition-colors">Collections</a>
            <a href="#craftsmanship" className="hover:text-[#1A1A1A] transition-colors">Craftsmanship</a>
            <a href="#lookbook" className="hover:text-[#1A1A1A] transition-colors">Lookbook</a>
            <a href="#sizeguide" className="hover:text-[#1A1A1A] transition-colors">Size Guide</a>
            <a href="#reviews" className="hover:text-[#1A1A1A] transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-[#1A1A1A] transition-colors">Contact</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setPromptModalOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-[#EAE6DF] text-[#1A1A1A] rounded-md hover:bg-[#D9D3C9] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Studio Prompt</span>
            </button>

            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#1A1A1A] text-[#FAFAF8] hover:bg-[#333333] transition-colors flex items-center justify-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C59B27] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1A1A1A]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#FAFAF8] border-b border-[#EAE6DF] py-6 px-8 shadow-lg flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <a href="#collections" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Collections</a>
            <a href="#craftsmanship" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Craftsmanship</a>
            <a href="#lookbook" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Lookbook</a>
            <a href="#sizeguide" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Size Guide</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium py-1">Contact</a>
            <button 
              onClick={() => { setMobileMenuOpen(false); setPromptModalOpen(true); }}
              className="flex items-center justify-center gap-2 mt-2 px-4 py-2.5 text-xs font-semibold bg-[#1A1A1A] text-white rounded-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>View AI Studio Prompt</span>
            </button>
          </div>
        )}
      </header>

      {/* SECTION 1: HERO SECTION (Text on top of image, stable button positions) */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
        {/* Background Image with Scrim using public image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-senator.jpeg" 
            alt="Yemi Casual Fashion World Hero" 
            className="w-full h-full object-cover object-center opacity-65 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white py-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium tracking-widest uppercase mb-6 text-white/90">
            <span>Abuja & Port Harcourt Luxury</span>
            <span>•</span>
            <span>Gwarinpa Estate</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl text-wrap">
            Redefining Minimalist Casual Elegance in Nigeria
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 font-light leading-relaxed">
            Impeccably tailored streetwear, refined casual natives, and premium everyday apparels crafted for the modern Nigerian lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a 
              href="#collections"
              className="w-full sm:w-auto px-8 py-4 bg-white text-[#1A1A1A] font-semibold rounded-lg hover:bg-neutral-200 transition-all shadow-lg flex items-center justify-center gap-2 text-sm tracking-wide"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a 
              href={`https://wa.me/${whatsappNumber}?text=Hello%20Yemi%20Casual%20Fashion%20World,%20I%20want%20to%20inquire%20about%20your%20apparels`}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#22bf5b] transition-all shadow-lg flex items-center justify-center gap-2 text-sm tracking-wide"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp ({whatsappFormatted})</span>
            </a>
          </div>

          {/* Key trust strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white/15 w-full text-center">
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-white/70 uppercase tracking-wider mt-1">Premium Cotton & Linen</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Gwarinpa</p>
              <p className="text-xs text-white/70 uppercase tracking-wider mt-1">Abuja Flagship Studio</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Port Harcourt</p>
              <p className="text-xs text-white/70 uppercase tracking-wider mt-1">Express Nationwide Delivery</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">4.9 ★</p>
              <p className="text-xs text-white/70 uppercase tracking-wider mt-1">Verified Client Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED COLLECTIONS & CATALOG */}
      <section id="collections" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-2 block">01. Curated Masterpieces</span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">The Casual & Senator Catalog</h2>
          </div>
          <p className="text-[#6B6B6B] max-w-md mt-4 md:mt-0 text-sm leading-relaxed">
            Every piece in our catalog features authentic photography of our signature apparel lines, crafted for distinction and enduring style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map(product => (
            <div 
              key={product.id}
              className="group bg-white rounded-xl border border-[#EAE6DF] overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EFE9]">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                  {product.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-base font-semibold text-[#1A1A1A] mb-1">{product.name}</h3>
                  <p className="text-sm font-bold text-[#1A1A1A] mb-3">{product.price}</p>
                  <p className="text-xs text-[#6B6B6B] line-clamp-2 leading-relaxed mb-4">{product.description}</p>
                </div>

                <div className="pt-4 border-t border-[#F2EFE9] flex items-center justify-between gap-2">
                  <button 
                    onClick={() => { setSelectedProduct(product); setSelectedSize(product.sizes[0]); }}
                    className="w-full py-2.5 bg-[#1A1A1A] text-white text-xs font-semibold rounded-lg hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Select Size & Buy</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: CRAFTSMANSHIP & HERITAGE (Abuja & Port Harcourt) */}
      <section id="craftsmanship" className="py-24 bg-[#F2EFE9] px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/images/royal-blue.jpeg" 
              alt="Yemi Craftsmanship Atelier"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-8">
              <p className="text-white text-sm font-medium tracking-wide">
                Willious Fashion Signature Line — Crafted in Abuja & Port Harcourt
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-2">02. Heritage & Atelier</span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Designed in Gwarinpa, Worn Across Nigeria & Beyond</h2>
            <p className="text-[#555] text-sm md:text-base leading-relaxed mb-6">
              Founded in the heart of Gwarinpa Estate, Abuja, <strong>Yemi Casual Fashion World</strong> was born from a singular vision: to bridge the gap between relaxed everyday wear and bespoke African senator excellence.
            </p>
            <p className="text-[#555] text-sm md:text-base leading-relaxed mb-8">
              Whether you are walking into our flagship Abuja store or receiving your curated delivery through our Port Harcourt logistics hub, every stitch reflects our uncompromising dedication to fabric weight, clean lines, and durable elegance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EAE6DF]">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#1A1A1A] text-white shrink-0 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1A1A]">Abuja Flagship</h4>
                  <p className="text-xs text-[#6B6B6B] mt-1">Gwarinpa Estate, 3rd Avenue Zone, Abuja, FCT</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#1A1A1A] text-white shrink-0 mt-1">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1A1A]">Port Harcourt Hub</h4>
                  <p className="text-xs text-[#6B6B6B] mt-1">GRA Phase 2 Delivery & Pickup Centre, Rivers State</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LOOKBOOK & STYLE EDITORIAL */}
      <section id="lookbook" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-2 block">03. Visual Editorial</span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">The Lookbook Collection</h2>
          <p className="text-[#6B6B6B] text-sm md:text-base leading-relaxed">
            Real product showcases highlighting our finest casual sets, resort wear, and bespoke senator attires.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="/images/burgundy-stripe.jpeg" 
              alt="Lookbook 1"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs uppercase tracking-widest text-neutral-300 mb-1">Casual Set</span>
              <h3 className="text-lg font-bold">Burgundy Striped Elegance</h3>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="/images/pink-palm.jpeg" 
              alt="Lookbook 2"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs uppercase tracking-widest text-neutral-300 mb-1">Resort Wear</span>
              <h3 className="text-lg font-bold">Rose Pink Palm Summer</h3>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg group">
            <img 
              src="/images/sky-blue.jpeg" 
              alt="Lookbook 3"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs uppercase tracking-widest text-neutral-300 mb-1">Senator Native</span>
              <h3 className="text-lg font-bold">Sky Blue Diamond Edition</h3>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SIZE GUIDE & CUSTOM FITTING */}
      <section id="sizeguide" className="py-24 bg-[#1A1A1A] text-white px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A3A3A3] mb-2 block">04. Perfect Fit Guarantee</span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Interactive Size & Fit Guide</h2>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-8">
              We understand that true luxury lies in precise fitting. Use our quick reference guide below or chat directly with our master tailors on WhatsApp for bespoke sizing assistance in Abuja or Port Harcourt.
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                <span className="font-medium text-sm">Small (S)</span>
                <span className="text-xs text-neutral-400">Chest: 36" - 38" | Waist: 30" - 32"</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                <span className="font-medium text-sm">Medium (M)</span>
                <span className="text-xs text-neutral-400">Chest: 39" - 41" | Waist: 33" - 35"</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                <span className="font-medium text-sm">Large (L)</span>
                <span className="text-xs text-neutral-400">Chest: 42" - 44" | Waist: 36" - 38"</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                <span className="font-medium text-sm">Extra Large (XL / XXL)</span>
                <span className="text-xs text-neutral-400">Chest: 45" - 50"+ | Waist: 39" - 44"+</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
            <h3 className="text-xl font-bold mb-4">Request Custom Measurements</h3>
            <p className="text-xs text-neutral-400 mb-6">Need a custom length or bespoke adjustment? Send us your measurements via WhatsApp instantly.</p>
            
            <a 
              href={`https://wa.me/${whatsappNumber}?text=Hello%20Yemi%20Casual%20Fashion%20World,%20I%20need%20a%20custom%20fitting%20consultation%20for%20my%20measurements.`}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#22bf5b] transition-all flex items-center justify-center gap-2 text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Consult Tailor on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT TESTIMONIALS & REVIEWS */}
      <section id="reviews" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-2 block">05. Client Testimonials</span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Loved Across Abuja, Port Harcourt & Beyond</h2>
          <p className="text-[#6B6B6B] text-sm md:text-base leading-relaxed">
            Read authentic words from our esteemed clients who value uncompromising apparel quality and prompt Nigerian delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl border border-[#EAE6DF] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#C59B27] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-[#333] italic leading-relaxed mb-6">
                "The senator native wear I got from their Gwarinpa flagship store in Abuja is absolute perfection. The fabric quality and embroidery are stunning!"
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">Dr. Emeka Nnamdi</p>
              <p className="text-xs text-[#767676]">Abuja, FCT</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#EAE6DF] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#C59B27] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-[#333] italic leading-relaxed mb-6">
                "Ordered the casual stripe set and had it delivered to my office in GRA Port Harcourt within 24 hours. Exceptional packaging and top-tier tailoring."
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">Barrister Ngozi Peters</p>
              <p className="text-xs text-[#767676]">Port Harcourt, Rivers State</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#EAE6DF] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#C59B27] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-[#333] italic leading-relaxed mb-6">
                "Yemi Casual Fashion World has completely elevated my wardrobe. Clean cuts with zero threads out of place. Highly recommended!"
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">Tunde Alade</p>
              <p className="text-xs text-[#767676]">Lagos Island</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CONTACT & STORE LOCATIONS */}
      <section id="contact" className="py-24 bg-[#F2EFE9] px-6 lg:px-12 border-t border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-2 block">06. Visit & Connect</span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">Get in Touch with Yemi Casual</h2>
            <p className="text-[#555] text-sm md:text-base leading-relaxed mb-8">
              We would love to hear from you. Visit our flagship studio in Abuja or reach out instantly via phone and WhatsApp for orders, custom styling consultations, and nationwide dispatch.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#1A1A1A] text-white rounded-lg shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1A1A]">Abuja Flagship Store</h4>
                  <p className="text-xs text-[#6B6B6B] mt-1">Gwarinpa Estate, 3rd Avenue Commercial District, Abuja, FCT, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#1A1A1A] text-white rounded-lg shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1A1A]">Port Harcourt Fulfillment Hub</h4>
                  <p className="text-xs text-[#6B6B6B] mt-1">GRA Phase 2, Port Harcourt, Rivers State, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#25D366] text-white rounded-lg shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1A1A]">Direct WhatsApp Line</h4>
                  <p className="text-xs text-[#6B6B6B] mt-1">{whatsappFormatted} (+234 912 332 2999)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#EAE6DF] shadow-sm flex flex-col justify-center">
            <h3 className="text-xl font-bold mb-4">Instant WhatsApp Order Desk</h3>
            <p className="text-xs text-[#6B6B6B] mb-6">Click below to start a direct chat with our sales executive on WhatsApp for immediate assistance.</p>
            
            <a 
              href={`https://wa.me/${whatsappNumber}?text=Hello%20Yemi%20Casual%20Fashion%20World,%20I%20would%20like%20to%20place%20an%20order.`}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#22bf5b] transition-all flex items-center justify-center gap-2 text-sm shadow-md"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Open WhatsApp ({whatsappFormatted})</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A1A1A] text-white py-12 px-6 lg:px-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <p className="text-base font-bold tracking-tight">Yemi Casual Fashion World</p>
            <p className="text-xs text-neutral-400 mt-1">Minimalist luxury apparels & senator natives. Abuja Gwarinpa & Port Harcourt.</p>
          </div>

          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <a href="#collections" className="hover:text-white transition-colors">Collections</a>
            <a href="#craftsmanship" className="hover:text-white transition-colors">Atelier</a>
            <a href="#sizeguide" className="hover:text-white transition-colors">Size Guide</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-xs text-neutral-500">
            © 2026 Yemi Casual Fashion World. All rights reserved.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP WIDGET (Always fixed bottom right, as requested) */}
      <div className="fixed bottom-6 right-6 z-50 animate-bounce duration-1000">
        <a 
          href={`https://wa.me/${whatsappNumber}?text=Hello%20Yemi%20Casual%20Fashion%20World,%20I%20am%20visiting%20your%20website%20and%20would%20like%20to%20place%20an%20order.`}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-2xl hover:bg-[#22bf5b] transition-all group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold tracking-wider text-white/90">Chat with us</span>
            <span className="text-xs font-bold">{whatsappFormatted}</span>
          </div>
        </a>
      </div>

      {/* PRODUCT SIZE & ADD TO CART MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#EAE6DF] relative">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[4/3] w-full bg-[#F2EFE9] relative">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#767676] mb-1 block">
                {selectedProduct.category}
              </span>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">{selectedProduct.name}</h3>
              <p className="text-base font-bold text-[#1A1A1A] mb-4">{selectedProduct.price}</p>
              <p className="text-xs text-[#6B6B6B] leading-relaxed mb-6">{selectedProduct.description}</p>

              <div className="mb-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all ${
                        selectedSize === size 
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                          : 'bg-white text-[#1A1A1A] border-[#EAE6DF] hover:border-[#1A1A1A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => addToCart(selectedProduct, selectedSize)}
                  className="flex-1 py-3.5 bg-[#1A1A1A] text-white text-xs font-semibold rounded-lg hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <a 
                  href={`https://wa.me/${whatsappNumber}?text=Hello%20Yemi%20Casual%20Fashion%20World,%20I%20want%20to%20order%20${selectedProduct.name}%20(Size:%20${selectedSize})%20for%20${selectedProduct.price}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 bg-[#25D366] text-white rounded-lg hover:bg-[#22bf5b] transition-colors flex items-center justify-center"
                  title="Buy instantly via WhatsApp"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SHOPPING CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-[#EAE6DF] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <h3 className="text-base font-bold">Shopping Bag ({totalCartCount})</h3>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-[#6B6B6B]">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p className="text-sm font-medium">Your shopping bag is empty</p>
                  <p className="text-xs mt-1">Explore our collections and add your favorite apparels.</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl border border-[#EAE6DF] bg-[#FAFAF8]">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-20 h-20 object-cover rounded-lg shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">{item.product.name}</h4>
                      <p className="text-xs text-[#6B6B6B] mt-0.5">Size: {item.size}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-bold">{item.product.price}</span>
                        <span className="text-xs text-[#6B6B6B]">Qty: {item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#EAE6DF] bg-[#FAFAF8]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-[#6B6B6B]">Subtotal</span>
                  <span className="text-lg font-bold">₦{totalCartPrice.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-[#6B6B6B] mb-6">Delivery charges calculated upon WhatsApp checkout based on your location in Abuja, Port Harcourt or nationwide.</p>

                <button 
                  onClick={checkoutWhatsApp}
                  className="w-full py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#22bf5b] transition-all flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Checkout via WhatsApp ({whatsappFormatted})</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI STUDIO PROMPT GENERATOR MODAL */}
      {promptModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl border border-[#EAE6DF] relative max-h-[90vh] flex flex-col">
            <button 
              onClick={() => setPromptModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[#1A1A1A] text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Google AI Studio Prompt</h3>
                <p className="text-xs text-[#6B6B6B]">The exact prompt used to generate Yemi Casual Fashion World</p>
              </div>
            </div>

            <div className="bg-[#F2EFE9] p-4 rounded-xl text-xs font-mono text-[#333] overflow-y-auto max-h-60 mb-6 border border-[#EAE6DF] leading-relaxed whitespace-pre-wrap">
              {aiStudioPromptText}
            </div>

            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={copyPromptToClipboard}
                className="flex-1 py-3 bg-[#1A1A1A] text-white text-xs font-semibold rounded-lg hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
              >
                {copiedPrompt ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedPrompt ? 'Prompt Copied to Clipboard!' : 'Copy Prompt'}</span>
              </button>
              <button 
                onClick={() => setPromptModalOpen(false)}
                className="px-6 py-3 bg-neutral-200 text-[#1A1A1A] text-xs font-semibold rounded-lg hover:bg-neutral-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
