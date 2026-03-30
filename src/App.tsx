import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  Zap, 
  Droplets, 
  ShieldCheck,
  Instagram,
  Twitter,
  Facebook,
  ArrowUpRight,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { Toaster, toast } from 'sonner';

// --- Types ---
interface Flavor {
  id: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  notes: string[];
  stats: { sweetness: number; spice: number; fizz: number };
  image: string;
  price: number;
}

interface CartItem extends Flavor {
  quantity: number;
}

// --- Data ---
const FLAVORS: Flavor[] = [
  {
    id: 'original',
    name: 'ONYX Original',
    tagline: 'The 23-Note Symphony.',
    description: 'A velvet rush of black cherry and vanilla, followed by a sharp, botanical sting that defies description.',
    color: '#4A0E0E',
    notes: ['Black Cherry', 'Star Anise', 'Madagascar Vanilla'],
    stats: { sweetness: 3, spice: 5, fizz: 4 },
    image: 'https://picsum.photos/seed/onyx1/800/1200',
    price: 4.99
  },
  {
    id: 'midnight',
    name: 'Midnight Cherry',
    tagline: 'Darker. Deeper. Daring.',
    description: 'An intensified cherry profile with a hint of smoked oak. Built for the late-night seekers.',
    color: '#2D0A0A',
    notes: ['Wild Cherry', 'Smoked Oak', 'Dark Cocoa'],
    stats: { sweetness: 2, spice: 4, fizz: 3 },
    image: 'https://picsum.photos/seed/onyx2/800/1200',
    price: 5.49
  },
  {
    id: 'zero',
    name: 'Onyx Zero',
    tagline: 'Zero Sugar. Full Complexity.',
    description: 'The same legendary 23 flavors, stripped of sugar but none of the soul.',
    color: '#1A1A1A',
    notes: ['Botanical Blend', 'Citrus Zest', 'Caramel'],
    stats: { sweetness: 1, spice: 5, fizz: 5 },
    image: 'https://picsum.photos/seed/onyx3/800/1200',
    price: 4.99
  }
];

