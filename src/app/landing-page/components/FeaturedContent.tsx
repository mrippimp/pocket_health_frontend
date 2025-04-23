"use client";

import Image from "next/image";
import { Link } from "@heroui/react";
import { FC } from "react";
import { FeaturedContentData } from "../data/FeaturedContent";

interface FeaturedContentProps {
  subdomain: keyof typeof FeaturedContentData | string;
}

const FeaturedContent: FC<FeaturedContentProps> = ({ subdomain }) => {
  const data =
    FeaturedContentData[subdomain as keyof typeof FeaturedContentData];
  console.log(data);
  return (
    <div className="flex flex-col lg:flex-row w-full">
      <div className="flex flex-col items-center justify-center lg:w-6/12 px-5 py-16">
        <p className="mb-10 text-2xl">{data.title1}</p>
        <div>
          <Image alt={data.alt1} src={data.image1} width={500} height={500} />
        </div>
        <p className="mt-5">{data.label1}</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link href={data.link1} target="_blank" underline="always">
            Learn more
          </Link>
        </span>
      </div>
      <div className="flex flex-col items-center justify-center lg:w-6/12 px-5  py-16">
        <p className="mb-10 text-2xl">{data.title2}</p>
        <div>
          <Image alt={data.alt2} src={data.image2} width={500} height={500} />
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

export default FeaturedContent;
