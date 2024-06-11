import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import DashboardHomePage from '../dashboardHomePage';
import TitleInput from '@/components/Inputs/TitleInput';
import AlertsItem from './alertsItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
// import group1 from '../../../assets/dashboard/alerts/Group1.png';
// import group2 from '../../../assets/dashboard/alerts/Group2.png';
// import group3 from '../../../assets/dashboard/alerts/Group3.png';

const AlertsPage = () => {
    const alerts = [
        {
            _id: 1,
            content: "You appeared in 9 searches this week",
            created_At: "3 hours",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 2,
            content: "Audrey Alexander and 10 others viewed your profile",
            created_At: "9 hours",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 3,
            content: "Eduardo Russel and 4 others liked your post «1,000 connections! My network growth, so many»",
            created_At: "12 hours",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
            // images: [group1, group2, group3]
        },
    ];
    return (
        <div>
            <DashboardHomePage />
            <TitleInput title="Alerts" />
            <div className="min-h-screen">
                <div className="w-full">
                    {alerts.map((notification) => (
                        <AlertsItem key={notification?._id} data={notification} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AlertsPage;

AlertsPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};