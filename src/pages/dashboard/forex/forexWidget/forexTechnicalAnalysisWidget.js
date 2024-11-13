import { useEffect } from "react";
import { useTheme } from 'next-themes';

const ForexTechnicalAnalysisWidget = () => {
  const { theme } = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;

    const loadWidget = () => {
      // Clear the container before appending the new widget
      const widgetContainer = document.querySelector(".technical-widget");
      if (widgetContainer) {
        widgetContainer.innerHTML = ''; // Clear previous widget if any

        script.innerHTML = JSON.stringify({
          interval: "1m",
          width: "100%", // Let it take up the full width of the parent div
          height: "650",
          isTransparent: false,
          symbol: "OANDA:EURUSD", // Forex pair symbol
          showIntervalTabs: true,
          displayMode: "single",
          locale: "en",
          colorTheme: theme === 'dark' ? 'dark' : 'light', // Set theme dynamically
        });

        widgetContainer.appendChild(script); // Append the new script to the container
      }
    };

    loadWidget(); // Load the widget on the initial mount and theme change

    // Cleanup the widget when the component unmounts or the theme changes
    return () => {
      const widgetContainer = document.querySelector(".technical-widget");
      if (widgetContainer) {
        widgetContainer.innerHTML = ""; // Clear the widget
      }
    };
  }, [theme]); // Re-run when the theme changes

  return (
    <div className="tradingview-widget-container technical-widget" style={{ width: '100%', height: '650px' }}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default ForexTechnicalAnalysisWidget;