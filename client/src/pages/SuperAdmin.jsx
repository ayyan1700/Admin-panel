// import React, { useState, useEffect } from "react";
// import {
//   useGetProductsQuery,
//   useAddProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
// } from "../services/products"; // RTK Query
// import axios from "axios";

// function SuperAdmin() {
//   // ---------------- STATE ----------------
//   const [users, setUsers] = useState([]);
//   const [productForm, setProductForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     imageUrl: "",
//     inStock: true,
//   });
//   const [editingProductId, setEditingProductId] = useState(null);

// const [userForm, setUserForm] = useState({
//   name: "",
//   email: "",
//   password: "",
//   age: "",
//   gender: "",
// });

//   const [editingUserId, setEditingUserId] = useState(null);

//   const axiosInstance = axios.create({
//     baseURL: import.meta.env.VITE_BACKEND_URL,
//     withCredentials: true,
//   });

//   // ---------------- PRODUCT CRUD via RTK Query ----------------
//   const { data: productsData, refetch: refetchProducts } = useGetProductsQuery();
//   const [addProduct] = useAddProductMutation();
//   const [updateProduct] = useUpdateProductMutation();
//   const [deleteProduct] = useDeleteProductMutation();

//   // ---------------- USERS CRUD ----------------
//   const fetchUsers = async () => {
//     try {
//       const res = await axiosInstance.get("/auth/admin/users");
//       setUsers(res.data.users || []);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//       setUsers([]);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ---------------- HANDLERS ----------------
//   // Product Form
//   const handleProductChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setProductForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };


  
// const handleProductSubmit = async (e) => {
//   e.preventDefault();
//   try {
//     // Prepare data correctly
//     const payload = {
//       ...productForm,
//       price: Number(productForm.price), // convert to number
//       category: productForm.category || "General",
//       description: productForm.description || "No description provided", // ensure min length
//       imageUrl: productForm.imageUrl || "https://via.placeholder.com/150",
//     };

//     if (editingProductId) {
//       await updateProduct({ id: editingProductId, ...payload }).unwrap();
//       setEditingProductId(null);
//     } else {
//       await addProduct(payload).unwrap();
//     }

//     // reset form
//     setProductForm({
//       name: "",
//       description: "",
//       price: "",
//       category: "",
//       imageUrl: "",
//       inStock: true,
//     });

//     refetchProducts();
//   } catch (err) {
//     console.error("Product action failed:", err);
//     alert("Product action failed: " + err?.data?.message || err.message);
//   }
// };


//   const handleProductEdit = (product) => {
//     setProductForm({ ...product });
//     setEditingProductId(product._id);
//   };

//   const handleProductDelete = async (id) => {
//     if (!window.confirm("Are you sure?")) return;
//     try {
//       await deleteProduct(id).unwrap();
//       refetchProducts();
//     } catch (err) {
//       console.error("Delete failed:", err);
//       alert("Delete failed");
//     }
//   };

//   // User Form
//   const handleUserChange = (e) => {
//     const { name, value } = e.target;
//     setUserForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUserSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingUserId) {
//         await axiosInstance.patch(`/auth/admin/users/${editingUserId}`, userForm);
//         setEditingUserId(null);
//       } else {
//         await axiosInstance.post("/auth/admin/users", userForm);
//       }
//       setUserForm({ name: "", email: "", password: "", age: "", gender: "" });
//       fetchUsers();
//     } catch (err) {
//       console.error("User action failed:", err);
//       alert("User action failed");
//     }
//   };

//   const handleUserEdit = (user) => {
//     setUserForm({
//       name: user.name,
//       email: user.email,
//       age: user.age,
//       gender: user.gender,
//     });
//     setEditingUserId(user._id);
//   };


//   const handleUserDelete = async (id) => {
//     if (!window.confirm("Are you sure?")) return;
//     try {
//       await axiosInstance.delete(`/auth/admin/users/${id}`);
//       fetchUsers();
//     } catch (err) {
//       console.error("Delete failed:", err);
//       alert("Delete failed");
//     }
//   };

//   // ---------------- RENDER ----------------
//   const products = Array.isArray(productsData?.products) ? productsData.products : [];

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold mb-6 text-center">Super Admin Dashboard</h1>

//       {/* Product Form */}
//       <div className="bg-white p-6 rounded-lg shadow mb-8 max-w-3xl mx-auto">
//         <h2 className="text-xl font-semibold mb-4">
//           {editingProductId ? "Update Product" : "Add Product"}
//         </h2>
//         <form onSubmit={handleProductSubmit} className="grid gap-4">
//           <input name="name" placeholder="Name" value={productForm.name} onChange={handleProductChange} className="border p-2 rounded" required />
//           <input name="description" placeholder="Description" value={productForm.description} onChange={handleProductChange} className="border p-2 rounded" required />
//           <input name="price" placeholder="Price" type="number" value={productForm.price} onChange={handleProductChange} className="border p-2 rounded" required />
//           <input name="category" placeholder="Category" value={productForm.category} onChange={handleProductChange} className="border p-2 rounded" />
//           <input name="imageUrl" placeholder="Image URL" value={productForm.imageUrl} onChange={handleProductChange} className="border p-2 rounded" />
//           <label className="flex items-center gap-2">
//             <input type="checkbox" name="inStock" checked={productForm.inStock} onChange={handleProductChange} />
//             In Stock
//           </label>
//           <button type="submit" className="bg-blue-500 text-white p-2 rounded">{editingProductId ? "Update" : "Add"} Product</button>
//         </form>
//       </div>

