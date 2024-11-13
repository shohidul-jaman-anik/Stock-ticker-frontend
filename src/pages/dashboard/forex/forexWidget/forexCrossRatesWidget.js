import { useEffect } from "react";
import { useTheme } from 'next-themes';

const ForexCrossRatesWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-forex-cross-rates.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "550",
      currencies: ["EUR", "USD", "JPY", "GBP", "CHF", "AUD", "CAD", "NZD"],
      isTransparent: false,
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      locale: "en",
      backgroundColor: theme === 'dark' ? "#181C27" : "#ffffff"
    });

    const widgetContainer = document.querySelector(".forex-cross-rates-widget");
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = ""; // Clean up script on unmount
      }
    };
  }, [theme]);

  return (
    <div className="tradingview-widget-container forex-cross-rates-widget" style={{ width: '100%', height: '550px'}}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default ForexCrossRatesWidget;