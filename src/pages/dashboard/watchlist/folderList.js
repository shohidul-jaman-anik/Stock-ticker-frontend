import React from 'react';
import folder1 from '../../../assets/dashboard/folder-remove.png';
import Image from "next/image";
import Link from "next/link";

const FolderList = ({ folder }) => {
  // const {_id, name, image} = folder;
  const MAX_NAME_LENGTH = 8;

  return (
    <div>
      <Link href={`/dashboard/watchlist/${folder?._id}`}>
        <div className="flex flex-col gap-0 cursor-pointer">
          <div className="md:w-[131px] md:h-[82px] w-28 h-20 md:rounded-xl rounded-lg bg-custom-bg-white overflow-hidden mb-2">
            <Image
              src={folder?.image ? folder?.image : folder1}
              height={150}
              width={100}
              alt="news img"
              className="md:w-[131px] md:h-[82px] w-28 h-20 object-cover"
            />
          </div>
          {folder?.name?.length > 0 ? (<p className="text-sm font-semibold text-custom-text-white lg:text-xl ml-1 text-center uppercase">{folder?.name?.length > MAX_NAME_LENGTH ? `${folder?.name.slice(0, MAX_NAME_LENGTH)}...` : folder?.name}</p>) :
            <p className="text-sm font-semibold text-custom-text-white lg:text-xl ml-1 text-center uppercase">Folder</p>
          }
        </div>
      </Link>
    </div>
  );
};

export default FolderList;
