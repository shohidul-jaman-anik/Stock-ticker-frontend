import React, { useState } from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashboardHomePage from '../dashboardHomePage';
import CryptoCard from './cryptoCard';
import btc from '@/assets/dashboard/crypto/BTC.png';
import cro from '@/assets/dashboard/crypto/CRO.png';
import eth from '@/assets/dashboard/crypto/ETH.png';
import ada from '@/assets/dashboard/crypto/ADA.png';
import doge from '@/assets/dashboard/crypto/DOGE.png';
import shib from '@/assets/dashboard/crypto/SHIB.png';
import indic from '@/assets/dashboard/crypto/Frame.png';
import CryptoSearch from './CryptoSearch';
import FilterCrypto from './FilterCrypto';

const Crypto = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchInput, setSearchInput] = useState("");

    const cryptoData = [
        { name: 'BTC', img: btc, indicatorImg: indic, price: 30872.91, change: 1.21, marketCap: 16290263.85, quantity: 528 },
        { name: 'CRO', img: cro, indicatorImg: indic, price: 0.05673, change: 0.91, marketCap: 482737.64, quantity: 8509389 },
        { name: 'ETH', img: eth, indicatorImg: indic, price: 1956.89, change: 1.98, marketCap: 19533467.18, quantity: 9982 },
        { name: 'ADA', img: ada, indicatorImg: indic, price: 0.29223, change: 0.9, marketCap: 803148.57, quantity: 2748344 },
        { name: 'DOGE', img: doge, indicatorImg: indic, price: 0.06745, change: 0.58, marketCap: 705148.27, quantity: 10454385 },
        { name: 'DOGE', img: btc, indicatorImg: indic, price: 0.06745, change: 0.58, marketCap: 705148.27, quantity: 10454385 },
        { name: 'SHIB', img: shib, indicatorImg: indic, price: 0.0000077, change: 1.91, marketCap: 728355.58, quantity: 94616210 },
    ];

    return (
        <div>
            <DashboardHomePage />
            <div className="my-8 mt-12">
                <div className="flex md:flex-row flex-col items-center justify-between">
                    <FilterCrypto />
                    <CryptoSearch
                        searchInput={searchInput}
                        setSearchInput={setSearchInput}
                        isExpanded={isExpanded}
                        setIsExpanded={setIsExpanded}
                    />
                </div>
                <div>
                    {cryptoData.map((crypto, index) => (
                        <CryptoCard key={index} {...crypto} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Crypto;

Crypto.getLayout = function getLayout(page) {
    return (
        <SideNavbar>
            {page}
        </SideNavbar>
    )
}