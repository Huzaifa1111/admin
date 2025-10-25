import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["ADMIN_PRODUCTS"];
export const productsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params: any) => ({ url: admin?.products?.get_all_products, params }),
      providesTags: tag
    }),
    getProductsCreation: builder.query({
      query: (params: any) => ({ url: admin?.products?.get_products_creation, params }),
    }),
    createProduct: builder.mutation({
      query: (newProduct) => ({
        url: admin?.products?.create_products,
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: tag
    }),
    viewProductById: builder.query({
      query: (params) => ({ url: admin?.products?.view_by_id_products, params }),
      providesTags: tag
    }),
    updateProduct: builder.mutation({
      query: (updatedProduct) => ({
        url: admin?.products?.update_products,
        method: 'PATCH',
        body: updatedProduct,
      }),
      invalidatesTags: tag
    }),
    deleteProduct: builder.mutation({
      query: (body) => ({
        url: admin?.products?.delete_products,
        method: 'Post',
        body
      }),
      invalidatesTags: tag
    }),
  }),
});

export const {
  useGetProductsQuery,
  useCreateProductMutation,
  useViewProductByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductsCreationQuery,
} = productsAPI;
