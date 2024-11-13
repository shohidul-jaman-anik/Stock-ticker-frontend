// import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
// import React, { useState, useEffect } from 'react';
// import OptionsList from './optionsList';
// import OptionSelect from './optionSelect';
// import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
// import { optionData } from "@/constants";

// const Options = () => {
//   return (
//     <div className="h-[calc(100vh-20vh)] mt-3">
//       <OptionSelect />
// <div className="">
// {/* h-[calc(100vh-20vh)] */}
// <div className="overflow-auto my-7">
//       <table className="min-w-full">
//         <thead className="bg-custom-deep-black sticky top-0">
// <tr>
// <th colSpan="3" className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center bg-[#B6E0FF] text-custom-text-black uppercase">
// CALL</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center dark:bg-transparent bg-[#FAFAFC] uppercase">
// </th>
// <th colSpan="3" className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center bg-[#B6E0FF] text-custom-text-black uppercase">
// PUT</th>
//                         </tr>
// <tr className='bg-[#FF0000]'>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Bid</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Ask</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Last</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Price</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Bid</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Ask</th>
// <th className="px-6 py-6 md:text-md text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
// Last</th>
//                         </tr>
//         </thead>
//         <tbody className="bg-custom-black text-custom-text-white divide-y divide-none">
//                         {optionData.map((data, index) => (
//                              <OptionsList key={data?._id} data={data} index={index} />
//                         ))}
//                     </tbody>
//       </table>
//     </div>
// </div>
//     </div>
//   );
// };

// export default Options;


// Options.getLayout = function getLayout(page) {
//     return (
//         <SideNavbar trendingTickers={<TrendingTickers />}>
//             {page}
//         </SideNavbar>
//     )
// }









import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import OptionsList from './optionsList';
import OptionSelect from './optionSelect';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import { optionData } from "@/constants";

const Options = () => {
  return (
    <div className="h-[calc(100vh-4vh)] mt-3">

      {/* OptionSelect and CALL/PUT header section */}
      <OptionSelect />

      {/* Scrollable content with sticky headers */}
      <div className="relative">
        {/* The CALL/PUT section which will scroll with the page initially */}
        <div className="bg-white shadow">
          <table className="min-w-full">
            <thead>
              <tr>
                <th colSpan="3" className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center bg-[#B6E0FF] text-custom-text-black uppercase">
                  CALL
                </th>
                <th className="px-6 py-6 dark:bg-custom-deep-black bg-[#FAFAFC]"></th>
                <th colSpan="3" className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center bg-[#B6E0FF] text-custom-text-black uppercase">
                  PUT
                </th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Sticky Bid/Ask/Last/Price section */}
        <div className="sticky top-0 z-20 bg-white shadow">
          <table className="min-w-full">
            <thead className="bg-[#FF0000]">
              <tr>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Bid
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Ask
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Last
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Price
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Bid
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Ask
                </th>
                <th className="px-6 py-6 text-[15px] md:text-[17px] font-medium tracking-wider text-center text-custom-text-white capitalize">
                  Last
                </th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Scrollable table body h-[calc(100vh-160px)]*/}
        <div className="overflow-auto">
          <table className="min-w-full">
            <tbody className="bg-custom-black text-custom-text-white divide-y divide-none">
              {optionData.map((data, index) => (
                <OptionsList key={data?._id} data={data} index={index} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Options;

Options.getLayout = function getLayout(page) {
  return (
    <SideNavbar trendingTickers={<TrendingTickers />}>
      {page}
    </SideNavbar>
  );
};
