export const handleProductDataFormate = (product: any) => ({
  id: product?._id,
  date: product?.createdAt,
  product: {
    name: product?.title ?? '',
    avatar: product?.featuredImage,
    description: `${product?.categories?.[0]?.name} ${
      product?.categories?.length > 1
        ? `(${product?.categories?.length - 1} more)}`
        : ''
    }`,
  },
  category: product?.categories?.[0]?.name,
  sku: product?.sku,
  stock: product?.stock,
  price: product?.price,
  currency: product?.currency?.toUpperCase(),
  status: product?.status,
  user: product?.user ? product?.user[0] : {},
});

export const handleAppendParams = (
  filters: any,
  selectedCategories: any[] = []
) => {
  let filterParams: any = { ...filters };
  let subCategory: string[] = [];
  !!selectedCategories?.length &&
    (filterParams.category =
      selectedCategories?.map?.((category: any) => {
        subCategory = [...subCategory, ...category?.subCategory];
        return category?.category;
      }) ?? []);
  !!subCategory?.length && (filterParams.subCategory = subCategory);
  return filterParams;
};

export const handleResetParams = (filterParams: any) => {
  let param = { ...filterParams };
  delete param?.minPrice;
  delete param?.maxPrice;
  delete param?.startData;
  delete param?.endData;
  delete param?.type;
  delete param?.status;
  delete param?.category;
  delete param?.subCategory;
  return param;
};
