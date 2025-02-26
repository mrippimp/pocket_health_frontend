"use client";

import { FC, lazy, Suspense, useRef } from "react";
import NavBar from "@/app/components/NavBar";
import { useAuth } from "@clerk/nextjs";

const Divider = lazy(() => import("./components/Divider"));
const FAQ = lazy(() => import("./components/FAQ"));
const FeaturedContent = lazy(() => import("./components/FeaturedContent"));
const FeaturedVideo = lazy(() => import("./components/FeaturedVideo"));
const Footer = lazy(() => import("./components/Footer"));
const Header = lazy(() => import("./components/Header"));
const MessageCorner = lazy(() => import("./components/MessageCorner"));
const QuickLinks = lazy(() => import("./components/QuickLinks"));

const BuenavistaLandingPage: FC = () => {
  const messageCornerRef = useRef<HTMLDivElement>(null);
  const featuredVideoRef = useRef<HTMLDivElement>(null);
  const featuredContentRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const quickLinksRef = useRef<HTMLDivElement>(null);

  const suspenseFallback = <div>Loading...</div>;

  const { isSignedIn } = useAuth();
  console.log("isSignedIn:", isSignedIn);

  return (
    <div className="flex flex-col h-full">
      <Suspense fallback={suspenseFallback}>
        <NavBar menu={true} />
        <Header />
        <div ref={messageCornerRef} id="message-corner">
          <MessageCorner />
        </div>
        <div ref={featuredVideoRef} id="featured-video">
          <Divider
            label="Featured video"
            className="h-20 text-xl font-semibold text-white bg-sky-800"
          />
          <FeaturedVideo />
        </div>
        <div ref={featuredContentRef} id="featured-content">
          <FeaturedContent />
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
  );
};

export default BuenavistaLandingPage;
