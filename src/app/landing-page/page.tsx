"use client";

import { FC, useEffect, useState } from "react";
import BuenavistaLandingPage from "./buenavista/page";
import GuinayanganLandingPage from "./guinayangan/page";

const LandingPage: FC = () => {
  const [subdomain, setSubdomain] = useState<string>("");

  useEffect(() => {
    const url = new URL(window.location.href);
    const hostname = url.hostname;
    const subdomain = hostname.split(".")[0];

    setSubdomain(subdomain);
  }, []);

  if (!subdomain) {
    return <div>Loading...</div>;
  }

  switch (subdomain) {
    case "buenavista":
      return <BuenavistaLandingPage />;
    case "guinayangan":
      return <GuinayanganLandingPage />;
    default:
      break;
  }

  return (
    <>
      {subdomain === "pocketlabs" && (
        <div className="flex items-center justify-center h-screen mx-16">
          Admin Landing Page
        </div>
      )}
    </>
  );
};

export default LandingPage;
