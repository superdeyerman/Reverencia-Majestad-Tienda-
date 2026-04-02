import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface UserData {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Client' | 'VIP';
  status: 'Active' | 'Inactive' | 'Pending';
  joinedDate: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateCartQuantity: (id: number, quantity: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  products: Product[];
  users: UserData[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Corte de Autor 'Majestad'",
    price: 120,
    category: "Servicios",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Vestido de Seda 'Reverencia'",
    price: 4200,
    category: "Ropa",
    image: "https://images.unsplash.com/photo-1539109132314-34a9c655a8c8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Bolso de Oro 'Medusa'",
    price: 1450,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Tratamiento de Oro 24K",
    price: 350,
    category: "Servicios",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Blazer de Terciopelo",
    price: 2100,
    category: "Ropa",
    image: "https://images.unsplash.com/photo-1594932224030-94555581f2d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Gafas de Sol 'Firma'",
    price: 550,
    category: "Accesorios",
    image: "https://images.unsplash.com/photo-1511499767390-a7335958beba?auto=format&fit=crop&q=80&w=800"
  }
];

const INITIAL_USERS: UserData[] = [
  { id: 1, name: "Elena Vance", email: "elena@vogue.com", role: "VIP", status: "Active", joinedDate: "2026-01-15" },
  { id: 2, name: "Julian Rossi", email: "julian@luxury.it", role: "Admin", status: "Active", joinedDate: "2025-11-20" },
  { id: 3, name: "Sofia Loren", email: "sofia@majestad.es", role: "Editor", status: "Active", joinedDate: "2026-02-10" },
  { id: 4, name: "Marcus Aurelius", email: "marcus@rome.it", role: "Client", status: "Inactive", joinedDate: "2026-03-05" },
  { id: 5, name: "Isabella D'Este", email: "isabella@mantua.it", role: "VIP", status: "Pending", joinedDate: "2026-03-28" },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [users] = useState<UserData[]>(INITIAL_USERS);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      isCartOpen,
      setIsCartOpen,
      products,
      users
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
