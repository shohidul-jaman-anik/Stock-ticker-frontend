// // StockChart.js
// import { useEffect } from 'react';

// const StockChart = ({ symbol }) => {
//     useEffect(() => {
//         // This code runs only on the client side
//         const script = document.createElement('script');
//         script.src = 'https://s3.tradingview.com/tv.js';
//         script.async = true;
//         script.onload = () => {
//             new window.TradingView.widget({
//                 container_id: 'chartContainer',
//                 // Add any additional configurations here
//                 width: "100%",
//                 height: 500,
//                 symbol: symbol,
//                 interval: 'D',
//                 timezone: 'Etc/UTC',
//                 theme: 'dark',
//                 style: '1',
//                 locale: 'en',
//                 toolbar_bg: '#f1f3f6',
//                 enable_publishing: false,
//                 allow_symbol_change: true,
//                 trendLineColor: "rgba(41, 98, 255, 1)",
//                 underLineColor: "rgba(41, 98, 255, 0.3)",
//                 underLineBottomColor: "rgba(41, 98, 255, 0)",
//                 isTransparent: false,
//                 largeChartUrl: "",
//                 // Add any other configuration options you need
//             });
//         };
//         document.body.appendChild(script);

//         // Cleanup function
//         return () => {
//             document.body.removeChild(script);
//         };
//     }, [symbol]);

//     return (
//         // md:h-full h-96
//         <div id="chartContainer" className="w-full " />
//     );
// };

// export default StockChart;




import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const StockChart = ({ symbol }) => {
    const chartRef = useRef(null);
    const { theme} = useTheme();

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;

        const loadChart = () => {
            if (window.TradingView && chartRef.current) {
                new window.TradingView.widget({
                    container_id: 'chartContainer',
                    width: "100%",
                    height: chartRef.current?.offsetHeight || 450,
                    symbol: symbol,
                    interval: 'D',
                    timezone: 'Etc/UTC',
                    theme: theme === 'dark' ? 'dark' : 'light',
                    style: '1',
                    locale: 'en',
                    toolbar_bg: '#f1f3f6',
                    enable_publishing: false,
                    allow_symbol_change: true,
                    trendLineColor: "rgba(41, 98, 255, 1)",
                    underLineColor: "rgba(41, 98, 255, 0.3)",
                    underLineBottomColor: "rgba(41, 98, 255, 0)",
                    isTransparent: false,
                    largeChartUrl: "",
                });
            }
        };

        // Load the script only if TradingView is not available yet
        if (!window.TradingView) {
            script.onload = loadChart;
            document.body.appendChild(script);
        } else {
            loadChart();
        }

        return () => {
            // Cleanup the script and chart if the component unmounts
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, [symbol, theme]);

    return (
        <div
            id="chartContainer"
            ref={chartRef}
            style={{ width: '100%', height: '450px' }}
        />
    );
};

export default StockChart;