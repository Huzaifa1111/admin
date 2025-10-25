import { useState } from 'react';
import { MdOutlineContentCopy } from 'react-icons/md';
import { IoMdCheckboxOutline } from 'react-icons/io';
import toast from 'react-hot-toast';

const Clipboard = ({ verificationCode }: any) => {
  const [copySuccess, setCopySuccess] = useState(false);
  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(verificationCode);
      toast?.success(`Seller Verification Code retrieved Successfully!`);
      setCopySuccess(true);
    } catch (err) {
      toast?.success(`Copy to clipboard failed`);
      setCopySuccess(false);
    }
  };

  return (
    <div
      onClick={handleCopyToClipboard}
      className="flex !h-12 cursor-pointer items-center justify-between rounded-lg border border-solid px-4"
    >
      <p className="text-lg font-medium italic">{verificationCode}</p>
      {copySuccess ? (
        <IoMdCheckboxOutline size={18} />
      ) : (
        <MdOutlineContentCopy size={18} />
      )}
    </div>
  );
};

export default Clipboard;