// --- Components ---

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart,
  onCheckout 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cart: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  onCheckout: () => void;
}) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-onyx z-[101] flex flex-col border-l border-white/5"
          >
            <div className="p-6 flex items-center justify-between border-b border-white/5">
              <h2 className="text-2xl font-display font-bold uppercase tracking-widest">Your Bag</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                  <ShoppingBag size={48} />
                  <p className="text-lg uppercase tracking-widest">Your bag is empty</p>
                  <button onClick={onClose} className="text-gold text-xs font-bold uppercase tracking-widest hover:underline">
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-32 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-display font-bold text-lg">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-white/20 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-gold text-xs font-serif italic">{item.tagline}</p>
                      </div>
                      
                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-3 bg-white/5 rounded-full p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-display font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4 bg-white/5">
                <div className="flex justify-between items-end">
                  <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Subtotal</span>
                  <span className="text-3xl font-display font-bold">${total.toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-white/20 uppercase tracking-widest text-center">
                  Shipping & taxes calculated at checkout
                </p>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-gold hover:bg-gold-hover text-onyx font-bold py-5 rounded-full transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                >
                  <CreditCard size={20} />
                  <span>Proceed to Checkout</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CheckoutModal = ({ isOpen, onClose, cart, clearCart }: { isOpen: boolean; onClose: () => void; cart: CartItem[]; clearCart: () => void }) => {
  const [step, setStep] = useState(1);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleComplete = () => {
    setStep(3);
    setTimeout(() => {
      clearCart();
      onClose();
      setStep(1);
      toast.success("Order placed successfully!");
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-onyx border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden viscous-shadow"
          >
            {step === 1 && (
              <div className="p-12">
                <h2 className="text-4xl font-display font-bold mb-8 uppercase tracking-widest">Checkout</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Shipping Details</h3>
                    <div className="space-y-4">
                      <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm" />
                      <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm" />
                      <input type="text" placeholder="Shipping Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Order Summary</h3>
                    <div className="bg-white/5 rounded-2xl p-6 space-y-4">
                      {cart.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-white/60">{item.name} x {item.quantity}</span>
                          <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                        <span className="text-xs uppercase tracking-widest font-bold">Total</span>
                        <span className="text-2xl font-display font-bold text-gold">${total.toFixed(2)}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setStep(2)}
                      className="w-full bg-white text-onyx font-bold py-5 rounded-full transition-all uppercase tracking-widest text-sm"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="p-12 text-center space-y-8">
                <h2 className="text-4xl font-display font-bold uppercase tracking-widest">Payment</h2>
                <div className="max-w-sm mx-auto space-y-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
                    <CreditCard size={48} className="mx-auto text-gold" />
                    <div className="space-y-4">
                      <input type="text" placeholder="Card Number" className="w-full bg-onyx border border-white/10 rounded-xl px-6 py-4 text-sm" />
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="MM/YY" className="w-full bg-onyx border border-white/10 rounded-xl px-6 py-4 text-sm" />
                        <input type="text" placeholder="CVC" className="w-full bg-onyx border border-white/10 rounded-xl px-6 py-4 text-sm" />
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={handleComplete}
                    className="w-full bg-gold text-onyx font-bold py-5 rounded-full transition-all uppercase tracking-widest text-sm"
                  >
                    Pay ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="p-24 text-center space-y-8">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 size={48} className="text-onyx" />
                </motion.div>
                <h2 className="text-4xl font-display font-bold uppercase tracking-widest">Processing...</h2>
                <p className="text-white/40">Securing your flavors. Please do not refresh.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number; onOpenCart: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-header py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="/" className="text-3xl font-display font-bold tracking-tighter text-white">
            ONYX<span className="text-gold">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {['Collection', 'The Vault', 'Our Story', 'Journal'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-white/60 hover:text-white transition-colors uppercase tracking-widest">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 text-sm font-bold text-white hover:text-gold transition-colors uppercase tracking-widest px-4 py-2">
            <MapPin size={18} />
            <span>Find Near Me</span>
          </button>
          <button 
            onClick={onOpenCart}
            className="bg-gold hover:bg-gold-hover text-onyx font-bold px-6 py-3 rounded-full transition-all flex items-center gap-2 uppercase tracking-widest text-xs relative"
          >
            <ShoppingBag size={18} />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-onyx text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-onyx">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-onyx z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12">
              {['Collection', 'The Vault', 'Our Story', 'Journal', 'Find Near Me'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-4xl font-display font-bold text-white hover:text-gold transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-onyx via-transparent to-onyx z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,14,14,0.3),transparent_70%)]" />
        <img 
          src="https://picsum.photos/seed/onyx-hero/1920/1080?blur=10" 
          alt="Atmospheric Background" 
          className="w-full h-full object-cover opacity-40 scale-110"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block text-gold font-display font-bold uppercase tracking-[0.3em] text-sm mb-6">
            EST. 1885 • REIMAGINED
          </span>
          <h1 className="text-7xl md:text-9xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
            Flavor That <br />
            <span className="text-gradient-gold italic font-serif font-normal">Defies</span> Description.
          </h1>
          <p className="text-xl text-white/60 font-light max-w-xl mb-12 leading-relaxed">
            Not a cola. Not a root beer. A complex symphony of 23 flavors designed for those who seek depth in every sip.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#collection" className="bg-gold hover:bg-gold-hover text-onyx font-bold px-10 py-5 rounded-full transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm group">
              <span>Explore The Collection</span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-bold px-10 py-5 rounded-full transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              <span>Find Near Me</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-40"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

const FlavorShowcase = ({ onAddToCart }: { onAddToCart: (flavor: Flavor) => void }) => {
  const [activeFlavor, setActiveFlavor] = useState(FLAVORS[0]);

  return (
    <section id="collection" className="py-32 bg-onyx relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
              The <span className="text-gold">Collection</span>
            </h2>
            <p className="text-white/40 max-w-md text-lg">
              Each variant is a masterclass in complexity. Pick your vibe.
            </p>
          </div>
          <div className="flex gap-4">
            {FLAVORS.map((f) => (
              <button 
                key={f.id}
                onClick={() => setActiveFlavor(f)}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeFlavor.id === f.id ? 'bg-gold text-onyx' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
              >
                {f.name.split(' ')[1] || f.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Flavor Visual */}
          <div className="relative aspect-[3/4] md:aspect-square group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="w-full h-full relative"
              >
                <div 
                  className="absolute inset-0 rounded-3xl blur-[100px] opacity-30 transition-colors duration-1000"
                  style={{ backgroundColor: activeFlavor.color }}
                />
                <img 
                  src={activeFlavor.image} 
                  alt={activeFlavor.name}
                  className="w-full h-full object-cover rounded-3xl viscous-shadow relative z-10 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Note Tags */}
                <div className="absolute top-8 left-8 z-20 flex flex-col gap-2">
                  {activeFlavor.notes.map((note, idx) => (
                    <motion.span 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      key={note} 
                      className="bg-onyx/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold"
                    >
                      {note}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flavor Details */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-4xl md:text-6xl font-display font-bold">{activeFlavor.name}</h3>
                  <span className="text-3xl font-display font-bold text-gold">${activeFlavor.price}</span>
                </div>
                <p className="text-gold font-serif italic text-xl mb-8">{activeFlavor.tagline}</p>
                <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-xl">
                  {activeFlavor.description}
                </p>

                {/* Stats */}
                <div className="space-y-6 mb-12">
                  {Object.entries(activeFlavor.stats).map(([key, val]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
                        <span>{key}</span>
                        <span>{val}/5</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${((val as number) / 5) * 100}%` }}
                          transition={{ duration: 1, ease: "circOut" }}
                          className="h-full bg-gold"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => onAddToCart(activeFlavor)}
                    className="bg-white text-onyx font-bold px-8 py-4 rounded-full transition-all flex items-center gap-2 uppercase tracking-widest text-xs hover:bg-gold"
                  >
                    <ShoppingBag size={18} />
                    <span>Add to Bag</span>
                  </button>
                  <button className="border border-white/10 hover:border-white/30 text-white font-bold px-8 py-4 rounded-full transition-all flex items-center gap-2 uppercase tracking-widest text-xs">
                    <span>Taste Profile</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const StorySection = () => {
  return (
    <section id="our-story" className="py-32 bg-onyx border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-gold font-display font-bold uppercase tracking-[0.3em] text-xs mb-6 block">The Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-10 leading-[0.9]">
              Complexity <br />
              <span className="italic font-serif font-normal text-white/40">is the</span> <br />
              New Luxury.
            </h2>
            <div className="space-y-8 text-white/60 text-lg font-light leading-relaxed max-w-xl">
              <p>
                In a world of simple syrups and one-note sodas, ONYX stands as a defiant masterpiece. Born from a 19th-century apothecary's secret, we've refined the "23" for the modern palate.
              </p>
              <p>
                We don't believe in "refreshment" as a utility. We believe in flavor as an event. Every sip is a journey through spice, fruit, and botanical depth.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4">
              <div className="w-16 h-px bg-gold" />
              <span className="text-xs font-bold uppercase tracking-widest">Read the Full Manifesto</span>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden viscous-shadow">
              <img 
                src="https://picsum.photos/seed/onyx-story/1200/1500" 
                alt="Brand Story" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-gold p-12 rounded-3xl hidden md:block">
              <span className="text-onyx text-6xl font-display font-bold block mb-2">23</span>
              <span className="text-onyx text-xs font-bold uppercase tracking-widest block leading-tight">Secret <br />Notes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StoreLocator = () => {
  return (
    <section className="py-32 bg-onyx relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-12">
          Thirsty <span className="text-gradient-gold italic font-serif font-normal">Now?</span>
        </h2>
        <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 p-2 rounded-full flex items-center mb-16">
          <div className="flex-1 px-8 text-left text-white/40 text-sm font-medium">
            Enter your zip code...
          </div>
          <button className="bg-white text-onyx font-bold px-8 py-4 rounded-full transition-all uppercase tracking-widest text-xs hover:bg-gold">
            Find Onyx
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {['Whole Foods', 'Target', '7-Eleven', 'Kroger'].map(store => (
            <div key={store} className="flex items-center justify-center p-8 border border-white/5 rounded-2xl hover:bg-white/5 transition-colors">
              <span className="font-display font-bold text-xl">{store}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-onyx pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <a href="/" className="text-4xl font-display font-bold tracking-tighter text-white mb-8 block">
              ONYX<span className="text-gold">.</span>
            </a>
            <p className="text-white/40 leading-relaxed mb-8">
              The unexplainable original. 23 flavors of pure, unadulterated complexity.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">Shop</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">The Collection</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Limited Editions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Variety Packs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">Company</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">The Journal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white">Join the Club</h4>
            <p className="text-white/40 text-sm mb-6">Get early access to limited flavor drops and the Vault.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button className="bg-gold text-onyx font-bold py-4 rounded-full uppercase tracking-widest text-xs hover:bg-gold-hover transition-all">
                Join The 23
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            © 2026 ONYX BEVERAGE CO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-white/20 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const addToCart = (flavor: Flavor) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === flavor.id);
      if (existing) {
        return prev.map(item => item.id === flavor.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...flavor, quantity: 1 }];
    });
    toast.success(`Added ${flavor.name} to bag`, {
      description: "Ready for the 23-note symphony?",
      style: {
        background: '#0A0A0A',
        color: '#FFFFFF',
        border: '1px solid rgba(212, 175, 55, 0.3)'
      }
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
    toast.info("Item removed from bag");
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      
      <Hero />
      <FlavorShowcase onAddToCart={addToCart} />
      <StorySection />
      <StoreLocator />
      <Footer />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cart={cart}
        clearCart={clearCart}
      />
      
      {/* Sticky Mobile Buy Button */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="w-full bg-gold text-onyx font-bold py-5 rounded-full viscous-shadow flex items-center justify-center gap-3 uppercase tracking-widest text-sm relative"
        >
          <ShoppingBag size={20} />
          <span>Bag ({cartCount})</span>
        </button>
      </div>
    </div>
  );
}
