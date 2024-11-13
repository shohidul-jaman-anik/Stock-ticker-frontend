import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";
import { useRouter } from 'next/router';

const CandlesItem = ({ data }) => {
    const router = useRouter();
    
    const handleSectorClick = () => {
        if (data?._id !== 0) {
            // router.push(`/dashboard/sectors/${data?._id}`);
        }
    };
    
    return (
        // bg-custom-black text-custom-text-white
        <div onClick={handleSectorClick} className="shadow dark:bg-custom-black bg-custom-bg-white dark:text-custom-text-white text-custom-text-black rounded-md md:px-4 p-2 mb-1 flex justify-between hover:cursor-pointer justify-text break-words hyphens-none whitespace-pre-line py-7">
            <div
                className="flex items-center w-full">
                <div className="flex flex-col flex-wrap">
                    <h1 className="text-sm md:text-[16px] font-semibold text-center mb-2">{data?.title}</h1>
                    <p className="text-sm text-custom-gray font-medium lg:mt-2 mt-1">{data?.subTitle}</p>
                </div>
            </div>
        </div>
    );
};

export default CandlesItem;
