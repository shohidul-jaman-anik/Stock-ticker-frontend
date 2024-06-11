import React from 'react';

const BiggestLosers = ({ biggestLosersData }) => {
    return (
        <div>
            <table className="w-full">
                <thead>
                        <tr className="h-10 w-full">
                            <th className="text-custom-gray text-base text-left">Symbol</th>
                        <th className="text-custom-gray text-base text-end">Changes</th>
                        </tr>
                    </thead>

                <tbody>
                    {biggestLosersData.map(losers => (
                        <tr className="border-t border-custom-gray" key={losers?.symbol}>
                            <td className="py-3">
                                <div>
                                    <h5 className="text-custom-light-blue text-md md:text-lg font-medium">{losers?.symbol}</h5>
                                </div>
                            </td>
                            {losers?.LosersChange > 0 &&
                                <td className="text-custom-light-red md:text-lg text-md text-end">-{losers?.LosersChange}</td>
                            }
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BiggestLosers;