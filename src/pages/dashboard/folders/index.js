import React, {useState} from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashboardHomePage from '../dashboardHomePage';
import TitleInput from '@/components/Inputs/TitleInput';
import FoldersItem from './foldersItem';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';
import FolderButtons from './folderButtons';
// import group1 from '../../../assets/dashboard/alerts/Group1.png';
// import group2 from '../../../assets/dashboard/alerts/Group2.png';
// import group3 from '../../../assets/dashboard/alerts/Group3.png';

const FoldersPage = () => {
    const foldersItems = [
        {
            _id: 0,
            title: "Create New Folder",
            subTitle: "Create a new folder to save your favorite ticker symbols.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 1,
            title: "Airlines",
            subTitle: "Track your favorite airline companies and stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 2,
            title: "Banks",
            subTitle: "Save bank stocks and financial institution data.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 3,
            title: "Technology",
            subTitle: "Store tech companies and innovation-focused stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 4,
            title: "Energy",
            subTitle: "Keep track of energy sector stocks and trends.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        // {
        //     _id: 5,
        //     title: "Healthcare",
        //     subTitle: "Monitor healthcare companies and pharmaceutical stocks.",
        //     images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        // },
        {
            _id: 6,
            title: "Retail",
            subTitle: "Manage your portfolio of retail and e-commerce stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 7,
            title: "Real Estate",
            subTitle: "Track real estate investments and REIT stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 8,
            title: "Automotive",
            subTitle: "Follow automotive and electric vehicle stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 9,
            title: "Telecommunications",
            subTitle: "Keep an eye on internet service providers.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 10,
            title: "Pharmaceuticals",
            subTitle: "Watch for pharmaceutical and biotech innovations.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 11,
            title: "Utilities",
            subTitle: "Monitor utility companies and infrastructure stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        },
        {
            _id: 12,
            title: "Food & Beverage",
            subTitle: "Follow food industry and beverage company stocks.",
            images: ["https://i.ibb.co/W52GQGQ/Group1.png", "https://i.ibb.co/RcsqFdg/group2.png", "https://i.ibb.co/nrL1tDr/group3.png"]
        }
    ];

    const [folders, setFolders] = useState([]);
    const [folderName, setFolderName] = useState('');
    const [folderDescription, setFolderDescription] = useState('');

    const handleAddFolder = () => {
        const newFolder = { _id: 1, name: folderName, image: folderDescription };
        setFolders([...folders, newFolder]);
        setFolderName('');
        setFolderDescription('');
    };
    
    return (
        <div>
            {/* <DashboardHomePage /> */}
            {/* <TitleInput title="Agents" /> */}
            <div className="h-full mt-3">
            {/* <FolderButtons 
            handleCreateFolder={handleAddFolder}
            folderName={folderName}
            setFolderName={setFolderName}
            folderImage={folderImage}
            setFolderImage={setFolderImage}
            /> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 gap-1 w-full">
                    {foldersItems.map((folder) => (
                        <FoldersItem key={folder?._id} 
                        data={folder}
                        handleCreateFolder={handleAddFolder}
                        folderName={folderName}
                        setFolderName={setFolderName}
                        folderDescription={folderDescription}
                        setFolderDescription={setFolderDescription}
                    />))}
                </div>
            </div>
        </div>
    );
};

export default FoldersPage;

FoldersPage.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};