import React from 'react';

const FilterStock = () => {
    return (
        <div className="flex justify-end items-center sm:space-x-3 space-x-1 flex-wrap pb-5">
            <button className="border-custom-border-green border hover:bg-custom-button-black hover:text-custom-text-white text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Gainer</button>
            <button className="border-custom-border-green border hover:bg-custom-button-black hover:text-custom-text-white text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Loosers</button>
            <button className="border-custom-border-green border hover:bg-custom-button-black hover:text-custom-text-white text-custom-text-white hover:font-semibold
 sm:px-6 sm:py-2 py-1 px-3 text-sm sm:text-md
 rounded-3xl transition duration-300">Top Voulume</button>
        </div>
    );
};

export default FilterStock;

