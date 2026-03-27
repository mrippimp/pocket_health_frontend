import Image from "next/image";
import Link from "next/link";
import { lguLists } from "../data/LGUList";

const LGUList = () => {
  return (
    <div className="grid grid-cols-3 gap-20">
      {lguLists.map((lgu, key) => (
        <div className="flex flex-col items-center justify-center" key={key}>
          <Link href={lgu.href}>
            <Image
              alt={lgu.alt}
              src={lgu.src}
              width={lgu.width}
              height={lgu.height}
            />
          </Link>
          {lgu.name}
        </div>
      ))}
    </div>
  );
};

export default LGUList;
