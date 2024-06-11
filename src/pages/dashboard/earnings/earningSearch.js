import { FaSearch } from "react-icons/fa";

const EarningSearch = ({ searchInput }) => {

    return (
        <div className="pb-5">
            <label for="table-search" className="sr-only">Search</label>
            <div className="relative mt-1">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaSearch className='text-xl w-5 h-5 text-custom-text-white' />
                </div>
                <input value={searchInput} type="text" id="table-search" className="bg-custom-black border border-custom-border-gray text-custom-text-white text-sm rounded-3xl focus:border-custom-gray block sm:w-80 md:w-96 w-full pl-11 pr-6 p-2.5" placeholder="Search Company or symbol" />
            </div>
        </div>
    );
};

export default EarningSearch;