import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// ---------------------- PRODUCT API ----------------------
export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BACKEND_URL,
    credentials: 'include', // cookies ke liye
  }),
  tagTypes: ['Product'], // caching aur invalidation ke liye
  endpoints: (build) => ({
    // ---------------- GET ALL PRODUCTS ----------------
    getProducts: build.query({
      query: () => '/products/getAllProducts',
      providesTags: (result) =>
        result
          ? [...result.products.map(({ _id }) => ({ type: 'Product', id: _id })), { type: 'Product', id: 'LIST' }]
          : [{ type: 'Product', id: 'LIST' }],
    }),

    // ---------------- ADD PRODUCT ----------------
    addProduct: build.mutation({
      query: (newProduct) => ({
        url: '/products/addProduct',
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }], // cache update
    }),

    // ---------------- UPDATE PRODUCT ----------------
    updateProduct: build.mutation({
      query: ({ id, ...updatedFields }) => ({
        url: `/products/updateProduct/${id}`,
        method: 'PATCH',
        body: updatedFields,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Product', id }],
    }),

    // ---------------- DELETE PRODUCT ----------------
    deleteProduct: build.mutation({
      query: (id) => ({
        url: `/products/deleteProduct/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Product', id }, { type: 'Product', id: 'LIST' }],
    }),
  }),
})

// ---------------- EXPORT HOOKS ----------------
export const {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi
