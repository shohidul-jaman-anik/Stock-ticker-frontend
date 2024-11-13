import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import NewsPost from './newsPost';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const News = () => {
    return (
        <div className="mt-3">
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