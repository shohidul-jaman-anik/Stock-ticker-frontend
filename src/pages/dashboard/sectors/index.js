import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import SectorsItem from './sectorsItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const SectorsPage = () => {
    // const sectorsData = [
    //     {
    //         _id: 0,
    //         title: "Stock Market Sectors",
    //         subTitle: "The stock market is divided into 11 key economic sectors.",
    //     },
    //     {
    //         _id: 1,
    //         title: "Information Technology",
    //         subTitle: "Explore innovative tech companies and their stocks.",
    //     },
    //     {
    //         _id: 2,
    //         title: "Healthcare",
    //         subTitle: "Monitor healthcare companies and pharmaceutical stocks.",
    //     },
    //     {
    //         _id: 3,
    //         title: "Financials",
    //         subTitle: "Monitor financial institutions for investment opportunities.",
    //     },
    //     {
    //         _id: 4,
    //         title: "Consumer Discretionary",
    //         subTitle: "Follow non-essential goods and services sectors.",
    //     },
    //     {
    //         _id: 5,
    //         title: "Communication Services",
    //         subTitle: "Stay updated on telecom and media companies.",
    //     },
    //     {
    //         _id: 6,
    //         title: "Industrials",
    //         subTitle: "Keep track of manufacturing and infrastructure stocks.",
    //     },
    //     {
    //         _id: 7,
    //         title: "Consumer Staples",
    //         subTitle: "Invest in essential products and household items.",
    //     },
    //     {
    //         _id: 8,
    //         title: "Energy",
    //         subTitle: "Monitor trends in oil, gas, and renewable energy.",
    //     },
    //     {
    //         _id: 9,
    //         title: "Utilities",
    //         subTitle: "Track utility companies and their market performance.",
    //     },
    //     {
    //         _id: 10,
    //         title: "Real Estate",
    //         subTitle: "Explore real estate investments and REIT stocks.",
    //     },
    //     {
    //         _id: 11,
    //         title: "Materials",
    //         subTitle: "Follow companies involved in mining and resources.",
    //     }
    // ];   
    
    
    const sectorsData = [
        {
          _id: 0,
          title: "Stock Market Sectors",
          subTitle: "The stock market comprises 11 sectors representing key areas of the economy. Each sector offers unique & awesome investment opportunities."
        },
        {
          _id: 1,
          title: "Information Technology",
          subTitle: "This sector focuses on tech companies driving innovation in software and hardware, with leaders like Apple and Microsoft organizaion."
        },
        {
          _id: 2,
          title: "Healthcare",
          subTitle: "Comprising pharmaceuticals and medical devices, this sector is influenced by drug development and evolving healthcare policies."
        },
        {
          _id: 3,
          title: "Financials",
          subTitle: "This sector includes banks and asset managers, influenced by interest rates and broader economic cycles impacting growth."
        },
        {
          _id: 4,
          title: "Consumer Discretionary",
          subTitle: "Covering non-essential goods and services, this sector is driven by consumer spending habits essential products and household items."
        },
        {
          _id: 5,
          title: "Communication Services",
          subTitle: "Encompassing telecom and media companies, this sector focuses on essential communication services and entertainment innovations."
        },
        {
          _id: 6,
          title: "Industrials",
          subTitle: "Including manufacturing and construction, this sector’s performance is linked to economic growth and global trade dynamics."
        },
        {
          _id: 7,
          title: "Consumer Staples",
          subTitle: "This defensive sector provides essential goods like food and beverages, known for stability and consistent performance."
        },
        {
          _id: 8,
          title: "Energy",
          subTitle: "Covering oil, gas, and renewable energy companies, this sector is focused on energy prices and the global transition to more sustainable energy."
        },
        {
          _id: 9,
          title: "Utilities",
          subTitle: "Providing essential services such as electricity, water, and natural gas, this sector is valued for its stability, particularly during economic downturns."
        },
        {
          _id: 10,
          title: "Real Estate",
          subTitle: "Focusing on property development and REITs, this sector attracts investors seeking rental income and property appreciation."
        },
        {
          _id: 11,
          title: "Materials",
          subTitle: "Involving companies in mining, chemicals, and resource extraction, this sector is driven by global demand for raw materials and fluctuating."
        }
      ];
      
      
      

    return (
        <div>
            <div className="h-full mt-3">

            {/* <div className="bg-custom-black shadow text-custom-text-white rounded-md md:p-4 p-3 lg:mb-4 mb-2 flex justify-between hover:cursor-pointer w-72">
            <div
                className="flex items-center w-full">
                <div className="flex flex-col flex-wrap">
                    <h1 className="text-sm md:text-[16px] font-semibold">Stock Market Sectors</h1>
                    <p className="text-sm text-custom-gray font-medium lg:mt-2 mt-1">The stock market is divided into 11 key sectors.</p>
                </div>
            </div>
        </div> */}


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 gap-1 w-full">
                    {sectorsData.map((agent) => (
                        <SectorsItem key={agent?._id} data={agent} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SectorsPage;

SectorsPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};