'use client';

import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import { useViewProductByIdQuery } from '@/services/products';
import CreateEditProduct from '../../product/create-edit';


export default function EditProductPage({
    params,
}: {
    params: { slug: string };
}) {
    const { data } = useViewProductByIdQuery(
        { productId: params?.slug },
        { skip: !params?.slug }
    );

    const editDefaultValuesHandler = (data: any) => {
        let defaultValues: any = [];
        data?.data?.variations?.length > 0
            ? data?.data?.variations?.map((item: any) => {
                item?.subVariations?.map((selectedSubOptions: any) => {
                    return defaultValues?.push({
                        ...item,
                        selectedSubVariations: selectedSubOptions,
                    });
                });
            })
            : [];
        return defaultValues;
    };

    return (
        <>

            <CreateEditProduct
                slug={params?.slug}
                product={{
                    ...data?.data,
                    variations: editDefaultValuesHandler(data),
                }}
            />
        </>
    );
}
