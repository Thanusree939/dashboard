import React from "react";

const products = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    price: "$999",
    stock: "In Stock",
    image: "https://via.placeholder.com/60",
  },
  {
    id: 2,
    name: "Samsung Galaxy S22",
    price: "$899",
    stock: "Out of Stock",
    image: "https://via.placeholder.com/60",
  },
  {
    id: 3,
    name: "Google Pixel 7",
    price: "$799",
    stock: "In Stock",
    image: "https://via.placeholder.com/60",
  },
];

const Products = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-3 px-4 text-left">Image</th>
            <th className="py-3 px-4 text-left">Name</th>
            <th className="py-3 px-4 text-left">Price</th>
            <th className="py-3 px-4 text-left">Stock</th>
            <th className="py-3 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t">
              <td className="py-3 px-4">
                <img src={product.image} alt={product.name} className="w-10 h-10" />
              </td>
              <td className="py-3 px-4">{product.name}</td>
              <td className="py-3 px-4">{product.price}</td>
              <td className="py-3 px-4">{product.stock}</td>
              <td className="py-3 px-4">
                <button className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600">
                  Edit
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
