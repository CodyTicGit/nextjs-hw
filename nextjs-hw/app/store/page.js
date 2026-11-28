'use client';

import { useState, useEffect } from 'react';

export default function StorePage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error fetching products:', err));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Fake Store</h1>
      <input
        type="text"
        placeholder="Search products by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: '8px 12px',
          width: '100%',
          maxWidth: '400px',
          marginBottom: '1.5rem',
          fontSize: '1rem'
        }}
      />

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '10px' }}>Title</th>
            <th style={{ padding: '10px' }}>Image</th>
            <th style={{ padding: '10px' }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{product.title}</td>
              <td style={{ padding: '10px' }}>
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                />
              </td>
              <td style={{ padding: '10px' }}>${product.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}