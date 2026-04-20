import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiHeart, FiShoppingCart, FiStar, FiCheck, FiTruck, FiShield } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { productAPI } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productAPI.getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
        <div className="skeleton glass-card" style={{ height: '600px' }}></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="skeleton h-10 rounded" style={{ height: '40px', width: '75%' }}></div>
          <div className="skeleton h-6 rounded" style={{ height: '24px', width: '25%' }}></div>
          <div className="skeleton rounded" style={{ height: '128px', width: '100%' }}></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '16rem', textAlign: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px' }}>Product Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{error || "The product you are looking for doesn't exist."}</p>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
    >
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', width: 'fit-content' }}>
        <FiArrowLeft /> Back to products
      </Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'flex-start' }}>
        {/* Left: Image Gallery */}
        <div className="glass-panel" style={{ flex: '1 1 400px', padding: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'white', borderRadius: 'var(--border-radius-md)' }}>
          <motion.img 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            src={product.image} 
            alt={product.title} 
            style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }} 
          />
        </div>

        {/* Right: Details */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: '16px', display: 'inline-block' }}>{product.category}</span>
            <h1 style={{ fontSize: '2.5rem', lineHeight: 1.2, marginBottom: '16px' }}>{product.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#fbbf24' }}>
                <FiStar fill="#fbbf24" />
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{product.rating?.rate}</span>
              </div>
              <span style={{ color: 'var(--text-secondary)' }}>({product.rating?.count} reviews)</span>
            </div>
          </div>

          <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>${product.price.toFixed(2)}</p>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>{product.description}</p>

          <div style={{ height: '1px', background: 'var(--glass-border)', margin: '8px 0' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '8px 16px', borderRadius: 'var(--border-radius-sm)' }}>
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer', padding: '0 8px' }}
              >-</button>
              <span style={{ margin: '0 16px', fontWeight: 600, width: '20px', textAlign: 'center' }}>{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer', padding: '0 8px' }}
              >+</button>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={() => addToCart(product, quantity)}
              style={{ flexGrow: 1, padding: '16px' }}
            >
              <FiShoppingCart /> Add to Cart
            </button>
            <button 
              className="btn-icon" 
              onClick={() => toggleWishlist(product)}
              style={{ width: '56px', height: '56px', background: inWishlist ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-tertiary)' }}
            >
              <FiHeart size={24} fill={inWishlist ? 'var(--danger)' : 'transparent'} color={inWishlist ? 'var(--danger)' : 'var(--text-primary)'} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) minmax(120px, 1fr)', gap: '16px', marginTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <FiTruck /> <span>Free worldwide shipping</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <FiCheck /> <span>Free 30-day returns</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
              <FiShield /> <span>1 year warranty</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
