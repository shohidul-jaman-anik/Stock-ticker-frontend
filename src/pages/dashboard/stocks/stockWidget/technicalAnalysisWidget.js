import { useEffect } from "react";
import { useTheme } from 'next-themes';

const TechnicalAnalysisWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      interval: "1m",
      width: "100%", // Let it take up the full width of the parent div
      height: "650",
      isTransparent: false,
      symbol: "NASDAQ:AAPL",
      showIntervalTabs: true,
      displayMode: "single",
      locale: "en",
      colorTheme: theme === 'dark' ? 'dark' : 'light'
    });

    const widgetContainer = document.querySelector(".technical-widget");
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
    <div className="tradingview-widget-container technical-widget" style={{ width: '100%', height: '650px' }}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default TechnicalAnalysisWidget;
