import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState, useEffect } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import ForexData from './forexData';
import ForexSearch from './forexSearch';
import TitleInput from '@/components/Inputs/TitleInput';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Forex = () => {
    const [currencyData, setCurrencyData] = useState([]);
    const [searchInput, setSearchInput] = useState("");

    useEffect(() => {
        const fetchCurrencyData = async () => {
            const currencyData = [
                { name: "GBP/USD", sell: 1.26894, buy: 1.26907, change: -0.06 },
                { name: "GBP/NZD", sell: 2.06249, buy: 2.06345, change: -0.30 },
                { name: "GBP/AUD", sell: 1.90177, buy: 1.90243, change: 0.18 },
                { name: "GBP/CHF", sell: 1.13752, buy: 1.13796, change: 0.07 },
                { name: "GBP/JPY", sell: 183.648, buy: 183.687, change: -0.24 },
                { name: "EUR/GBP", sell: 0.85964, buy: 0.85977, change: 0.05 },
            ];
            setCurrencyData(currencyData);
        };

        fetchCurrencyData();
    }, []);

    return (
        <div>
            <DashboardHomePage />
            <TitleInput title="Forex" />
            <div className='pb-4'>
                <ForexSearch searchInput={searchInput} />
                <ForexData currencyData={currencyData} />
            </div>
        </div>
    );
};

export default Forex;

Forex.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}