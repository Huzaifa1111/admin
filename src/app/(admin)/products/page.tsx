import React from 'react'
import ProductsPage from '.'
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Products'),
};
const Product = () => <ProductsPage />

export default Product