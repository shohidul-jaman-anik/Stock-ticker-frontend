import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import ChartsItem from './chartsItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import { chartsData } from "@/constants";

const ChartsPage = () => {
    return (
        <div>
            <div className="h-full mt-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 gap-2 w-full">
                    {chartsData.map((chart) => (
                        <ChartsItem key={chart?._id} data={chart} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChartsPage;

ChartsPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};