import React from 'react'
import ProductsPage from '..'
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Seller Products'),
};

const SellerProducts = () => <ProductsPage isSellerProduct />

export default SellerProducts