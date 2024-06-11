import Image from "next/image";

const CryptoCard = ({ name, img, indicatorImg, price, change, marketCap, quantity }) => {
    return (
        <div>
            <div className="bg-custom-deep-green shadow-lg rounded-md p-6 mb-4 flex md:flex-row flex-col md:items-center md:justify-between md:gap-0 gap-4">
                <div className="flex items-center gap-2 cursor-pointer w-1/4">
                    <div className="flex items-center gap-2">
                        <Image src={img} width={27} height={27} layout="fixed" alt="logo" />
                        <h2 className="text-lg font-semibold text-custom-text-white uppercase">{name}</h2>
                    </div>
                </div>
                {/* <p className="text-custom-gray w-1/5">{`$${price}`}</p> */}

                <div className="w-1/5 text-left flex gap-24 items-center">
                    <span className="text-custom-light-blue text-[15px] inline-block w-1/4 md:hidden font-bold uppercase">
                        PRICE
                    </span>
                    <p className="text-custom-gray">{`$${price}`}</p>
                </div>
                <div className="w-1/5 text-left flex gap-24 items-center">
                    <span className="text-custom-light-blue text-[15px] inline-block w-1/4 md:hidden font-bold uppercase">
                        Change
                    </span>
                    <p className={`text-${change > 0 ? 'custom-green' : 'custom-light-red'}`}>{`+${change}%`}</p>
                </div>
                {/* <p className={`text-${change > 0 ? 'custom-green' : 'custom-light-red'} w-1/5`}>{`+${change}%`}</p> */}

                <div className="flex flex-col md:gap-1 gap-2 w-1/5">
                    <p className="text-custom-text-white">{`$${marketCap}`}</p>
                    <p className="text-custom-gray">{`${quantity} ${name}`}</p>
                </div>
                <div className="cursor-pointer md:w-2/12 md:ml-5">
                    <Image src={indicatorImg}
                        layout="fixed" alt="indicator" className="w-24 h-auto
                    md:w-[60px] md:h-[25px] lg:w-[90px] object-cover" />
                </div>
                <button className="bg-custom-deep-blue text-custom-text-white px-7 py-1 md:w-auto w-full sm:w-36 rounded-3xl text-md">Trade</button>
            </div>
        </div>
    );
};

export default CryptoCard;
