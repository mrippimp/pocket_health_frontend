"use client";

import { FC } from "react";
import AdSpace from "./AdSpace";
import ClientOnlyReactPlayer from "./ClientOnlyReactPlayer";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/config/axiosConfig";
import { useAuth } from "@clerk/nextjs";
import Loading from "@/components/loadings/Loading";

interface FeaturedVideoProps {
  subdomain: string;
}

type FeaturedVideoType = {
  domain: Domain;
};

type Domain = {
  name: string;
};

const FeaturedVideo: FC<FeaturedVideoProps> = ({ subdomain }) => {
  const { getToken } = useAuth();

  const { data: featuredVideos, isLoading } = useQuery({
    queryKey: ["featuredVideos"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/featured-video", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.featuredVideos;
    },
  });

  const featuredVideo = featuredVideos?.find(
    (featuredVideo: FeaturedVideoType) =>
      featuredVideo.domain?.name === subdomain
  );

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="items-center justify-center bg-gray-50 lg:flex lg:flex-col">
      <div className="mx-2 mt-5 lg:p-10 lg:w-3/5">
        <ClientOnlyReactPlayer url={featuredVideo?.link} />
      </div>
      <AdSpace />
    </div>
  );
};

export default FeaturedVideo;
