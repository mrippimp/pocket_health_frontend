import { currentUser } from "@clerk/nextjs/server";

const HomePage = async () => {
  const user = await currentUser();
  const userEmailAddress = user?.emailAddresses[0]?.emailAddress;

  return (
    <div className="flex justify-center h-screen mx-16">
      Welcome {user?.firstName} {user?.lastName}
    </div>
  );
};

export default HomePage;
