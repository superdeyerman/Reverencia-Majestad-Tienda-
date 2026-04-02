import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';

const Grid3 = () => {
  const categories = [
    { title: 'Peluquería', label: 'Elite Salon', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000' },
    { title: 'Moda', label: 'Couture', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000' },
    { title: 'Accesorios', label: 'Essentials', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000' }
  ];

  return (
    <section className="bg-white pt-48 pb-24">
      <div className="container mx-auto px-12">
        <div className="grid md:grid-cols-3 gap-1">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
              <div className="absolute inset-0 flex flex-col justify-end p-12">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gold-500 mb-2">{cat.label}</span>
                <h3 className="text-4xl font-serif italic text-white">{cat.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Split50 = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-12">
        <div className="grid lg:grid-cols-2 gap-1 items-center">
          <div className="relative aspect-square overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale"
              alt="Split Left"
            />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale"
              alt="Split Right"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const EditorialBlock = () => {
  return (
    <section className="py-48 bg-white">
      <div className="container mx-auto px-12 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gold-500">The Philosophy</span>
          <h2 className="text-5xl md:text-7xl font-serif italic leading-[1.1] tracking-tight text-zinc-900">
            "La imagen no es solo estética, es una declaración de poder y disciplina personal."
          </h2>
          <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl mx-auto">
            En Reverencia Majestad, curamos cada detalle para que tu presencia sea inolvidable. Una fusión de cuidado capilar de autor y moda de alta gama.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Boletines = () => {
  return (
    <section className="py-48 bg-zinc-50">
      <div className="container mx-auto px-12 text-center max-w-3xl">
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gold-500">The Inner Circle</span>
            <h2 className="text-5xl md:text-7xl font-serif italic tracking-tighter text-zinc-900">
              Únete a la Vanguardia.
            </h2>
          </div>
          <p className="text-zinc-500 text-lg font-light leading-relaxed">
            Acceso exclusivo a nuevas colecciones y eventos privados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <input 
              type="email" 
              placeholder="TU EMAIL" 
              className="flex-1 bg-white border border-zinc-200 px-8 py-5 text-[10px] font-black uppercase tracking-widest focus:border-gold-500 outline-none transition-all"
            />
            <button className="px-12 py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gold-500 hover:text-black transition-all">
              Suscribirse
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <main className="bg-white">
      <Grid3 />
      <Split50 />
      <EditorialBlock />
      <Boletines />
    </main>
  );
};
