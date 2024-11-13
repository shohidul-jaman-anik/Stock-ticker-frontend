import React, { useState } from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import Earnings from '../earnings';
import Ipos from '../ipos';
import SelectCalenderPage from './select-calender';

const CalendarPage = () => {
  const [activeTab, setActiveTab] = useState('earnings');

  const tabs = [
    // {
    //   id: 'calendar',
    //   label: 'Calendar',
    //   content: <SelectCalenderPage />
    // },
    {
      id: 'earnings',
      label: 'Earnings',
      content: <Earnings />
    },
    {
      id: 'ipos',
      label: 'IPO',
      content: <Ipos />
    },
  ];

  return (
    <div className="flex flex-col mt-3">
      <div className="w-full">
        <div className="flex items-center justify-center max-w-fit rounded-xl py-0 px-[2px] mx-auto mb-8 bg-[#F3F4F5] outline-none">
          {tabs.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`cursor-pointer rounded-xl text-sm flex items-center  justify-center px-2 py-[10px] my-[2px] w-36 transition ease-in duration-700 font-medium
              ${activeTab === tab?.id ? 'bg-custom-black text-custom-text-white shadow-sm border-0' : 'text-custom-text-black'}`}
            >
              {tab?.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
        {/* bg-custom-black text-white */}
          <div className="p-4 rounded-md">
            {tabs.find(tab => tab?.id === activeTab)?.content}
          </div>
        </div>
      </div>
    </div>
  );
};

CalendarPage.getLayout = function getLayout(page) {
  return (
    <SideNavbar trendingTickers={<TrendingTickers />}>
      {page}
    </SideNavbar>
  );
};

export default CalendarPage;