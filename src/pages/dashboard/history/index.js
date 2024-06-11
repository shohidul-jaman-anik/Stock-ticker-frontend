import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState, useEffect } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import HistoryData from './historyData';
import TransactionHistorySearch from './transactionHistorySearch';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const History = () => {
    const [transactionData, setTransactionData] = useState([]);
    const [searchInput, setSearchInput] = useState("");
    const [filteredData, setFilteredData] = useState(transactionData);

    const handleSearch = (beginDate, endDate) => {
        // const filteredTransactions = transactionData.filter(transaction => {
        //     const transactionDate = new Date(transaction.date);
        //     return transactionDate >= new Date(beginDate) && transactionDate <= new Date(endDate);
        // });

        // setFilteredData(filteredTransactions);
    };

    useEffect(() => {
        const fetchTransactionData = async () => {
            const transactionData = [
                {
                    type: 'SELL',
                    shares: 100,
                    ticker: 'BAC',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'BUY',
                    shares: 100,
                    ticker: 'FB',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'SELL',
                    shares: 100,
                    ticker: 'BAC',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'BUY',
                    shares: 100,
                    ticker: 'FB',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'SELL',
                    shares: 100,
                    ticker: 'BAC',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'BUY',
                    shares: 100,
                    ticker: 'FB',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'SELL',
                    shares: 100,
                    ticker: 'BAC',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
                {
                    type: 'BUY',
                    shares: 100,
                    ticker: 'FB',
                    date: '2023-07-01',
                    price: 14.42,
                    netAmount: 14.42,
                    fees: 14.42
                },
            ];
            setTransactionData(transactionData);
        };

        fetchTransactionData();
    }, []);
    return (
        <div>
            <DashboardHomePage />
            <div className="flex lg:flex-row flex-col justify-start gap-5 items-start my-8 flex-wrap">
                <div className="md:bg-custom-black xl:p-[1.5rem] md:p-[0.75rem] md:rounded-md w-full flex-1">
                    <div className="text-custom-text-white bg-custom-bg-blue h-8 border-b border-custom-border-light-blue leading-8 w-fit">
                        <span className="m-3 font-semibold">Transaction History</span>
                    </div>
                    <div className="w-full h-5 border-t border-custom-border-light-blue"></div>
                    <TransactionHistorySearch onSearch={handleSearch} />
                    <HistoryData transactionData={transactionData} />
                </div>
                {/* <TrendingTickers /> */}
            </div>
        </div>
    );
};

export default History;

History.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}