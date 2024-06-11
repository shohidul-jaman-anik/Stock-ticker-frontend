import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import EarningList from './earningList';
import EarningCalendar from './earningCalendar';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import EarningSearch from './earningSearch';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Earnings = () => {
    const [searchInput, setSearchInput] = useState("");

    const tableHeaders = [
        'Time',
        'Symbol',
        'Company Name',
        'Market Cap',
        'Fiscal Quarter Ending',
        'Consensus EPS* Forecast',
        '# of Ests',
        '# of Ests',
        "Last Year's Report Date",
        "Last Year's EPS"
    ];

    const earningsData = [
        {
            _id: 1,
            timeCalendar: 'Fri, Jul 07',
            point: 5,
            time: 'Mar/2023',
            symbol: 'SGML',
            companyName: 'Sigma Lithium Corporation',
            marketCap: '$4,163,430,900',
            fiscalQuarterEnding: 'Mar/2023',
            consensusEPS: '($0.13)',
            forecast: '2',
            numberOfEsts: '5/16/2022',
            lastYearReportDate: '5/16/2022',
            lastYearEPS: '($0.08)',
        },
        {
            _id: 2,
            timeCalendar: 'Thu, Jul 06',
            point: 4,
            time: 'Jun/2023',
            symbol: 'XYZ',
            companyName: 'XYZ Corporation',
            marketCap: '$3,500,000,000',
            fiscalQuarterEnding: 'Jun/2023',
            consensusEPS: '$0.20',
            forecast: '3',
            numberOfEsts: '8/20/2022',
            lastYearReportDate: '8/20/2022',
            lastYearEPS: '$0.15',
        },
        {
            _id: 3,
            timeCalendar: 'Wed, Jul 05',
            point: 3,
            time: 'Sep/2023',
            symbol: 'ABC',
            companyName: 'ABC Incorporated',
            marketCap: '$6,200,000,000',
            fiscalQuarterEnding: 'Sep/2023',
            consensusEPS: '$0.85',
            forecast: '4',
            numberOfEsts: '11/15/2022',
            lastYearReportDate: '11/15/2022',
            lastYearEPS: '$0.75',
        },
        {
            _id: 4,
            timeCalendar: 'Tue, Jul 04',
            point: 2,
            time: 'Mar/2023',
            symbol: 'SGML',
            companyName: 'Sigma Lithium Corporation',
            marketCap: '$4,163,430,900',
            fiscalQuarterEnding: 'Mar/2023',
            consensusEPS: '($0.13)',
            forecast: '2',
            numberOfEsts: '5/16/2022',
            lastYearReportDate: '5/16/2022',
            lastYearEPS: '($0.08)',
        },
        {
            _id: 5,
            timeCalendar: 'Mon, Jul 03',
            point: 7,
            time: 'Jun/2023',
            symbol: 'XYZ',
            companyName: 'XYZ Corporation',
            marketCap: '$3,500,000,000',
            fiscalQuarterEnding: 'Jun/2023',
            consensusEPS: '$0.20',
            forecast: '3',
            numberOfEsts: '8/20/2022',
            lastYearReportDate: '8/20/2022',
            lastYearEPS: '$0.15',
        },
        {
            _id: 6,
            timeCalendar: 'Fri, Jun 30',
            point: 7,
            time: 'Sep/2023',
            symbol: 'ABC',
            companyName: 'ABC Incorporated',
            marketCap: '$6,200,000,000',
            fiscalQuarterEnding: 'Sep/2023',
            consensusEPS: '$0.85',
            forecast: '4',
            numberOfEsts: '11/15/2022',
            lastYearReportDate: '11/15/2022',
            lastYearEPS: '$0.75',
        },
        {
            _id: 7,
            timeCalendar: 'Tue, Jul 04',
            point: 7,
            time: 'Mar/2023',
            symbol: 'SGML',
            companyName: 'Sigma Lithium Corporation',
            marketCap: '$4,163,430,900',
            fiscalQuarterEnding: 'Mar/2023',
            consensusEPS: '($0.13)',
            forecast: '2',
            numberOfEsts: '5/16/2022',
            lastYearReportDate: '5/16/2022',
            lastYearEPS: '($0.08)',
        },
        {
            _id: 8,
            timeCalendar: 'Mon, Jul 03',
            point: 7,
            time: 'Jun/2023',
            symbol: 'XYZ',
            companyName: 'XYZ Corporation',
            marketCap: '$3,500,000,000',
            fiscalQuarterEnding: 'Jun/2023',
            consensusEPS: '$0.20',
            forecast: '3',
            numberOfEsts: '8/20/2022',
            lastYearReportDate: '8/20/2022',
            lastYearEPS: '$0.15',
        },
        {
            _id: 9,
            timeCalendar: 'Fri, Jun 30',
            point: 7,
            time: 'Sep/2023',
            symbol: 'ABC',
            companyName: 'ABC Incorporated',
            marketCap: '$6,200,000,000',
            fiscalQuarterEnding: 'Sep/2023',
            consensusEPS: '$0.85',
            forecast: '4',
            numberOfEsts: '11/15/2022',
            lastYearReportDate: '11/15/2022',
            lastYearEPS: '$0.75',
        },
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                },
            },
        ],
    };


    return (
        <div>
            <DashboardHomePage />
            <div className="md:my-8 my-4">
                <div className="flex justify-between items-center flex-wrap">
                    <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl">Earnings Calendar</h1>
                <EarningSearch searchInput={searchInput} />
                </div>
                <div className='my-4'>
                    <Slider {...settings}>
                        {earningsData.map((data, index) => (
                            <div key={data?._id}>
                                <EarningCalendar data={data} />
                            </div>
                        ))}
                    </Slider>
                    <div className='my-3 px-0 font-medium uppercase text-sm md:text-lg'>
                        {earningsData?.length} of 33 results
                    </div>
                </div>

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
                            {earningsData.map((data, index) => (
                                <EarningList key={data?._id} data={data} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Earnings;

Earnings.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}