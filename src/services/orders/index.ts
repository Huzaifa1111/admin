import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["ADMIN_ORDERS"];
export const ordersAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (params: any) => ({
        url: admin?.orders?.order_list,
        method: 'GET',
        params,
      }),
      providesTags: tag
    }),
    updateOrderStatus: builder.mutation({
      query: (body: any) => ({
        url: admin?.orders?.update_order_status,
        method: 'Post',
        body,
      }),

      invalidatesTags: tag
    }),
    viewOrderById: builder.query({
      query: (params: any) => ({
        url: admin?.orders?.single_order_view,
        method: 'GET',
        params,
      })
    }),
    // download invoice
    downloadInvoice: builder?.mutation({
      query: (body) => ({
        url: admin.orders?.downlaod_order_invoice,
        method: 'POST',
        body,
      }),
    }),
    //order status
    getOrdersStats: builder?.query({
      query: () => {
        return {
          url: `${admin.orders?.orders_stats}`,
          method: 'GET',
        };
      },
      providesTags: [],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useUpdateOrderStatusMutation,
  useViewOrderByIdQuery,
  useDownloadInvoiceMutation,
  useGetOrdersStatsQuery
} = ordersAPI;
