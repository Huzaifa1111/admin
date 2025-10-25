import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { adminAccount } = apiRoutes;

export const adminAccountAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getProfileDetails: builder?.query({
            query: () => ({
                url: adminAccount?.my_profile,
                method: 'GET',
            }),
            providesTags: ["get_profile"]
        }),

        passwordChange: builder?.mutation({
            query: (body) => ({
                url: adminAccount?.password_change,
                method: 'POST',
                body,
            }),
        }),

        updateProfile: builder?.mutation({
            query: (body: any) => ({
                url: adminAccount?.profile_update,
                method: 'POST',
                body,
            }),
            invalidatesTags: ["get_profile"]
        }),

        uploadAvatar: builder?.mutation({
            query: (payload: any) => ({
                url: adminAccount?.update_avatar,
                method: 'POST',
                body: payload?.formData,
                headers: { 'type': payload?.type }
            }),
            invalidatesTags: ["get_profile"]
        }),

        updateSettings: builder?.mutation({
            query: (body: any) => ({
                url: adminAccount?.update_settings,
                method: 'POST',
                body,
            }),
            invalidatesTags: ["get_settings"]
        }),

        getSettings: builder?.query({
            query: () => ({
                url: adminAccount?.get_settings,
                method: 'GET',
            }),
            providesTags: ["get_settings"]
        }),

    }),
});

export const {
    useGetProfileDetailsQuery,
    usePasswordChangeMutation,
    useUpdateProfileMutation,
    useUploadAvatarMutation,
    useUpdateSettingsMutation,
    useGetSettingsQuery
} = adminAccountAPI;
