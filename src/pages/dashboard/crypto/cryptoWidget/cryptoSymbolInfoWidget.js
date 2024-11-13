import { useEffect } from "react";
import { useTheme } from 'next-themes';

const CryptoSymbolInfoWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: "BITSTAMP:BTCUSD",
      width: "100%",
      locale: "en",
      colorTheme: theme === 'dark' ? 'dark' : 'light',
      isTransparent: false,
    });

    const widgetContainer = document.querySelector(".symbol-info-widget");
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
    <div className="tradingview-widget-container symbol-info-widget" style={{ height: '300px' }}>
      <div className="tradingview-widget-container__widget" />
    </div>
  );
};

export default CryptoSymbolInfoWidget;