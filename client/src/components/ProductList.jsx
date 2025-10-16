import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
    sku: "",
  });


  const fetchProducts = async () => {
    try {
      const res = await API.get("/");
      setProducts(res.data);
    } catch {
      toast.error("❌ Error fetching products!");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const deleteProduct = async (id) => {
    try {
      await API.delete(`/${id}`);
      toast.success("🗑️ Product deleted!");
      fetchProducts();
    } catch {
      toast.error("Error deleting product!");
    }
  };


  const handleEditClick = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      supplier: product.supplier,
      sku: product.sku,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleUpdate = async (e) => {
    e.preventDefault();
    const { price, stock } = formData;

    if (price <= 0) return toast.error("Price must be > 0");
    if (stock < 0) return toast.error("Stock cannot be negative");

    try {
      await API.put(`/${editingProduct._id}`, formData);
      toast.success("✅ Product updated!");
      setEditingProduct(null);
      fetchProducts();
    } catch {
      toast.error("❌ Error updating product!");
    }
  };


  const handleCancel = () => {
    setEditingProduct(null);
  };

  const filteredProducts = products.filter((p) =>
    filter === "lowstock"
      ? p.stock < 5
      : filter
      ? p.category.toLowerCase() === filter.toLowerCase()
      : true
  );

  
  const computeStockStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock < 5) return "Low";
    if (stock <= 20) return "Medium";
    return "High";
  };

  const computeTotalValue = (price, stock) => price * stock;

  const computeCategoryTotals = (products) => {
    const totals = {};
    products.forEach((p) => {
      const value = p.price * p.stock;
      if (totals[p.category]) totals[p.category] += value;
      else totals[p.category] = value;
    });
    return totals;
  };

  const categoryTotals = computeCategoryTotals(filteredProducts);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      {/* Inventory Value per Category */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          📊 Inventory Value by Category
        </h3>
        <div className="flex flex-wrap gap-4">
          {Object.keys(categoryTotals).length === 0 && <p>No data</p>}
          {Object.entries(categoryTotals).map(([category, total]) => (
            <div
              key={category}
              className="bg-indigo-100 p-3 rounded-lg min-w-[120px] text-center"
            >
              <p className="font-semibold capitalize">{category}</p>
              <p className="text-indigo-700 font-bold">₹{total}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">📋 Product List</h2>
        <select
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded-md focus:outline-indigo-500"
        >
          <option value="">All</option>
          <option value="lowstock">Stock &lt; 5</option>
          <option value="fruit">Fruit</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No products found!</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-2">Name</th>
                <th className="p-2">Category</th>
                <th className="p-2">Price</th>
                <th className="p-2">Stock</th>
                <th className="p-2">Stock Status</th>
                <th className="p-2">Total Value</th>
                <th className="p-2">Supplier</th>
                <th className="p-2">SKU</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {filteredProducts.map((p) => (
                <tr key={p._id} className="border-b hover:bg-gray-100">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2 capitalize">{p.category}</td>
                  <td className="p-2">₹{p.price}</td>
                  <td
                    className={`p-2 font-semibold ${
                      p.stock < 5 ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {p.stock}
                  </td>
                  <td
                    className={`p-2 font-medium ${
                      computeStockStatus(p.stock) === "Out of Stock"
                        ? "text-red-600"
                        : computeStockStatus(p.stock) === "Low"
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    {computeStockStatus(p.stock)}
                  </td>
                  <td className="p-2 font-semibold">
                    ₹{computeTotalValue(p.price, p.stock)}
                  </td>
                  <td className="p-2">{p.supplier}</td>
                  <td className="p-2">{p.sku}</td>
                  <td className="p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(p._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    
      {editingProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              ✏️ Edit Product
            </h3>
            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Product Name"
                className="w-full border p-2 rounded-md"
              />
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Category"
                className="w-full border p-2 rounded-md"
              />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="w-full border p-2 rounded-md"
              />
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Stock"
                className="w-full border p-2 rounded-md"
              />
              <input
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                placeholder="Supplier"
                className="w-full border p-2 rounded-md"
              />
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="SKU"
                className="w-full border p-2 rounded-md"
              />

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;


