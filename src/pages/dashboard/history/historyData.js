import React from 'react';

const HistoryData = ({ transactionData }) => {
    if (!transactionData) {
        return <div>No transaction data available.</div>;
    }
    return (
        <div className="overflow-x-auto mb-4 mt-8">
            <table className="min-w-full block md:table rounded-lg border-separate border-spacing-y-5">
                <thead className="block md:table-header-group">
                    <tr className="border border-b border-custom-border-gray md:border-none block md:table-row absolute -top-full md:top-auto -left-full md:left-auto md:relative">
                        <th className="px-6 py-6 dark:bg-custom-black bg-custom-bg-gray text-[17px] dark:text-custom-text-white text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Type
                        </th>
                        <th className="px-6 py-6 dark:bg-custom-black bg-custom-bg-gray text-[17px] dark:text-custom-text-white text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Shares
                        </th>
                        <th className="dark:bg-custom-black bg-custom-bg-gray px-6 py-6 text-[17px] dark:text-custom-text-white  text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Ticker
                        </th>
                        <th className="dark:bg-custom-black bg-custom-bg-gray px-6 py-6 text-[17px] dark:text-custom-text-white  text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Date
                        </th>
                        <th className="dark:bg-custom-black bg-custom-bg-gray px-6 py-6 text-[17px] dark:text-custom-text-white  text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Price
                        </th>
                        <th className="dark:bg-custom-black bg-custom-bg-gray px-6 py-6 text-[17px] dark:text-custom-text-white  text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                            Fees
                        </th>
                        <th className="dark:bg-custom-black bg-custom-bg-gray px-6 py-6 text-[17px] dark:text-custom-text-white  text-custom-text-black font-bold text-left block md:table-cell h-[75px]">
                        Net Amount
                        </th>
                    </tr>
                </thead>
                <tbody className="block md:table-row-group">
                    {transactionData.map((transaction, index) => (
                        <tr key={index} className="dark:bg-custom-black bg-custom-bg-white border border-custom-border-gray md:border-none block md:table-row md:mb-0 mb-5 rounded-lg shadow-sm overflow-x-auto">
                            <td className="px-6 py-6 font-medium  md:border-custom-border-gray text-left block md:table-cell text-md">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Type</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] 
                                md:text-[16px]">{transaction?.type}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Shares</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] md:text-[16px]">{transaction?.shares}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Ticker</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] 
                                md:text-[16px]">{transaction?.ticker}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Date</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] md:text-[16px]">{transaction?.date}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Price</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.price}`}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Fees</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.fees}`}</span>
                            </td>
                            <td className="px-6 py-6  md:border-custom-border-gray text-left block md:table-cell h-[75px]">
                                <span className="dark:text-custom-text-white text-custom-text-black text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Amount</span>
                                <span className="dark:text-custom-text-white text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.netAmount}`}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default HistoryData;