import { currentUser } from "@clerk/nextjs/server";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Dashboard from "./dashboard/page";
import LandingPage from "./landing-page/page";
import NavBar from "@/app/components/layouts/NavBar";

const HomePage = async () => {
  const user = await currentUser();

  const serializedUser = JSON.parse(JSON.stringify(user));

  return (
    <>
      <SignedIn>
        <NavBar menu={false} />
        <Dashboard user={serializedUser} />
      </SignedIn>
      <SignedOut>
        <NavBar menu={true} />
        <LandingPage />
      </SignedOut>
    </>
  );
};

export default HomePage;
