import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiHexagon } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const Navbar = () => {
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'text-accent-primary' : 'text-text-primary hover:text-accent-secondary';

  return (
    <nav className="glass-nav flex items-center h-16 w-full" style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container flex justify-between items-center w-full h-full">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-accent-secondary" style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          <FiHexagon size={28} color="var(--accent-primary)" style={{ WebkitTextFillColor: 'initial' }} />
          <span>Aura Shop</span>
        </Link>
        <div className="flex items-center gap-6 font-medium">
          <Link to="/" className={isActive('/')} style={{ transition: 'color var(--transition-fast)', color: location.pathname === '/' ? 'var(--accent-primary)' : 'inherit' }}>Home</Link>
          <Link to="/products" className={isActive('/products')} style={{ transition: 'color var(--transition-fast)', color: location.pathname === '/products' ? 'var(--accent-primary)' : 'inherit' }}>Products</Link>
          <div className="flex items-center gap-4 ml-4">
            <Link to="/wishlist" className="btn-icon relative w-10 h-10 flex items-center justify-center">
              <FiHeart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-danger text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold" style={{ backgroundColor: 'var(--danger)', fontSize: '10px' }}>
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="btn-icon relative w-10 h-10 flex items-center justify-center">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold" style={{ backgroundColor: 'var(--accent-primary)', fontSize: '10px' }}>
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
