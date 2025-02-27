import { currentUser } from "@clerk/nextjs/server";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Dashboard from "./dashboard/page";
import LandingPage from "./landing-page/page";
import NavBar from "@/app/components/NavBar";

const HomePage = async () => {
  const user = await currentUser();

  const serializedUser = JSON.parse(JSON.stringify(user));

  return (
    <>
      <SignedIn>
        <NavBar menu={false} />
        <div className="main-content">
          <Dashboard user={serializedUser} />
        </div>
      </SignedIn>
      <SignedOut>
        <NavBar menu={true} />
        <div className="main-content">
          <LandingPage />
        </div>
      </SignedOut>
    </>
  );
};

export default HomePage;
