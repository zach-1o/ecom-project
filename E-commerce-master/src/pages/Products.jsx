import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

const Products = () => {
  const { products, categories, loading, error } = useProducts();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'all products';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (queryParams.get('category')) {
      setSelectedCategory(queryParams.get('category'));
    }
  }, [location.search]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch) {
      result = result.filter(p => p.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    }

    if (selectedCategory && selectedCategory !== 'all products') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(str => str === '' ? Infinity : Number(str));
      if (priceRange.endsWith('+')) {
        result = result.filter(p => p.price >= parseFloat(priceRange));
      } else {
        result = result.filter(p => p.price >= min && p.price <= max);
      }
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, selectedCategory, priceRange, sortBy]);

  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '16rem', color: 'var(--danger)' }}>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', background: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--glass-border)' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Store Collection</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Showing {filteredProducts.length} results</p>
        </div>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ width: '100%', maxWidth: '300px', flexShrink: 0 }}>
          <Filters 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>
        <div style={{ flex: '1 1 300px', minWidth: 0 }}>
          <ProductGrid products={filteredProducts} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Products;
