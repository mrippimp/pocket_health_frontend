import { Checkbox } from "@heroui/react";
import { FC } from "react";

interface TAndCCheckBoxProps {
  label: string;
  size?: "sm" | "md" | "lg";
  isRequired?: boolean;
}

const TAndCCheckBox: FC<TAndCCheckBoxProps> = ({ label, size, isRequired }) => {
  return (
    <Checkbox size={size} isRequired={isRequired}>
      <span>{label}</span>
    </Checkbox>
  );
};

export default TAndCCheckBox;
