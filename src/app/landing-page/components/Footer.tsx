import Image from "next/image";
import { FC } from "react";

const Footer: FC = () => {
  return (
    <div className="flex flex-col py-5 pl-10 text-sm h-36">
      <span className="font-semibold">Powered by:</span>
      <Image
        alt="pocket logo"
        src={"/logo/pocketlogo.png"}
        width={100}
        height={100}
      />
    </div>
  );
};

export default Footer;
