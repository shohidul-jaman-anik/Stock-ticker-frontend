import { useEffect } from "react";
import { useTheme } from 'next-themes';

const CryptoTimelineWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      feedMode: "symbol",
      symbol: "BITSTAMP:BTCUSD", // Set to Bitcoin (BTCUSD) on Bitstamp exchange
      isTransparent: false,
      displayMode: "regular",
      width: "100%",
      height: 650,
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      locale: "en",
    });

    const widgetContainer = document.querySelector(".bitcoin-timeline-widget");
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = "";
      }
    };
  }, [theme]);

  return (
    <div className="tradingview-widget-container bitcoin-timeline-widget" style={{ width: '400px', height: '650px' }}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default CryptoTimelineWidget;
