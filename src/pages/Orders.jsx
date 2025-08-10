// src/pages/Orders.jsx
import React from "react";

const orders = [
  {
    id: 101,
    customer: "Alice Johnson",
    amount: "$120.00",
    status: "Delivered",
    date: "2025-08-01",
  },
  {
    id: 102,
    customer: "Bob Smith",
    amount: "$80.00",
    status: "Pending",
    date: "2025-08-03",
  },
  {
    id: 103,
    customer: "Charlie Lee",
    amount: "$150.00",
    status: "Cancelled",
    date: "2025-08-04",
  },
];

const Orders = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-3 px-4 text-left">Order ID</th>
            <th className="py-3 px-4 text-left">Customer</th>
            <th className="py-3 px-4 text-left">Amount</th>
            <th className="py-3 px-4 text-left">Status</th>
            <th className="py-3 px-4 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t">
              <td className="py-3 px-4">#{order.id}</td>
              <td className="py-3 px-4">{order.customer}</td>
              <td className="py-3 px-4">{order.amount}</td>
              <td className="py-3 px-4">{order.status}</td>
              <td className="py-3 px-4">{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
