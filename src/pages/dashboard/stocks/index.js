import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import { useEffect, useState } from 'react';
// import DashBoardChart from '../dashboardHomePage/dashBoardChart';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import StockChart from './stockWidget/stockChart';
import SymbolInfoWidget from './stockWidget/symbolInfoWidget';
import CompanyProfileWidget from './stockWidget/companyProfileWidget';
import FundamentalDataWidget from './stockWidget/fundamentalDataWidget';
import TechnicalAnalysisWidget from './stockWidget/technicalAnalysisWidget';
import TimelineWidget from './stockWidget/timelineWidget';


const Stocks = () => {
    const [stockData, setStockData] = useState([]);
    const tableHeaders = [
        'Symbol',
        'Stock Name',
        'Price',
        'Change',
        '%Change',
        'Volume',
        '52-week view',
    ];

    useEffect(() => {
        const stockData = [
            { _id: 1, Symbol: "RNLX", stockName: "Renalytix Plc Sponsored ADR", category: "Healthcare", price: 2.92, change: 0.85, PercentChange: 0.85, volume: "32M", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99, },
            { _id: 2, Symbol: "CBAY", stockName: "CymaBay Therapeutics, Inc.", category: "Healthcare", price: 10.95, change: 3.11, PercentChange: 0.85, volume: "18M", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99, },
            { _id: 3, Symbol: "GRCL", stockName: "Gracell Biotechnologies Inc.", category: "Biotech", price: 3.81, change: 0.81, PercentChange: 0.85, volume: "829K", fiftyTwoWeekViewStart: 1.40, fiftyTwoWeekViewEnd: 6.99, },
        ];

        setStockData(stockData);
    }, []);

    return (
        <div className="mt-3">
            <div className='flex flex-col w-full lg:gap-10 gap-7 h-full'>
      {/* <DashboardHomePage /> */}
      {/* <DashBoardChart /> */}
      <SymbolInfoWidget />
      <StockChart symbol="NASDAQ:AAPL" />
      <div className="my-8">
      <CompanyProfileWidget />
      </div>
      <FundamentalDataWidget />
      <div className="flex flex-col lg:flex-row items-center justify-between w-full lg:gap-10 gap-7">
      <TechnicalAnalysisWidget />
      <TimelineWidget />
      </div>
    </div>
            {/* <Stock stockData={stockData} /> */}

            {/* <div className="overflow-x-auto py-8">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-custom-black">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-3 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-white capitalize">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-custom-black divide-y divide-custom-border-gray">
                        {stockData.map((data, index) => (
                            <StocksList key={data?._id} data={data} />
                        ))}
                    </tbody>
                </table>
            </div> */}
        </div>
    );
};

export default Stocks;

Stocks.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}