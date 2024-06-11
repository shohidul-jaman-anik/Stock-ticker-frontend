import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

const ErrorPage = () => {
    const router = useRouter();

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.push('/');
        }, 3000);

        return () => clearTimeout(timeout);
    }, [router]);

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <Image
                src="https://colibriwp.com/blog/wp-content/uploads/2019/07/2488756.jpg"
                width={400}
                height={300}
                objectFit="cover"
                alt="404"
            />
        </div>
    );
};

export default ErrorPage;
