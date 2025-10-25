'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import cn from '@/utils/class-names';
import {
  PiArrowLineDownBold,
  PiFile,
  PiFileCsv,
  PiFileDoc,
  PiFilePdf,
  PiFileXls,
  PiFileZip,
  PiImage,
  PiTrashBold,
  PiUploadBold,
  PiXBold,
} from 'react-icons/pi';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';
import { ActionIcon } from '@/components/ui/action-icon';
import Upload from '@/components/ui/upload';
import { useModal } from '@/components/modal-views/use-modal';
import SimpleBar from '@/components/ui/simplebar';
import { toast } from 'react-hot-toast';
import SelectLoader from '@/components/loader/select-loader';
import { Input } from 'rizzui';
import { pageSidesPadding } from '@/config/constants';
import MetricCard from '@/components/cards/metric-card';
import Link from 'next/link';
import { usePartialUpdateWithdrawlReqMutation } from '@/services/wallet';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

// import {
//   useCreateNewFileOrderMutation,
//   useGetDownloadFileSampleQuery,
// } from '@/services/order';

type AcceptedFiles = 'img';

export const statusOption: any = [
  { name: "N/A", value: "-" },
  { name: "Processing", value: "processing" },
  { name: "Completed", value: "completed" },
  { name: "On Hold", value: "on_hold" },
  { name: "Rejected", value: "rejected" },
];

export default function UpdateRequestModal({
  data,
  label = 'Update Withdrawl Request',
  btnLabel = 'Upload',
  fieldLabel,
  multiple = false,
  accept = 'img',
  type,
}: {
  data:any,
  label?: string;
  fieldLabel?: string;
  btnLabel?: string;
  multiple?: boolean;
  accept?: AcceptedFiles;
  type?: string;
}) {
  // const { closeOutsideModal } = useModal();
  const { closeModal } = useModal();

  return (
    <div className="m-auto px-5 pb-8 pt-5 @lg:pt-6 @2xl:px-7">
      <div className="mb-6 flex items-center justify-between">
        <Title as="h3" className="text-lg">
          {label}
        </Title>
        <ActionIcon
          size="sm"
          variant="text"
          onClick={() => closeModal()}
          className="p-0 text-gray-500 hover:!text-gray-900"
        >
          <PiXBold className="h-[18px] w-[18px]" />
        </ActionIcon>
      </div>
      <FileInput
        data={data}
        accept={accept}
        multiple={multiple}
        label={fieldLabel}
        btnLabel={btnLabel}
        type={type}
      />
    </div>
  );
}

const fileType = {
  'img': <PiImage className="h-5 w-5" />,
} as { [key: string]: React.ReactElement };