//       {/* User Form */}
//       <div className="bg-white p-6 rounded-lg shadow max-w-3xl mx-auto">
//         <h2 className="text-xl font-semibold mb-4">{editingUserId ? "Update User" : "Add User"}</h2>
//         <form onSubmit={handleUserSubmit} className="grid gap-4">
//           <input name="name" placeholder="Name" value={userForm.name} onChange={handleUserChange} className="border p-2 rounded" required />
//           <input name="email" placeholder="Email" value={userForm.email} onChange={handleUserChange} className="border p-2 rounded" required />
//           {!editingUserId && <input name="password" placeholder="Password" type="password" value={userForm.password} onChange={handleUserChange} className="border p-2 rounded" required />}
//           <input
//             name="age"
//             type="number"
//             placeholder="Age"
//             value={userForm.age}
//             onChange={handleUserChange}
//             className="border p-2 rounded"
//             required
//           />
//           <select
//             name="gender"
//             value={userForm.gender}
//             onChange={handleUserChange}
//             className="border p-2 rounded"
//             required
//           >
//             <option value="">Select Gender</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//           </select>
//           <button type="submit" className="bg-green-500 text-white p-2 rounded">{editingUserId ? "Update" : "Add"} User</button>
//         </form>
//       </div>

//       {/* Users Table */}
//       <div className="grid md:grid-cols-2 gap-6 mt-8 max-w-6xl mx-auto">
//         <div className="bg-white p-4 rounded-lg shadow">
//           <h3 className="font-semibold mb-4">Users</h3>
//           {Array.isArray(users) && users.length > 0 ? (
//             <table className="w-full text-left border">
//               <thead>
//                 <tr>
//                   <th className="border px-2 py-1">Name</th>
//                   <th className="border px-2 py-1">Email</th>
//                   <th className="border px-2 py-1">Role</th>
//                   <th className="border px-2 py-1">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map(u => (
//                   <tr key={u._id}>
//                     <td className="border px-2 py-1">{u.name}</td>
//                     <td className="border px-2 py-1">{u.email}</td>
//                     <td className="border px-2 py-1">{u.role}</td>
//                     <td className="border px-2 py-1 flex gap-2">
//                       <button onClick={() => handleUserEdit(u)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
//                       <button onClick={() => handleUserDelete(u._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           ) : <p>No users found.</p>}
//         </div>

//         {/* Products Table */}
//         <div className="bg-white p-4 rounded-lg shadow">
//           <h3 className="font-semibold mb-4">Products</h3>
//           {products.length > 0 ? (
//             <table className="w-full text-left border">
//               <thead>
//                 <tr>
//                   <th className="border px-2 py-1">Name</th>
//                   <th className="border px-2 py-1">Price</th>
//                   <th className="border px-2 py-1">Category</th>
//                   <th className="border px-2 py-1">Stock</th>
//                   <th className="border px-2 py-1">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {products.map(p => (
//                   <tr key={p._id}>
//                     <td className="border px-2 py-1">{p.name}</td>
//                     <td className="border px-2 py-1">${p.price}</td>
//                     <td className="border px-2 py-1">{p.category}</td>
//                     <td className="border px-2 py-1">{p.inStock ? "In Stock" : "Out of Stock"}</td>
//                     <td className="border px-2 py-1 flex gap-2">
//                       <button onClick={() => handleProductEdit(p)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
//                       <button onClick={() => handleProductDelete(p._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           ) : <p>No products found.</p>}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SuperAdmin;
































