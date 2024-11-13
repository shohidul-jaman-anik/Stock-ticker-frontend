import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const CryptoChart = ({ symbol }) => {
    const chartRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;

        const loadChart = () => {
            if (window.TradingView && chartRef.current) {
                // Clear the existing chart container to prevent multiple charts from stacking
                chartRef.current.innerHTML = '';

                new window.TradingView.widget({
                    container_id: 'chartContainer',
                    width: "100%",
                    height: chartRef.current?.offsetHeight || 450,
                    symbol: symbol,
                    interval: 'D',
                    timezone: 'Etc/UTC',
                    theme: theme === 'dark' ? 'dark' : 'light', // Dynamic theme
                    style: '1',
                    locale: 'en',
                    toolbar_bg: theme === 'dark' ? '#1e1e1e' : '#f1f3f6', // Dynamic toolbar background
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

        // If TradingView is not loaded yet, append the script and initialize the chart
        if (!window.TradingView) {
            script.onload = loadChart;
            document.body.appendChild(script);
        } else {
            loadChart();
        }

        // Cleanup the chart container and remove the script when the component unmounts or theme changes
        return () => {
            if (chartRef.current) {
                chartRef.current.innerHTML = ''; // Clear the chart
            }

            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, [symbol, theme]); // Re-run useEffect when either the symbol or theme changes

    return (
        <div
            id="chartContainer"
            ref={chartRef}
            style={{ width: '100%', height: '450px' }}
        />
    );
};

export default CryptoChart;
