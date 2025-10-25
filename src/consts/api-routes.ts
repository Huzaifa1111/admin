export const apiRoutes = {
    auth: {
        login: `/auth/admin/login`,
        verify_user_account: `/auth/admin/verify-login-otp`,
        resend_otp: `/auth/admin/resend-otp`,
    },
    adminAccount: {
        password_change: `/admin/password-change`,
        profile_update: `admin/profile-update`,
        update_avatar: `/user/update-avatar`,
        my_profile: `/admin/my-profile`,
        update_settings: '/settings/update',
        get_settings: '/settings/get-settings'
    },

    common: {
        countries: `countries`,
        notification_update: `/notification-settings/update`,
        notification_get: `/notification-settings/get`,
    },
    dashboard: {
        dashboard_stats1: `/dashboard/seller/stats-1`,
        dashboard_stats2: `/dashboard/seller/stats-2`,
    },
    admin: {
        products: {
            get_all_products: `/products/admin/get-all`,
            create_products: `/products/create`,
            view_by_id_products: `/products/view`,
            update_products: `/products/update`,
            delete_products: `/products/delete`,
            get_products_creation: `/products/get-creation-data`,
        },
        orders: {
            create_order: `order/create`,
            order_list: `order/get-all-orders`,
            single_order_view: `order/view`,
            update_order_status: `/order/update/status`,
            track_order: `order/track-order`,
            downlaod_order_invoice: `order/download-invoice`,
            orders_stats: 'order/get-orders-stats'
        },
        onDemand: {
            create_demand_product_request: `demand-product-requests/create`,
            update_demand_product_status: `/demand-product-requests/admin/update-status`,
            delete_demand_product_request: `demand-product-requests`,
            getAll_demand_product_request: `demand-product-requests`,
            view_by_id_demand_product_request: `demand-product-requests`,
        },
        brands: {
            create_products_brands: `/product-brands/create`,
            update_products_brands: `/product-brands/update`,
            delete_products_brands: `/product-brands/delete`,
            getAll_products_brands: `/product-brands/get-all`,
            view_by_id_products_brands: `/product-brands/view`,
        },
        categories: {
            create_products_category: `/product-categories/create`,
            update_products_category: `/product-categories/update`,
            delete_products_category: `/product-categories/delete`,
            getAll_products_category: `/product-categories/get-all`,
            view_by_id_products_category: `/product-categories/view`,
        },
        variations: {
            create_products_variation: `/product-variations/create`,
            update_products_variation: `/product-variations/update`,
            delete_products_variation: `/product-variations/delete`,
            getAll_products_variations: `/product-variations/get-all`,
            view_by_id_products_variation: `/product-variations/view`,
        },
        sellers: {
            seller_stats: `/sellers/seller-stats`,
            sellers: `/sellers`,
            update_Seller: `/sellers/update`,
            view_by_id_seller: `/sellers/view`,
            delete_seller: `/sellers/delete`,
            retrieve_seller_code: `/sellers/get-store-verify-code`,
        },
        coupons: {
            get_coupons: `/coupons`,
            create_coupons: `/coupons/create`,
            update_coupons: `/coupons/update`,
            view_by_id_coupons: `/coupons/view`,
            delete_coupons: `/coupons/delete/`
        },
        order_files: {
            get_order_files: `/order-files/get-all`,
            delete_order_file: `/order-files/file`,
            download_order_file: `/order-files/download-seller-file`,
            update_status_order_file: `/order-files/admin/update-status`,
            get_order_file_stats: `/order-files/get-files-stats`,
        },
        subscription_plans: {
            get_all_subscription_plans: `/subscription/get-all-plans`,
            view_by_id_subscription_plans: `/subscription-plans/view-details`,
            get_subscription_users_count: '/subscription/get-subscriptions-count',
            get_subscription_users: '/subscription/get-all-subscription-users',
            download_invoice: '/subscription/get-subscription-invoice'
        },
        wallet :{
            get_all_wallet_transaction: '/wallet/get-all-wallet-transactions',
            get_wallet_transaction_stats: '/wallet/get-all-transactions-stats',
            get_all_sellers_wallet_total: '/wallet/get-all-sellers-wallet',

            get_withdrawl_req_stats: '/wallet/get-withdrawl-requests-stats',
            get_withdrawl_requests: '/wallet/get-withdrawl-requests',
            partial_update_withdrawl_req :'/wallet/update-withdrawl-request-partial',
            complete_update_withdrawl_req :'/wallet/update-withdrawl-request-complete'
        }
    }
};
