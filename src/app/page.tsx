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
      <NavBar menu={false} />
      <SignedIn>
        <Dashboard user={serializedUser} />
      </SignedIn>
      <SignedOut>
        <LandingPage />
      </SignedOut>
    </>
  );
};

export default HomePage;
