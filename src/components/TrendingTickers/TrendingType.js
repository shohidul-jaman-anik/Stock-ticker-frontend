import React from 'react';

const TrendingType = ({ onTrendingTypeChange }) => {
    const handleChange = (event) => {
        onTrendingTypeChange(event.target.value);
    };
    return (
        <div>
            <select onChange={handleChange} className="select select-bordered w-full max-w-xs bg-custom-deep-black md:mb-4 mb-2">
                <option value="Trending Stocks">Trending Stocks</option>
                <option value="Biggest Winners">Biggest Winners</option>
                <option value="Biggest Losers">Biggest Losers</option>
                <option value="Search History">Search History</option>
            </select>
        </div>
    );
};

export default TrendingType;