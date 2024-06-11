import React from 'react';

const CallOptionsList = ({ data }) => {
    return (
        <tr>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap text-custom-dark-green font-medium">{data?.contract_name}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap uppercase">{data?.last_trade_date}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap text-custom-dark-green font-medium">{data?.strike}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.last_price}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.bid}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.ask}</td>
            {
                data?.change > 0 ? (<td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap text-custom-green">{data?.change}</td>) : 
                    (<td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap text-custom-light-red">{data?.change}</td>)
            }
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.percent_change}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.volume}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.open_interest}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.implied_volatility}</td>
        </tr>
    );
};

export default CallOptionsList;