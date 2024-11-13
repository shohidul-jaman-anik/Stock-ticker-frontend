import React from 'react';
import { useRouter } from 'next/router';


const ForexList = ({ data }) => {
    const router = useRouter();

    const handleClick = () => {
        // router.push(`/dashboard/stocks/${data?._id}`);
    };

    // bg-custom-black
    return (
        <tr onClick={handleClick} style={{ cursor: 'pointer' }} className="bg-custom-black">
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.name}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.sell}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.buy}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap text-custom-text-white uppercase font-medium">{data?.change > 1 ? (
                <div className='flex gap-1'>
                    <span className="text-custom-text-white">
                        +
                    </span>
                    <span className="text-custom-text-white">
                        {data?.change}%
                    </span>
                </div>
            ) : (
                <div className='flex gap-1'>
                    <span className="text-custom-text-white">
                        -
                    </span>
                        <span className="text-custom-text-white">
                        {data?.change}%
                    </span>
                </div>
            )}</td>
        </tr>
    );
};

export default ForexList;