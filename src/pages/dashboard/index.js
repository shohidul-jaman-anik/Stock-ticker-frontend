// import DashboardHomePage from './dashboardHomePage';
import TradingViewHomeWidget from './dashboardHomePage/tradingViewHomeWidget.js';
import TradingViewAchieveWidget from './dashboardHomePage/tradingViewAchieveWidget.js';
import TradingViewTicker from './dashboardHomePage/tradingViewTicker.js';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashBoardChart from './dashboardHomePage/dashBoardChart';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Dashboard = () => {
  return (
    <div className='flex mt-3 flex-col w-full lg:gap-[1.37rem] gap-[0.68rem]'>
      {/* <DashboardHomePage /> */}
      <TradingViewTicker />
      <div className="flex flex-col md:flex-row items-start justify-between my-4 lg:gap-10 gap-7">
          <TradingViewHomeWidget />
          <TradingViewAchieveWidget />
      </div>
      {/* <DashBoardChart /> */}
    </div>
  );
};

export default Dashboard;

Dashboard.getLayout = function getLayout(page) {
  return (
    <SideNavbar trendingTickers={<TrendingTickers />}>
      {page}
    </SideNavbar>
  )
}
