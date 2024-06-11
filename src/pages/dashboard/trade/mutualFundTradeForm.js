import { useState } from 'react';
import TradeList from './tradeList';

const MutualFundTradeForm = () => {
    const [mutualFund, setMutualFund] = useState('');
    const [numberOfShares, setNumberOfShares] = useState('');

    const handleClear = () => {
        setMutualFund('');
        setNumberOfShares('');
    };

    const handlePreview = () => {
        // Handle preview trade logic
    };

    return (
        <div>
            <div className="flex items-center gap-3 md:gap-5 flex-wrap">
                <TradeList tradeListType="Buy" />
                <TradeList tradeListType="Sell" />
            </div>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-[2px]">
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Blocked Symbols</p>
                </div>
                <div className="flex flex-col gap-[2px]">
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Search For Mutual Fund</p>
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Search by Mutual Fund Description</p>
                </div>
            </div>
            <div className="w-full">
                <div className="space-y-4 sm:w-80 w-full">
                    <div>
                        <label htmlFor="tickerSymbol" className="text-sm md:text-lg block font-medium text-custom-light-blue">Validate Mutual Fund</label>
                        <input
                            id="tickerSymbol"
                            type="text"
                            value={mutualFund}
                            onChange={(e) => setMutualFund(e.target.value)}
                            placeholder="Search For Mutual Fund"
                            className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
                        />
                    </div>
                    <div>
                        <label htmlFor="numberOfShares" className="text-sm md:text-lg block font-medium text-custom-light-blue">Number of Shares</label>
                        <input
                            id="numberOfShares"
                            type="number"
                            value={numberOfShares}
                            onChange={(e) => setNumberOfShares(e.target.value)}
                            placeholder="Enter Number of Shares"
                            className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
                        />
                    </div>
                </div>
                <div className="flex items-center md:gap-5 gap-3 mt-6 flex-wrap">
                    <button onClick={handleClear} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-4 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold">Clear Values</button>
                    <button onClick={handlePreview} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-4 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold">Preview Trade</button>
                </div>
            </div>
        </div>
    );
};

export default MutualFundTradeForm;
