import { useEffect } from "react";
import { useTheme } from 'next-themes';

const TradingViewTicker = () => {
  const { theme } = useTheme();

  useEffect(() => {
    // Function to load the TradingView widget script
    const loadWidget = () => {
      // Remove the existing widget script if it exists
      const existingScript = document.querySelector(".tradingview-widget-container__widget script");
      if (existingScript) {
        existingScript.remove();
      }

      // Create and add the new script for the widget
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-tickers.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbols": [
          { "proName": "FOREXCOM:SPXUSD", "title": "S&P 500 Index" },
          { "proName": "FOREXCOM:NSXUSD", "title": "US 100 Cash CFD" },
          { "proName": "FX_IDC:EURUSD", "title": "EUR to USD" },
          { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin" },
          { "proName": "BITSTAMP:ETHUSD", "title": "Ethereum" }
        ],
        "isTransparent": false,
        "showSymbolLogo": true,
        "colorTheme": theme === 'dark' ? 'dark' : 'light', // Dynamic theme
        "locale": "en"
      });

      const container = document.querySelector(".tradingview-widget-container__widget");
      container?.appendChild(script);
    };

    // Load the widget when the component mounts and whenever the theme changes
    loadWidget();

    // Clean up the widget when the component unmounts or when the theme changes
    return () => {
      const container = document.querySelector(".tradingview-widget-container__widget");
      if (container) {
        container.innerHTML = ""; // Clear the widget container
      }
    };
  }, [theme]); // Depend on the theme to reload the widget

  return (
    <div className="tradingview-widget-container">
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default TradingViewTicker;
