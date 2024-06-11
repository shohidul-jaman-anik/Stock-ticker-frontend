// StockChart.js
import { useEffect } from 'react';

const StockChart = ({ symbol }) => {
    useEffect(() => {
        // This code runs only on the client side
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;
        script.onload = () => {
            new window.TradingView.widget({
                container_id: 'chartContainer',
                // Add any additional configurations here
                width: "100%",
                height: 630,
                symbol: symbol,
                interval: 'D',
                timezone: 'Etc/UTC',
                theme: 'dark',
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
                // Add any other configuration options you need
            });
        };
        document.body.appendChild(script);

        // Cleanup function
        return () => {
            document.body.removeChild(script);
        };
    }, [symbol]);

    return (
        <div id="chartContainer" className="my-4 md:my-8 w-full md:h-full h-96" />
    );
};

export default StockChart;
