"use client";

import { FC } from "react";
import AdSpace from "./AdSpace";
import ClientOnlyReactPlayer from "./ClientOnlyReactPlayer";
import { FeaturedVideoData } from "../data/FeaturedVideo";

interface FeaturedVideoProps {
  subdomain: keyof typeof FeaturedVideoData | string;
}

const FeaturedVideo: FC<FeaturedVideoProps> = ({ subdomain }) => {
  const data = FeaturedVideoData[subdomain as keyof typeof FeaturedVideoData];

  return (
    <div className="bg-gray-50 lg:flex lg:flex-col items-center justify-center">
      <div className="lg:p-10 lg:w-3/5 mt-5 mx-2">
        <ClientOnlyReactPlayer url={data.youtubeLink} />
      </div>
      <AdSpace />
    </div>
  );
};

export default FeaturedVideo;
