"use client";

import { Button } from "@heroui/react";
import { FC } from "react";

const FAQ: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-56 gap-10 bg-gray-50">
      <span className="text-3xl text-sky-800">Stay in the know</span>
      <Button className="text-white w-96 bg-sky-800">FAQ</Button>
    </div>
  );
};

export default FAQ;
