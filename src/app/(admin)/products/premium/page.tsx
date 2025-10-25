import React from 'react'
import ProductsPage from '..'
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Premium Products'),
};

const PremiumProduct = () => <ProductsPage isPremium />

export default PremiumProduct