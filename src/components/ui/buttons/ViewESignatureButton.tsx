import { Button } from "@heroui/react";
import { FC } from "react";

interface ViewESignatureButtonProps {
  label?: string;
  onPress?: () => void;
}

const ViewESignatureButton: FC<ViewESignatureButtonProps> = ({
  label,
  onPress,
}) => {
  return (
    <Button color="primary" onPress={onPress} className="w-2/5">
      {label}
    </Button>
  );
};

export default ViewESignatureButton;
