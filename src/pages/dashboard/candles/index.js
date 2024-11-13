import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import CandlesItem from './candlesItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import { candlesData } from "@/constants";

const CandlesPage = () => {
    return (
        <div>
            <div className="h-full mt-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 gap-2 w-full">
                    {candlesData.map((candle) => (
                        <CandlesItem key={candle?._id} data={candle} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CandlesPage;

CandlesPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};