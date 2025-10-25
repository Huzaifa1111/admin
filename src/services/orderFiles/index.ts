import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;

const tag = ["ADMIN_ORDER_FILES"]

export const orderFilesAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    updateOrderFileStatus: builder.mutation({
      query: (body) => ({
        url: admin?.order_files?.update_status_order_file,
        method: 'Post',
        body,
        
      }),
      invalidatesTags: tag
    }),
    deleteOrderFile: builder.mutation({
      query: (fileId) => ({
        url: `${admin?.order_files?.delete_order_file}/${fileId}`,
        method: 'Delete',
        body: { fileId }
      }),
      invalidatesTags: tag
    }),
    getAllOrderFiles: builder.query({
      query: (params: any) => ({ url: admin?.order_files?.get_order_files, params }),
      providesTags: tag
    }),
    getOrderFileStats: builder.query({
      query: () => admin?.order_files?.get_order_file_stats,
      providesTags: tag
    }),
    downloadOrderFile: builder.mutation({
      query: (fileId) => ({
        url: admin?.order_files?.download_order_file,
        method: 'Post',
        body: { fileId }
      })
    }),
  }),
});

export const {
  useUpdateOrderFileStatusMutation,
  useDeleteOrderFileMutation,
  useGetAllOrderFilesQuery,
  useGetOrderFileStatsQuery,
  useDownloadOrderFileMutation,
} = orderFilesAPI;
