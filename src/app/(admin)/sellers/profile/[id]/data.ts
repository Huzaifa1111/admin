import { avatarIds } from '@/utils/get-avatar';
import { getRandomArrayElement } from '@/utils/get-random-array-element';
import FilesIcon from '@/assests/svgs/icons/files';
import ShopIcon from '@/assests/svgs/icons/shop';
import { MdContactPage, MdPending, MdVerified } from 'react-icons/md';

export const customer = {
  avatar: `https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-${getRandomArrayElement(
    avatarIds
  )}.png`,
  name: 'Irene Powlowski',
  email: 'johnson.olson@yahoo.com',
  phone: '(440) 701-6597',
  address: '49001 Mossie Row Berkshire',
  branch: 'Main-Branch',
};

export const stats = [
  { icon: FilesIcon, label: 'Total Order Files Uploaded', value: 0 },
  { icon: ShopIcon, label: 'Total Orders', value: 0 },
  { icon: MdPending, label: 'Pending Orders', value: 0 },
  { icon: MdVerified, label: 'Completed Orders', value: 0 },
  { icon: MdContactPage, label: 'On Demand Product Requests', value: 0 },
];
