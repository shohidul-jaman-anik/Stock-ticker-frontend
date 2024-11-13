// import React, {useState} from 'react';
// import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
// import { useWindowSize } from 'react-use';

// const TrendingTickers = () => {
//     const { width } = useWindowSize();
//     const [open, setOpen] = useState(false);

//     const toggleSidebar = () => {
//         setOpen(!open);
//     };

//     const trendingTickersData = [
//         { symbol: 'JOBY', lastPrice: 8.96, companyName: 'Joby Aviationsdds, Inc..' },
//         { symbol: 'BB', lastPrice: 5.01, companyName: 'BlackBerry Limited' },
//         { symbol: 'MU', lastPrice: 67.07, companyName: 'Micron Technology, inc.' },
//         { symbol: 'AMC', lastPrice: 4.41, companyName: 'AMC Entertainment..' },
//     ];

//     return (
//         <div className={`${open ? "w-[287px] p-[1.563rem]" : "w-0 p-0"} transition-width duration-300 overflow-y-auto hide-scrollbar transition-transform bg-custom-black text-custom-text-white
//         min-h-screen`}>
//             <div className={`${open ? "" : "bg-custom-black"} my-4 absolute lg:top-7 top-3 lg:right-20 right-10`}>
//                                 <MdKeyboardArrowRight onClick={toggleSidebar} className={`text-custom-text-white border border-white text-2xl rounded-lg cursor-pointer ${!open && "rotate-180"}`} />
//                             </div>
//             {open && <>
//                 <div className="flex justify-between mb-5 items-center w-full cursor-pointer">
//                 <h2 className="text-base font-semibold">Trending Tickers</h2>
//                 <MdKeyboardArrowRight className="text-xl" />
//             </div>
//             <table className="w-full">
//                 <thead>
//                     <tr className="text-left h-11">
//                         <th className="text-custom-gray text-base">Symbol</th>
//                         <th className="text-custom-gray text-base">Last Price</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {trendingTickersData.map(ticker => (
//                         <tr className="border-t border-custom-gray" key={ticker?.symbol}>
//                             <td className="py-3">
//                                 <div>
//                                     <h5 className="text-custom-light-blue text-md md:text-lg font-medium">{ticker?.symbol}</h5>
//                                 </div>
//                                 <h6 className="text-custom-gray text-base">{ticker?.companyName}</h6>
//                             </td>
//                             <td className="text-custom-text-white md:text-lg text-md text-end">{ticker?.lastPrice}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//             </>}
//         </div>
//     );
// };

// export default TrendingTickers;




import React, { useState, useEffect } from 'react';
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import { useWindowSize } from 'react-use';
import TrendingType from './TrendingType';
import TrendingTickersList from './TikersValue/TrendingTickersList';
import BiggestWinner from './TikersValue/BiggestWinner';
import BiggestLosers from './TikersValue/BiggestLosers';
import SearchHistory from './TikersValue/SearchHistory';
import Image from "next/image";


