import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiArrowRight, FiShield, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, subtotal, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + tax + shipping;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '24px', borderBottom: '1px solid var(--glass-border)', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <FiShoppingCart size={32} color="var(--accent-primary)" />
          <h1 style={{ fontSize: '2.5rem' }}>Shopping Cart</h1>
          <span className="badge badge-accent" style={{ fontSize: '1rem', padding: '8px 16px' }}>{totalItems} Items</span>
        </div>
        
        {cartItems.length > 0 && (
          <button onClick={clearCart} className="btn btn-secondary" style={{ color: 'var(--danger)', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiTrash2 /> Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <motion.div 
          className="glass-panel" 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ padding: '64px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', marginBottom: '16px' }}>
            <FiShoppingCart size={40} />
          </div>
          <h2 style={{ fontSize: '1.8rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Start Shopping <FiArrowRight />
          </Link>
        </motion.div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '300px' }}>
            {cartItems.map((item, index) => (
              <motion.div 
                key={item.productId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CartItem item={item} />
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="glass-panel" 
            style={{ width: '100%', maxWidth: '400px', flexShrink: 0, padding: '32px', position: 'sticky', top: '100px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Order Summary</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Estimated Tax (8%)</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                  {shipping === 0 ? <span style={{ color: 'var(--success)' }}>Free</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--glass-border)', margin: '24px 0' }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>${total.toFixed(2)}</span>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}
              onClick={handleCheckout}
            >
              Proceed to Checkout <FiArrowRight />
            </button>

            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <FiShield /> <span>Secure Checkout Processing</span>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Cart;
