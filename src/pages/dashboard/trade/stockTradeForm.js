import { useState } from 'react';
import TradeList from './tradeList';

const StockTradeForm = () => {
    const [tickerSymbol, setTickerSymbol] = useState('');
    const [orderType, setOrderType] = useState('');
    const [numberOfShares, setNumberOfShares] = useState('');
    const [limitPrice, setLimitPrice] = useState('');

    const handleClear = () => {
        setTickerSymbol('');
        setOrderType('');
        setNumberOfShares('');
        setLimitPrice('');
    };

    const handlePreview = () => {
        // Handle preview trade logic
    };

    return (
        <div>
            <div className="flex items-center gap-3 md:gap-5 flex-wrap">
                <TradeList tradeListType="Buy" />
                <TradeList tradeListType="Sell" />
                <TradeList tradeListType="Short Sell" />
                <TradeList tradeListType="Short Cover" />
            </div>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-[2px]">
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Newday Sustainable Stocks</p>
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Blocked Symbols</p>
                </div>
                <div className="flex flex-col gap-[2px]">
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Search For Ticker Symbol</p>
                    <p className="text-sm md:text-lg font-medium text-custom-light-blue ">Search by Company Name</p>
                </div>
            </div>
            <div className="w-full">
                <div className="space-y-4 sm:w-80 w-full">
                    <div>
                        <label htmlFor="tickerSymbol" className="text-sm md:text-lg block font-medium text-custom-light-blue">Validate Ticker/Get Details</label>
                        <input
                            id="tickerSymbol"
                            type="text"
                            value={tickerSymbol}
                            onChange={(e) => setTickerSymbol(e.target.value)}
                            placeholder="Search For Ticker Symbol"
                            className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
                        />
                    </div>
                    <div>
                        <label htmlFor="orderType" className="text-sm md:text-lg block font-medium text-custom-light-blue">Order Type</label>
                        <input
                            id="orderType"
                            type="text"
                            value={orderType}
                            onChange={(e) => setOrderType(e.target.value)}
                            placeholder="Market"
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
                    <div>
                        <label htmlFor="limitPrice" className="text-sm md:text-lg block font-medium text-custom-light-blue">Limit Price</label>
                        <input
                            id="limitPrice"
                            type="number"
                            value={limitPrice}
                            onChange={(e) => setLimitPrice(e.target.value)}
                            placeholder="Enter Limit Price"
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

export default StockTradeForm;
