"use client";

import { FC } from "react";
import AdSpace from "./AdSpace";
import ClientOnlyReactPlayer from "./ClientOnlyReactPlayer";

const FeaturedVideo: FC = () => {
  return (
    <div className="bg-gray-50 lg:flex lg:flex-col items-center justify-center">
      <div className="lg:p-10 lg:w-3/5 mt-5 mx-2">
        <ClientOnlyReactPlayer url="https://www.youtube.com/watch?v=rU96_3h0CuI" />
      </div>
      <AdSpace />
    </div>
  );
};

export default FeaturedVideo;
