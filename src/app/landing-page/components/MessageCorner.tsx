"use client";

import { FC } from "react";
import Image from "next/image";
import { Link } from "@heroui/react";
import { MessageCornerData } from "../data/MessageCorner";

interface MessageCornerProps {
  subdomain: keyof typeof MessageCornerData | string;
}

const MessageCorner: FC<MessageCornerProps> = ({ subdomain }) => {
  const data = MessageCornerData[subdomain as keyof typeof MessageCornerData];

  return (
    <div className="flex flex-col lg:flex-row w-full mt-20 bg-gray-50">
      {/* 1st Section */}
      <div className="flex flex-col items-center justify-center lg:w-6/12 py-16 px-5">
        <p className="mb-10 text-2xl">{data.title1}</p>
        <div>
          <Image alt={data.alt1} src={data.image1} width={300} height={300} />
        </div>
        <p className="mt-5">{data.label1}</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link href={data.link1} target="_blank" underline="always">
            Learn more
          </Link>
        </span>
      </div>
      {/* 2nd Section */}
      <div className="flex flex-col items-center justify-center lg:w-6/12 py-16 px-5">
        <p className="mb-10 text-2xl">{data.title2}</p>
        <div>
          <Image alt={data.alt2} src={data.image2} width={300} height={300} />
        </div>
        <p className="mt-5">{data.label2}</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link href={data.link2} target="_blank" underline="always">
            Learn more
          </Link>
        </span>
      </div>
    </div>
  );
};

export default MessageCorner;
