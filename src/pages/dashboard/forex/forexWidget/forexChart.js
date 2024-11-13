import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const ForexChart = ({ symbol }) => {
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

export default ForexChart;