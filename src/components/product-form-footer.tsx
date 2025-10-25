import cn from '@/utils/class-names';
import { Button } from '@/components/ui/button';

interface FormFooterProps {
  className?: string;
  data: any,
  altBtnText?: string;
  submitBtnText?: string;
  isLoading?: boolean;
  handleAltBtn?: () => void;
}

export const negMargin = '-mx-4 md:-mx-5 lg:-mx-6 3xl:-mx-8 4xl:-mx-10';

export default function ProductFormFooter({
  isLoading,
  data,
  altBtnText = 'Cancel',
  submitBtnText = 'Submit',
  className,
  handleAltBtn,
}: FormFooterProps) {
  return (

    <div className='flex flex-col sticky align-middle	bottom-0 -mb-8 gap-4 border-t  bg-white px-4 py-4 dark:bg-gray-50 md:px-5 lg:px-6 3xl:px-8 4xl:px-10 '>
      <div
        className={cn(
          'left-0 col-6',
          className,
          negMargin
        )}
      >
        {data && <p> Seller Name: {data?.firstName + ' ' + data?.lastName} || Seller Store: {data?.store?.name}</p>}
      </div>

      <div
        className={cn(
          '  right-0 flex justify-end gap-4 lg-',
          className,
          negMargin
        )}
      >
        <Button
          variant="outline"
          className="w-full @xl:w-auto"
          onClick={handleAltBtn}
        >
          {altBtnText}
        </Button>
        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full @xl:w-auto dark:bg-gray-100 dark:text-white dark:active:bg-gray-100"
        >
          {submitBtnText}
        </Button>
      </div>
    </div>
  );
}
