// import home from '../../../assets/dashboard/icon/home.svg';
import dashboard from '../../../assets/dashboard/icon/dashboard.svg';
import chatbot from '../../../assets/dashboard/icon/advisor.svg';
import trade from '../../../assets/dashboard/icon/trade.svg';
import folders from '../../../assets/dashboard/icon/folder.svg';
import history from '../../../assets/dashboard/icon/history.svg';
import stocks from '../../../assets/dashboard/icon/stocks.svg';
import options from '../../../assets/dashboard/icon/options.svg';
import forex from '../../../assets/dashboard/icon/forex.svg';
// import news from '../../../assets/dashboard/icon/news.svg';
import news from '../../../assets/dashboard/icon/news.png';
import earnings from '../../../assets/dashboard/icon/earnings.svg';
import ipos from '../../../assets/dashboard/icon/ipos.svg';
import agents from '../../../assets/dashboard/icon/alert.svg';
import portfolio from '../../../assets/dashboard/icon/portfolio.svg';
import future from '../../../assets/dashboard/icon/future.svg';
import crypto from '../../../assets/dashboard/icon/crypto.svg';
import calendar from '../../../assets/dashboard/icon/calendar.png';
import sectors from '../../../assets/dashboard/icon/sectors.png';
import charts from '../../../assets/dashboard/icon/sectors.png';
import candles from '../../../assets/dashboard/icon/sectors.png';
import Image from "next/image";

const NavigationData = [
  {
    "label": "Home",
    "icon": dashboard,
    "link": "/dashboard"
  },
  {
    "label": "Chatbot",
    "icon": chatbot,
    "link": "/dashboard/chatbot"
  },
  {
    "label": "Agents",
    "icon": agents,
    "link": "/dashboard/agents"
  },
  {
    "label": "Charts",
    "icon": charts,
    "link": "/dashboard/charts"
  },
  {
    "label": "Candles",
    "icon": candles,
    "link": "/dashboard/candles"
  },
  // {
  //   "label": "Trade",
  //   "icon": trade,
  //   "link": "/dashboard/trade"
  // },
  {
    "label": "Sectors",
    "icon": sectors,
    "link": "/dashboard/sectors"
  },
  {
    "label": "Folders",
    "icon": folders,
    "link": "/dashboard/folders"
  },
  // {
  //   "label": "Watchlist",
  //   "icon": watchlist,
  //   "link": "/dashboard/watchlist"
  // },
  {
    "label": "Portfolio",
    "icon": portfolio,
    "link": "/dashboard/portfolio"
  },
  {
    "label": "History",
    "icon": history,
    "link": "/dashboard/history"
  },
  {
    "label": "Stocks",
    "icon": stocks,
    "link": "/dashboard/stocks"
  },
  {
    "label": "Crypto",
    "icon": crypto,
    "link": "/dashboard/crypto"
  },
  {
    "label": "Forex",
    "icon": forex,
    "link": "/dashboard/forex"
  },
  {
    "label": "Options",
    "icon": options,
    "link": "/dashboard/options"
  },
  {
    "label": "Futures",
    "icon": future,
    "link": "/dashboard/future"
  },
  {
    "label": "News",
    "icon": news,
    "link": "/dashboard/news"
  },
  // {
  //   "label": "Earnings",
  //   "icon": earnings,
  //   "link": "/dashboard/earnings"
  // },
  // {
  //   "label": "IPO",
  //   "icon": ipos,
  //   "link": "/dashboard/ipos"
  // },
  {
    "label": "Calendar",
    "icon": calendar,
    "link": "/dashboard/calendar"
  },
];

export default NavigationData;