import React from 'react';

const EarningList = ({ data }) => {
    return (
        <tr>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.time}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.symbol}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.companyName}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.marketCap}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.fiscalQuarterEnding}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.consensusEPS}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.forecast}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.numberOfEsts}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.lastYearReportDate}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-4 whitespace-nowrap">{data?.lastYearEPS}</td>
        </tr>
    );
};

export default EarningList;