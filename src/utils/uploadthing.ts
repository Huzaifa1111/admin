import { generateComponents } from '@uploadthing/react';
export type { UploadFileResponse } from 'uploadthing/client';
import { generateReactHelpers } from '@uploadthing/react/hooks';
// import type { OurFileRouter } from '@/template/api/uploadthing/core';

export const { UploadButton, UploadDropzone, Uploader } =
  generateComponents<any>();

export const { useUploadThing, uploadFiles } =
  generateReactHelpers<any>();
