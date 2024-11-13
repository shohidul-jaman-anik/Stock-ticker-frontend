import React from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import TradingViewWidget from './tradingViewWidget';

const SectorsDetailsPage = () => {

    return (
        <div className="w-full mt-3">
            <div className="w-full h-[70vh]">
                <TradingViewWidget />
            </div>
        </div>
    );
};

export default SectorsDetailsPage;

SectorsDetailsPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};