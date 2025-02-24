import Divider from "./components/Divider";
import Header from "./components/Header";
import MessageCorner from "./components/MessageCorner";

const BuenavistaLandingPage = () => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <MessageCorner />
      <Divider label="Featured video" className="bg-blue-900" />
    </div>
  );
};

export default BuenavistaLandingPage;
