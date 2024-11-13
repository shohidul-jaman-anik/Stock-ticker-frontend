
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
            // const fakeData = [
            //     {
            //         _id: 1,
            //         category: 'Business',
            //         image: image1,
            //         title: 'Become an acme creator',
            //         content: 'Each offer a wide range of products and services, but there are some differences that could impact your experience.',
            //         createdAt: currentDate,
            //         resource: 'Bloomberg'
            //     },
            //     {
            //         _id: 2,
            //         category: 'Business',
            //         image: image2,
            //         title: 'Become an acme creator',
            //         content: 'Each offer a wide range of products and services, but there are some differences that could impact your experience.',
            //         createdAt: currentDate,
            //         resource: 'Bloomberg'
            //     },
            //     {
            //         _id: 3,
            //         category: 'Business',
            //         image: image3,
            //         title: 'Become an acme creator',
            //         content: 'Each offer a wide range of products and services, but there are some differences that could impact your experience.',
            //         createdAt: currentDate,
            //         resource: 'Bloomberg'
            //     },
            //     {
            //         _id: 4,
            //         category: 'Business',
            //         image: image4,
            //         title: 'Become an acme creator',
            //         content: 'Each offer a wide range of products and services, but there are some differences that could impact your experience.',
            //         createdAt: currentDate,
            //         resource: 'Bloomberg'
            //     },
            //     {
            //         _id: 5,
            //         category: 'Business',
            //         image: image5,
            //         title: 'Become an acme creator',
            //         content: 'Each offer a wide range of products and services, but there are some differences that could impact your experience.',
            //         createdAt: currentDate,
            //         resource: 'Bloomberg'
            //     }
            // ];

            const fakeData = [
                {
                  _id: 1,
                  category: 'Business',
                  image: image1,
                  title: "Bill Gates Saved 'Rival' Apple From Bankruptcy By Investing $150 Million – Steve Jobs Thanked Him Publicly",
                  content: 'Each offer a wide range of products and services, but there are some key differences that could impact your overall experience greatly.',
                  createdAt: currentDate,
                  resource: 'Bloomberg'
                },
                {
                  _id: 2,
                  category: 'Business',
                  image: image2,
                  title: "Bill Gates Saved 'Rival' Apple From Bankruptcy By Investing $150 Million – Steve Jobs Thanked Him Publicly",
                  content: 'Each offer a wide range of products and services, but there are some key differences that could impact your overall experience greatly.',
                  createdAt: currentDate,
                  resource: 'Bloomberg'
                },
                {
                  _id: 3,
                  category: 'Business',
                  image: image3,
                  title: "Bill Gates Saved 'Rival' Apple From Bankruptcy By Investing $150 Million – Steve Jobs Thanked Him Publicly",
                  content: 'Each offer a wide range of products and services, but there are some key differences that could impact your overall experience greatly.',
                  createdAt: currentDate,
                  resource: 'Bloomberg'
                },
                {
                  _id: 4,
                  category: 'Business',
                  image: image4,
                  title: "Bill Gates Saved 'Rival' Apple From Bankruptcy By Investing $150 Million – Steve Jobs Thanked Him Publicly",
                  content: 'Each offer a wide range of products and services, but there are some key differences that could impact your overall experience greatly.',
                  createdAt: currentDate,
                  resource: 'Bloomberg'
                },
                {
                  _id: 5,
                  category: 'Business',
                  image: image5,
                  title: "Bill Gates Saved 'Rival' Apple From Bankruptcy By Investing $150 Million – Steve Jobs Thanked Him Publicly",
                  content: 'Each offer a wide range of products and services, but there are some key differences that could impact your overall experience greatly.',
                  createdAt: currentDate,
                  resource: 'Bloomberg'
                }
              ];              

            return fakeData;
        };

        setNews(generateFakeData());
    }, []);

    const goNewsDetailsPage = ()=> {
        window.open('https://www.tradingview.com/symbols/XAUUSD/news/#xauusd-gold-jumps-15-after-inflation-comes-in-slightly-hotter-than-expected-2024-10-11', '_blank');
    }

    return (
        <section>
            <div className="mx-auto">
                <div className='grid md:gap-8 lg:gap-5 gap-3 grid-cols-1 lg:grid-cols-2'>
                    {news.map(post => (
                        <div onClick={goNewsDetailsPage} key={post?._id} className="lg:flex lg:items-center dark:bg-custom-black bg-[#F0F2F5] lg:p-0 p-5 rounded-2xl shadow-xl hover:cursor-pointer">
                            <div className="w-full lg:w-auto rounded-lg overflow-hidden">
                                <Image
                                    src={post?.image}
                                    alt="news img"
                                    className="lg:w-[230px] lg:h-[125px] w-full h-auto object-cover"
                                />
                            </div>

                            <div className="mt-6 lg:w-1/2 lg:mt-0 lg:mx-6 ">
                                {/* <div className='flex items-center gap-4'>
                                    <p className="text-xs font-bold text-[#188FFF]">{post?.category}</p>
                                    <p className="text-xs text-custom-text-white ">{post?.resource}</p>
                                    <p className="text-xs text-custom-text-white ">{post?.createdAt}</p>
                                </div> */}

                                <a href="#" className="block text-[15px] font-bold text-custom-gray capitalize hover:underline dark:text-custom-text-white xl:text-[16px] leading-7">
                                    {post?.title}
                                </a>

                                {/* <div className='inline-block mt-[6px] lg:mt-[2px] xl:mt-[5px]'>
                                    <p className="text-sm text-gray-300 dark:text-gray-300 md:text-sm inline">
                                    {post?.content.length >108 ? `${post?.content.slice(0, 108)}...` : post?.content}
                                    </p>

                                    <a href="#" className="inline-block text-custom-gray font-semibold underline hover:text-blue-400 ml-2 text-xs md:text-sm">Read more</a>
                                </div> */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewsPost;
