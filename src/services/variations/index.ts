import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["ADMIN_VARIATIONS"]

export const variationsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createVariation: builder.mutation({
      query: (newVariation) => ({
        url: admin?.variations?.create_products_variation,
        method: 'POST',
        body: newVariation,
      }),
      invalidatesTags: tag,
    }),
    updateVariation: builder.mutation({
      query: (body: any) => ({
        url: admin?.variations?.update_products_variation,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    deleteVariation: builder.mutation({
      query: (body) => ({
        url: admin?.variations?.delete_products_variation,
        method: 'POST',
        body: { _id: body }
      }),
      invalidatesTags: tag,
    }),
    getAllVariations: builder.query({
      query: (params: any) => ({
        url: admin?.variations?.getAll_products_variations,
        method: "GET",
        params
      }),
      providesTags: tag
    }),
    viewVariationById: builder.query({
      query: (VariationId) => `${admin?.variations?.view_by_id_products_variation}/${VariationId}`,
    }),
  }),
});

export const {
  useCreateVariationMutation,
  useUpdateVariationMutation,
  useDeleteVariationMutation,
  useGetAllVariationsQuery,
  useViewVariationByIdQuery,
} = variationsAPI;
