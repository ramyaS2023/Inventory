import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api";

const ProductForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
    sku: "",
  });



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, category, price, stock, supplier, sku } = form;

    if (!name || !category || !price || !stock || !supplier || !sku) {
      return toast.error("All fields are required!");
    }
    if (price <= 0) return toast.error("Price must be greater than 0");
    if (stock < 0) return toast.error("Stock cannot be negative");

    try {
      const res = await API.post("/", form);
      toast.success(" Product added successfully!");
      onAdd(res.data);
      setForm({
        name: "",
        category: "",
        price: "",
        stock: "",
        supplier: "",
        sku: "",
      });
    } catch (err) {
      toast.error(" Error adding product!");
    }
  };




  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-lg mb-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        ➕ Add Product
      </h2>
      <div className="grid md:grid-cols-3 gap-4">
        {["name", "category", "price", "stock", "supplier", "sku"].map(
          (field) => (
            <input
              key={field}
              type={field === "price" || field === "stock" ? "number" : "text"}
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={field.toUpperCase()}
              className="border p-2 rounded-md w-full focus:outline-indigo-500"
            />
          )
        )}
      </div>
      <button
        type="submit"
        className="bg-indigo-600 text-white px-5 py-2 rounded-md mt-4 hover:bg-indigo-700"
      >
        Add Product
      </button>
    </form>
  );
};

export default ProductForm;
