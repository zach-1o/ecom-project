import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [prods, cats] = await Promise.all([
          productAPI.getAllProducts(),
          productAPI.getCategories()
        ]);
        setProducts(prods);
        setCategories(['all products', ...cats]); // Add a global category
        setError(null);
      } catch (err) {
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  return { products, categories, loading, error };
};
