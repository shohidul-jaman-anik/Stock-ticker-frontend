import React from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import DashboardHomePage from '../dashboardHomePage';
import { RiArrowGoBackLine } from "react-icons/ri";
import Link from "next/link";

const FolderDetails = () => {
    return (
        <div>
            <DashboardHomePage />
            <div className='py-6'>
                <Link href="/dashboard/folders" className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase flex justify-center items-center gap-2 w-fit">
                    <RiArrowGoBackLine className="h-4 w-4 md:h-6 md:w-6 text-custom-text-white" />
                Back folder
            </Link>
            </div>
        </div>
    );
};

export default FolderDetails;

FolderDetails.getLayout = function getLayout(page) {
    return (
        <SideNavbar>
            {page}
        </SideNavbar>
    )
}