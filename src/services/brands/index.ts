import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;

const tag = ["ADMIN_BRAND"]

export const commonAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createBrand: builder.mutation({
      query: (newBrand) => ({
        url: admin?.brands?.create_products_brands,
        method: 'POST',
        body: newBrand,
      }),
      invalidatesTags: tag
    }),
    updateBrand: builder.mutation({
      query: (body) => ({
        url: admin?.brands?.update_products_brands,
        method: 'Post',
        body,
      }),
      invalidatesTags: tag
    }),
    deleteBrand: builder.mutation({
      query: (brandId) => ({
        url: admin?.brands?.delete_products_brands,
        method: 'POST',
        body: { _id: brandId }
      }),
      invalidatesTags: tag
    }),
    getAllBrands: builder.query({
      query: (params: any) => ({ url: admin?.brands?.getAll_products_brands, method: "GET", params }),
      providesTags: tag
    }),

    viewBrandById: builder.query({
      query: (brandId) => `${admin?.brands?.view_by_id_products_brands}/${brandId}`,
    }),
  }),
});

export const {
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useGetAllBrandsQuery,
  useViewBrandByIdQuery,
} = commonAPI;
