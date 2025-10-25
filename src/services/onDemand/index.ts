import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;

const tag = ["ADMIN_ON_DEMAND"]

export const onDemandAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createOnDemand: builder.mutation({
      query: (body) => ({
        url: admin?.onDemand?.create_demand_product_request,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag
    }),
    updateOnDemand: builder.mutation({
      query: (body) => ({
        url: admin?.onDemand?.update_demand_product_status,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: tag
    }),
    deleteOnDemand: builder.mutation({
      query: (onDemandId) => ({
        url: `${admin?.onDemand?.delete_demand_product_request}/${onDemandId}`,
        method: 'Delete',
      }),
      invalidatesTags: tag
    }),
    getAllOnDemands: builder.query({
      query: (params: any) => ({ url: admin?.onDemand?.getAll_demand_product_request, method: "GET", params }),
      providesTags: tag
    }),

    viewOnDemandById: builder.query({
      query: (onDemandId) => `${admin?.onDemand?.view_by_id_demand_product_request}/${onDemandId}`,
    }),
  }),
});

export const {
  useCreateOnDemandMutation,
  useDeleteOnDemandMutation,
  useGetAllOnDemandsQuery,
  useUpdateOnDemandMutation,
  useViewOnDemandByIdQuery
} = onDemandAPI;