import React, { useState, useEffect } from "react";
import { 
  Users, 
  Package, 
  Plus, 
  Pencil, 
  Trash2, 
  UserPlus, 
  LayoutDashboard,
  Search,
  CheckCircle2,
  XCircle
} from "lucide-react"; // npm install lucide-react
import {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../services/products";
import axios from "axios";

function SuperAdmin() {
  const [activeTab, setActiveTab] = useState("products"); // 'products' or 'users'
  const [users, setUsers] = useState([]);
  const [productForm, setProductForm] = useState({
    name: "", description: "", price: "", category: "", imageUrl: "", inStock: true,
  });
  const [userForm, setUserForm] = useState({
    name: "", email: "", password: "", age: "", gender: "",
  });

  const [editingProductId, setEditingProductId] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true,
  });

  // RTK Query
  const { data: productsData, refetch: refetchProducts, isLoading: productsLoading } = useGetProductsQuery();
  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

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

  // --- Handlers (Logic remains exactly as provided) ---
  const handleProductChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...productForm, price: Number(productForm.price), category: productForm.category || "General", description: productForm.description || "No description provided", imageUrl: productForm.imageUrl || "https://via.placeholder.com/150" };
      if (editingProductId) {
        await updateProduct({ id: editingProductId, ...payload }).unwrap();
        setEditingProductId(null);
      } else {
        await addProduct(payload).unwrap();
      }
      setProductForm({ name: "", description: "", price: "", category: "", imageUrl: "", inStock: true });
      refetchProducts();
    } catch (err) {
      alert("Product action failed: " + (err?.data?.message || err.message));
    }
  };

  const handleProductEdit = (product) => {
    setProductForm({ ...product });
    setEditingProductId(product._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteProduct(id).unwrap();
      refetchProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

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
      alert("User action failed");
    }
  };

  const handleUserEdit = (user) => {
    setUserForm({ name: user.name, email: user.email, age: user.age, gender: user.gender });
    setEditingUserId(user._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUserDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axiosInstance.delete(`/auth/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const products = Array.isArray(productsData?.products) ? productsData.products : [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <LayoutDashboard className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">SuperAdmin</h1>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab("products")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "products" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              <Package size={18} /> Products
            </button>
            <button 
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "users" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              <Users size={18} /> Users
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto w-full p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FORMS */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                {activeTab === 'products' ? <Plus size={20} /> : <UserPlus size={20} />}
              </div>
              <h2 className="text-lg font-bold">
                {activeTab === 'products' 
                  ? (editingProductId ? "Update Product" : "New Product") 
                  : (editingUserId ? "Update User" : "Register User")}
              </h2>
            </div>

            {activeTab === "products" ? (
              <form onSubmit={handleProductSubmit} className="space-y-4">
                <input name="name" placeholder="Product Name" value={productForm.name} onChange={handleProductChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
                <textarea name="description" placeholder="Short Description" value={productForm.description} onChange={handleProductChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition h-24" required />
                <div className="grid grid-cols-2 gap-4">
                  <input name="price" placeholder="Price ($)" type="number" value={productForm.price} onChange={handleProductChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
                  <input name="category" placeholder="Category" value={productForm.category} onChange={handleProductChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" />
                </div>
                <input name="imageUrl" placeholder="Image URL (HTTP/HTTPS)" value={productForm.imageUrl} onChange={handleProductChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" />
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" name="inStock" checked={productForm.inStock} onChange={handleProductChange} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition">Mark as in Stock</span>
                </label>
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]">
                  {editingProductId ? "Update Product" : "Save Product"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleUserSubmit} className="space-y-4">
                <input name="name" placeholder="Full Name" value={userForm.name} onChange={handleUserChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
                <input name="email" placeholder="Email Address" type="email" value={userForm.email} onChange={handleUserChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
                {!editingUserId && <input name="password" placeholder="Password" type="password" value={userForm.password} onChange={handleUserChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />}
                <div className="grid grid-cols-2 gap-4">
                  <input name="age" type="number" placeholder="Age" value={userForm.age} onChange={handleUserChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
                  <select name="gender" value={userForm.gender} onChange={handleUserChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" required>
                    <option value="">Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-[0.98]">
                  {editingUserId ? "Update User" : "Create User"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: TABLES */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">
                {activeTab === 'products' ? "Inventory Management" : "User Management"}
              </h3>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Quick search..." className="pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 w-48" />
              </div>
            </div>

            <div className="overflow-x-auto">
              {activeTab === "products" ? (
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Product</th>
                      <th className="px-6 py-4 font-semibold">Price</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map(p => (
                      <tr key={p._id} className="hover:bg-slate-50/50 transition">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800">{p.name}</span>
                            <span className="text-xs text-slate-400">{p.category}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold">${p.price}</td>
                        <td className="px-6 py-4">
                          {p.inStock ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600">
                              <CheckCircle2 size={12} /> In Stock
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600">
                              <XCircle size={12} /> Out of Stock
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleProductEdit(p)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition" title="Edit Product"><Pencil size={18} /></button>
                            <button onClick={() => handleProductDelete(p._id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Delete Product"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Identity</th>
                      <th className="px-6 py-4 font-semibold">Role</th>
                      <th className="px-6 py-4 font-semibold">Bio</th>
                      <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map(u => (
                      <tr key={u._id} className="hover:bg-slate-50/50 transition">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800">{u.name}</span>
                            <span className="text-xs text-slate-400">{u.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-600 uppercase tracking-tighter">
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 capitalize">{u.gender}, {u.age}y/o</td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleUserEdit(u)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"><Pencil size={18} /></button>
                            <button onClick={() => handleUserDelete(u._id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {(activeTab === 'products' && products.length === 0) || (activeTab === 'users' && users.length === 0) ? (
                 <div className="p-12 text-center text-slate-400 italic">No data available.</div>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SuperAdmin;