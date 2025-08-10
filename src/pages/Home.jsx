import React from 'react';
import Dashboard from "./Dashboard";


const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My E-Commerce Dashboard</h1>
      <Dashboard />
    </div>
  );
};

export default Home;
