import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="relative w-full max-w-md" style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <FiSearch
        style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}
        size={20}
      />
      <input
        type="text"
        className="input-field"
        style={{ paddingLeft: '44px', width: '100%', borderRadius: '30px' }}
        placeholder="Search for products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
