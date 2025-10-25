import { adminRoutes } from '@/config/routes';
import { LuPackagePlus } from 'react-icons/lu';
import { PiMapPinLineDuotone } from 'react-icons/pi'; // Add this import

import {
  MdCategory,
  MdDashboardCustomize,
  MdOutlinePublishedWithChanges,
  MdOutlineSubscriptions,
  MdSubscriptions
} from 'react-icons/md';
import {
  PiOptionDuotone,
  PiPackageDuotone,
  PiShoppingCartDuotone,
  PiUserCircleDuotone,
  PiUserGearDuotone,
  PiWalletDuotone,
  PiWalletThin,
} from 'react-icons/pi';
import { AiOutlineFileDone } from 'react-icons/ai';
import { BsTagFill } from 'react-icons/bs';
import UsersColorIcon from '@/assests/svgs/icons/users-color';

// Note: do not add href in the label object, it is rendering as label
export const menuItems = [
  {
    name: 'Dashboard',
    href: adminRoutes?.dashboard,
    icon: <MdDashboardCustomize />,
  },
  {
    name: 'Orders',
    href: adminRoutes?.orders,
    icon: <PiShoppingCartDuotone />,
  },
  {
  name: 'Track Order',
  href: '/orders/track',
  icon: <PiShoppingCartDuotone />, // Replace with appropriate icon
},
  {
    name: 'Uploaded Order Files',
    href: adminRoutes?.orderFiles,
    icon: <AiOutlineFileDone />,
  },

  {
    name: 'Products',
    href: '#',
    icon: <PiPackageDuotone />,
    dropdownItems: [
      {
        name: 'Products',
        href: adminRoutes?.products,
      },
      {
        name: 'Premium Products',
        href: adminRoutes?.premiumProducts,
      },
      {
        name: 'Seller Products',
        href: adminRoutes?.sellerProducts,
      },
      {
        name: 'Create New Product',
        href: adminRoutes?.createProduct,
      },
    ],
  },

  {
    name: 'Sellers',
    href: adminRoutes?.sellers?.sellers,
    icon: <PiUserCircleDuotone />,
  },

  {
    name: 'Brands',
    href: adminRoutes?.brands,
    icon: <BsTagFill />,
  },

  {
    name: 'Categories',
    href: adminRoutes?.categories,
    icon: <MdCategory />,
  },

  {
    name: 'Variations',
    href: adminRoutes?.variations,
    icon: <MdOutlinePublishedWithChanges />,
  },
  {
    name: 'On Demand Prod Requests',
    href: adminRoutes?.onDemand,
    icon: <LuPackagePlus />,
  },

  {
    name: 'Subscription Plans',
    href: adminRoutes?.subscriptionPlans,
    icon: <MdOutlineSubscriptions />,
  },

  {
    name: 'Subscription Users',
    href: adminRoutes?.subscriptionUsers,
    icon: <UsersColorIcon />,
  },
  
  {
    name: 'Sellers Wallet',
    href: '#',
    icon: <PiWalletDuotone />,
    dropdownItems: [
      {
        name: 'Available Wallets',
        href: adminRoutes?.sellersWallet,
      },
      {
        name: 'Sellers Transactions',
        href: adminRoutes?.walletTransactions,
      },
      {
        name: 'Withdrawl Requests',
        href: adminRoutes?.withdrawlRequests,
      },
    ],
  },

  {
    name: 'Admin Wallet',
    href: '#',
    icon: <PiWalletDuotone />,
    dropdownItems: [
      {
        name: 'Admin Wallet',
        href: `${adminRoutes?.sellersWallet}?isAdmin=true`,
        
      },
      {
        name: 'Admin Wallet Transactions',
        href: `${adminRoutes?.walletTransactions}?isAdmin=true`,
      },
      
    ],
  },



  {
    name: 'Account Settings',
    href: adminRoutes?.accountSetting,
    icon: <PiUserGearDuotone />,
  },


  {
    name: 'General Settings',
    href: adminRoutes?.generalSetting,
    icon: <PiOptionDuotone />,
  },



];
