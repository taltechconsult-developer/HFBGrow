import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColour?: string) => { success: boolean; message: string };
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  discountCode: string;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  total: number;
  totalItemsCount: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('furnihub_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountRate, setDiscountRate] = useState<number>(0);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('furnihub_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to persist cart', e);
    }
  }, [items]);

  const addToCart = (product: Product, quantity = 1, selectedColour?: string) => {
    // Check inventory stock limit
    const existing = items.find(i => i.productId === product.id);
    const currentQty = existing ? existing.quantity : 0;
    const requestedQty = currentQty + quantity;

    if (requestedQty > product.stockQuantity) {
      return {
        success: false,
        message: `Only ${product.stockQuantity} items in stock. You already have ${currentQty} in your cart.`,
      };
    }

    if (product.stockQuantity <= 0) {
      return {
        success: false,
        message: `${product.name} is currently out of stock.`,
      };
    }

    setItems(prev => {
      const index = prev.findIndex(i => i.productId === product.id);
      if (index > -1) {
        const copy = [...prev];
        copy[index] = {
          ...copy[index],
          quantity: requestedQty,
          selectedColour: selectedColour || copy[index].selectedColour || product.colour,
        };
        return copy;
      } else {
        return [
          ...prev,
          {
            productId: product.id,
            product,
            quantity,
            selectedColour: selectedColour || product.colour,
          },
        ];
      }
    });

    return {
      success: true,
      message: `Added ${product.name} to cart.`,
    };
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          // Prevent exceeding available stock
          const maxStock = item.product.stockQuantity || 10;
          const finalQty = Math.min(quantity, maxStock);
          return { ...item, quantity: finalQty };
        }
        return item;
      });
    });
  };

  const removeFromCart = (productId: string) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setDiscountCode('');
    setDiscountRate(0);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'FURNI10') {
      setDiscountCode('FURNI10');
      setDiscountRate(0.10); // 10% discount
      return { success: true, message: 'Coupon applied! 10% discount added.' };
    } else if (cleanCode === 'WELCOME5') {
      setDiscountCode('WELCOME5');
      setDiscountRate(0.05);
      return { success: true, message: 'Coupon applied! 5% welcome discount added.' };
    }
    return { success: false, message: 'Invalid or expired promotional code.' };
  };

  const removeCoupon = () => {
    setDiscountCode('');
    setDiscountRate(0);
  };

  const subtotal = items.reduce((sum, item) => {
    const price = item.product.discountPrice || item.product.price;
    return sum + (price * item.quantity);
  }, 0);

  // Free delivery threshold: ₦500,000; default fee: ₦15,000 (if cart is not empty)
  const deliveryFee = items.length === 0 ? 0 : (subtotal >= 500000 ? 0 : 15000);
  const discount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal + deliveryFee - discount);
  const totalItemsCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        deliveryFee,
        discount,
        discountCode,
        applyCoupon,
        removeCoupon,
        total,
        totalItemsCount,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
