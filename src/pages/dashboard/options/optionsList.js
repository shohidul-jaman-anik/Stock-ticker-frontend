import React from 'react';

const OptionsList = ({ data, index }) => {
    const half = Math.floor(data?.length / 2);

    // #E0F0FF

    const bgColor = index <= 20
        ? 'bg-[#712cf9] text-custom-text-white' 
        : 'bg-custom-black text-custom-text-white';

        const bgColorAnother = index > 20
        ? 'bg-[#712cf9] text-custom-text-white' 
        : 'bg-transparent';


    return (
        <tr>
            <td className={`${bgColor} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.call?.bid}</td>
            <td className={`${bgColor} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.call?.ask}</td>
            <td className={`${bgColor} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.call?.last}</td>
            <td className="text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap bg-[#E0F0FF] text-custom-text-black border-b border-custom-border-gray">${data?.strike?.price}</td>
            <td className={`${bgColorAnother} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.put?.bid}</td>
            <td className={`${bgColorAnother} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.put?.ask}</td>
            <td className={`${bgColorAnother} text-[14px] text-center md:text-[16px] px-6 py-6 whitespace-nowrap border-b border-custom-border-gray`}>{data?.put?.last}</td>
        </tr>
    );
};

export default OptionsList;