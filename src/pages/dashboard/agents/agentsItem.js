// NotificationItem.js
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";

const AgentsItem = ({ data }) => {
    return (
        <div className="dark:bg-custom-black bg-custom-bg-white dark:text-custom-text-white text-custom-text-black shadow rounded-md md:p-4 p-3 lg:mb-4 mb-2 flex justify-between">
            <div
                className="flex items-center w-full">
                {/* <div class="flex mr-3 -space-x-2">
                    {data?.images?.slice(0, 3).map((image, index) => (
                        <div key={image?._id} className="rounded-lg overflow-hidden">
                            <Image
                                src={image}
                                height="8"
                                width="8"
                                alt={`Image ${index + 1}`}
                                className="lg:w-8 lg:h-8 h-6 w-6 object-contain"
                            />
                        </div>
                    ))}
                </div> */}
                <div className="flex flex-col flex-wrap">
                    <h1 className="text-sm md:text-[16px] font-semibold">{data?.name}</h1>
                    <p className="text-sm text-custom-gray font-medium lg:mt-2 mt-1">{data?.description}</p>
                </div>
            </div>
            {/* <div className="hover:bg-custom-bg-gray w-fit h-fit px-[7px] py-[0.8px] rounded-2xl md:ml-5 ml-3 cursor-pointer">
                <BsThreeDots className="text-center"/>
            </div> */}
        </div>
    );
};

export default AgentsItem;
