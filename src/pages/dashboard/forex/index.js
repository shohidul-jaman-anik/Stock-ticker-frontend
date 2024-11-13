import SideNavbar from "@/components/Layout/DashboardLayout/SideNavbar";
import React, { useState, useEffect } from "react";
import ForexData from "./forexData";
import ForexSearch from "./forexSearch";
import TrendingTickers from "@/components/TrendingTickers/TrendingTickers";
import ForexChart from "./forexWidget/forexChart";
import ForexSymbolInfoWidget from "./forexWidget/forexSymbolInfoWidget";
import ForexCompanyProfileWidget from "./forexWidget/forexCompanyProfileWidget";
import ForexTechnicalAnalysisWidget from "./forexWidget/forexTechnicalAnalysisWidget";
import ForexTimelineWidget from "./forexWidget/forexTimelineWidget";
import ForexEventsWidget from "./forexWidget/forexEventsWidget";
import ForexCrossRatesWidget from "./forexWidget/forexCrossRatesWidget";

const Forex = () => {
  const [currencyData, setCurrencyData] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const fetchCurrencyData = async () => {
      const currencyData = [
        { name: "GBP/USD", sell: 1.26894, buy: 1.26907, change: 1.06 },
        { name: "GBP/NZD", sell: 2.06249, buy: 2.06345, change: 0.31 },
        { name: "GBP/AUD", sell: 1.90177, buy: 1.90243, change: 3.18 },
        { name: "GBP/CHF", sell: 1.13752, buy: 1.13796, change: 0.07 },
      ];
      setCurrencyData(currencyData);
    };

    fetchCurrencyData();
  }, []);

  return (
    <div className="mt-3">
      <div className="flex flex-col w-full lg:gap-10 gap-7 h-full">
        <ForexSymbolInfoWidget />
        <ForexChart symbol="OANDA:EURUSD" />
        <div className="my-8">
          <ForexCompanyProfileWidget />
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-between w-full mb-7 lg:gap-10 gap-7">
          <ForexTechnicalAnalysisWidget />
          <ForexTimelineWidget />
        </div>
        <ForexEventsWidget />
        <ForexCrossRatesWidget />
      </div>
      {/* <ForexData currencyData={currencyData} /> */}
    </div>
  );
};

export default Forex;

Forex.getLayout = function getLayout(page) {
  return <SideNavbar trendingTickers={<TrendingTickers />}>{page}</SideNavbar>;
};
