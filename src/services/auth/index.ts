import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { auth } = apiRoutes;

export const authAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    login: builder?.mutation({
      query: (body) => ({
        url: auth?.login,
        method: 'POST',
        body,
      }),
    }),

    verifyUserAccount: builder.mutation({
      query: (body) => ({
        url: auth?.verify_user_account,
        method: 'POST',
        body,
      }),
    }),

    resendOtp: builder.mutation({
      query: (body) => ({
        url: auth?.resend_otp,
        method: 'POST',
        body: body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useResendOtpMutation,
  useVerifyUserAccountMutation,
} = authAPI;
