import React, { useState, useEffect } from "react";
import {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../services/products"; // RTK Query
import axios from "axios";

function SuperAdmin() {
  // ---------------- STATE ----------------
  const [users, setUsers] = useState([]);
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    inStock: true,
  });
  const [editingProductId, setEditingProductId] = useState(null);

const [userForm, setUserForm] = useState({
  name: "",
  email: "",
  password: "",
  age: "",
  gender: "",
});

  const [editingUserId, setEditingUserId] = useState(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true,
  });

  // ---------------- PRODUCT CRUD via RTK Query ----------------
  const { data: productsData, refetch: refetchProducts } = useGetProductsQuery();
  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  // ---------------- USERS CRUD ----------------
  const fetchUsers = async () => {
    try {
      const res = await axiosInstance.get("/auth/admin/users");
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------- HANDLERS ----------------
  // Product Form
  const handleProductChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  
const handleProductSubmit = async (e) => {
  e.preventDefault();
  try {
    // Prepare data correctly
    const payload = {
      ...productForm,
      price: Number(productForm.price), // convert to number
      category: productForm.category || "General",
      description: productForm.description || "No description provided", // ensure min length
      imageUrl: productForm.imageUrl || "https://via.placeholder.com/150",
    };

    if (editingProductId) {
      await updateProduct({ id: editingProductId, ...payload }).unwrap();
      setEditingProductId(null);
    } else {
      await addProduct(payload).unwrap();
    }

    // reset form
    setProductForm({
      name: "",
      description: "",
      price: "",
      category: "",
      imageUrl: "",
      inStock: true,
    });

    refetchProducts();
  } catch (err) {
    console.error("Product action failed:", err);
    alert("Product action failed: " + err?.data?.message || err.message);
  }
};


  const handleProductEdit = (product) => {
    setProductForm({ ...product });
    setEditingProductId(product._id);
  };

  const handleProductDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteProduct(id).unwrap();
      refetchProducts();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed");
    }
  };

  // User Form
  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUserId) {
        await axiosInstance.patch(`/auth/admin/users/${editingUserId}`, userForm);
        setEditingUserId(null);
      } else {
        await axiosInstance.post("/auth/admin/users", userForm);
      }
      setUserForm({ name: "", email: "", password: "", age: "", gender: "" });
      fetchUsers();
    } catch (err) {
      console.error("User action failed:", err);
      alert("User action failed");
    }
  };

  const handleUserEdit = (user) => {
    setUserForm({
      name: user.name,
      email: user.email,
      age: user.age,
      gender: user.gender,
    });
    setEditingUserId(user._id);
  };


  const handleUserDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axiosInstance.delete(`/auth/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed");
    }
  };

  // ---------------- RENDER ----------------
  const products = Array.isArray(productsData?.products) ? productsData.products : [];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Super Admin Dashboard</h1>

      {/* Product Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8 max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">
          {editingProductId ? "Update Product" : "Add Product"}
        </h2>
        <form onSubmit={handleProductSubmit} className="grid gap-4">
          <input name="name" placeholder="Name" value={productForm.name} onChange={handleProductChange} className="border p-2 rounded" required />
          <input name="description" placeholder="Description" value={productForm.description} onChange={handleProductChange} className="border p-2 rounded" required />
          <input name="price" placeholder="Price" type="number" value={productForm.price} onChange={handleProductChange} className="border p-2 rounded" required />
          <input name="category" placeholder="Category" value={productForm.category} onChange={handleProductChange} className="border p-2 rounded" />
          <input name="imageUrl" placeholder="Image URL" value={productForm.imageUrl} onChange={handleProductChange} className="border p-2 rounded" />
          <label className="flex items-center gap-2">
            <input type="checkbox" name="inStock" checked={productForm.inStock} onChange={handleProductChange} />
            In Stock
          </label>
          <button type="submit" className="bg-blue-500 text-white p-2 rounded">{editingProductId ? "Update" : "Add"} Product</button>
        </form>
      </div>

      {/* User Form */}
      <div className="bg-white p-6 rounded-lg shadow max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">{editingUserId ? "Update User" : "Add User"}</h2>
        <form onSubmit={handleUserSubmit} className="grid gap-4">
          <input name="name" placeholder="Name" value={userForm.name} onChange={handleUserChange} className="border p-2 rounded" required />
          <input name="email" placeholder="Email" value={userForm.email} onChange={handleUserChange} className="border p-2 rounded" required />
          {!editingUserId && <input name="password" placeholder="Password" type="password" value={userForm.password} onChange={handleUserChange} className="border p-2 rounded" required />}
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={userForm.age}
            onChange={handleUserChange}
            className="border p-2 rounded"
            required
          />
          <select
            name="gender"
            value={userForm.gender}
            onChange={handleUserChange}
            className="border p-2 rounded"
            required
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <button type="submit" className="bg-green-500 text-white p-2 rounded">{editingUserId ? "Update" : "Add"} User</button>
        </form>
      </div>

      {/* Users Table */}
      <div className="grid md:grid-cols-2 gap-6 mt-8 max-w-6xl mx-auto">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-4">Users</h3>
          {Array.isArray(users) && users.length > 0 ? (
            <table className="w-full text-left border">
              <thead>
                <tr>
                  <th className="border px-2 py-1">Name</th>
                  <th className="border px-2 py-1">Email</th>
                  <th className="border px-2 py-1">Role</th>
                  <th className="border px-2 py-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td className="border px-2 py-1">{u.name}</td>
                    <td className="border px-2 py-1">{u.email}</td>
                    <td className="border px-2 py-1">{u.role}</td>
                    <td className="border px-2 py-1 flex gap-2">
                      <button onClick={() => handleUserEdit(u)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                      <button onClick={() => handleUserDelete(u._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p>No users found.</p>}
        </div>

        {/* Products Table */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-4">Products</h3>
          {products.length > 0 ? (
            <table className="w-full text-left border">
              <thead>
                <tr>
                  <th className="border px-2 py-1">Name</th>
                  <th className="border px-2 py-1">Price</th>
                  <th className="border px-2 py-1">Category</th>
                  <th className="border px-2 py-1">Stock</th>
                  <th className="border px-2 py-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td className="border px-2 py-1">{p.name}</td>
                    <td className="border px-2 py-1">${p.price}</td>
                    <td className="border px-2 py-1">{p.category}</td>
                    <td className="border px-2 py-1">{p.inStock ? "In Stock" : "Out of Stock"}</td>
                    <td className="border px-2 py-1 flex gap-2">
                      <button onClick={() => handleProductEdit(p)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                      <button onClick={() => handleProductDelete(p._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p>No products found.</p>}
        </div>
      </div>
    </div>
  );
}

export default SuperAdmin;
