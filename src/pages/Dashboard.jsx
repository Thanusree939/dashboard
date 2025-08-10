
// src/pages/Dashboard.jsx
import React from "react";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Chart from "../components/Chart";

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">Welcome to the Dashboard!</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card title="Users" value="1,200" />
          <Card title="Orders" value="300" />
          <Card title="Revenue" value="$12,000" />
        </div>
        <Chart />
      </div>
    </div>
  );
};

export default Dashboard;
