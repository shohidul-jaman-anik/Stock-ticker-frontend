import React from 'react';

const HistoryData = ({ transactionData }) => {
    if (!transactionData) {
        return <div>No transaction data available.</div>;
    }
    return (
        <div className="overflow-x-auto">
            <p className="text-custom-text-white text-sm md:text-lg mb-4 font-semibold mt-8">Transaction History For Team ID: SIA_99_A26 As Of: 07/01/2023</p>
            <table className="min-w-full border-collapse block md:table rounded-lg">
                <thead className="block md:table-header-group">
                    <tr className="border border-b border-custom-border-gray md:border-none block md:table-row absolute -top-full md:top-auto -left-full md:left-auto md:relative">
                        <th className="p-2 bg-custom-bg-blue text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Type
                        </th>
                        <th className="p-2 bg-custom-bg-blue text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Shares
                        </th>
                        <th className="bg-custom-bg-blue p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Ticker
                        </th>
                        <th className="bg-custom-bg-blue p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Date
                        </th>
                        <th className="bg-custom-bg-blue p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Price
                        </th>
                        <th className="bg-custom-bg-blue p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Net Amount
                        </th>
                        <th className="bg-custom-bg-blue p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Fees
                        </th>
                    </tr>
                </thead>
                <tbody className="block md:table-row-group">
                    {transactionData.map((transaction, index) => (
                        <tr key={index} className="bg-custom-bg-white border border-custom-border-gray md:border-none block md:table-row md:mb-0 mb-5 rounded-lg shadow-sm overflow-x-auto">
                            <td className="p-2 font-medium md:border-b md:border-custom-border-gray text-left block md:table-cell text-md">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Type</span>
                                <span className="text-custom-text-black md:text-custom-light-blue text-[14px] md:text-[16px]">{transaction?.type}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Shares</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{transaction?.shares}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Ticker</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{transaction?.ticker}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Date</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{transaction?.date}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Price</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.price}`}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Amount</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.netAmount}`}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] inline-block w-2/4 md:hidden font-bold uppercase">Fees</span>
                                <span className="text-custom-text-black text-[14px] md:text-[16px]">{`$${transaction?.fees}`}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default HistoryData;