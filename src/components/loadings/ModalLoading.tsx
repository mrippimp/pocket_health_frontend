import { CircularProgress } from "@heroui/react";
import { FC } from "react";

interface ModalLoadingProps {
  size?: "sm" | "md" | "lg";
}

const Loading: FC<ModalLoadingProps> = ({ size }) => {
  return (
    <div className="flex items-center justify-center">
      <CircularProgress aria-label="Loading..." size={size} />
    </div>
  );
};

export default Loading;
