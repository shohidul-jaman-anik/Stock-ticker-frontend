import React from 'react';

const TradeList = (props) => {
    const { tradeListType } = props;
    return (
        <div>
            <ul className="list-disc list-inside mb-3">
                <li className="text-custom-text-white text-sm md:text-lg mb-2 md:mb-0">{tradeListType}</li>
                {/* <li className="text-custom-text-white text-sm md:text-lg mb-2 md:mb-0">Sell</li>
                <li className="text-custom-text-white text-sm md:text-lg mb-2 md:mb-0">Short Sell</li>
                <li className="text-custom-text-white text-sm md:text-lg mb-2 md:mb-0">Short Cover</li> */}
            </ul>
        </div>
    );
};

export default TradeList;