const TrendingTickers = () => {
    const { width } = useWindowSize();
    const [open, setOpen] = useState(width >= 768);
    const [selectedTrendingType, setSelectedTrendingType] = useState('Trending Stocks');

    useEffect(() => {
        setOpen(width >= 768);
    }, [width]);

    const handleTrendingTypeChange = (trendingType) => {
        console.log(trendingType);
        setSelectedTrendingType(trendingType);
    };

    const toggleSidebar = () => {
        setOpen(!open);
    };

    const trendingTickersData = [
        { symbol: 'JOBY', lastPrice: 8.96, WinnerChange: 5.55, LosersChange: 0.81, companyName: 'Joby Aviationsdds, Inc..' },
        { symbol: 'BB', lastPrice: 5.01, WinnerChange: 4.05, LosersChange: 0.56, companyName: 'BlackBerry Limited' },
        { symbol: 'MU', lastPrice: 67.07, WinnerChange: 3.59, LosersChange: 0.39, companyName: 'Micron Technology, inc.' },
        { symbol: 'AMC', lastPrice: 4.41, WinnerChange: 2.05,  LosersChange: 0.08, companyName: 'AMC Entertainment..' },
    ];
    const trendingWinnersData = [
        { symbol: 'SRV', lastPrice: 8.96, WinnerChange: 5.55, LosersChange: 0.81, companyName: 'Joby Aviationsdds, Inc..' },
        { symbol: 'EDB', lastPrice: 5.01, WinnerChange: 4.05, LosersChange: 0.56, companyName: 'BlackBerry Limited' },
        { symbol: 'IDU', lastPrice: 67.07, WinnerChange: 3.59, LosersChange: 0.39, companyName: 'Micron Technology, inc.' },
        { symbol: 'AUF', lastPrice: 4.41, WinnerChange: 2.05,  LosersChange: 0.08, companyName: 'AMC Entertainment..' },
    ];

    const trendingLosersData = [
        { symbol: 'EJD', lastPrice: 8.96, WinnerChange: 5.55, LosersChange: 0.81, companyName: 'Joby Aviationsdds, Inc..' },
        { symbol: 'IOJ', lastPrice: 5.01, WinnerChange: 4.05, LosersChange: 0.56, companyName: 'BlackBerry Limited' },
        { symbol: 'PDK', lastPrice: 67.07, WinnerChange: 3.59, LosersChange: 0.39, companyName: 'Micron Technology, inc.' },
        { symbol: 'WID', lastPrice: 4.41, WinnerChange: 2.05,  LosersChange: 0.08, companyName: 'AMC Entertainment..' },
    ];

    const trendingHistoryData = [
        { symbol: 'UDK', lastPrice: 4.06, WinnerChange: 5.55, LosersChange: 0.81, companyName: 'Joby Aviationsdds, Inc..' },
        { symbol: 'PEW', lastPrice: 7.91, WinnerChange: 4.05, LosersChange: 0.56, companyName: 'BlackBerry Limited' },
        { symbol: 'IWE', lastPrice: 5.70, WinnerChange: 3.59, LosersChange: 0.39, companyName: 'Micron Technology, inc.' },
        { symbol: 'NPK', lastPrice: 3.41, WinnerChange: 2.05,  LosersChange: 0.08, companyName: 'AMC Entertainment..' },
    ];

    // ${open ? "w-[225px] px-[1.35rem]" : "w-0 p-0"}
    return (
        <div className={`${open ? "w-[225px] px-[1.35rem] min-h-screen" : "w-[30px] p-0 h-[4.5rem]"} transition-width duration-300 overflow-y-auto hide-scrollbar transition-transform] text-custom-text-white 
        `}>
            <div className="md:mx-0 mx-1 flex justify-center items-center md:gap-2 gap-0 ">
            {/* absolute lg:top-7 top-3 lg:right-20 right-10 */}
            {width < 768 && (<div className={``}>
                <MdKeyboardArrowRight onClick={toggleSidebar} className={`${open ? "" : "bg-custom-black"} text-custom-text-white border border-white text-xl mt-[-12px] rounded-lg cursor-pointer ${!open && "rotate-180"}`} />
            </div>)}
                            <div className="pt-9 pb-12">
                            {width > 768 &&<Image
                                src="/images/logo1.png"
                                width={36}
                                height={36}
                                layout="fixed"
                                alt="logo"
                            />}
                            {/* {(width > 768 && open) && (
                                <h1 className="text-lg font-bold text-custom-text-white uppercase">TIKR SMBL</h1>
                            )} */}
                            </div>
                        </div>
            {open && <>
                <TrendingType onTrendingTypeChange={handleTrendingTypeChange} />
                {selectedTrendingType === 'Trending Stocks' && <TrendingTickersList trendingTickersData={trendingTickersData}/>}
                {selectedTrendingType === 'Biggest Winners' && <BiggestWinner biggestWinnersData={trendingWinnersData}/>}
                {selectedTrendingType === 'Biggest Losers' && <BiggestLosers biggestLosersData={trendingLosersData}/>}
                    {selectedTrendingType === 'Search History' && <SearchHistory searchHistoryData={trendingHistoryData}/>}
            </>}
        </div>
    );
};

export default TrendingTickers;