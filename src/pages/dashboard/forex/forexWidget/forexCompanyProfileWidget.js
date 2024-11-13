import { useEffect } from "react";
import { useTheme } from 'next-themes';

const ForexCompanyProfileWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    // Create the script dynamically
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-profile.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "200", // Set a fixed height for the widget
      isTransparent: false,
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      symbol: "OANDA:EURUSD", // You can change this symbol to the one you prefer
      locale: "en"
    });

    // Find the widget container and append the script
    const widgetContainer = document.querySelector(".company-profile-widget"); // Change to unique class name
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    // Cleanup on unmount to avoid memory leaks
    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = ""; // Clear the widget on unmount
      }
    };
  }, [theme]);

  return (
    <div className="tradingview-widget-container company-profile-widget" style={{ width: '100%', height: '200px' }}> {/* Set height here */}
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default ForexCompanyProfileWidget;