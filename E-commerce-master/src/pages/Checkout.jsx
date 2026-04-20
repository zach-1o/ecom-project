import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiShield, FiArrowLeft, FiPackage } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP Code is required'),
  cardNumber: yup.string().length(16, 'Card number must be 16 digits').required('Card number is required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Expiry must be MM/YY').required('Expiry is required'),
  cvv: yup.string().length(3, 'CVV must be 3 digits').required('CVV is required'),
}).required();

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + tax + shipping;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    // Simulate API call
    setTimeout(() => {
      setOrderDetails({
        orderNumber: Math.random().toString(36).substr(2, 9).toUpperCase(),
        ...data
      });
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (cartItems.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <motion.div 
        className="glass-panel"
        style={{ maxWidth: '600px', margin: '40px auto', padding: '64px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div style={{ color: 'var(--success)' }}>
          <FiCheckCircle size={80} />
        </div>
        <h1 style={{ fontSize: '2.5rem' }}>Order Confirmed!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Thank you for your purchase, {orderDetails.firstName}. Your order has been received and is currently being processed.
        </p>
        <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--border-radius-md)', width: '100%', marginTop: '16px' }}>
          <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Order Number:</span>
            <span style={{ fontWeight: 600 }}>#{orderDetails.orderNumber}</span>
          </p>
          <p style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Confirmation Email:</span>
            <span style={{ fontWeight: 600 }}>{orderDetails.email}</span>
          </p>
        </div>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '24px', width: '100%' }}>
          Continue Shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '24px', borderBottom: '1px solid var(--glass-border)' }}>
        <Link to="/cart" className="btn-icon">
          <FiArrowLeft />
        </Link>
        <h1 style={{ fontSize: '2.5rem' }}>Checkout</h1>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)' }}>
          <FiShield /> <span style={{ fontWeight: 500 }}>SSL Encrypted</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'flex-start' }}>
        <motion.div 
          style={{ flex: '1 1 500px', minWidth: '300px' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Shipping Details */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ background: 'var(--accent-primary)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '1rem', color: 'white' }}>1</span>
                Shipping Information
              </h2>
              
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div className="input-group">
                    <label>First Name</label>
                    <input {...register("firstName")} className="input-field" placeholder="John" />
                    {errors.firstName && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.firstName.message}</span>}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div className="input-group">
                    <label>Last Name</label>
                    <input {...register("lastName")} className="input-field" placeholder="Doe" />
                    {errors.lastName && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.lastName.message}</span>}
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input {...register("email")} className="input-field" placeholder="john@example.com" />
                {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.email.message}</span>}
              </div>

              <div className="input-group">
                <label>Street Address</label>
                <input {...register("address")} className="input-field" placeholder="123 Main St" />
                {errors.address && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.address.message}</span>}
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: 2, minWidth: '150px' }}>
                  <div className="input-group">
                    <label>City</label>
                    <input {...register("city")} className="input-field" placeholder="New York" />
                    {errors.city && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.city.message}</span>}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: '100px' }}>
                  <div className="input-group">
                    <label>ZIP Code</label>
                    <input {...register("zip")} className="input-field" placeholder="10001" />
                    {errors.zip && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.zip.message}</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ background: 'var(--accent-primary)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '1rem', color: 'white' }}>2</span>
                Payment Method
              </h2>

              <div className="input-group">
                <label>Card Number</label>
                <input {...register("cardNumber")} className="input-field" placeholder="0000 0000 0000 0000" maxLength="16" />
                {errors.cardNumber && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.cardNumber.message}</span>}
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '120px' }}>
                  <div className="input-group">
                    <label>Expiry Date</label>
                    <input {...register("expiry")} className="input-field" placeholder="MM/YY" maxLength="5" />
                    {errors.expiry && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.expiry.message}</span>}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: '120px' }}>
                  <div className="input-group">
                    <label>CVV</label>
                    <input {...register("cvv")} type="password" className="input-field" placeholder="123" maxLength="3" />
                    {errors.cvv && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '4px' }}>{errors.cvv.message}</span>}
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '20px', fontSize: '1.2rem', width: '100%' }}>
              Pay ${total.toFixed(2)}
            </button>
          </form>
        </motion.div>

        {/* Order Summary Sidebar */}
        <motion.div 
          className="glass-panel"
          style={{ width: '100%', maxWidth: '400px', flexShrink: 0, padding: '32px', position: 'sticky', top: '100px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiPackage /> Order Summary
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '300px', overflowY: 'auto', paddingRight: '8px' }}>
            {cartItems.map((item) => (
              <div key={item.productId} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '4px', padding: '4px', flexShrink: 0, position: 'relative' }}>
                  <img src={item.product.image} alt={item.product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  <span className="badge" style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--accent-primary)', color: 'white', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', fontSize: '10px' }}>
                    {item.quantity}
                  </span>
                </div>
                <div style={{ flexGrow: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 500, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.product.title}</p>
                </div>
                <div style={{ fontWeight: 600 }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ height: '1px', background: 'var(--glass-border)', margin: '24px 0' }}></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Estimated Tax</span>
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

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>${total.toFixed(2)}</span>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
