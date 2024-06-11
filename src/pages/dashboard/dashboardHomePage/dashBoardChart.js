import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { FaSearch } from "react-icons/fa";

const DashBoardChart = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const [data, setData] = useState([
        { name: 'Jan', uv: 4000, pv: 2400, amt: 2400, date: '2023-01-01' },
        { name: 'Feb', uv: 3000, pv: 1398, amt: 2210, date: '2023-02-01' },
        { name: 'Mar', uv: 2000, pv: 9800, amt: 2290, date: '2023-03-01' },
        { name: 'Apr', uv: 2780, pv: 3908, amt: 2000, date: '2023-04-01' },
        { name: 'May', uv: 1890, pv: 4800, amt: 2181, date: '2023-05-01' },
    ]);

    const handleSearchInputChange = () => {
        setIsExpanded(true);
    };

    const filterDataByMonth = (month) => {
        const filteredData = data.filter(entry => entry.name.toLowerCase().includes(month.toLowerCase()));
        setData(filteredData);
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-custom-purple p-3 rounded-2xl">
                    <p className='font-semibold text-custom-text-white text-sm'>Date: {label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} className='font-semibold text-custom-text-white md:text-xl text-'>
                            {entry.name}: {entry.value}
                        </p>
                    ))}
                </div>
            );
        }

        return null;
    };

    return (
        <div className="bg-custom-black text-custom-text-white p-[1.563rem] w-full min-h-[450px] flex-1">
            <div className="xl:flex justify-between items-center">
                <div className='flex flex-col gap-[0.25rem] md:text-left text-center'>
                    <h6 className="font-semibold text-custom-text-white md:text-xl text-lg">Quick Charts : SPY</h6>
                    <h6 className="text-custom-gray md:text-lg text-base mt-[0.25rem]">Daily price action for your favorited stock</h6>
                </div>
                <div className="flex flex-col space-y-2 mt-1">
                    <div className="relative">
                        <div className="pt-[0.125rem] relative mx-auto text-gray-600">
                            <input
                                value={searchInput}
                                onClick={handleSearchInputChange}
                                className={`${isExpanded ? "w-full" : "w-full xl:w-48"} border-2 border-custom-gray bg-custom-black h-10 px-3 pr-6 rounded-lg text-sm focus:outline-none`}
                                type="search"
                                name="search"
                                placeholder="Search"
                            />
                            <button type="submit" className="absolute right-0 top-0 mt-4 mr-2">
                                <FaSearch className='text-xl w-4 h-4 text-custom-text-white' />
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <select className="px-3 py-2 w-full xl:w-32 border border-custom-gray bg-custom-black rounded-md focus:border-[#13181D]"> {/* Make select full width */}
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className='mt-6'>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="1 1" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Line type="monotone"
                            dataKey="pv"
                            stroke="#528CFB"
                            activeDot={{ r: 8 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default DashBoardChart;

