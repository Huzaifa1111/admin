import { getSession } from '@/utils/auth-session';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
    BaseQueryFn,
    FetchArgs,
    FetchBaseQueryError,
} from '@reduxjs/toolkit/query'
import { appRoutes } from '@/config/routes';
// import { Mutex } from 'async-mutex';
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://backend.naxi.ae";

export const tagTypes: string[] = ["get_profile", "ADMIN_SELLERS", "ADMIN_CATEGORIES", "ADMIN_BRAND", "ADMIN_ON_DEMAND", "ADMIN_ORDER_FILES", "ADMIN_PRODUCTS", "ADMIN_SUBSCRIPTION_PLANS", "ADMIN_ORDERS"];

// create a new mutex
// const mutex = new Mutex()

const baseQuery = fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers,) => {
        const session: any = getSession();
        const token = session?.accessToken || null;
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    }
});

const baseQueryWithReAuth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    // await mutex.waitForUnlock();
    let result = await baseQuery(args, api, extraOptions);

    if (result?.error && result?.error?.status === 401) {
        // const router = useRouter();
        // Check if the user is not already on the sign-in route
        // if (pathName !== appRoutes?.signIn) {
        localStorage.clear();
        window.location.href = appRoutes?.signIn
        // router?.push(appRoutes?.signIn);
        // }

        // Perform reauthentication logic
        // if (!mutex.isLocked()) {
        //     const release = await mutex.acquire();
        //     try {
        //         // Dispatch actions or perform reauthentication here
        //         // For example, api.dispatch(authSlice.actions.refreshToken());
        //         result = await baseQuery(args, api, extraOptions);
        //     } finally {
        //         // Make sure to clear local storage and release the mutex
        //         localStorage.clear();
        //         release();
        //     }
        // } else {
        //     await mutex.waitForUnlock();
        //     result = await baseQuery(args, api, extraOptions);
        // }
    }
    return result;
};

export const baseAPI = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReAuth,
    tagTypes,
    endpoints: () => ({})
})