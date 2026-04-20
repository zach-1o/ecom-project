import React from 'react';

const Filters = ({ categories, selectedCategory, setSelectedCategory, priceRange, setPriceRange, sortBy, setSortBy }) => {
  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full lg:w-72 flex-shrink-0" style={{ height: 'fit-content', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', flexShrink: 0 }}>
      <div>
        <h3 className="text-lg font-semibold mb-4 text-accent-primary" style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '16px' }}>Categories</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: 'var(--border-radius-sm)',
                transition: 'all var(--transition-fast)',
                backgroundColor: selectedCategory === cat ? 'var(--accent-primary)' : 'transparent',
                color: selectedCategory === cat ? 'white' : 'var(--text-primary)',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== cat) e.target.style.backgroundColor = 'var(--glass-hover)';
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== cat) e.target.style.backgroundColor = 'transparent';
              }}
            >
              <span style={{ textTransform: 'capitalize' }}>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ height: '1px', background: 'var(--glass-border)' }}></div>

      <div>
        <h3 className="text-lg font-semibold mb-4 text-accent-primary" style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '16px' }}>Price Range</h3>
        <div className="input-group">
          <select
            className="input-field select-field"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="0-50">Under $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100-500">$100 - $500</option>
            <option value="500+">Over $500</option>
          </select>
        </div>
      </div>

      <div style={{ height: '1px', background: 'var(--glass-border)' }}></div>

      <div>
        <h3 className="text-lg font-semibold mb-4 text-accent-primary" style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '16px' }}>Sort By</h3>
        <div className="input-group">
          <select
            className="input-field select-field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
