import React from 'react';

const EarningCalendar = ({ data }) => {
    return (
        <div className='bg-custom-bg-white hover:border border-2 hover:border-custom-border-blue md:py-4 md:px-4 py-2 px-2 cursor-pointer'>
            <h6 className="text-[15px] lg:text-[20px] whitespace-nowrap text-custom-text-black font-medium uppercase">{data?.timeCalendar}</h6>
            <button className='text-[14px] lg:text-[16px] whitespace-nowrap text-custom-text-black px-3 py-[5px] bg-custom-button-sky rounded-3xl mt-2'>{data?.point} Earnings</button>
        </div>
    );
};

export default EarningCalendar;