export const FileInput = ({
  data,
  label,
  btnLabel = 'Upload',
  multiple = false,
  accept = 'img',
  className,
  type = '',
}: {
  data: any,
  className?: string;
  label?: React.ReactNode;
  multiple?: boolean;
  btnLabel?: string;
  accept?: AcceptedFiles;
  type?: string;
}) => {
  
  const { closeModal } = useModal();
  const [loader, setLoader] = useState(true);
  const [files, setFiles]: any = useState([]);
  const imageRef = useRef<HTMLInputElement>(null);
  const [errors, setErros] = useState([]);

  const [status, setStatus] = useState('');
  const [remarks, setRemarks] = useState('');
  const [transferDate, setTransferDate] = useState('');
  const [password, setPassword] = useState('');


  const [ partialUpdateWithdrawlReq] = usePartialUpdateWithdrawlReqMutation({})
  // API call to get file lists records
  // const {
  //   data,
  //   isLoading: isfileStatsDataLoading,
  //   isError: isfileStatsError,
  // } = useGetDownloadFileSampleQuery({});


  // const [uploadAvatar, result] = useUploadAvatarMutation();
  // const [createNewFileOrder] = useCreateNewFileOrderMutation({});
  // handler for
  function handleFileDrop(event: React.ChangeEvent<HTMLInputElement>) {
    const uploadedFiles: any = (event.target as HTMLInputElement).files;
    const fileSize = uploadedFiles[0]?.size / Math.pow(1024, 2);
    if (files?.length > 0) {
      toast.error(<Text as="b">You cannot upload more than 1 file</Text>);
    } else if (uploadedFiles[0]?.type !== 'image/jpeg') {
      toast.error(<Text as="b">File must be a valid image format</Text>);
    } else if (fileSize > 2) {
      toast.error(<Text as="b">Max file size allowed: 2 MB</Text>);
    } else {
      const newFiles = Object.entries(uploadedFiles as object)
        .map((file) => {
          if (file[1]) return file[1];
        })
        .filter((file) => file !== undefined);
      setFiles((prevFiles: any) => [...newFiles]);
      // setFiles((prevFiles: any) => [...prevFiles, ...newFiles]);
      setLoader(false);
    }
  }

  function handleImageDelete(index: number) {
    const updatedFiles = files.filter((_: any, i: any) => i !== index);
    setFiles(updatedFiles);
    (imageRef.current as HTMLInputElement).value = '';
  }

  const handleFileUpload = async () => {

    setLoader(true);
    let formData = new FormData();
    if (status === '' || transferDate === '') {
      toast.error(<Text as="b">Please select status & transfer date</Text>);
      setLoader(false);
    }
    else if (files?.length) {
      files.forEach((file: File) => {
        formData.append('file', file);
        formData.append('status', status);
        formData.append('transferDate', transferDate);
        formData.append('remarks', remarks);
      });

   

      try {
        setErros([]);

       
        
        // const res = await createNewFileOrder({
        //   formData,
        //   type: 'text/csv',
        // }).unwrap();

        // toast.success(<Text as="b">{res.message}</Text>);
        setLoader(false);
        // closeModal()
      } catch (error: any) {
        setErros(
          error?.data?.data?.length > 0
            ? error?.data?.data
            : error?.data?.errorsArray
        );
        toast.error(<Text as="b">{error.data.message}</Text>);
        setLoader(false);
      }
    } else {
      setLoader(false);
      toast.error(<Text as="b">Please upload your receipt image</Text>);
    }
  };


  const handleOtherStatusSubmit =async()=>{
    setLoader(true);
    if(status==''){
      toast.error(<Text as="b">Please select status</Text>);
      setLoader(false);
    }
    else if(status !=='' && status==='rejected' && remarks===''){
      toast.error(<Text as="b">Please select remarks</Text>);
      setLoader(false);
    }
    const payload = {
      status,
      remarks,
      requestId: data?.id,
      password: password

    }
    try {
      const res = await partialUpdateWithdrawlReq(payload).unwrap()
      toast.success(<Text as="b">{res?.message}</Text>);
       closeModal()
    } catch (error:any) {
      toast.error(<Text as="b">{error?.data?.message}</Text>);

    }
   
    setLoader(false);
     
  }


  return (
    <div className={className + " " + `flex flex-wrap items-center justify-between`}>
      <div className='col-span-full flex flex-col gap-1'>
        <Text className='font-semibold text-base'> Note:</Text>
        <Text className='font-medium text-base'>
          Be careful while changing the status of the request. Your action will notify the end user/seller.
        </Text>
      </div >

      <div className="my-2 flex-1 basis-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[38%]">
               <MetricCard
                key={'1'}
                title=""
                metric=""
                className="min-w-[292px] max-w-full flex-row-reverse"
              >
                <div className="items-center justify-start gap-5">
                    <Title
                      as="h6"
                      className="mb-1 text-xl font-semibold text-gray-900"
                    >
                      {'Seller Bank Account Details'}
                      
                    </Title>

                    <Text className="mb-1 text-sm font-medium text-gray-500">
                      {'Account/IBAN : ' +  (data?.payoutDetails?.IBAN ?? 'N/A')}
                       
                    </Text>
                    <Text className="text-sm font-medium text-gray-500">
                      {'Account Name : ' +  (data?.payoutDetails?.accountHolderName ?? 'N/A')}
                    </Text>
                    <Text className="text-sm font-medium text-gray-500">
                      {'Bank Name : ' +  (data?.payoutDetails?.bankName ?? 'N/A')}
                    </Text>
                </div>
              </MetricCard>
      </div>

      <div className="my-2 px-2 flex-1 basis-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]">
      <MetricCard
                key={'1'}
                title=""
                metric=""
                className="min-w-[292px] max-w-full flex-row-reverse"
              >
                <div className="items-center justify-start gap-5">
                  <Title
                      as="h6"
                      className="mb-1 text-xl font-semibold text-gray-900"
                    >
                      {'Selected Orders Details'}
                      
                    </Title>


                   { 
                   data?.transactions?.map((item:any,index:number)=>{
                    return ( 
                    <Text className="mb-1 text-sm font-medium " key={index}>
                         Order : <Link className='text-green' href={`/order/view/${item.refOrder}`}>   { item.orderNumber + ' || ' + "Commission : " + item.amount +' AED'} </Link>
                   </Text>)
                   })
                   }


                   <Text className="mb-1 text-lg font-bold text-red ">
                        Total : { data?.amount} AED
                   </Text>
                     
                </div>
      </MetricCard>
      </div>

      

     <div className="flex flex-wrap items-center justify-between gap-4 w-full">

      <div className="my-2 flex-1 w-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]">
        <Select
          options={statusOption}
          value={status}
          onChange={(e: any) => {
            setStatus(e.value);
          }}
          label="Status"
          isRequired={true}
        />
      </div>

     {status=== 'completed' &&  <div className="my-2 flex-1 basis-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]">
        <Input
          type='date'
          label="Transfer Date"
          className="col-span-full"
          onChange={(e) => setTransferDate(e.target.value)}
          required
           
        />
      </div>}

      <div className="my-2 flex-1 w-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]">
        <Input
          label="Remarks"
          className="col-span-full"
          type='text'
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <div className="my-2 flex-1 w-full @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]">
        <Input
          label="Password"
          className="col-span-full"
          //@ts-ignore
          type='password'
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      
     {status=== 'completed' && <div className='md:col-12 w-full'>

        <p>Upload Receipt Image</p>
      
      <Upload
        label={label}
        ref={imageRef}
        accept={accept}
        multiple={multiple}
        onChange={(event) => handleFileDrop(event)}
        className="mb-6 justify-center border-dashed  dark:bg-transparent"
      />
      {files.length > 1 ? (
        <Text className="mb-2 text-gray-500">{files.length} Photos</Text>
      ) : null}

      {files.length > 0 && (
        <SimpleBar className="max-h-[280px]">
          <div className="grid grid-cols-1 gap-4">
            {files?.map((file: File, index: number) => (
              <div
                className="flex min-h-[58px] w-full items-center rounded-xl border border-gray-200 px-3 dark:border-gray-300"
                key={file.name}
              >
                <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 object-cover px-2 py-1.5 dark:bg-transparent">
                  {file.type.includes('image') ? (
                    <Image
                      src={URL.createObjectURL(file)}
                      fill
                      className=" object-contain"
                      priority
                      alt={file.name}
                      sizes="(max-width: 768px) 100vw"
                    />
                  ) : (
                    <>{fileType[file.type]}</>
                  )}
                </div>
                <div className="truncate px-2.5">{file.name}</div>
                <ActionIcon
                  onClick={() => handleImageDelete(index)}
                  size="sm"
                  variant="flat"
                  color="danger"
                  className="ms-auto flex-shrink-0 p-0 dark:bg-red-dark/20"
                >
                  <PiTrashBold className="w-6" />
                </ActionIcon>
              </div>
            ))}
          </div>
        </SimpleBar>
      )}
      {errors?.length !== 0 && (
        <div className="py-2">
          <ul>
            {errors?.map((item: any, index: any) => (
              <li key={index} className="mb-1 text-[12px] text-[#ff0000]">
                {index + 1 + ') ' + item}
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>}

      {status=== 'completed' && <div className="mt-4 flex flex-row justify-end gap-3 w-full">
        <Button
          variant="outline"
          className={cn(!files.length && 'hidden', 'w-full')}
          onClick={() => setFiles([])}
        >
          Reset
        </Button>
        <Button
          className="w-full py-6"
          disabled={loader}
          onClick={() => handleFileUpload()}
        >
          {/* <PiUploadBold className="me-1.5 h-[17px] w-[17px]" /> */}
          {/* {btnLabel} */}
          Submit
        </Button>
      </div>}


     { status !== 'completed' && <Button
          className="w-full py-6"
          onClick={() => handleOtherStatusSubmit()}
        >
          {/* <PiUploadBold className="me-1.5 h-[17px] w-[17px]" /> */}
          {/* {btnLabel} */}
          Submit
        </Button>}




      </div>

    </div>
  );
};
