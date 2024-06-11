import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState, useEffect } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import CallOptionsList from './callOptionsList';
import PutOptionsList from './putOptionsList';
import OptionSearch from './optionSearch';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Options = () => {
    const [searchInput, setSearchInput] = useState("");
    const [callsData, setCallsData] = useState([]);
    const [putsData, setPutsData] = useState([]);

    const tableHeaders = [
        'Contract Name',
        'Last Trade Date',
        'Strike',
        'Last Price',
        'Bid',
        'Ask',
        'Change',
        '% Change',
        'Volume',
        'Open Interest',
        'Implied Volatility',
    ];

    useEffect(() => {
        const callsData = [
            {
                _id: 1,
                "contract_name": "SPY230703C00350000",
                "last_trade_date": "2024-05-14 1:30PM",
                "strike": 350.00,
                "last_price": 102.50,
                "bid": 101.80,
                "ask": 103.20,
                "change": "+102.50",
                "percent_change": "-",
                "volume": 25,
                "open_interest": 5,
                "implied_volatility": "210.80%"
            },
            {
                _id: 2,
                "contract_name": "SPY230703C00360000",
                "last_trade_date": "2024-05-14 10:45AM",
                "strike": 360.00,
                "last_price": 95.20,
                "bid": 94.50,
                "ask": 95.80,
                "change": "+95.20",
                "percent_change": "-",
                "volume": 15,
                "open_interest": 3,
                "implied_volatility": "198.50%"
            },
            {
                _id: 3,
                "contract_name": "SPY230703C00370000",
                "last_trade_date": "2024-05-14 11:15AM",
                "strike": 370.00,
                "last_price": 88.00,
                "bid": 87.20,
                "ask": 88.50,
                "change": "+88.00",
                "percent_change": "-",
                "volume": 20,
                "open_interest": 2,
                "implied_volatility": "185.20%"
            }
        ]

        const putsData = [
            {
                _id: 1,
                "contract_name": "SPY230703P00350000",
                "last_trade_date": "2024-05-14 1:30PM",
                "strike": 350.00,
                "last_price": 98.20,
                "bid": 97.40,
                "ask": 98.80,
                "change": "+98.20",
                "percent_change": "-",
                "volume": 30,
                "open_interest": 7,
                "implied_volatility": "215.40%"
            },
            {
                _id: 2,
                "contract_name": "SPY230703P00350000",
                "last_trade_date": "2024-05-14 1:30PM",
                "strike": 350.00,
                "last_price": 98.20,
                "bid": 97.40,
                "ask": 98.80,
                "change": "+98.20",
                "percent_change": "-",
                "volume": 30,
                "open_interest": 7,
                "implied_volatility": "215.40%"
            }
        ]

        setCallsData(callsData);
        setPutsData(putsData);
    }, []);

    const handleSearch = (beginDate) => {
        // Should be logic here
    };

    return (
        <div>
            <DashboardHomePage />
            <div className="md:my-10 my-4">
                <OptionSearch onSearch={handleSearch} searchInput={searchInput}/>
                <div className="flex flex-col gap-1 md:gap-3 py-5 md:pt-6 md:pb-8">
                    <h1 className="text-md font-semibold text-custom-text-white capitalize lg:text-xl">SPDR S&P 500 ETF Trust (SPY)</h1>
                    <h1 className="text-xl font-semibold text-custom-text-white capitalize lg:text-3xl">443.28</h1>
                </div>
                <div className="overflow-x-auto md:pb-8 pb-4">
                    <div className='mb-3 px-0 font-medium uppercase text-sm md:text-lg'>
                        Calls for July 3, 2023
                    </div>
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-custom-black">
                            <tr className='bg-custom-bg-sky'>
                                {tableHeaders.map((header, index) => (
                                    <th key={index} className="px-6 py-3 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-black capitalize">
                                        {header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-custom-black divide-y divide-custom-border-gray">
                            {callsData.map((data, index) => (
                                <CallOptionsList key={data?._id} data={data} />
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="overflow-x-auto md:py-12 py-5">
                    <div className='my-3 px-0 font-medium uppercase text-sm md:text-lg'>
                        Puts for July 3, 2023
                    </div>
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-custom-black">
                            <tr className='bg-custom-bg-sky'>
                                {tableHeaders.map((header, index) => (
                                    <th key={index} className="px-6 py-3 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-black capitalize">
                                        {header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-custom-black divide-y divide-custom-border-gray">
                            {putsData.map((data, index) => (
                                <PutOptionsList key={data?._id} data={data} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Options;

Options.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}