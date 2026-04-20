import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiStar, FiTruck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Custom hook for query params
  const { search } = useLocation();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const products = await productAPI.getAllProducts();
        setFeaturedProducts(products.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch featured products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px', width: '100%' }}>
      {/* Hero Section */}
      <motion.section 
        className="glass-panel"
        style={{ padding: '64px 32px', borderRadius: 'var(--border-radius-lg)', position: 'relative', overflow: 'hidden' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--accent-primary)', filter: 'blur(100px)', opacity: 0.3, borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '300px', height: '300px', background: 'var(--accent-secondary)', filter: 'blur(100px)', opacity: 0.2, borderRadius: '50%' }}></div>
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '600px' }}>
          <h1 style={{ fontSize: '3.5rem', lineHeight: 1.2, marginBottom: '24px', background: 'linear-gradient(to right, #fff, #a0a0b0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Elevate Your Everyday Style
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '32px' }}>
            Discover our curated collection of premium electronics, fashion, and lifestyle products designed for the modern aesthetic.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1.1rem' }}>
              Shop Now <FiArrowRight />
            </Link>
            <Link to="/products?category=electronics" className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1.1rem' }}>
              Explore Electronics
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        {[
          { icon: <FiTruck size={32} />, title: "Free Shipping", desc: "On all orders over $100" },
          { icon: <FiStar size={32} />, title: "Premium Quality", desc: "Crafted with excellence" },
          { icon: <FiShoppingBag size={32} />, title: "Secure Checkout", desc: "100% protected payments" }
        ].map((feature, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--accent-primary)', background: 'rgba(99, 102, 241, 0.1)', padding: '16px', borderRadius: '50%' }}>
              {feature.icon}
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products Carousel */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Featured Collection</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Our most popular products this week.</p>
          </div>
          <Link to="/products" style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
            View All <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '24px' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass-card skeleton" style={{ minWidth: '280px', height: '380px' }}></div>
            ))}
          </div>
        ) : (
          <div style={{ width: '100%', overflow: 'hidden' }}>
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                960: { slidesPerView: 3 },
                1280: { slidesPerView: 4 }
              }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true, el: '.swiper-pagination-custom', type: 'bullets' }}
              style={{ paddingBottom: '48px' }}
            >
              {featuredProducts.map(product => (
                <SwiperSlide key={product.id} style={{ height: 'auto' }}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
              <div className="swiper-pagination-custom" style={{ textAlign: 'center', marginTop: '20px' }}></div>
            </Swiper>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
