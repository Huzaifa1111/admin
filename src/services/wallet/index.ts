import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;
const tag = ["WALLET"];
const withdrawlTag= ['WITHDRAWL_REQUEST']

export const walletTransactionsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({

    getAllTransactions: builder.query({
      query: (params: any) => ({
        url: admin?.wallet?.get_all_wallet_transaction,
        method: 'GET',
        params,
      }),
      providesTags: tag
    }),
     
    getTransactionStats: builder.query({
        query: (params:any) => ({
          url: admin?.wallet?.get_wallet_transaction_stats,
          method: 'GET',
          params,
        }),
        providesTags: tag
      }),


      getAllSellersWalletTotal: builder.query({
        query: (params: any) => ({
          url: admin?.wallet?.get_all_sellers_wallet_total,
          method: 'GET',
          params,
        }),
        providesTags: tag
      }),

    // viewOrderById: builder.query({
    //   query: (params: any) => ({
    //     url: admin?.orders?.single_order_view,
    //     method: 'GET',
    //     params,
    //   })
    // }),
     
    //withdrawl requests
    getWithdrawlReqsStats: builder?.query({
      query: () => {
        return {
          url: `${admin.wallet?.get_withdrawl_req_stats}`,
          method: 'GET',
        };
      },
      providesTags: [],
    }),

    getAllWithdrawlReqs: builder.query({
        query: (params: any) => ({
          url: admin?.wallet?.get_withdrawl_requests,
          method: 'GET',
          params,
        }),
        providesTags: withdrawlTag
      }),


      partialUpdateWithdrawlReq: builder.mutation({
        query: (body: any) => ({
          url: admin?.wallet?.partial_update_withdrawl_req,
          method: 'POST',
          body,
        }),
        invalidatesTags: withdrawlTag
      }),

      completeUpdateWithdrawlReq: builder.mutation({
        query: (body: any) => ({
          url: admin?.wallet?.complete_update_withdrawl_req,
          method: 'POST',
          body,
        }),
        invalidatesTags: withdrawlTag
      }),
     



     


  }),
});

export const {
useGetAllTransactionsQuery,
useGetTransactionStatsQuery,
useGetAllSellersWalletTotalQuery,
useGetWithdrawlReqsStatsQuery,
useGetAllWithdrawlReqsQuery,
usePartialUpdateWithdrawlReqMutation,
 useCompleteUpdateWithdrawlReqMutation

} = walletTransactionsAPI;
