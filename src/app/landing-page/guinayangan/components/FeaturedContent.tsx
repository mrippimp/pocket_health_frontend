"use client";

import Image from "next/image";
import { Link } from "@heroui/react";
import { FC } from "react";

const FeaturedContent: FC = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full">
      <div className="flex flex-col items-center justify-center lg:w-6/12 px-5 py-16">
        <p className="mb-10 text-2xl">Health Tips</p>
        <div>
          <Image
            alt="health tips"
            src="/img/health_tips/health_tips.png"
            width={500}
            height={500}
          />
        </div>
        <p className="mt-5">Our Concern is your wellbeing</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link
            href="https://www.vantagefit.io/blog/benefits-of-employee-wellness-programs/"
            target="_blank"
            underline="always"
          >
            Learn more
          </Link>
        </span>
      </div>
      <div className="flex flex-col items-center justify-center lg:w-6/12 px-5  py-16">
        <p className="mb-10 text-2xl">Featured Content</p>
        <div>
          <Image
            alt="featured content"
            src="/img/featured_content/featured_content.png"
            width={500}
            height={500}
          />
        </div>
        <p className="mt-5">PBBM Announcement</p>
        <span className="mt-5 text-sm text-blue-700 underline">
          <Link
            href="https://www.dbm.gov.ph/wp-content/uploads/Issuances/2024/Budget-Circular/BUDGET-CIRCULAR-NO-2024-6.pdf"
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

export default FeaturedContent;
