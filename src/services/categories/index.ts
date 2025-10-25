import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["ADMIN_CATEGORIES"]

export const categoriesAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createCategory: builder.mutation({
      query: (newCategory) => ({
        url: admin?.categories?.create_products_category,
        method: 'POST',
        body: newCategory,
      }),
      invalidatesTags: tag,
    }),
    updateCategory: builder.mutation({
      query: (body: any) => ({
        url: admin?.categories?.update_products_category,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    deleteCategory: builder.mutation({
      query: (body) => ({
        url: admin?.categories?.delete_products_category,
        method: 'POST',
        body: { _id: body }
      }),
      invalidatesTags: tag,
    }),
    getAllCategories: builder.query({
      query: (params: any) => ({
        url: admin?.categories?.getAll_products_category,
        method: "GET",
        params
      }),
      providesTags: tag
    }),
    viewCategoryById: builder.query({
      query: (categoryId) => `${admin?.categories?.view_by_id_products_category}/${categoryId}`,
    }),
  }),
});

export const {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetAllCategoriesQuery,
  useViewCategoryByIdQuery,
} = categoriesAPI;
