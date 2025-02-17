import { currentUser } from "@clerk/nextjs/server";
import { useQuery } from "@tanstack/react-query";

const HomePage = () => {
  const { data: user, isLoading } = useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const res = await currentUser();

      return res;
    },
  });
  console.log(user);
  // const userEmailAddress = user?.emailAddresses[0]?.emailAddress;

  return (
    <div className="flex justify-center h-screen mx-16">
      Welcome {user?.firstName} {user?.lastName}
    </div>
  );
};

export default HomePage;
