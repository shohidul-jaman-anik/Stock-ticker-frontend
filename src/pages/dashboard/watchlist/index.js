import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import React, { useState } from 'react';
import DashboardHomePage from '../dashboardHomePage';
import FolderButton from './folderButton';
import FolderList from './folderList';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const Watchlist = () => {
    const [folders, setFolders] = useState([]);
    const [folderName, setFolderName] = useState('');
    const [folderImage, setFolderImage] = useState('');

    const handleAddFolder = () => {
        const newFolder = { _id: 1, name: folderName, image: folderImage };
        setFolders([...folders, newFolder]);
        setFolderName('');
        setFolderImage('');
    };

    return (
        <div>
            <DashboardHomePage />
            {/* <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl mt-8">Folders</h1> */}
            <FolderButton 
            handleCreateFolder={handleAddFolder}
            folderName={folderName}
            setFolderName={setFolderName}
            folderImage={folderImage}
            setFolderImage={setFolderImage}
            />
            <div className='md:mt-3 mb-8'>
                <div className="flex items-center gap-3 md:gap-x-5 md:gap-y-7 gap-y-3 flex-wrap">
                    {folders.map((folder, index) => (
                        <FolderList key={index} folder={folder} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Watchlist;

Watchlist.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    )
}