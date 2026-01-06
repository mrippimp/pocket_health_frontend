import { FC } from "react";
import QuickLink from "./QuickLink";
import { SignedIn, SignedOut } from "@clerk/nextjs";

import {
  pnpDatas,
  nosuDatas,
  guaguaDatas,
  antipoloDatas,
  pasigDatas,
  malabonDatas,
  quickLinkDatas,
  dictDatas,
} from "../data/QuickLinks";

type quickLinkDatasType = {
  header: string;
  links: { link: string; href: string }[];
};

const QuickLinks: FC = () => {
  const url = new URL(window.location.href);
  const hostname = url.hostname;
  const subdomain = hostname.split(".")[0];

  let datas: quickLinkDatasType[] = [];

  switch (subdomain) {
    case "pnp":
      datas = pnpDatas;
      break;
    case "nosu":
      datas = nosuDatas;
      break;
    case "nosuffa":
      datas = nosuDatas;
      break;
    case "guagua":
      datas = guaguaDatas;
      break;
    case "antipolo":
      datas = antipoloDatas;
      break;
    case "pasig":
      datas = pasigDatas;
      break;
    case "malabon":
      datas = malabonDatas;
      break;
    case "dict":
      datas = dictDatas;
      break;
    default:
      datas = quickLinkDatas;
      break;
  }
  return (
    <>
      <SignedIn>
        <div className="flex flex-col text-sm text-black mt-20 gap-4">
          <QuickLink quickLinkDatas={quickLinkDatas} />
        </div>
      </SignedIn>
      <SignedOut>
        <div className="flex flex-col lg:flex-row lg:items-start justify-center text-sm font-bold text-white bg-sky-800 gap-10 lg:gap-40 py-10 pl-5">
          <QuickLink quickLinkDatas={datas} />
        </div>
      </SignedOut>
    </>
  );
};

export default QuickLinks;
