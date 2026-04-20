import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      layout
    >
      <div className="img-bg-white relative h-64 overflow-hidden group">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
          style={{ transition: 'transform 0.5s ease', maxWidth: '100%', height: '100%' }}
        />
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-4 right-4 btn-icon w-10 h-10"
          style={{ opacity: 0.9, color: inWishlist ? 'var(--danger)' : 'var(--bg-tertiary)', border: '1px solid var(--glass-border)' }}
        >
          <FiHeart size={20} fill={inWishlist ? 'var(--danger)' : 'transparent'} />
        </button>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-2">
          <Link to={`/products/${product.id}`} style={{ flex: 1 }}>
            <h3 className="text-lg font-semibold" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '3rem' }}>
              {product.title}
            </h3>
          </Link>
          <span className="badge badge-accent whitespace-nowrap text-xs text-center">{product.category}</span>
        </div>

        <div className="flex items-center gap-1 mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <FiStar fill="#fbbf24" color="#fbbf24" />
          <span>{product.rating?.rate} ({product.rating?.count} reviews)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
          >
            <FiShoppingCart /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
