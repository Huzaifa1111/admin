'use client';

import { useParams } from 'next/navigation';
import { useViewProductByIdQuery } from '@/services/products';
import Image from 'next/image';
import ProductDetailsGallery from './product-details-gallery';
import ProductDetailsSummery from './product-details-summery';
import ProductDetailsDescription from './product-details-description';
// import ProductDetailsRelatedProducts from './product-details-related-products';
import Axios from 'axios';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Title, Text } from '@/components/ui/text';


export default function ProductDetails() {
  const params = useParams();
  const [selectedVariation, setSelectedVariation]: any = useState({});


  const { data, isLoading: isProductDataLoading } = useViewProductByIdQuery({
    productId: params?.slug,
  });


  const onDownloadFile = async () => {
    // API call
    const payload = {
      productId: data?.data?.details?._id,
      variation: selectedVariation?.variation
        ? selectedVariation?.variation
        : '',
      subVariation: selectedVariation?.subVariationSlug
        ? selectedVariation?.subVariationSlug
        : '',
    };
    Axios.post(
      'https://backend.naxi.ae/seller/products/download-product-order-file',
      payload
    )
      .then((response: any) => {
        var blob = new Blob([response?.data, 'csv'], {
          type: 'text/csv;charset=utf-8',
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = `${data?.data?.details?._id}.csv`;
        document.body.appendChild(a);
        a.click();
      })
      .catch((error: any) => {
        toast.error(<Text as="b">{error?.response?.data?.message}</Text>);
      });
  };

  return (
    <>
      {isProductDataLoading ? (
        <div className="h-screen">
          <Image
            fill
            priority
            src={'/cart_drbl.gif'}
            blurDataURL={'/cart_drbl.gif'}
            alt={'Product Gallery'}
            sizes=""
            className="!relative w-full"
          />
        </div>
      ) : (
        <div>
          <div className="flex flex-col lg:flex-row">
            <div className="container @3xl:pe-10 lg:mb-10">
              <ProductDetailsGallery data={data?.data} />
            </div>
            <div className="container lg:pl-10">
              <ProductDetailsSummery
                data={data?.data}
                selectedVariation={selectedVariation}
                setSelectedVariation={setSelectedVariation}
                onDownloadFile={onDownloadFile}
              />
            </div>
          </div>
          <ProductDetailsDescription data={data?.data} />
          {/* <ProductDetailsRelatedProducts data={data?.data?.relatedProducts} /> */}
        </div>
      )}
    </>
  );
}
