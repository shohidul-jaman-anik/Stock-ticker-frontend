import React, { useState } from 'react';
import { useTheme } from 'next-themes';

const TransactionHistorySearch = ({ onSearch }) => {
    const [beginDate, setBeginDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const { theme} = useTheme();

    const handleSearch = () => {
        // Validate input values
        if (!beginDate || !endDate) {
            alert('Please enter both begin date and end date.');
            return;
        }

        // Perform search
        onSearch(beginDate, endDate);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-5 items-start">
            <div className="flex items-start lg:gap-5 lg:flex-row">
                <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-2">
                    <label htmlFor="beginDate" className="dark:text-custom-text-white text-custom-text-black mb-2 lg:mb-0">Start Date:</label>
                    <input
                        id="beginDate"
                        type="date"
                        value={beginDate}
                        onChange={(e) => setBeginDate(e.target.value)}
                        className="border-none rounded-xl shadow-md px-2 py-2 focus:outline-none cursor-pointer dark:bg-custom-black dark:text-custom-text-white bg-custom-bg-white text-custom-text-black"
                        style={{
                            colorScheme: theme === 'dark' ? 'dark' : 'light'
                        }}
                    />
                </div>
                <div className="flex flex-col lg:flex-row lg:items-center space-x-2">
                    <label htmlFor="endDate" className="dark:text-custom-text-white text-custom-text-black lg:ml-0 ml-2 mb-2 lg:mb-0">End Date:</label>
                    <input
                        id="endDate"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="border-none rounded-xl shadow-md px-2 py-2 focus:outline-none cursor-pointer dark:bg-custom-black dark:text-custom-text-white bg-custom-bg-white text-custom-text-black"
                        style={{
                            colorScheme: theme === 'dark' ? 'dark' : 'light'
                        }}
                    />
                </div>
            </div>
            <button onClick={handleSearch} className="shadow-md dark:bg-custom-black dark:text-custom-text-white bg-custom-bg-white text-custom-text-black font-light px-4 py-2 rounded-xl border-none h-full min-w-[160px] ">Search</button>
        </div>
    );
};

export default TransactionHistorySearch;
