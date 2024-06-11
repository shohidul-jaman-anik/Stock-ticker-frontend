import DashboardHomePage from './dashboardHomePage';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashBoardChart from './dashboardHomePage/dashBoardChart';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Dashboard = () => {
  return (
    <div className='flex flex-col w-full lg:gap-[1.37rem] gap-[0.68rem]'>
      <DashboardHomePage />
      <DashBoardChart />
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