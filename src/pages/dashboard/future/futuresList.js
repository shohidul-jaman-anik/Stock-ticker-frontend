import React from 'react';
import { useRouter } from 'next/router';


const FuturesList = ({ data }) => {
    const router = useRouter();
    
    const handleClick = () => {
        // router.push(`/dashboard/stocks/${data?._id}`);
    };

    return (
        <tr onClick={handleClick} style={{ cursor: 'pointer' }}>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.Symbol}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap uppercase font-medium">{data?.stockName}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.price}</td>
            {/* <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.change}</td> */}
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.change > 0 ? (
                <div className='flex gap-1'>
                    <span className="text-custom-green">
                        ▲
                    </span>
                    <span className="text-custom-green">
                        {data?.change}
                    </span>
                </div>
            ) : (
                <div className='flex gap-1'>
                    <span className="text-custom-light-red">
                        ▼
                    </span>
                        <span className="text-custom-light-red">
                        {data?.change}
                    </span>
                </div>
            )}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.PercentChange}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.volume}</td>
            {/* <div className="flex flex-col gap-1 w-full px-6 py-6">
                <div className="flex justify-between w-32 mt-[5px]">
                    <span className="text-custom-text-white text-[15px]">{data?.fiftyTwoWeekViewStart}</span>
                    <span className="text-custom-text-white text-[15px]">{data?.fiftyTwoWeekViewEnd}</span>
                </div>
                <progress className="progress w-32 bg-[#F8F8F8]" value="10" max="100"></progress>
            </div> */}
        </tr>
    );
};

export default FuturesList;