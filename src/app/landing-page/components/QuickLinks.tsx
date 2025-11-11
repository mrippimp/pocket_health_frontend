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

const pnpDatas = [
  {
    header: "Stay Connected",
    links: [
      {
        link: "https://pnp.gov.ph/",
        href: "https://pnp.gov.ph/",
      },
      { link: "https://pnpclearance.ph/", href: "https://pnpclearance.ph/" },
      {
        link: "https://feo.csg.pnp.gov.ph/",
        href: "https://feo.csg.pnp.gov.ph/",
      },
      { link: "https://napolcom.gov.ph/", href: "https://napolcom.gov.ph/" },
    ],
  },
  {
    header: "Health Institutions",
    links: [
      {
        link: "https://phc.gov.ph/",
        href: "https://phc.gov.ph/",
      },
      {
        link: "https://lcp.gov.ph/",
        href: "https://lcp.gov.ph/",
      },
      {
        link: "https://nkti.gov.ph/",
        href: "https://nkti.gov.ph/",
      },
    ],
  },
];

const nosuDatas = [
  {
    header: "Stay Connected",
    links: [
      {
        link: "Hospital Network",
        href: "https://icare.com.ph/accredited-hospitals-and-clinics/",
      },
      { link: "Department of Health", href: "https://doh.gov.ph/" },
      { link: "NORSU", href: "https://norsu.edu.ph/#" },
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

const guaguaDatas = [
  {
    header: "Stay Connected",
    links: [
      { link: "Department of Health", href: "https://doh.gov.ph/" },
      {
        link: "Municipality of Guagua Official",
        href: "https://www.guagua.gov.ph/",
      },
    ],
  },
  {
    header: "Health Institutions",
    links: [
      {
        link: "Diosdado Macapagal Memorial Hospital",
        href: "https://www.facebook.com/official.dpmmhguagua/",
      },
      {
        link: "Pampanga Medical Specialist Hospital",
        href: "https://pmsh.com.ph/",
      },
      {
        link: "Rosario Medical Center of Guagua",
        href: "https://www.facebook.com/RMCguagua/",
      },
      {
        link: "JP2 Heart and Vascular Diagnostics",
        href: "https://www.facebook.com/jp2hrvd/",
      },
      {
        link: "Floridablanca Doctors Hospital",
        href: "https://www.facebook.com/FDHIph/",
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

const antipoloDatas = [
  {
    header: "Stay Connected",
    links: [
      { link: "Department of Health", href: "https://doh.gov.ph/" },
      { link: "Antipolo City Official", href: "https://antipolo.ph/" },
    ],
  },
  {
    header: "Health Institutions",
    links: [
      {
        link: "Antipolo City Hospital System",
        href: "https://antipolo.ph/index.php/antipolo-city-hospital-system-annex-iv/",
      },
      {
        link: "Rizal Provincial Hospital System",
        href: "https://antipolo.ph/index.php/rizal-provincial-hospital-system-antipolo-annex-ii/",
      },
      {
        link: "TMC Clinic Antipolo",
        href: "https://www.themedicalcityclinic.com/antipolo-triangle-mall/",
      },
      {
        link: "Antipolo Doctors Hospital",
        href: "https://adh.com.ph/",
      },
      {
        link: "Metro Antipolo Hospital and Medical Center",
        href: "https://www.metroantipolo.com/",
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
