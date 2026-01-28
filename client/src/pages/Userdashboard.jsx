import React, { useState } from "react";
import {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../services/products";

function Userdashboard() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    inStock: true,
  });
  const [editingId, setEditingId] = useState(null);

  // ----------------- RTK Query Hooks -----------------
  const { data, isLoading, refetch } = useGetProductsQuery();
  const products = data?.products || [];

  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  // ----------------- Form Change -----------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ----------------- Add / Update Product -----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      form.name.length < 5 ||
      form.description.length < 20 ||
      !form.price ||
      !form.imageUrl
    ) {
      return alert("Please fill all required fields correctly.");
    }

    try {
      if (editingId) {
        await updateProduct({ id: editingId, ...form }).unwrap();
        setEditingId(null);
      } else {
        await addProduct(form).unwrap();
      }
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        imageUrl: "",
        inStock: true,
      });
      refetch(); // Refetch products
    } catch (err) {
      console.error("Add/Update failed:", err);
      alert("Action failed!");
    }
  };

  // ----------------- Edit -----------------
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      inStock: product.inStock,
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ----------------- Delete -----------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id).unwrap();
      refetch();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed!");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        User Dashboard
      </h1>

      {/* Add / Update Form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-10 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">
          {editingId ? "Update Product" : "Add New Product"}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 md:col-span-2"
            rows="3"
            required
          />
          <label className="flex items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name="inStock"
              checked={form.inStock}
              onChange={handleChange}
              className="w-5 h-5"
            />
            In Stock
          </label>
          <button
            type="submit"
            className="md:col-span-2 bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
          >
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>

      {/* Products Grid */}
      {isLoading && <p className="text-center text-gray-500 mb-4">Loading...</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.length === 0 && !isLoading && (
          <p className="text-center col-span-full text-gray-500">No products found.</p>
        )}

        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition duration-300 flex flex-col"
          >
            <img
              src={product.imageUrl || "https://via.placeholder.com/150"}
              alt={product.name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
            <p className="text-gray-600 mb-2 text-sm">{product.description}</p>
            <p className="font-bold text-lg mb-1">${product.price}</p>
            <p className="text-gray-500 text-sm">{product.category}</p>
            <p className={`mt-2 font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleEdit(product)}
                className="flex-1 bg-yellow-400 text-white px-3 py-2 rounded-lg hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product._id)}
                className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Userdashboard;
