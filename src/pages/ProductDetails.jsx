import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();

  // Dummy product list for now
  const products = [
    { id: '1', name: 'Laptop', price: '$1000', description: 'A high-end laptop', image: 'https://via.placeholder.com/150' },
    { id: '2', name: 'Phone', price: '$500', description: 'A modern smartphone', image: 'https://via.placeholder.com/150' },
    { id: '3', name: 'Headphones', price: '$100', description: 'Noise-cancelling headphones', image: 'https://via.placeholder.com/150' },
  ];

  const product = products.find(p => p.id === id);

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} style={{ width: '200px' }} />
      <p><strong>Price:</strong> {product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
    </div>
  );
};

export default ProductDetails;
