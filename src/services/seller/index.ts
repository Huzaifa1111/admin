import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["ADMIN_SELLERS"];
export const commonAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getSellersStats: builder.query({
      query: () => ({
        url: admin?.sellers?.seller_stats,
        method: 'GET',
      }),
      providesTags: tag
    }),
    getSellers: builder.query({
      query: (params) => ({
        url: admin?.sellers?.sellers,
        method: 'GET',
        params,
      }),
      providesTags: tag
    }),
    createSeller: builder.mutation({
      query: (newSeller) => ({
        url: admin?.sellers?.sellers,
        method: 'POST',
        body: newSeller,
      }),
      invalidatesTags: tag
    }),
    updateSeller: builder.mutation({
      query: ({ sellerId, ...body }) => ({
        url: `${admin?.sellers?.update_Seller}/${sellerId}`,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag
    }),
    deleteSeller: builder.mutation({
      query: (sellerId) => ({
        url: `${admin?.sellers?.delete_seller}/${sellerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: tag
    }),
    viewSellerById: builder.query({
      query: (sellerId) => ({
        url: `${admin?.sellers?.view_by_id_seller}/${sellerId}`,
        method: 'GET',
      })
    }),
    retrieveSellerCode: builder.mutation({
      query: (newSeller) => ({
        url: admin?.sellers?.retrieve_seller_code,
        method: 'POST',
        body: newSeller,
      }),
    }),
  }),
});

export const {
  useGetSellersStatsQuery,
  useGetSellersQuery,
  useCreateSellerMutation,
  useUpdateSellerMutation,
  useDeleteSellerMutation,
  useViewSellerByIdQuery,
  useRetrieveSellerCodeMutation,
} = commonAPI;
