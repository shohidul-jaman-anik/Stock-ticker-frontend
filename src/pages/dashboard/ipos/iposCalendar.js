// import React from 'react';

// const IposCalendar = ({ data }) => {
//     return (
//         <div className='bg-custom-black hover:border border-2 border-custom-border-gray hover:border-custom-border-blue md:py-4 md:px-4 py-2 px-2 cursor-pointer'>
//             <h6 className="text-[15px] lg:text-[20px] whitespace-nowrap dark:text-custom-text-white text-custom-text-black font-medium uppercase text-center">{data?.timeCalendar}</h6>
//         </div>
//     );
// };

// export default IposCalendar;



import React from 'react';

const IposCalendar = ({ data }) => {
    return (
        <div className='dark:bg-custom-black bg-custom-bg-gray hover:border border-2 border-custom-border-gray hover:border-custom-border-blue md:py-1 md:px-4 py-1 px-2 cursor-pointer flex flex-col justify-center items-center'>
            <h6 className="text-[15px] lg:text-[14px] whitespace-nowrap dark:text-custom-text-white text-custom-text-black font-light uppercase text-center">{data?.timeCalendar}</h6>
            <h6 className="text-[15px] lg:text-[14px] whitespace-nowrap dark:text-custom-text-white text-custom-text-black font-light uppercase text-center">{data?.timeDay}</h6>
            <button className='text-[15px] lg:text-[14px] whitespace-nowrap dark:text-custom-text-white text-custom-text-black font-light text-center mt-0'>{data?.point} IPOs</button>
        </div>
    );
};

export default IposCalendar;
