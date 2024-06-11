import React from 'react';

const BiggestWinner = ({ biggestWinnersData }) => {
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
                    {biggestWinnersData.map(winner => (
                        <tr className="border-t border-custom-gray" key={winner?.symbol}>
                            <td className="py-3">
                                <div>
                                    <h5 className="text-custom-light-blue text-md md:text-lg font-medium">{winner?.symbol}</h5>
                                </div>
                            </td>
                            {winner?.WinnerChange > 0 &&
                                <td className="text-custom-green md:text-lg text-md text-end">+{winner?.WinnerChange}</td>
                            }
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BiggestWinner;