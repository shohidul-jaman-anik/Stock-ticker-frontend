import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React from 'react';
import DashboardHomePage from '../dashboardHomePage';
import TitleInput from '@/components/Inputs/TitleInput';
import AgentsItem from './agentsItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
// import group1 from '../../../assets/dashboard/alerts/Group1.png';
// import group2 from '../../../assets/dashboard/alerts/Group2.png';
// import group3 from '../../../assets/dashboard/alerts/Group3.png';

const AgentsPage = () => {
    const agents = [
        {
            _id: 1,
            name: "Michael Meram",
            description: "Michael Meram is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 2,
            name: "Shimul Hossain",
            description: "Shimul Hossain is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 3,
            name: "Anik Hasan",
            description: "Anik Hasan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 4,
            name: "Rakib Dewan",
            description: "Rakib Dewan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 5,
            name: "Michael Meram",
            description: "Michael Meram is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 6,
            name: "Shimul Hossain",
            description: "Shimul Hossain is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 7,
            name: "Anik Hasan",
            description: "Anik Hasan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 8,
            name: "Rakib Dewan",
            description: "Rakib Dewan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 9,
            name: "Michael Meram",
            description: "Michael Meram is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 10,
            name: "Shimul Hossain",
            description: "Shimul Hossain is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 11,
            name: "Anik Hasan",
            description: "Anik Hasan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 12,
            name: "Rakib Dewan",
            description: "Rakib Dewan is a famous inverstor in USA.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
    ];
    return (
        <div>
            {/* <DashboardHomePage /> */}
            {/* <TitleInput title="Agents" /> */}
            <div className="h-full mt-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 gap-1 w-full">
                    {agents.map((agent) => (
                        <AgentsItem key={agent?._id} data={agent} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AgentsPage;

AgentsPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};