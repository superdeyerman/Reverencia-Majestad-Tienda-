import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut, 
  TrendingUp,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard = () => {
  const { products, users } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const stats = [
    { label: 'Ingresos Mensuales', value: '$124,500', icon: TrendingUp, color: 'text-emerald-500' },
    { label: 'Órdenes Pendientes', value: '42', icon: ShoppingBag, color: 'text-gold-500' },
    { label: 'Membresías VIP', value: '1,204', icon: Users, color: 'text-sky-500' },
  ];

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="h-[60vh] flex flex-col items-center justify-center gap-6"
        >
          <div className="w-16 h-[1px] bg-gold-500/20 relative overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gold-500"
            />
          </div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-[0.4em] font-black">Sincronizando Archivos...</p>
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/5 divide-x divide-white/5 bg-luxury-dark/50">
              {stats.map((stat, i) => (
                <div key={i} className="p-12 space-y-6 group hover:bg-white/[0.02] transition-colors">
                  <div className="flex justify-between items-start">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{stat.label}</p>
                    <stat.icon size={16} className="text-gold-500/50 group-hover:text-gold-500 transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-5xl font-serif font-medium text-white tracking-tighter">{stat.value}</h3>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
                      <TrendingUp size={12} />
                      <span>+12.5% VS MES ANTERIOR</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="flex justify-between items-end border-b border-white/5 pb-8">
                <div>
                  <h3 className="text-3xl font-serif italic text-white mb-2">Últimos Pedidos</h3>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Transacciones en tiempo real</p>
                </div>
                <button className="text-[10px] text-gold-500 uppercase tracking-widest font-black border border-gold-500/20 px-6 py-3 hover:bg-gold-500 hover:text-black transition-all">
                  Descargar Reporte
                </button>
              </div>

              <div className="grid gap-4">
                {[1, 2, 3, 4, 5].map((order) => (
                  <div key={order} className="grid grid-cols-4 items-center p-8 bg-luxury-dark/30 border border-white/5 hover:border-gold-500/30 transition-all group">
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">ID Pedido</p>
                      <p className="text-sm font-mono text-zinc-300">#RM-2026-{1000 + order}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Cliente</p>
                      <p className="text-sm text-white font-medium">Usuario Premium</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Estado</p>
                      <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Procesado</span>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-serif text-gold-500">$2,450.00</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 'products':
        return (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1"
          >
            {products.map((product) => (
              <div key={product.id} className="bg-luxury-dark/50 border border-white/5 p-8 space-y-6 group hover:bg-white/[0.02] transition-all">
                <div className="aspect-[4/5] relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md text-[9px] font-black text-gold-500 uppercase tracking-widest border border-white/10">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xl font-serif italic text-white">{product.name}</h4>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <p className="text-2xl font-serif text-gold-500">${product.price.toLocaleString()}</p>
                    <button className="p-3 border border-white/10 text-zinc-500 hover:text-gold-500 hover:border-gold-500 transition-all">
                      <Settings size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button className="aspect-[4/5] border border-dashed border-white/10 flex flex-col items-center justify-center gap-6 text-zinc-500 hover:border-gold-500/50 hover:text-gold-500 transition-all group bg-luxury-dark/20">
              <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-black transition-all">
                <Package size={24} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Nuevo Producto</span>
            </button>
          </motion.div>
        );
      case 'users':
        return (
          <motion.div
            key="users"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="flex justify-between items-end border-b border-white/5 pb-8">
              <div>
                <h3 className="text-3xl font-serif italic text-white mb-2">Gestión de Usuarios</h3>
                <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Control de accesos y roles</p>
              </div>
              <button className="px-8 py-4 bg-gold-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
                Añadir Usuario
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-left">
                    <th className="p-6 text-[10px] text-zinc-500 uppercase tracking-widest font-black">Usuario</th>
                    <th className="p-6 text-[10px] text-zinc-500 uppercase tracking-widest font-black">Rol</th>
                    <th className="p-6 text-[10px] text-zinc-500 uppercase tracking-widest font-black">Estado</th>
                    <th className="p-6 text-[10px] text-zinc-500 uppercase tracking-widest font-black">Fecha de Registro</th>
                    <th className="p-6 text-[10px] text-zinc-500 uppercase tracking-widest font-black text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((user) => (
                    <tr key={user.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-zinc-900 border border-white/5 flex items-center justify-center text-gold-500 font-serif italic">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm text-white font-medium">{user.name}</p>
                            <p className="text-[10px] text-zinc-500 font-mono">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 border ${
                          user.role === 'Admin' ? 'border-gold-500/50 text-gold-500' : 
                          user.role === 'VIP' ? 'border-emerald-500/50 text-emerald-500' :
                          'border-white/10 text-zinc-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            user.status === 'Active' ? 'bg-emerald-500' :
                            user.status === 'Pending' ? 'bg-gold-500' :
                            'bg-zinc-600'
                          }`} />
                          <span className="text-[10px] text-zinc-300 uppercase tracking-widest">{user.status}</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{user.joinedDate}</p>
                      </td>
                      <td className="p-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-zinc-500 hover:text-white transition-colors" title="Ver Detalles">
                            <Eye size={14} />
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-gold-500 transition-colors" title="Editar Rol">
                            <Edit size={14} />
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-red-500 transition-colors" title="Eliminar Usuario">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-12"
          >
            <div className="flex justify-between items-end border-b border-white/5 pb-8">
              <div>
                <h3 className="text-3xl font-serif italic text-white mb-2">Configuración</h3>
                <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Parámetros del sistema</p>
              </div>
              <button className="px-8 py-4 bg-gold-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
                Guardar Cambios
              </button>
            </div>

            <div className="space-y-12">
              <div className="space-y-8">
                <h4 className="text-[10px] text-gold-500 uppercase tracking-[0.4em] font-black">Identidad de Marca</h4>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Nombre Comercial</label>
                    <input type="text" defaultValue="REVERENCIA MAJESTAD" className="w-full bg-luxury-dark border border-white/10 p-4 text-sm text-white focus:border-gold-500 outline-none transition-colors font-serif italic" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Email Corporativo</label>
                    <input type="email" defaultValue="luxury@reverencia.com" className="w-full bg-luxury-dark border border-white/10 p-4 text-sm text-white focus:border-gold-500 outline-none transition-colors font-mono" />
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h4 className="text-[10px] text-gold-500 uppercase tracking-[0.4em] font-black">Preferencias Globales</h4>
                <div className="grid gap-4">
                  {[
                    { label: 'Modo Mantenimiento', desc: 'Desactiva la tienda pública temporalmente.' },
                    { label: 'Notificaciones Push', desc: 'Alertas inmediatas para nuevas órdenes.' },
                    { label: 'Sincronización Stock', desc: 'Actualización automática de inventario.' }
                  ].map((pref, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-luxury-dark/30 border border-white/5">
                      <div>
                        <p className="text-sm text-white font-medium">{pref.label}</p>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">{pref.desc}</p>
                      </div>
                      <div className="w-12 h-6 bg-zinc-800 rounded-full relative cursor-pointer group">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-zinc-600 rounded-full group-hover:bg-gold-500 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black flex text-zinc-100 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      <aside className="w-20 lg:w-72 bg-luxury-black border-r border-white/5 flex flex-col z-50 transition-all duration-500">
        <div className="p-8 lg:p-12 border-b border-white/5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-4"
          >
            <div className="w-10 h-10 bg-gold-500 flex items-center justify-center">
              <span className="text-black font-black text-xs">RM</span>
            </div>
            <h1 className="hidden lg:block text-gold-500 font-serif font-bold tracking-[0.4em] text-xs uppercase">Admin</h1>
          </motion.div>
        </div>
        
        <nav className="flex-1 p-4 lg:p-8 space-y-4">
          {[
            { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'products', label: 'Productos', icon: Package },
            { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
            { id: 'users', label: 'Usuarios', icon: Users },
            { id: 'settings', label: 'Ajustes', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-6 px-4 py-5 transition-all relative group ${
                activeTab === item.id 
                  ? 'text-white' 
                  : 'text-zinc-600 hover:text-zinc-200'
              }`}
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/[0.03] border-l-2 border-gold-500"
                  transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                />
              )}
              <div className="relative z-10 flex items-center gap-6">
                <item.icon size={18} className={activeTab === item.id ? 'text-gold-500' : 'text-zinc-600 group-hover:text-gold-500/50 transition-colors'} />
                <span className="hidden lg:block text-[10px] font-black uppercase tracking-[0.3em]">{item.label}</span>
              </div>
            </button>
          ))}
        </nav>

        <div className="p-4 lg:p-8 border-t border-white/5">
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-6 px-4 py-5 text-zinc-600 hover:text-red-500 transition-all group"
          >
            <LogOut size={18} />
            <span className="hidden lg:block text-[10px] font-black uppercase tracking-[0.3em]">Salir</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(circle_at_50%_0%,_#1a1a1a_0%,_#050505_100%)]">
        <header className="sticky top-0 z-40 bg-luxury-black/80 backdrop-blur-2xl border-b border-white/5 px-8 lg:px-16 py-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-serif italic text-white capitalize tracking-tight">{activeTab}</h2>
            <div className="h-4 w-[1px] bg-white/10" />
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.4em] font-black">Reverencia Majestad</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-[10px] font-black text-white uppercase tracking-widest">Admin User</p>
              <p className="text-[9px] text-gold-500 uppercase tracking-[0.2em] font-bold">Super Admin</p>
            </div>
            <div className="w-12 h-12 bg-zinc-900 border border-white/5 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
              <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <div className="p-8 lg:p-16">
          <AnimatePresence mode="wait">
            {renderTabContent()}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
