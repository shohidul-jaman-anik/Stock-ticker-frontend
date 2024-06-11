import React, { useState, useEffect } from 'react';
import PortfolioList from './portfolioList';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashboardHomePage from '../dashboardHomePage';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const PortfolioPage = () => {
    const [portfolioData, setPortfolioData] = useState([]);
    const tableHeaders = [
        'Company Name',
        'Change',
        'Current price',
        'Buying price',
        'Share',
        'Net Amount',
    ];

    useEffect(() => {
        const portfolioData = [
            {
                companyName: "Tech Innovators Inc.",
                change: "+3.5",
                currentPrice: "$150.25",
                buyingPrice: "$145.00",
                shares: 100,
                netAmount: "$15,025.00"
            },
            {
                companyName: "Green Energy Corp.",
                change: "+1.2",
                currentPrice: "$60.50",
                buyingPrice: "$61.50",
                shares: 200,
                netAmount: "$12,100.00"
            },
            {
                companyName: "FinTech Solutions",
                change: "-2.1",
                currentPrice: "$80.75",
                buyingPrice: "$79.00",
                shares: 150,
                netAmount: "$12,112.50"
            },
            {
                companyName: "HealthCare Inc.",
                change: "+0.5",
                currentPrice: "$95.00",
                buyingPrice: "$94.50",
                shares: 120,
                netAmount: "$11,400.00"
            },
            {
                companyName: "Automotive Leaders",
                change: "-0.8",
                currentPrice: "$120.00",
                buyingPrice: "$121.00",
                shares: 80,
                netAmount: "$9,600.00"
            }
        ];

        setPortfolioData(portfolioData);
    }, []);

    return (
        <div>
            <DashboardHomePage />
            <div className="overflow-x-auto py-8">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-custom-black">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-3 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-white capitalize">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-custom-black divide-y divide-custom-border-gray">
                        {portfolioData.map((data, index) => (
                            <PortfolioList key={data?._id} data={data} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PortfolioPage;

PortfolioPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}