import React from 'react';
import ForexList from './forexList';

const ForexData = ({ currencyData }) => {
    if (!currencyData || currencyData?.length === 0) {
        return <div>No data available</div>;
    }

    const forexTableHeaders = [
        'Market',
        'Sell',
        'Buy',
        'Change',
    ];

    return (
        <div className="overflow-x-auto">
                <table className="min-w-full border-separate border-spacing-y-5">
                    <thead className="bg-custom-black">
                        <tr>
                            {forexTableHeaders.map((header, index) => (
                                <th key={index} className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-left text-custom-text-white capitalize">
                                    {header}</th>
                            ))}
                        </tr>
                    </thead>
                    {/* divide-custom-border-gray */}
                    <tbody className="bg-custom-black divide-y divide-none ">
                        {currencyData.map((data, index) => (
                            <ForexList key={data?._id} data={data} />
                        ))}
                    </tbody>
                </table>
            </div>
    );
};

export default ForexData;
