import { FaSearch } from "react-icons/fa";

const CryptoSearch = ({ searchInput, isExpanded, setIsExpanded }) => {

    const handleSearchInputChange = () => {
        setIsExpanded(true);
    };

    return (
        <div className="relative">
            <div className="mb-4 relative mx-auto text-gray-600">
                <input
                    value={searchInput}
                    onClick={handleSearchInputChange}
                    className={`${isExpanded ? "w-full" : "w-full xl:w-48"} border-2 border-custom-gray bg-custom-black h-10 px-3 pr-6 rounded-lg text-sm focus:outline-none`}
                    type="search"
                    name="search"
                    placeholder="Search"
                />
                <button type="submit" className="absolute right-0 top-0 mt-4 mr-2">
                    <FaSearch className='text-xl w-4 h-4 text-custom-text-white' />
                </button>
            </div>
        </div>
    );
};

export default CryptoSearch;