import React from 'react';

const FilterCrypto = () => {
    return (
        <div className="flex justify-start items-center sm:space-x-3 space-x-1 gap-2 flex-wrap pb-5">
            <button className="border-custom-border-blue border hover:bg-custom-button-black hover:text-custom-light-blue text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Popular</button>
            <button className="border-custom-border-blue border hover:bg-custom-button-black hover:text-custom-light-blue text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Top Gainers</button>
            <button className="border-custom-border-blue border hover:bg-custom-button-black hover:text-custom-light-blue text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Top Voulume</button>
        </div>
    );
};

export default FilterCrypto;

