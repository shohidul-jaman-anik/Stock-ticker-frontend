
const TradeType = ({ onTradeTypeChange })=> {
    return (
        <div className="flex flex-wrap md:gap-5 gap-3 items-center md:justify-center lg:justify-start xl:justify-center py-6">
            <button onClick={() => onTradeTypeChange('Stock')} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-4
            sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold">Stock Trade</button>
            <button onClick={() => onTradeTypeChange('Mutual Fund')} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-4 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold">Mutual Fund Trade</button>
            <button onClick={() => onTradeTypeChange('Bond')} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-4 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold">Bond Trade</button>
        </div>
    )
}

export default TradeType;