import React from 'react';
import { useRouter } from 'next/router';


const PortfolioList = ({ data }) => {
    const router = useRouter();

    const handleClick = () => {
        // router.push(`/dashboard/stocks/${data?._id}`);
    };

    return (
        <tr onClick={handleClick} style={{ cursor: 'pointer' }}>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.companyName}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.change > 0 ? (
                <div className='flex gap-1'>
                    <span className="text-custom-green">
                        ▲
                    </span>
                    <span className="text-custom-green">
                        {data?.change}%
                    </span>
                </div>
            ) : (
                <div className='flex gap-1'>
                    <span className="text-custom-light-red">
                        ▼
                    </span>
                        <span className="text-custom-light-red">
                        {data?.change}%
                    </span>
                </div>
            )}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.currentPrice}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.buyingPrice}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.shares}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.netAmount}</td>
        </tr>
    );
};

export default PortfolioList;