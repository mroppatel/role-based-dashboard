import { baseApi } from './baseApi'

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({page=1, limit=10, search='', category=''} = {}) => ({ url: `/products?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&category=${category}` }),
      providesTags: (result) =>
        result ? [...result.data.map((p) => ({ type: 'Products', id: p.id })), { type: 'Products', id: 'LIST' }] : [{ type: 'Products', id: 'LIST' }]
    }),
    getProduct: builder.query({ query: (id) => ({ url: `/products/${id}` }), providesTags: (result, error, id) => [{ type: 'Products', id }] }),
    createProduct: builder.mutation({ query: (body) => ({ url: '/products', method: 'POST', body }), invalidatesTags: [{ type: 'Products', id: 'LIST' }] }),
    updateProduct: builder.mutation({ query: ({id, ...body}) => ({ url: `/products/${id}`, method: 'PUT', body }), invalidatesTags: (result, error, {id}) => [{ type: 'Products', id }, { type: 'Products', id: 'LIST' }] }),
    deleteProduct: builder.mutation({ query: (id) => ({ url: `/products/${id}`, method: 'DELETE' }), invalidatesTags: [{ type: 'Products', id: 'LIST' }] }),
  })
})

export const { useGetProductsQuery, useGetProductQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productsApi
