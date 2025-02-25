"use client";

import AdSpace from "./AdSpace";
import ClientOnlyReactPlayer from "./ClientOnlyReactPlayer";

const FeaturedVideo = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50">
      <ClientOnlyReactPlayer url="https://www.youtube.com/watch?v=rU96_3h0CuI" />
      <AdSpace />
    </div>
  );
};

export default FeaturedVideo;
