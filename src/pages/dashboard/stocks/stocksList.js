import React from 'react';
import { useRouter } from 'next/router';


const StocksList = ({ data }) => {
    const router = useRouter();
    
    const handleClick = () => {
        router.push(`/dashboard/stocks/${data?._id}`);
    };

    return (
        <tr onClick={handleClick} style={{ cursor: 'pointer' }}>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.Symbol}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.stockName}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.price}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.change}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.PercentChange}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-6 whitespace-nowrap">{data?.volume}</td>
            <div className="flex flex-col gap-1 w-full px-6 py-6">
                <div className="flex justify-between w-32 mt-[5px]">
                    <span className="text-custom-text-white text-[15px]">{data?.fiftyTwoWeekViewStart}</span>
                    <span className="text-custom-text-white text-[15px]">{data?.fiftyTwoWeekViewEnd}</span>
                </div>
                <progress className="progress w-32 bg-[#F8F8F8]" value="10" max="100"></progress>
            </div>
        </tr>
    );
};

export default StocksList;





// import React from 'react';
// import { useWindowSize } from 'react-use';
// import FilterStock from './filterStock';

// const Stock = ({ stockData }) => {
//     const { width } = useWindowSize();
//     return (
//         <div className='mx-auto my-8 md:px-3'>
//             <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl mb-8">Today&apos;s Hot Stocks</h1>
//             <FilterStock />

//             <div className="overflow-x-auto pb-10">
//                 {stockData?.length > 0 ? (
//                     <div>
//                         <table className="min-w-full border-collapse block md:table rounded-lg">
//                             <thead className="block md:table-header-group">
//                                 <tr className="border border-custom-border-gray md:border-none block md:table-row absolute -top-full md:top-auto -left-full md:left-auto  md:relative ">
//                                     <th className="p-2 bg-custom-deep-black text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         Symbol
//                                     </th>
//                                     <th className="p-2 bg-custom-deep-black text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         Stock Name
//                                     </th>
//                                     <th className="bg-custom-deep-black p-2 text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         Price
//                                     </th>
//                                     <th className="bg-custom-deep-black p-2 text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         Change
//                                     </th>
//                                     <th className="bg-custom-deep-black p-2 text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         %Change
//                                     </th>
//                                     <th className="bg-custom-deep-black p-2 text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         Volume
//                                     </th>
//                                     <th className="bg-custom-deep-black p-2 text-[17px] text-custom-light-blue font-bold text-left block md:table-cell">
//                                         52-week view
//                                     </th>
//                                 </tr>
//                             </thead>
//                             <tbody className="block md:table-row-group">
//                                 {stockData.map((stock, index) => (
//                                     <tr key={index} className="
//                                     bg-custom-deep-black border border-dashed border-custom-border-gray md:border-none block md:table-row md:mb-0 mb-5 rounded-lg shadow-sm overflow-x-auto">
//                                         <td className="p-2 font-medium md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold">
//                                                 SYMBOL
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">{stock?.Symbol}</span>
//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left flex md:table-cell items-center">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 stock Name
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">
//                                                 {stock?.stockName?.length > 12 ? `${stock?.stockName.slice(0, 12)}...` : stock?.stockName}
//                                             </span>
//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 Price
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">{(stock?.price).toFixed(2)}</span>

//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 Change
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">{stock?.change > 0 ? `+${(stock?.change).toFixed(2)}` : (stock?.change).toFixed(2)}</span>
//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 %Change
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">{stock?.PercentChange}</span>
//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 Volume
//                                             </span>
//                                             <span className="text-custom-text-white text-[15px]">{stock?.volume}</span>
//                                         </td>
//                                         <td className="p-2 md:border-b border-dashed md:border-custom-border-gray text-left block md:table-cell">
//                                             <span className="text-custom-light-blue text-[13px] inline-block w-2/4 md:hidden font-bold uppercase">
//                                                 52-Week View
//                                             </span>
//                                             {
//                                                 width >= 1024 ? (
//                                                     <div className="flex md:flex-col gap-1">
//                                                         <div className="md:flex justify-between w-36">
//                                                             <span className="text-custom-text-white text-[15px]">{stock?.fiftyTwoWeekViewStart}</span>
//                                                             <span className="text-custom-text-white text-[15px]">{stock?.fiftyTwoWeekViewEnd}</span>
//                                                         </div>
//                                                         <progress className="progress w-36 bg-[#F8F8F8]" value="10" max="100"></progress>
//                                                     </div>
//                                                 ) : (
//                                                     <span className="md:flex justify-between w-36">
//                                                         <span className="text-custom-text-white text-[15px]">{stock?.fiftyTwoWeekViewStart}</span>
//                                                         <span className="mx-1">---</span>
//                                                         <span className="text-custom-text-white text-[15px]">{stock?.fiftyTwoWeekViewEnd}</span>
//                                                     </span>
//                                                 )
//                                             }
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 ) : (
//                     <div role="alert" className="alert alert-info w-10/12 mx-auto">
//                         <span className="text-custom-text-white">There are no Stocks yet.</span>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Stock;
