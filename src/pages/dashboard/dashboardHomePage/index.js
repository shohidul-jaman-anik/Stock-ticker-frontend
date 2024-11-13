import Image from "next/image";
import indicator from '../../../assets/dashboard/icon/mask.svg';
// import SideNavbar from "@/components/Layout/DashboardLayout/SideNavbar";

const DashboardHomePage = () => {

    const dashboardData = [
        {
            "title": "S&P 500",
            "value": "4,431.75",
            "indicator": "+14.25 (+0.32%)"
        },
        {
            "title": "Dow Jones",
            "value": "34,202.00",
            "indicator": "+101.00 (+0.32%)"
        },
        {
            "title": "Nasdaq",
            "value": "15,195.25",
            "indicator": "+65.25 (+0.43%)"
        },
        {
            "title": "Russell 2000",
            "value": "18,195.55",
            "indicator": "+95.95 (+0.83%)"
        },
    ];

    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 w-full">
                {dashboardData.map((card, index) => (
                    <div key={index} className="bg-custom-black p-[1rem] rounded-md shadow flex flex-col xl:gap-[1rem] gap-[0.68rem]">
                        <h6 className="font-semibold text-custom-gray text-base">{card.title}</h6>
                        <div>
                            <h3 className="font-bold text-custom-text-white text-base">{card.value}</h3>
                            <div className="flex justify-start gap-[0.25] items-center">
                                <p className="text-custom-green mt-[0.375rem] mr-1 xl:text-sm text-xs">{card.indicator}</p>
                                <Image
                                    src={indicator}
                                    width={15}
                                    height={15}
                                    layout="fixed"
                                    alt="indicator"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardHomePage;

// DashboardHomePage.getLayout = function getLayout(page) {
//     return (
//         <SideNavbar>
//             {page}
//         </SideNavbar>
//     )
// }
