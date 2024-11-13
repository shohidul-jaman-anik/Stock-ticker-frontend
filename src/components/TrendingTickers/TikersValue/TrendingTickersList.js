import React from 'react';

const TrendingTickersList = ({ trendingTickersData }) => {
    return (
        <div>
            <table className="w-full">
                    <thead>
                        <tr className="h-10 w-full">
                            <th className="text-custom-gray text-base text-left">Symbol</th>
                            <th className="text-custom-gray text-base text-end">Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        {trendingTickersData.map(ticker => (
                            // border-t border-custom-gray
                            <tr className="" key={ticker?.symbol}>
                                <td className="py-2 mb-4">
                                    <div>
                                        <h5 className="text-custom-light-blue text-md md:text-lg font-medium">{ticker?.symbol}</h5>
                                    </div>
                                    {/* <h6 className="text-custom-gray text-base">{ticker?.companyName}</h6> */}
                                </td>
                                <td className="text-custom-text-white md:text-lg text-md text-end mb-4">{ticker?.lastPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
        </div>
    );
};

export default TrendingTickersList;