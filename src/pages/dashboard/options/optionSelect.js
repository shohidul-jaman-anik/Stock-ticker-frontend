import { searchOptions } from "@/constants";

const OptionSelect = () => {
    return (
        <div className="flex justify-between items-center w-full flex-wrap md:flex-nowrap gap-4 py-[2.50rem] lg:py-[2.50rem] xl:py-[3rem]">

          <label className="input flex items-center gap-2 dark:bg-custom-bg-white bg-custom-bg-white text-custom-text-black h-[62px]">
  <input type="text" className="grow input w-64 border-none placeholder-custom-gray" placeholder="Search" />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-7 w-7 opacity-70 cursor-pointer">
    <path
      fillRule="evenodd"
      d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
      clipRule="evenodd" />
  </svg>
</label>

<select className="select w-full select-lg max-w-xs dark:bg-custom-bg-white bg-custom-bg-white text-custom-text-black">
  {searchOptions.map((search) => (
            <option key={search?.key}>
              {search?.label}
            </option>
          ))}
</select>
      </div>
    );
};

export default OptionSelect;