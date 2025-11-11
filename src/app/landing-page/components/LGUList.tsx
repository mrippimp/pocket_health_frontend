import Image from "next/image";
import Link from "next/link";

const LGUList = () => {
  return (
    <div className="grid grid-cols-3 gap-20">
      <div className="flex justify-center items-center">
        <Link href={"https://buenavista.pocketlabs.ph/"}>
          <Image
            alt="buenavista logo"
            src={"/logo/buenavista_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://guinayangan.pocketlabs.ph/"}>
          <Image
            alt="guinayangan logo"
            src={"/logo/guinayangan_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://dpwhcoop.pocketlabs.ph/"}>
          <Image
            alt="dpwhcoop logo"
            src={"/logo/dpwhcoop_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://pnp.pocketlabs.ph/"}>
          <Image
            alt="pnp logo"
            src={"/logo/pnp_logo.png"}
            width={80}
            height={80}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://nosu.pocketlabs.ph/"}>
          <Image
            alt="nosu logo"
            src={"/logo/nosu_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://nosuffa.pocketlabs.ph/"}>
          <Image
            alt="nosuffa logo"
            src={"/logo/nosuffa_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://guagua.pocketlabs.ph/"}>
          <Image
            alt="guagua logo"
            src={"/logo/guagua_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link href={"https://antipolo.pocketlabs.ph/"}>
          <Image
            alt="antipolo logo"
            src={"/logo/antipolo_logo.png"}
            width={100}
            height={100}
          />
        </Link>
      </div>
    </div>
  );
};

export default LGUList;
