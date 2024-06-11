import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import IposList from './iposList';
import IposCalendar from './iposCalendar';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import IpoSearch from './ipoSearch';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Ipos = () => {
    const [searchInput, setSearchInput] = useState("");

    const tableHeaders = [
        'Symbol',
        'Company Name',
        'Exchange/ Market',
        'Price',
        'Shares',
        'Expected IPO Date',
        'Offer Amount',
    ];

    const ipoData = [
        {
            _id: 1,
            timeCalendar: 'Jul 07',
            point: 5,
            symbol: 'SGML',
            companyName: 'Sigma Lithium Corporation',
            exchange: 'NASDAQ Capital',
            price: '$4,163,430,900',
            shares: 100000,
            expectedIpoDate: '7/06/2023',
            offerAmount: '$6,900,000.00',
        },
        {
            _id: 2,
            timeCalendar: 'Aug 15',
            point: 7,
            symbol: 'XYZ',
            companyName: 'XYZ Corporation',
            exchange: 'NYSE',
            price: '$3,500,000,000',
            shares: 80000,
            expectedIpoDate: '8/14/2023',
            offerAmount: '$8,500,000.00',
        },
        {
            _id: 3,
            timeCalendar: 'Sep 22',
            point: 8,
            symbol: 'ABC',
            companyName: 'ABC Incorporated',
            exchange: 'NASDAQ',
            price: '$6,200,000,000',
            shares: 120000,
            expectedIpoDate: '9/21/2023',
            offerAmount: '$10,200,000.00',
        },
        {
            _id: 4,
            timeCalendar: 'Oct 30',
            point: 6,
            symbol: 'DEF',
            companyName: 'DEF Enterprises',
            exchange: 'NYSE American',
            price: '$5,300,000,000',
            shares: 90000,
            expectedIpoDate: '10/29/2023',
            offerAmount: '$7,800,000.00',
        },
        {
            _id: 5,
            timeCalendar: 'Nov 12',
            point: 9,
            symbol: 'GHI',
            companyName: 'GHI Corp',
            exchange: 'NYSE',
            price: '$2,800,000,000',
            shares: 70000,
            expectedIpoDate: '11/11/2023',
            offerAmount: '$5,600,000.00',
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
                breakpoint: 1024,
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
            <div className="md:my-10 my-4">
                <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center flex-wrap">
                    <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl mb-1">Ipos Calendar</h1>
                    <IpoSearch searchInput={searchInput} />
                </div>
                <div className='my-4'>
                    <Slider {...settings}>
                        {ipoData.map((data, index) => (
                            <div key={data?._id}>
                                <IposCalendar data={data} />
                            </div>
                        ))}
                    </Slider>
                    <div className='mt-6 flex justify-between items-center'>
                        <h1 className="text-lg font-medium text-custom-text-white capitalize lg:text-2xl ">Upcoming</h1>
                        <h1 className="font-medium uppercase text-sm md:text-lg">{ipoData?.length} of 33 results</h1>
                    </div>
                </div>

                <div className="overflow-x-auto">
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
                            {ipoData.map((data, index) => (
                                <IposList key={data?._id} data={data} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Ipos;

Ipos.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}