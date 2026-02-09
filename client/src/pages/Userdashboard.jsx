// import React, { useState } from "react";
// import {
//   useGetProductsQuery,
//   useAddProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
// } from "../services/products";

// function Userdashboard() {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "",
//     imageUrl: "",
//     inStock: true,
//   });
//   const [editingId, setEditingId] = useState(null);

//   // ----------------- RTK Query Hooks -----------------
//   const { data, isLoading, refetch } = useGetProductsQuery();
//   const products = data?.products || [];

//   const [addProduct] = useAddProductMutation();
//   const [updateProduct] = useUpdateProductMutation();
//   const [deleteProduct] = useDeleteProductMutation();

//   // ----------------- Form Change -----------------
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   // ----------------- Add / Update Product -----------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validation
//     if (
//       form.name.length < 5 ||
//       form.description.length < 20 ||
//       !form.price ||
//       !form.imageUrl
//     ) {
//       return alert("Please fill all required fields correctly.");
//     }

//     try {
//       if (editingId) {
//         await updateProduct({ id: editingId, ...form }).unwrap();
//         setEditingId(null);
//       } else {
//         await addProduct(form).unwrap();
//       }
//       setForm({
//         name: "",
//         description: "",
//         price: "",
//         category: "",
//         imageUrl: "",
//         inStock: true,
//       });
//       refetch(); // Refetch products
//     } catch (err) {
//       console.error("Add/Update failed:", err);
//       alert("Action failed!");
//     }
//   };

//   // ----------------- Edit -----------------
//   const handleEdit = (product) => {
//     setForm({
//       name: product.name,
//       description: product.description,
//       price: product.price,
//       category: product.category,
//       imageUrl: product.imageUrl,
//       inStock: product.inStock,
//     });
//     setEditingId(product._id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ----------------- Delete -----------------
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await deleteProduct(id).unwrap();
//       refetch();
//     } catch (err) {
//       console.error("Delete failed:", err);
//       alert("Delete failed!");
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
//         User Dashboard
//       </h1>

//       {/* Add / Update Form */}
//       <div className="bg-white p-6 rounded-xl shadow-md mb-10 max-w-3xl mx-auto">
//         <h2 className="text-2xl font-semibold mb-6">
//           {editingId ? "Update Product" : "Add New Product"}
//         </h2>
//         <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Product Name"
//             value={form.name}
//             onChange={handleChange}
//             className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
//             required
//           />
//           <input
//             type="number"
//             name="price"
//             placeholder="Price"
//             value={form.price}
//             onChange={handleChange}
//             className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
//             required
//           />
//           <input
//             type="text"
//             name="category"
//             placeholder="Category"
//             value={form.category}
//             onChange={handleChange}
//             className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
//           />
//           <input
//             type="text"
//             name="imageUrl"
//             placeholder="Image URL"
//             value={form.imageUrl}
//             onChange={handleChange}
//             className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
//             required
//           />
//           <textarea
//             name="description"
//             placeholder="Description"
//             value={form.description}
//             onChange={handleChange}
//             className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 md:col-span-2"
//             rows="3"
//             required
//           />
//           <label className="flex items-center gap-3 md:col-span-2">
//             <input
//               type="checkbox"
//               name="inStock"
//               checked={form.inStock}
//               onChange={handleChange}
//               className="w-5 h-5"
//             />
//             In Stock
//           </label>
//           <button
//             type="submit"
//             className="md:col-span-2 bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
//           >
//             {editingId ? "Update Product" : "Add Product"}
//           </button>
//         </form>
//       </div>

//       {/* Products Grid */}
//       {isLoading && <p className="text-center text-gray-500 mb-4">Loading...</p>}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {products.length === 0 && !isLoading && (
//           <p className="text-center col-span-full text-gray-500">No products found.</p>
//         )}

//         {products.map((product) => (
//           <div
//             key={product._id}
//             className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition duration-300 flex flex-col"
//           >
//             <img
//               src={product.imageUrl || "https://via.placeholder.com/150"}
//               alt={product.name}
//               className="w-full h-48 object-cover rounded mb-4"
//             />
//             <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
//             <p className="text-gray-600 mb-2 text-sm">{product.description}</p>
//             <p className="font-bold text-lg mb-1">${product.price}</p>
//             <p className="text-gray-500 text-sm">{product.category}</p>
//             <p className={`mt-2 font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`}>
//               {product.inStock ? "In Stock" : "Out of Stock"}
//             </p>
//             <div className="mt-4 flex gap-2">
//               <button
//                 onClick={() => handleEdit(product)}
//                 className="flex-1 bg-yellow-400 text-white px-3 py-2 rounded-lg hover:bg-yellow-500 transition"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(product._id)}
//                 className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Userdashboard;




















