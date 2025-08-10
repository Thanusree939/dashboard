// src/pages/Cart.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const fakeCartItems = [
  { _id: 1, name: "iPhone 14 Pro", price: 999, qty: 1 },
  { _id: 2, name: "Samsung Galaxy S22", price: 899, qty: 2 }
];

const Cart = () => {
  const totalPrice = fakeCartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {fakeCartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/products" className="text-blue-500">Shop Now</Link></p>
      ) : (
        <div>
          {fakeCartItems.map((item) => (
            <div key={item._id} className="border p-4 mb-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.qty}</p>
              <p>Total: ₹{item.price * item.qty}</p>
            </div>
          ))}
          <hr className="my-4" />
          <h3 className="text-xl font-bold">Total: ₹{totalPrice}</h3>
          <Link to="/checkout" className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;

