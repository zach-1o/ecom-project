import React from 'react';
import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
      <div className="img-bg-white" style={{ width: '96px', height: '96px', padding: '8px', flexShrink: 0, borderRadius: 'var(--border-radius-sm)' }}>
        <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>

      <div style={{ flexGrow: 1, minWidth: '200px' }}>
        <Link to={`/products/${product.id}`} style={{ fontWeight: 600, fontSize: '1.125rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.title}
        </Link>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '4px' }}>{product.category}</p>
        <p style={{ fontWeight: 'bold', color: 'var(--accent-primary)', marginTop: '8px', fontSize: '1.1rem' }}>${product.price.toFixed(2)}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginLeft: 'auto' }}>
        <div className="glass-panel" style={{ padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: 'var(--border-radius-sm)' }}>
          <button
            style={{ width: '32px', height: '32px', border: 'none', background: 'transparent', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}
            onClick={() => updateQuantity(product.id, quantity - 1)}
          >
            <FiMinus size={16} />
          </button>
          <span style={{ width: '32px', textAlign: 'center', fontWeight: 500 }}>{quantity}</span>
          <button
            style={{ width: '32px', height: '32px', border: 'none', background: 'transparent', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}
            onClick={() => updateQuantity(product.id, quantity + 1)}
          >
            <FiPlus size={16} />
          </button>
        </div>

        <div style={{ textAlign: 'right', width: '80px' }}>
          <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${(product.price * quantity).toFixed(2)}</p>
        </div>

        <button
          className="btn-icon"
          style={{ width: '40px', height: '40px', flexShrink: 0, color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
          onClick={() => removeFromCart(product.id)}
        >
          <FiTrash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
