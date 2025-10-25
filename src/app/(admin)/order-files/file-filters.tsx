'use client';

import { Input } from '@/components/ui/input';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import ViewSwitcher from './view-switcher';
import FilterDropDown from './filter-dropdown';

export default function FileFilters({
  onSearch,
  searchTerm,
  setSelectedStatus,
  selectedStatus,
}: {
  onSearch: (searchTerm: string) => void;
  searchTerm: string;
  setSelectedStatus?: any,
  selectedStatus?: any,
}) {
  return (
    <div className="mb-4 flex flex-col items-center md:flex-row">
      <div className=" order-3 mb-2 mt-4 flex w-full  items-center gap-2 md:order-2 md:mt-0 ">
        <Input
          type="search"
          placeholder="Search file..."
          value={searchTerm}
          onClear={() => onSearch('')}
          onChange={(event) => onSearch(event.target.value)}
          prefix={<PiMagnifyingGlassBold className="h-[18px] w-[18px]" />}
          className="mx-2 @md:block w-full md:w-[250px] sm:mx-0"
          inputClassName="h-[44px]"
          rounded="lg"
          clearable
        />
      </div>
      <div className="order-2 ml-auto mr-2 flex basis-1/2 items-center justify-end gap-3 md:order-3 md:mr-0 md:basis-auto	md:gap-5">
        <FilterDropDown
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        <ViewSwitcher />
      </div>
    </div>
  );
}
