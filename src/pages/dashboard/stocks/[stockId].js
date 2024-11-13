import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from 'react';
import { RiArrowGoBackLine } from "react-icons/ri";
import StockChart from './stockWidget/stockChart';

const StockDetails = () => {
    const router = useRouter();
    const [stockSymbol, setStockSymbol] = useState(null);

    // Simulated fake data for 5 stocks
    const fakeData = [
        { symbol: 'NASDAQ:AAPL', name: 'Apple Inc.' },
        { symbol: 'NASDAQ:MSFT', name: 'Microsoft Corporation' },
        { symbol: 'NASDAQ:GOOGL', name: 'Alphabet Inc.' },
        { symbol: 'NASDAQ:AMZN', name: 'Amazon.com Inc.' },
        { symbol: 'NASDAQ:FB', name: 'Meta Platforms Inc.' }
    ];

    useEffect(() => {
        const fetchStockData = () => {
            const randomIndex = Math.floor(Math.random() * fakeData.length);
            const selectedStock = fakeData[randomIndex];
            setStockSymbol(selectedStock.symbol);
        };

        fetchStockData();
    }, []);

    // const handleStockSelection = () => {
    //     fetchStockData();
    // };

    return (
        <div className='py-1'>
            <div>
                <Link href="/dashboard/stocks" className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase flex justify-center items-center gap-2 w-fit">
                    <RiArrowGoBackLine className="h-4 w-4 md:h-6 md:w-6 text-custom-text-white" />
                    Back Stocks
                </Link>
            </div>
            {/* <button onClick={handleStockSelection}>Select Stock</button> */}
            {stockSymbol && <StockChart symbol={stockSymbol} />}
            {/* {stockSymbol && <StockChart symbol={stockSymbol} />} */}
        </div>
    );
};

export default StockDetails;

StockDetails.getLayout = function getLayout(page) {
    return (
        <SideNavbar>
            {page}
        </SideNavbar>
    )
}
