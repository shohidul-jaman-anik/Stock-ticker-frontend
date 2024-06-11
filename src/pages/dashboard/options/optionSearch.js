import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";


const OptionSearch = ({ onSearch, searchInput }) => {
    const [beginDate, setBeginDate] = useState('');

    const handleSearch = () => {
        if (!beginDate) {
            alert('Please enter begin date');
            return;
        }
        onSearch(beginDate);
    };

    return (
        <div className="flex flex-col flex-wrap justify-between sm:flex-row gap-2 sm:gap-8 items-start sm:items-end ">
            <div className="flex flex-col items-start space-y-1">
                <label htmlFor="beginDate" className="text-white">Date:</label>
                <input
                    id="beginDate"
                    type="date"
                    value={beginDate}
                    onChange={(e) => setBeginDate(e.target.value)}
                    className="border rounded px-2 py-1 text-black focus:outline-none cursor-pointer"
                />
            </div>
            <div>
                <label for="table-search" className="sr-only">Search</label>
                <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <FaSearch className='text-xl w-5 h-5 text-custom-text-white' />
                    </div>
                    <input value={searchInput} type="text" id="table-search" className="bg-custom-black border border-custom-border-gray text-custom-text-white text-sm rounded-3xl focus:border-custom-gray block sm:w-80 md:w-96 w-full pl-11 pr-6 p-2.5" placeholder="Search Company or symbol" />
                </div>
            </div>
        </div>
    );
};

export default OptionSearch;
