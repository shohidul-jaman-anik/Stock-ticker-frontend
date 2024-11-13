import React, { useState, useEffect } from 'react';
import FuturesList from './futuresList';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashboardHomePage from '../dashboardHomePage';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Future = () => {
    const [stockData, setStockData] = useState([]);
    const tableHeaders = [
        'Symbol',
        'Stock Name',
        'Price',
        'Change',
        '%Change',
        'Volume',
        // '52-week view',
    ];

    useEffect(() => {
        const stockData = [
            { _id: 1, Symbol: "RNLX", stockName: "Renalytix Plc Sponsored ADR", category: "Healthcare", price: 2.92, change: 0.85, PercentChange: 0.85, volume: "32M", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99 },
            { _id: 2, Symbol: "CBAY", stockName: "CymaBay Therapeutics, Inc.", category: "Healthcare", price: 10.95, change: -0.11, PercentChange: 0.85, volume: "18M", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99 },
            { _id: 3, Symbol: "GRCL", stockName: "Gracell Biotechnologies Inc.", category: "Biotech", price: 3.81, change: 0.81, PercentChange: 0.85, volume: "829K", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99 },
            { _id: 4, Symbol: "XYNE", stockName: "Xynergenics Corp", category: "Technology", price: 15.28, change: -0.45, PercentChange: -2.87, volume: "1.2M", fiftyTwoWeekViewStart: 10.12, fiftyTwoWeekViewEnd: 18.75 },
            { _id: 5, Symbol: "BLMT", stockName: "Biolum Therapeutic", category: "Healthcare", price: 7.64, change: 1.02, PercentChange: 1.35, volume: "3.6M", fiftyTwoWeekViewStart: 4.22, fiftyTwoWeekViewEnd: 12.50 },
            { _id: 6, Symbol: "TRXC", stockName: "TruXion Pharmaceutical", category: "Pharmaceuticals", price: 5.32, change: -0.78, PercentChange: 3.25, volume: "15M", fiftyTwoWeekViewStart: 2.89, fiftyTwoWeekViewEnd: 9.80 }
        ];        

        setStockData(stockData);
    }, []);

    return (
        <div>
<div className="overflow-x-auto">
                <table className="min-w-full border-separate lg:border-spacing-y-5 border-spacing-y-3">
                    <thead className="dark:bg-custom-black bg-custom-bg-gray dark:text-custom-text-white text-custom-text-black">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left capitalize">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    {/* divide-custom-border-gray */}
                    <tbody className="dark:bg-custom-black bg-custom-bg-white dark:text-custom-text-white text-custom-text-black divide-y divide-none">
                        {stockData.map((data, index) => (
                            <FuturesList key={data?._id} data={data} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Future;

Future.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}