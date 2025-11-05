"use client";

import { FC, useEffect, useState, lazy, Suspense, useRef } from "react";

// import BuenavistaLandingPage from "./buenavista/page";
// import GuinayanganLandingPage from "./guinayangan/page";
import Loading from "@/components/loadings/Loading";
import LGUList from "./components/LGUList";

const Divider = lazy(() => import("./components/Divider"));
const FAQ = lazy(() => import("./components/FAQ"));
const FeaturedContent = lazy(() => import("./components/FeaturedContent"));
const FeaturedVideo = lazy(() => import("./components/FeaturedVideo"));
const Footer = lazy(() => import("./components/Footer"));
const Header = lazy(() => import("./components/Header"));
const MessageCorner = lazy(() => import("./components/MessageCorner"));
const QuickLinks = lazy(() => import("./components/QuickLinks"));

const LandingPage: FC = () => {
  const messageCornerRef = useRef<HTMLDivElement>(null);
  const featuredVideoRef = useRef<HTMLDivElement>(null);
  const featuredContentRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const quickLinksRef = useRef<HTMLDivElement>(null);

  const [subdomain, setSubdomain] = useState<string>("");

  const suspenseFallback = (
    <div>
      <Loading />
    </div>
  );

  useEffect(() => {
    const url = new URL(window.location.href);
    const hostname = url.hostname;
    const subdomain = hostname.split(".")[0];

    setSubdomain(subdomain);
  }, []);

  if (!subdomain) {
    return <div>Loading...</div>;
  }

  // switch (subdomain) {
  //   case "buenavista":
  //     return <BuenavistaLandingPage />;
  //   case "guinayangan":
  //     return <GuinayanganLandingPage />;
  //   default:
  //     break;
  // }

  return (
    <>
      {subdomain === "pocketlabs" ||
      subdomain === "pockethealth" ||
      subdomain === "localhost" ? (
        <div className="flex items-center justify-center h-screen mx-16">
          {subdomain === "pockethealth" ? (
            <LGUList />
          ) : (
            "Munincipality of Quezon Province"
          )}
        </div>
      ) : (
        <div className="flex flex-col h-full">
          <Suspense fallback={suspenseFallback}>
            <Header subdomain={subdomain} />
            <div ref={messageCornerRef} id="message-corner">
              <MessageCorner subdomain={subdomain} />
            </div>
            <div ref={featuredVideoRef} id="featured-video">
              <Divider
                label="Featured video"
                className="h-20 text-xl font-semibold text-white bg-sky-800"
              />
              <FeaturedVideo subdomain={subdomain} />
            </div>
            <div ref={featuredContentRef} id="featured-content">
              <FeaturedContent subdomain={subdomain} />
            </div>
            <div ref={faqRef} id="faq">
              <FAQ />
            </div>
            <div ref={quickLinksRef} id="quick-links">
              <QuickLinks />
            </div>
            <Footer />
          </Suspense>
        </div>
      )}
    </>
  );
};

export default LandingPage;
