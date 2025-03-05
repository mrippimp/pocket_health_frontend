import { CircularProgress } from "@heroui/react";
import { FC } from "react";

const Loading: FC = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <CircularProgress size="sm" />
    </div>
  );
};

export default Loading;
