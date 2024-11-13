import { useEffect } from "react";
import { useTheme } from 'next-themes';

const ForexTimelineWidget = () => {
  const { theme } = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.async = true;

    const loadWidget = () => {
      // Clear the container before appending the new widget
      const widgetContainer = document.querySelector(".forex-timeline-widget");
      if (widgetContainer) {
        widgetContainer.innerHTML = ''; // Clear any previous widget

        script.innerHTML = JSON.stringify({
          feedMode: "symbol",
          symbol: "OANDA:EURUSD", // Forex symbol for EUR/USD
          isTransparent: false,
          displayMode: "regular",
          width: "100%",
          height: 650,
          colorTheme: theme === 'dark' ? 'dark' : 'light', // Theme-dependent color
          locale: "en",
        });

        widgetContainer.appendChild(script); // Append the script to the container
      }
    };

    loadWidget(); // Load widget on initial mount and theme change

    return () => {
      // Cleanup when unmounted or theme changes
      const widgetContainer = document.querySelector(".forex-timeline-widget");
      if (widgetContainer) {
        widgetContainer.innerHTML = ""; // Clear widget content
      }
    };
  }, [theme]); // Re-run useEffect when theme changes

  return (
    <div className="tradingview-widget-container forex-timeline-widget" style={{ width: '100%', height: '650px' }}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default ForexTimelineWidget;