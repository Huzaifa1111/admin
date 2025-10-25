import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { common } = apiRoutes;

export const commonAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getCountriesList: builder.query({
      query: () => ({
        url: common?.countries,
        method: 'Get',
      }),
    }),
    updateNotificationSettings: builder.mutation({
      query: (updatedSettings) => ({
        url: common?.notification_update,
        method: 'PUT',
        body: updatedSettings,
      }),
    }),
    getNotificationSettings: builder.query({
      query: () => common?.notification_get,
    }),
  }),
});

export const {
  useGetCountriesListQuery,
  useUpdateNotificationSettingsMutation,
  useGetNotificationSettingsQuery,
} = commonAPI;
