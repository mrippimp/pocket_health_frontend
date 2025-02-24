import { FC } from "react";

interface DividerProps {
  label: string;
  className: string;
}

const Divider: FC<DividerProps> = ({ label, className }) => {
  return (
    <>
      <div className={className}>{label}</div>
    </>
  );
};

export default Divider;
