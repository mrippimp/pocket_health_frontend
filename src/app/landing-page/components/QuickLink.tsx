"use client";

import ChevronRightIcon from "@/components/icons/ChevronRightIcon";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Link } from "@heroui/react";
import { FC } from "react";

interface QuickLinkProps {
  quickLinkDatas: { header: string; links: { link: string; href: string }[] }[];
}

const QuickLink: FC<QuickLinkProps> = ({ quickLinkDatas }) => {
  return (
    <>
      <SignedIn>
        {quickLinkDatas.map((quickLinkData, key) => (
          <div key={key} className="flex flex-col gap-3">
            {quickLinkData.header}
            <ul className="flex flex-col gap-2">
              {quickLinkData.links.map((link, key) => (
                <li key={key} className="flex items-center justify-start">
                  <Link
                    className="text-sm text-black"
                    href={link.href}
                    target="_blank"
                  >
                    <ChevronRightIcon className="w-4" />
                    {link.link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </SignedIn>
      <SignedOut>
        {quickLinkDatas.map((quickLinkData, key) => (
          <div key={key} className="flex flex-col gap-2">
            {quickLinkData.header}
            <ul className="flex flex-col gap-2 ml-1 font-medium">
              {quickLinkData.links.map((link, key) => (
                <li key={key} className="flex items-center justify-start gap-1">
                  <Link
                    className="text-sm text-white"
                    href={link.href}
                    target="_blank"
                  >
                    <ChevronRightIcon className="w-4" />
                    {link.link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </SignedOut>
    </>
  );
};

export default QuickLink;
