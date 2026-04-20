import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="glass-card" style={{ height: '384px' }}>
            <div className="img-bg-white relative skeleton" style={{ height: '256px' }}></div>
            <div className="p-5 flex flex-col flex-grow gap-2" style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '8px' }}>
              <div className="skeleton rounded" style={{ height: '24px', width: '100%', borderRadius: '4px' }}></div>
              <div className="skeleton rounded" style={{ height: '16px', width: '66%', borderRadius: '4px' }}></div>
              <div className="mt-auto flex justify-between gap-4" style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <div className="skeleton rounded" style={{ height: '32px', width: '30%', borderRadius: '4px' }}></div>
                <div className="skeleton rounded" style={{ height: '40px', width: '40%', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center w-full glass-panel" style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h3 className="text-2xl font-semibold mb-2" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>No products found</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="grid"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
      layout
    >
      <AnimatePresence>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProductGrid;
