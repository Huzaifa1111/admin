import { useFormContext } from 'react-hook-form';
import UploadZone from '@/components/ui/file-upload/upload-zone';
import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';

interface ProductMediaProps {
  className?: string;
  featuredImage?: any
}

export default function ProductFeaturedImage({ className, featuredImage }: ProductMediaProps) {
  const { getValues, setValue } = useFormContext();
  const images = featuredImage && [featuredImage];
  return (
    <FormGroup
      title="Featured image"
      description="Upload product featured product image here"
      className={cn(className) + 'mt-10'}
    >
      <UploadZone
        className="col-span-full"
        name="featuredImage"
        getValues={getValues}
        setValue={setValue}
        images={images}
        isSingle
      />
    </FormGroup>
  );
}
