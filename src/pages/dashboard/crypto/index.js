import React, { useState } from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import CryptoCard from './cryptoCard';
import btc from '@/assets/dashboard/crypto/BTC.png';
import cro from '@/assets/dashboard/crypto/CRO.png';
import eth from '@/assets/dashboard/crypto/ETH.png';
import ada from '@/assets/dashboard/crypto/ADA.png';
import doge from '@/assets/dashboard/crypto/DOGE.png';
import shib from '@/assets/dashboard/crypto/SHIB.png';
import indic from '@/assets/dashboard/crypto/Frame.png';

import CryptoChart from "./cryptoWidget/cryptoChart";
import CryptoSymbolInfoWidget from "./cryptoWidget/cryptoSymbolInfoWidget";
import CryptoCompanyProfileWidget from "./cryptoWidget/cryptoCompanyProfileWidget";
import CryptoTechnicalAnalysisWidget from "./cryptoWidget/cryptoTechnicalAnalysisWidget";
import CryptoTimelineWidget from "./cryptoWidget/cryptoTimelineWidget";
import CryptoHeatmapWidget from "./cryptoWidget/cryptoHeatmapWidget";
import CryptoMarketWidget from "./cryptoWidget/cryptoMarketWidget";

const Crypto = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchInput, setSearchInput] = useState("");

    const tableHeaders = [
        'Coin',
        'Price',
        'Change',
        'Market Cap',
        'Chart',
        'Trade'
    ];

    const cryptoData = [
        { name: 'BTC', img: btc, indicatorImg: indic, price: 30872.91, change: 1.21, marketCap: 16290263.85, quantity: 528 },
        { name: 'CRO', img: cro, indicatorImg: indic, price: 0.05673, change: 0.91, marketCap: 482737.64, quantity: 8509389 },
        { name: 'ETH', img: eth, indicatorImg: indic, price: 1956.89, change: 1.98, marketCap: 19533467.18, quantity: 9982 },
        { name: 'ADA', img: ada, indicatorImg: indic, price: 0.29223, change: 0.9, marketCap: 803148.57, quantity: 2748344 },
        // { name: 'DOGE', img: doge, indicatorImg: indic, price: 0.06745, change: 0.58, marketCap: 705148.27, quantity: 10454385 },
        // { name: 'DOGE', img: btc, indicatorImg: indic, price: 0.06745, change: 0.58, marketCap: 705148.27, quantity: 10454385 },
        // { name: 'SHIB', img: shib, indicatorImg: indic, price: 0.0000077, change: 1.91, marketCap: 728355.58, quantity: 94616210 },
    ];

    return (
<div className="mt-3">
      <div className="flex flex-col w-full lg:gap-10 gap-7 h-full">
        <CryptoSymbolInfoWidget />
        <CryptoChart symbol="BITSTAMP:BTCUSD" />
        <div className="my-8">
          <CryptoCompanyProfileWidget />
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-between w-full mb-7 lg:gap-10 gap-7">
          <CryptoTechnicalAnalysisWidget />
          <CryptoTimelineWidget />
        </div>
        <CryptoHeatmapWidget />
        <CryptoMarketWidget />
      </div>

      {/* <div className="overflow-x-auto">
                <table className="min-w-full border-separate border-spacing-y-5">
                    <thead className="bg-custom-black">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-7 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-white capitalize">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-custom-black divide-y divide-none">
                        {cryptoData.map((data, index) => (
                            <CryptoCard key={data?._id} data={data} />
                        ))}
                    </tbody>
                </table>
            </div> */}
    </div>
    );
};

export default Crypto;

Crypto.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}