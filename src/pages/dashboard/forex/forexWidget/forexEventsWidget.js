import { useEffect } from "react";
import { useTheme } from 'next-themes';

const ForexEventsWidget = () => {
  const { theme} = useTheme();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      width: "100%",
      height: "550",  // Height of the widget
      colorTheme: theme === 'dark' ? 'dark' : 'light',  // Dark theme
      isTransparent: false,
      locale: "en",  // Locale set to English
    //   importanceFilter: "-1,0,1",  // Filter events by importance
      countryFilter: "ar,au,br,ca,cn,fr,de,in,id,it,jp,kr,mx,ru,sa,za,tr,gb,us,eu",
    });

    const widgetContainer = document.querySelector(".events-widget");
    if (widgetContainer) {
      widgetContainer.appendChild(script);
    }

    return () => {
      if (widgetContainer) {
        widgetContainer.innerHTML = "";  // Clean up script when component unmounts
      }
    };
  }, [theme]);

  return (
    <div 
      className="events-widget-container" 
      style={{ 
        width: '100%', 
        height: '550px', 
        backgroundColor: '#181C27',
        // padding: '10px',
        borderRadius: '10px'  // Optional: round corners
      }}
    >
      <div className="tradingview-widget-container events-widget" style={{ height: '100%' }}>
        <div className="tradingview-widget-container__widget" />
      </div>
    </div>
  );
};

export default ForexEventsWidget;
