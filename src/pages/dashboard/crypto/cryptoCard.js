// import Image from "next/image";

// const CryptoCard = ({ name, img, indicatorImg, price, change, marketCap, quantity }) => {
//     return (
//         <div>
//             <div className="bg-custom-black shadow-lg rounded-md px-6 py-4 mb-4 flex md:flex-row flex-col md:items-center md:justify-between md:gap-0 gap-4">
//                 <div className="flex items-center gap-2 cursor-pointer w-1/4">
//                     <div className="flex items-center gap-2">
//                         <Image src={img} width={27} height={27} layout="fixed" alt="logo" />
//                         <h2 className="text-lg font-semibold text-custom-text-white uppercase">{name}</h2>
//                     </div>
//                 </div>
//                 {/* <p className="text-custom-gray w-1/5">{`$${price}`}</p> */}

//                 <div className="w-1/5 text-left flex gap-24 items-center">
//                     <span className="text-custom-light-blue text-[15px] inline-block w-1/4 md:hidden font-bold uppercase">
//                         PRICE
//                     </span>
//                     <p className="text-custom-gray">{`$${price}`}</p>
//                 </div>
//                 <div className="w-1/5 text-left flex gap-24 items-center">
//                     <span className="text-custom-light-blue text-[15px] inline-block w-1/4 md:hidden font-bold uppercase">
//                         Change
//                     </span>
//                     <p className={`text-${change > 0 ? 'custom-green' : 'custom-light-red'}`}>{`+${change}%`}</p>
//                 </div>
//                 {/* <p className={`text-${change > 0 ? 'custom-green' : 'custom-light-red'} w-1/5`}>{`+${change}%`}</p> */}

//                 <div className="flex flex-col md:gap-1 gap-2 w-1/5">
//                     <p className="text-custom-text-white">{`$${marketCap}`}</p>
//                     <p className="text-custom-gray">{`${quantity} ${name}`}</p>
//                 </div>
//                 <div className="cursor-pointer md:w-2/12 md:ml-5">
//                     <Image src={indicatorImg}
//                         layout="fixed" alt="indicator" className="w-24 h-auto
//                     md:w-[60px] md:h-[25px] lg:w-[90px] object-cover" />
//                 </div>
//                 <button className="bg-custom-button-black text-custom-text-white px-7 py-1 md:w-auto w-full sm:w-36 rounded-3xl text-md">Trade</button>
//             </div>
//         </div>
//     );
// };

// export default CryptoCard;






import React from 'react';
import Image from "next/image";
import { useRouter } from 'next/router';


const CryptoCard = ({ data }) => {
    const router = useRouter();

    const handleClick = () => {
        // router.push(`/dashboard/stocks/${data?._id}`);
    };

    return (
        <tr onClick={handleClick} style={{ cursor: 'pointer' }} className="bg-custom-black">
<div className='flex gap-2 px-6 py-3 relative top-4'>
                    <span>
                    <Image src={data?.img} width={27} height={27} layout="fixed" alt="logo" />
                    </span>
                    <span className="text-custom-text-white mt-[3px]">
                    {data?.name}
                    </span>
                </div>
            <td className="text-[14px] md:text-[16px] px-6 py-3 whitespace-nowrap">{data?.price}</td>
            <td className="text-[14px] md:text-[16px] px-6 py-3 whitespace-nowrap text-custom-dark-green uppercase font-medium">{data?.change > 0 ? (
                <div className='flex gap-1'>
                    <span className="text-custom-green">
                        +
                    </span>
                    <span className="text-custom-green">
                        {data?.change}%
                    </span>
                </div>
            ) : (
                <div className='flex gap-1'>
                    <span className="text-custom-light-red">
                        -
                    </span>
                        <span className="text-custom-light-red">
                        {data?.change}%
                    </span>
                </div>
            )}</td>
            {/* <td className="text-[14px] md:text-[16px] px-6 py-3 whitespace-nowrap">{data?.marketCap}</td> */}
            <div className="flex flex-col md:gap-1 gap-2 w-1/5 px-6 py-3">
                    <p className="text-custom-text-white">{`$${data?.marketCap}`}</p>
                    <p className="text-custom-gray">${data?.quantity}</p>
            </div>
            {/* <td className="text-[14px] md:text-[16px] px-6 py-3 whitespace-nowrap">{data?.shares}</td> */}
            <td className="cursor-pointer md:w-2/12 md:ml-5">
                    <Image src={data?.indicatorImg}
                        layout="fixed" alt="indicator" className="w-24 h-auto
                    md:w-[60px] md:h-[25px] lg:w-[90px] object-cover" />
                </td>
                <td className="text-[14px] md:text-[16px] whitespace-nowrap ">
            <button className="bg-custom-button-black text-custom-text-white px-7 py-1 md:w-auto w-full sm:w-36 rounded-3xl text-md">Trade</button>
            </td>
        </tr>
    );
};

export default CryptoCard;