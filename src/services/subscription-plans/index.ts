import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { admin } = apiRoutes;

const tag = ["ADMIN_SUBSCRIPTION_PLANS"];

export const subscriptionPlanAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({

    getAllSubscriptionPlan: builder.query({
      query: (params: any) => ({ url: admin?.subscription_plans?.get_all_subscription_plans, params }),
      providesTags: tag
    }),

    viewSubscriptionPlanById: builder.query({
      query: (brandId) => `${admin?.subscription_plans?.view_by_id_subscription_plans}/${brandId}`,
    }),

    getSubscriptionUsersCount: builder.query({
      query: (params: any) => ({ url: admin?.subscription_plans.get_subscription_users_count }),
      providesTags: []
    }),

    getSubscriptionUsers: builder.query({
      query: (params: any) => ({ url: admin?.subscription_plans.get_subscription_users, params }),
      providesTags: []
    }),


    downloadInvoice: builder.query({
      query: (params: any) => ({ url: admin?.subscription_plans.download_invoice, params }),
      providesTags: []
    }),

  }),
});

export const {
  useGetAllSubscriptionPlanQuery,
  useViewSubscriptionPlanByIdQuery,
  useGetSubscriptionUsersCountQuery,
  useGetSubscriptionUsersQuery,
  useDownloadInvoiceQuery
} = subscriptionPlanAPI;
