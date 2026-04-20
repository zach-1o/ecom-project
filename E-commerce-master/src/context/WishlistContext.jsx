import React, { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const titleLimit = (title) => title.length > 20 ? title.substring(0, 20) + '...' : title;

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        toast.info(`Removed ${titleLimit(product.title)} from Wishlist`, { theme: "dark" });
        return prev.filter(item => item.id !== product.id);
      }
      toast.success(`Added ${titleLimit(product.title)} to Wishlist!`, { theme: "dark" });
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => wishlist.some(item => item.id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
