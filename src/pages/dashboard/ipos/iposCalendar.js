import React from 'react';

const IposCalendar = ({ data }) => {
    return (
        <div className='bg-custom-bg-white hover:border border-2 hover:border-custom-border-blue md:py-4 md:px-4 py-2 px-2 cursor-pointer'>
            <h6 className="text-[15px] lg:text-[20px] whitespace-nowrap text-custom-text-black font-medium uppercase text-center">{data?.timeCalendar}</h6>
        </div>
    );
};

export default IposCalendar;
