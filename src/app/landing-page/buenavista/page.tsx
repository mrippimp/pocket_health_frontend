import { FC, lazy, Suspense } from "react";

const Divider = lazy(() => import("./components/Divider"));
const FAQ = lazy(() => import("./components/FAQ"));
const FeaturedContent = lazy(() => import("./components/FeaturedContent"));
const FeaturedVideo = lazy(() => import("./components/FeaturedVideo"));
const Footer = lazy(() => import("./components/Footer"));
const Header = lazy(() => import("./components/Header"));
const MessageCorner = lazy(() => import("./components/MessageCorner"));
const QuickLinks = lazy(() => import("./components/QuickLinks"));

const BuenavistaLandingPage: FC = () => {
  const suspenseFallback = <div>Loading...</div>;

  return (
    <div className="flex flex-col h-full">
      <Suspense fallback={suspenseFallback}>
        <Header />
        <MessageCorner />
        <Divider
          label="Featured video"
          className="h-20 text-xl font-semibold text-white bg-sky-800"
        />
        <FeaturedVideo />
        <FeaturedContent />
        <FAQ />
        <QuickLinks />
        <Footer />
      </Suspense>
    </div>
  );
};

export default BuenavistaLandingPage;
