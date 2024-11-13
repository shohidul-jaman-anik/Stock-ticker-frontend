import { useEffect } from "react";
import { useTheme } from 'next-themes';

const CryptoMarketWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-screener.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "500",  // Adjust height to match your layout
      defaultColumn: "overview",  // Column to display
      screener_type: "crypto_mkt",  // Set screener type to crypto
      displayCurrency: "USD",  // Display currency as USD
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      locale: "en",  // Language set to English
      isTransparent: false  // Transparency enabled
    });

    const widgetContainer = document.querySelector(".crypto-market-widget");
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = "";  // Clean up script on unmount
      }
    };
  }, [theme]);

  return (
    <div 
      className="tradingview-widget-container crypto-market-widget" 
      style={{ width: '100%', height: '500px' }}
    >
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default CryptoMarketWidget;