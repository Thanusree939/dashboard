// src/components/Card.jsx

import React from "react";

const Card = ({ title, value, icon }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md flex items-center justify-between">
      <div>
        <h3 className="text-gray-600 text-sm">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="text-3xl text-blue-500">
        {icon}
      </div>
    </div>
  );
};

export default Card;


