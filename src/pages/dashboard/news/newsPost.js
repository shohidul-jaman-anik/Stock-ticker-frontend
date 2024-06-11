import { useEffect, useState } from 'react';
import Image from "next/image";
import image1 from '../../../assets/dashboard/news/1.png';
import image2 from '../../../assets/dashboard/news/2.png';
import image3 from '../../../assets/dashboard/news/3.png';
import image4 from '../../../assets/dashboard/news/4.png';
import image5 from '../../../assets/dashboard/news/5.png';

const NewsPost = () => {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const generateFakeData = () => {
            const currentDate = "31 minutes ago";
            const fakeData = [
                {
                    _id: 1,
                    category: 'Business',
                    image: image1,
                    title: 'Vanguard vs. Fidelity vs. Schwab',
                    content: 'Each offers a wide range of products and services, but there are some differences that could impact your experience.',
                    createdAt: currentDate,
                    resource: 'Bloomberg'
                },
                {
                    _id: 2,
                    category: 'Business',
                    image: image2,
                    title: 'Vanguard vs. Fidelity vs. Schwab',
                    content: 'Each offers a wide range of products and services, but there are some differences that could impact your experience.',
                    createdAt: currentDate,
                    resource: 'Bloomberg'
                },
                {
                    _id: 3,
                    category: 'Business',
                    image: image3,
                    title: 'Vanguard vs. Fidelity vs. Schwab',
                    content: 'Each offers a wide range of products and services, but there are some differences that could impact your experience.',
                    createdAt: currentDate,
                    resource: 'Bloomberg'
                },
                {
                    _id: 4,
                    category: 'Business',
                    image: image4,
                    title: 'Vanguard vs. Fidelity vs. Schwab',
                    content: 'Each offers a wide range of products and services, but there are some differences that could impact your experience.',
                    createdAt: currentDate,
                    resource: 'Bloomberg'
                },
                {
                    _id: 5,
                    category: 'Business',
                    image: image5,
                    title: 'Vanguard vs. Fidelity vs. Schwab',
                    content: 'Each offers a wide range of products and services, but there are some differences that could impact your experience.',
                    createdAt: currentDate,
                    resource: 'Bloomberg'
                }
            ];

            return fakeData;
        };

        setNews(generateFakeData());
    }, []);

    return (
        <section>
            <div className="mx-auto my-8">
                <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl mb-8">Stocks Market News</h1>

                <div className='grid md:gap-8 gap-5 sm:grid-cols-2 lg:grid-cols-1'>
                    {news.map(post => (
                        <div key={post?._id} className="lg:flex lg:items-center lg:bg-transparent bg-custom-black lg:p-0 p-5 rounded-lg">
                            <div className="w-full lg:w-auto rounded-lg overflow-hidden">
                                <Image
                                    src={post?.image}
                                    // width={220}
                                    // height={123}
                                    // layout="responsive"
                                    alt="news img"
                                    className="lg:w-[230px] lg:h-[133px] w-full h-auto object-cover"
                                />
                            </div>

                            <div className="mt-6 lg:w-1/2 lg:mt-0 lg:mx-6 ">
                                <div className='flex items-center gap-4'>
                                    <p className="text-xs font-bold text-[#188FFF]">{post?.category}</p>
                                    <p className="text-xs text-custom-text-white ">{post?.resource}</p>
                                    <p className="text-xs text-custom-text-white ">{post?.createdAt}</p>
                                </div>

                                <a href="#" className="block xl:mt-2 mt-1 text-[16px] font-bold text-custom-text-white capitalize hover:underline dark:text-custom-text-white xl:text-[18px]">
                                    {post?.title}
                                </a>

                                <div className='inline-block mt-[6px] lg:mt-[2px] xl:mt-[5px]'>
                                    <p className="text-sm text-custom-text-white dark:text-gray-300 md:text-sm inline">
                                        {post?.content}
                                    </p>

                                    <a href="#" className="inline-block text-custom-gray font-semibold underline hover:text-blue-400 ml-2 text-xs md:text-sm">Read more</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewsPost;
