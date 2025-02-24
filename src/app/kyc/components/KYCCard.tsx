import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Divider } from "@heroui/react";
import Image from "next/image";
import { FC } from "react";

interface KYCCardProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYCCard: FC<KYCCardProps> = ({ email, firstName, lastName }) => {
  return (
    <Card className="w-7/12">
      <CardHeader className="flex flex-col">
        <p className="font-bold text-xl">KYC Form</p>
        <Image
          src="/logo/inlife_logo.png"
          alt="inlife"
          width={100}
          height={50}
        />
      </CardHeader>
      <Divider />
      <CardBody>
        <p>{email}</p>
        <p>{firstName}</p>
        <p>{lastName}</p>
      </CardBody>

      <CardFooter>Submit Button</CardFooter>
    </Card>
  );
};

export default KYCCard;
