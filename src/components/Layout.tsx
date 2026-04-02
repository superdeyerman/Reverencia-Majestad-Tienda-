import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Search, User, Instagram, Facebook, Twitter } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current && dotRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
        dotRef.current.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 2}px, 0)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden lg:block" />
      <div ref={dotRef} className="custom-cursor-dot hidden lg:block" />
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-white pt-32 pb-12 border-t border-zinc-100">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <h2 className="text-2xl font-serif tracking-[0.2em] font-black text-zinc-900">
              REVERENCIA <span className="italic text-gold-500">MAJESTAD</span>
            </h2>
            <p className="text-zinc-500 max-w-sm text-sm font-light leading-relaxed">
              Redefiniendo el lujo moderno a través de la provocación y la elegancia atemporal.
            </p>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-[0.4em]">Boutique</h4>
            <ul className="space-y-4 text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Colecciones</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Nuevas Llegadas</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Sostenibilidad</a></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-[0.4em]">Servicios</h4>
            <ul className="space-y-4 text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Envíos</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-zinc-100 gap-8">
          <p className="text-[8px] text-zinc-400 uppercase tracking-[0.4em] font-black">
            © 2026 REVERENCIA MAJESTAD.
          </p>
          <div className="flex gap-12">
            <Link to="/admin" className="text-[8px] text-zinc-400 uppercase tracking-[0.4em] hover:text-zinc-900 transition-colors">Admin</Link>
            <a href="#" className="text-[8px] text-zinc-400 uppercase tracking-[0.4em] hover:text-zinc-900 transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Navbar = () => {
  const { setIsCartOpen, cart } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Colecciones', href: '#collections' },
    { label: 'Experiencia', href: '#experience' },
    { label: 'Historia', href: '#story' },
    { label: 'Boutique', href: '#boutique' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 ${isScrolled ? 'bg-white/95 backdrop-blur-2xl py-6 border-b border-zinc-100 text-zinc-900' : 'bg-transparent py-12 text-white'}`}>
        <div className="container mx-auto px-12 flex items-center justify-between">
          {/* Logo Left */}
          <Link to="/" className="text-xl font-serif tracking-[0.3em] font-black group flex-1">
            REVERENCIA <span className="italic text-gold-500">MAJESTAD</span>
          </Link>

          {/* Menu Center */}
          <div className="hidden lg:flex gap-12 justify-center flex-[2]">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 hover:opacity-100 hover:text-gold-500 transition-all">
                {link.label}
              </a>
            ))}
          </div>

          {/* Icons Right */}
          <div className="flex items-center gap-8 justify-end flex-1">
            <button className="hover:text-gold-500 transition-colors hidden sm:block">
              <Search size={18} />
            </button>
            <button 
              onClick={() => navigate('/admin')}
              className="hover:text-gold-500 transition-colors"
            >
              <User size={18} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative hover:text-gold-500 transition-colors"
            >
              <ShoppingBag size={18} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold-500 text-black text-[8px] font-black rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden hover:text-gold-500 transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-luxury-black z-[100] flex flex-col"
          >
            <div className="p-12 flex justify-between items-center border-b border-white/5">
              <span className="text-gold-500 font-serif italic text-xl">Menú</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center p-12 space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-5xl md:text-7xl font-serif italic text-white hover:text-gold-500 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <div className="p-12 border-t border-white/5 flex justify-between items-center">
              <div className="flex gap-8">
                <Instagram size={20} className="text-zinc-500" />
                <Twitter size={20} className="text-zinc-500" />
                <Facebook size={20} className="text-zinc-500" />
              </div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest">© 2026 RM</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
