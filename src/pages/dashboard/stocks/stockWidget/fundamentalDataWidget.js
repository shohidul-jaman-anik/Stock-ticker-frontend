import { useEffect } from "react";
import { useTheme } from 'next-themes';

const FundamentalDataWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    // Create the script element dynamically
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-financials.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      isTransparent: false,
      largeChartUrl: "",
      displayMode: "regular",
      isTransparent: false,
      width: "100%",
      height: "800", // Set the height as required
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      symbol: "NASDAQ:AAPL", // Change the symbol if needed
      locale: "en"
    });

    // Find the widget container and append the script
    const widgetContainer = document.querySelector(".fundamental-data-widget"); // Use a unique class name
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    // Cleanup to prevent memory leaks
    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = ""; // Clear the widget on unmount
      }
    };
  }, [theme]);

  return (
    <div className="tradingview-widget-container fundamental-data-widget" style={{ width: '100%', height: '800px' }}> {/* Set a specific height */}
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default FundamentalDataWidget;