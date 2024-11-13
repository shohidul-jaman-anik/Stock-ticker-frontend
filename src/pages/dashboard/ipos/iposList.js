import React from 'react';

const IposList = ({ data }) => {
    return (
        <tr>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.symbol}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.companyName}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.exchange}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.price}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.shares}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.expectedIpoDate}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.offerAmount}</td>
        </tr>
    );
};

export default IposList;