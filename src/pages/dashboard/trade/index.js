import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import TradeType from './tradeType';
import StockTradeForm from './stockTradeForm';
import MutualFundTradeForm from './mutualFundTradeForm';
import BondTradeForm from './bondTradeForm';

const Trade = () => {
    const [selectedTradeType, setSelectedTradeType] = useState('Stock');

    const handleTradeTypeChange = (tradeType) => {
        setSelectedTradeType(tradeType);
    };
    
    return (
        <div>
            <DashboardHomePage />
            <div className="flex lg:flex-row flex-col justify-start gap-5 items-start my-8">
                <div className="bg-custom-black xl:p-[1.5rem] p-[1rem] md:rounded-md w-full flex-1">
                    <div className="text-custom-text-white bg-custom-bg-blue h-8 border-b border-custom-bg-blue leading-8 w-fit">
                        <span className="m-3 font-semibold">Enter a Trade</span>
                    </div>
                    <div className="w-full h-5 border-t border-custom-bg-blue"></div>
                    <TradeType onTradeTypeChange={handleTradeTypeChange} />
                    {selectedTradeType === 'Stock' && <StockTradeForm />}
                    {selectedTradeType === 'Mutual Fund' && <MutualFundTradeForm />}
                    {selectedTradeType === 'Bond' && <BondTradeForm />}
                </div>
            </div>
        </div>
    );
};

export default Trade;

Trade.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}