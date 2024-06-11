import React from 'react';

const ForexData = ({ currencyData }) => {
    if (!currencyData || currencyData?.length === 0) {
        return <div>No data available</div>;
    }
    return (
        <div className="overflow-x-auto pb-10">
            <table className="min-w-full border-collapse block md:table rounded-lg">
                <thead className="block md:table-header-group">
                    <tr className="border border-b border-custom-border-gray md:border-none block md:table-row absolute -top-full md:top-auto -left-full md:left-auto md:relative">
                        <th className="p-2 bg-custom-deep-black text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Name
                        </th>
                            <th className="p-2 bg-custom-deep-black text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Sell
                        </th>
                        <th className="bg-custom-deep-black p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Buy
                        </th>
                        <th className="bg-custom-deep-black p-2 text-[17px] text-custom-text-white font-bold text-left block md:table-cell md:border-b border-custom-border-gray">
                            Change
                        </th>
                    </tr>
                </thead>
                <tbody className="block md:table-row-group">
                    {currencyData.map((currency, index) => (
                        <tr key={index} className="bg-custom-deep-black border border-custom-border-gray md:border-none block md:table-row md:mb-0 mb-5 rounded-lg shadow-sm overflow-x-auto">
                            <td className="p-2 font-medium md:border-b md:border-custom-border-gray text-left block md:table-cell text-md">
                                <span className="text-custom-light-blue text-[15px] md:text-[16px] inline-block w-2/4 md:hidden font-bold uppercase">
                                    Name
                                </span>
                                <span className="text-custom-text-white md:text-custom-light-blue text-[14px]">{currency?.name}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] md:text-[16px] inline-block w-2/4 md:hidden font-bold uppercase">
                                    Sell
                                </span>
                                <span className="text-custom-text-white text-[14px]">{currency?.sell}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left block md:table-cell">
                                <span className="text-custom-light-blue text-[15px] md:text-[16px] inline-block w-2/4 md:hidden font-bold uppercase">
                                    Buy
                                </span>
                                <span className="text-custom-text-white text-[14px]">{currency?.buy}</span>
                            </td>
                            <td className="p-2 md:border-b md:border-custom-border-gray text-left md:table-cell flex">
                                <span className="text-custom-light-blue text-[15px] md:text-[16px] inline-block w-2/4 md:hidden font-bold uppercase">
                                    Change
                                </span>
                                <span>
                                    {currency?.change > 0 ? (
                                        <div className='flex gap-1'>
                                            <span className="text-custom-green">
                                                ▲
                                            </span>
                                            <span className="custom-text-white">
                                                {currency?.change}%
                                            </span>
                                        </div>
                                    ) : (
                                        <div className='flex gap-1'>
                                            <span className="text-custom-light-red">
                                                ▼
                                            </span>
                                            <span className="custom-text-white">
                                                {currency?.change}%
                                            </span>
                                        </div>
                                    )}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ForexData;
