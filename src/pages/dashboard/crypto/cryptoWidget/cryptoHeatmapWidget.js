import React, { useEffect, useRef, memo } from 'react';
import { useTheme } from 'next-themes';

const CryptoHeatmapWidget = () => {
  const container = useRef(null);
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-crypto-coins-heatmap.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      dataSource: "Crypto",
      blockSize: "market_cap_calc",
      blockColor: "change",
      locale: "en",
      symbolUrl: "",
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      hasTopBar: true,
      isDataSetEnabled: true,
      isZoomEnabled: true,
      hasSymbolTooltip: true,
      isMonoSize: false,
      width: "100%",
      height: "500",
    });

    if (container.current) {
      container.current.appendChild(script);
    }

    return () => {
      if (container.current) {
        container.current.innerHTML = ""; // Clean up the widget when the component unmounts
      }
    };
  }, [theme]);

  return (
    <div 
      className="tradingview-widget-container" 
      ref={container} 
      style={{ 
        width: '100%', 
        height: '500px',  // Adjust the height as needed
        backgroundColor: '#181C27',
        // padding: '10px',
        borderRadius: '10px'  // Optional: Rounded corners for styling
      }}
    >
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default memo(CryptoHeatmapWidget);