import React, { useState } from "react";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Package, 
  Tag, 
  DollarSign, 
  AlertCircle,
  Image as ImageIcon 
} from "lucide-react"; // Install lucide-react for icons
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

  const { data, isLoading, refetch } = useGetProductsQuery();
  const products = data?.products || [];

  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.length < 5 || form.description.length < 20 || !form.price || !form.imageUrl) {
      return alert("Please fill all required fields correctly.");
    }

    try {
      if (editingId) {
        await updateProduct({ id: editingId, ...form }).unwrap();
        setEditingId(null);
      } else {
        await addProduct(form).unwrap();
      }
      setForm({ name: "", description: "", price: "", category: "", imageUrl: "", inStock: true });
      refetch();
    } catch (err) {
      console.error("Action failed:", err);
    }
  };

  const handleEdit = (product) => {
    setForm({ ...product });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteProduct(id).unwrap();
      refetch();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased p-4 md:p-8">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 mt-1">Manage your product catalog and stock levels.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-lg shadow-sm border border-slate-200">
          <div className="bg-blue-50 p-2 rounded text-blue-600">
            <Package size={20} />
          </div>
          <span className="font-semibold text-slate-700">{products.length} Total Products</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Sidebar (4 Columns) */}
        <aside className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-8">
            <div className="flex items-center gap-2 mb-6">
              <div className={`p-2 rounded-lg ${editingId ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                {editingId ? <Pencil size={20} /> : <Plus size={20} />}
              </div>
              <h2 className="text-xl font-bold">{editingId ? "Edit Product" : "New Product"}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Product Title</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Premium Wireless Headphones"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition p-2.5 border"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="0.00"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 p-2.5 border"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Category</label>
                  <input
                    type="text"
                    name="category"
                    placeholder="Electronics"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 p-2.5 border"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Image URL</label>
                <input
                  type="text"
                  name="imageUrl"
                  placeholder="https://images.unsplash.com/..."
                  value={form.imageUrl}
                  onChange={handleChange}
                  className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 p-2.5 border"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Description</label>
                <textarea
                  name="description"
                  placeholder="Tell customers about this product..."
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 p-2.5 border min-h-[100px]"
                  required
                />
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="inStock"
                  name="inStock"
                  checked={form.inStock}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="inStock" className="text-sm font-medium text-slate-700 select-none">
                  Available in Stock
                </label>
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl font-semibold text-white transition-all shadow-md active:scale-[0.98] ${
                  editingId ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
                }`}
              >
                {editingId ? "Update Product" : "Create Product"}
              </button>
              
              {editingId && (
                <button 
                  type="button"
                  onClick={() => {setEditingId(null); setForm({name: "", description: "", price: "", category: "", imageUrl: "", inStock: true})}}
                  className="w-full text-slate-500 text-sm font-medium hover:text-slate-800"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>
        </aside>

        {/* Product List (8 Columns) */}
        <section className="lg:col-span-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-20 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Package size={32} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">No products found</h3>
              <p className="text-slate-500">Your inventory is empty. Start by adding a new product.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={product.imageUrl || "https://images.unsplash.com/photo-1523275335684-37898b6baf30"}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                        product.inStock ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                      }`}>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{product.category || 'General'}</span>
                      <span className="text-xl font-bold text-slate-900">${product.price}</span>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{product.name}</h3>
                    <p className="text-slate-500 text-sm mt-2 line-clamp-2 flex-1">{product.description}</p>
                    
                    <div className="flex gap-2 mt-6 pt-4 border-t border-slate-100">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 flex items-center justify-center gap-2 bg-slate-50 text-slate-700 py-2 rounded-lg font-medium hover:bg-amber-50 hover:text-amber-600 transition"
                      >
                        <Pencil size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-slate-50 text-slate-700 py-2 rounded-lg font-medium hover:bg-rose-50 hover:text-rose-600 transition"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Userdashboard;