"use client";

import { FC } from "react";
import Image from "next/image";
import { Link } from "@heroui/react";

const MessageCorner: FC = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full mt-20 bg-gray-50">
      <div className="flex flex-col items-center justify-center lg:w-6/12 py-16 px-5">
        <p className="mb-10 text-2xl">Community Health News</p>
        <div>
          <Image
            alt="community health news"
            src="/img/news/doh.png"
            width={600}
            height={700}
            style={{
              width: "auto",
              height: "auto",
            }}
          />
        </div>
        <p className="mt-5">Dengue Cases Rising</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link
            href="https://www.bworldonline.com/opinion/2024/06/24/603516/dengue-awareness-month/"
            target="_blank"
            underline="always"
          >
            Learn more
          </Link>
        </span>
      </div>
      <div className="flex flex-col items-center justify-center lg:w-6/12 py-16 px-5">
        <p className="mb-10 text-2xl">Message Corner</p>
        <div>
          <Image
            alt="community health news"
            src="/img/mayors/mayor_rey.png"
            width={400}
            height={400}
            style={{
              width: "auto",
              height: "auto",
            }}
          />
        </div>
        <p className="mt-5">Dengue Cases Rising</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link
            href="https://www.facebook.com/p/Kuya-Rey-Rosilla-Jr-61552029764090/"
            target="_blank"
            underline="always"
          >
            Learn more
          </Link>
        </span>
      </div>
    </div>
  );
};

export default MessageCorner;
