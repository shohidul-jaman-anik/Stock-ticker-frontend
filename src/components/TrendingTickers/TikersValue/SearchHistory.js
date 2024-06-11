import React from 'react';

const SearchHistory = ({ searchHistoryData }) => {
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
                        {searchHistoryData.map(history => (
                            <tr className="border-t border-custom-gray" key={history?.symbol}>
                                <td className="py-3">
                                    <div>
                                        <h5 className="text-custom-light-blue text-md md:text-lg font-medium">{history?.symbol}</h5>
                                    </div>
                                </td>
                                <td className="text-custom-text-white md:text-lg text-md text-end">{history?.lastPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
        </div>
    );
};

export default SearchHistory;