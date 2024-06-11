import React, { useState } from 'react';

const TransactionHistorySearch = ({ onSearch }) => {
    const [beginDate, setBeginDate] = useState('');
    const [endDate, setEndDate] = useState('');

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
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 items-start sm:items-end ">
            <div className="flex flex-col items-start space-y-2 sm:space-y-0 md:flex-row sm:gap-8">
                <div className="flex flex-col items-start space-y-1">
                    <label htmlFor="beginDate" className="text-white">Begin Date:</label>
                    <input
                        id="beginDate"
                        type="date"
                        value={beginDate}
                        onChange={(e) => setBeginDate(e.target.value)}
                        className="border rounded px-2 py-1 text-black focus:outline-none cursor-pointer"
                    />
                </div>
                <div className="flex flex-col items-start space-y-1">
                    <label htmlFor="endDate" className="text-white">End Date:</label>
                    <input
                        id="endDate"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="border rounded px-2 py-1 text-black focus:outline-none cursor-pointer"
                    />
                </div>
            </div>
            <button onClick={handleSearch} className="bg-white text-black font-semibold px-4 py-[6px] rounded-md border h-full">Search</button>
        </div>
    );
};

export default TransactionHistorySearch;
