import { FC } from "react";
import Image from "next/image";

import hiDocHubLogo from "../../../../public/logo/hi_doc_hub.png";

interface HeaderProps {
  subdomain: string;
}

const Header: FC<HeaderProps> = ({ subdomain }) => {
  return (
    <div className="relative w-full lg:h-80 h-[500px]">
      <div className="bg-[url(/bg/header_bg.jpg)] bg-cover bg-center opacity-40 absolute inset-0"></div>
      <div className="relative z-10 items-center grid grid-cols-2 lg:flex justify-center h-full lg:p-16 p-2">
        <div className="relative w-full h-full order-1">
          <Image
            alt="bagong pilipinas"
            src="/logo/bagong_pilipinas_logo.png"
            layout="fill"
            objectFit="contain"
            className="opacity-100 p-8 lg:p-0"
          />
        </div>
        <div className="relative w-full h-full order-3 lg:order-2 col-span-2">
          <Image
            alt="hi doc hub"
            src={hiDocHubLogo}
            layout="fill"
            objectFit="contain"
            className="opacity-100 p-10 lg:p-0"
          />
        </div>
        <div className="relative w-full h-full order-2 lg:order-3">
          <Image
            alt={subdomain}
            src={`/logo/${subdomain}_logo.png`}
            layout="fill"
            objectFit="contain"
            className="opacity-100 p-10 lg:p-0"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
