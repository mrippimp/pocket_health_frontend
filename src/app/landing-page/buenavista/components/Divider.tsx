import { FC } from "react";

interface DividerProps {
  label: string;
  className: string;
}

const Divider: FC<DividerProps> = ({ label, className }) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      {label}
    </div>
  );
};

export default Divider;
