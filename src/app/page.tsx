import { currentUser } from "@clerk/nextjs/server";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Dashboard from "./dashboard/page";
import LandingPage from "./landing-page/page";

const HomePage = async () => {
  const user = await currentUser();

  const serializedUser = JSON.parse(JSON.stringify(user));

  return (
    <>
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
