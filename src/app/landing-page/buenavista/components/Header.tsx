import Image from "next/image";

const Header = () => {
  return (
    <div className="relative w-full h-80">
      <div className="bg-[url(/bg/header_bg.jpg)] bg-cover bg-center opacity-40 absolute inset-0"></div>
      <div className="relative z-10 flex items-center justify-center h-full gap-80">
        <Image
          alt="bagong pilipinas"
          src="/logo/bagong_pilipinas_logo.png"
          width={200}
          height={200}
          className="opacity-100"
        />
        <div className="flex items-center justify-center gap-10">
          <p className="font-semibold text-7xl text-slate-600">Health</p>
          <p className="font-bold text-rose-500 text-7xl">+</p>
        </div>
        <Image
          alt="bagong pilipinas"
          src="/logo/buenavista_logo.png"
          width={200}
          height={200}
          className="opacity-100"
        />
      </div>
    </div>
  );
};

export default Header;
