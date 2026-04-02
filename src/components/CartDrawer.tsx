import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateCartQuantity } = useApp();
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-luxury-black/80 backdrop-blur-xl z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-12 flex items-center justify-between border-b border-zinc-100">
              <h2 className="text-2xl font-serif italic text-zinc-900">Tu Bolsa ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-zinc-400 hover:text-gold-500 transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-12 space-y-12">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <ShoppingBag size={48} className="text-zinc-100" />
                  <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em]">Tu bolsa está vacía</p>
                  <button onClick={() => setIsCartOpen(false)} className="text-gold-500 text-[10px] font-black uppercase tracking-[0.3em] border-b border-gold-500 pb-1">Continuar Comprando</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-8 group">
                    <div className="w-24 aspect-[3/4] bg-zinc-50 overflow-hidden border border-zinc-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="text-lg font-serif italic text-zinc-900">{item.name}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-zinc-300 hover:text-red-500 transition-colors">
                          <X size={14} />
                        </button>
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">{item.category}</p>
                      <div className="flex justify-between items-end pt-4">
                        <div className="flex items-center gap-4 border border-zinc-100 px-3 py-1">
                          <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="text-zinc-400 hover:text-zinc-900">-</button>
                          <span className="text-xs font-mono">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="text-zinc-400 hover:text-zinc-900">+</button>
                        </div>
                        <p className="text-lg font-serif text-gold-500">${(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-12 bg-zinc-50 border-t border-zinc-100 space-y-8">
                <div className="flex justify-between items-end">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Subtotal</p>
                  <p className="text-3xl font-serif text-zinc-900">${total.toLocaleString()}</p>
                </div>
                <button className="w-full bg-luxury-black text-white py-6 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gold-500 hover:text-black transition-all shadow-xl">
                  Finalizar Compra
                </button>
                <p className="text-[8px] text-zinc-400 text-center uppercase tracking-widest">Impuestos y envío calculados al finalizar</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
