import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import DashboardHomePage from '../dashboardHomePage';
import NewsPost from './newsPost';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const News = () => {
    return (
        <div>
            <DashboardHomePage />
            <NewsPost />
        </div>
    );
};

export default News;

News.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}