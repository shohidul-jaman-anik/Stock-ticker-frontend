import React, { useState } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import EarningList from './earningList';
import EarningCalendar from './earningCalendar';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import EarningSearch from './earningSearch';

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
            timeDay: 'Friday',
            timeCalendar: 'July 07',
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
            timeDay: 'Thursday',
            timeCalendar: 'July 06',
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
            timeDay: 'Wednesday',
            timeCalendar: 'July 05',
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
            timeDay: 'Tuesday',
            timeCalendar: 'Jul 04',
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
            timeDay: 'Monday',
            timeCalendar: 'Jul 03',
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
            timeDay: 'Friday',
            timeCalendar: 'Jun 30',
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
            timeDay: 'Tuesday',
            timeCalendar: 'Jul 04',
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
            timeDay: 'Monday',
            timeCalendar: 'Jul 03',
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
            timeDay: 'Friday',
            timeCalendar: 'Jun 30',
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
        // autoplay: true,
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
            {/* <DashboardHomePage /> */}
            <div>
            <Slider {...settings}>
                        {earningsData.map((data, index) => (
                            <div key={data?._id}>
                                <EarningCalendar data={data} />
                            </div>
                        ))}
                    </Slider>

<div className="overflow-x-auto py-4">
                <table className="min-w-full border-separate lg:border-spacing-y-5 border-spacing-y-3">
                    <thead className="dark:bg-custom-black bg-custom-bg-gray dark:text-custom-text-white text-custom-text-black">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left capitalize whitespace-nowrap">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="dark:bg-custom-black bg-custom-bg-white dark:text-custom-text-white text-custom-text-black divide-y divide-none">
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