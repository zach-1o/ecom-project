import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart, FiArrowRight } from 'react-icons/fi';
import { useWishlist } from '../hooks/useWishlist';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist } = useWishlist();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '24px', borderBottom: '1px solid var(--glass-border)' }}>
        <FiHeart size={32} color="var(--danger)" />
        <h1 style={{ fontSize: '2.5rem' }}>Your Wishlist</h1>
        <span className="badge badge-accent" style={{ marginLeft: 'auto', fontSize: '1rem', padding: '8px 16px' }}>{wishlist.length} Items</span>
      </div>

      {wishlist.length === 0 ? (
        <motion.div 
          className="glass-panel" 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ padding: '64px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)', marginBottom: '16px' }}>
            <FiHeart size={40} />
          </div>
          <h2 style={{ fontSize: '1.8rem' }}>Your wishlist is empty</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>Save your favorite items here to easily find them later or share with friends.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Explore Products <FiArrowRight />
          </Link>
        </motion.div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
