import { FC } from "react";
import QuickLink from "./QuickLink";
import { SignedIn, SignedOut } from "@clerk/nextjs";

const quickLinkDatas = [
  {
    header: "Stay Connected",
    links: [
      {
        link: "Quezon Hospital Network",
        href: "https://quezon.gov.ph/contact-us-hospitals/",
      },
      { link: "Department of Health", href: "https://doh.gov.ph/" },
      { link: "Quezon Province Official", href: "https://quezon.gov.ph/" },
    ],
  },
  {
    header: "Health Institutions",
    links: [
      {
        link: "RHU",
        href: "https://www.facebook.com/p/Buenavista-Rural-Health-Unit-100069387272043/",
      },
      {
        link: "Private Hospital",
        href: "https://lucenammggeneralhospital.ph/",
      },
      {
        link: "Quezon Medical Center",
        href: "https://www.facebook.com/QuezonMedicalCenterOfficial/?profile_tab_item_selected=about&_rdr",
      },
    ],
  },
  {
    header: "Quick Links",
    links: [
      {
        link: "Philippine Red Cross",
        href: "https://redcross.com.ph/health-service/",
      },
      { link: "Philhealth", href: "https://www.philhealth.gov.ph/" },
      { link: "GSIS", href: "https://www.gsis.gov.ph/" },
    ],
  },
];

const QuickLinks: FC = () => {
  return (
    <>
      <SignedIn>
        <div className="flex flex-col text-sm text-black mt-20 gap-4">
          <QuickLink quickLinkDatas={quickLinkDatas} />
        </div>
      </SignedIn>
      <SignedOut>
        <div className="flex flex-col lg:flex-row lg:items-center justify-center text-sm font-bold text-white bg-sky-800 gap-10 lg:gap-40 py-10 pl-5">
          <QuickLink quickLinkDatas={quickLinkDatas} />
        </div>
      </SignedOut>
    </>
  );
};

export default QuickLinks;
