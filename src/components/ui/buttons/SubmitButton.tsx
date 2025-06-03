import { FC } from "react";
import { Button, CircularProgress } from "@heroui/react";

interface SubmitButtonProps {
  className?: string;
  label: string;
  isPending?: boolean;
  size?: "sm" | "md" | "lg";
  onClose?: () => void;
}

const SubmitButton: FC<SubmitButtonProps> = ({
  className,
  label,
  isPending,
  size = "md",
  onClose,
}) => {
  return (
    <Button
      type="submit"
      color="primary"
      className={className}
      isDisabled={isPending}
      size={size}
      onPress={onClose}
    >
      {isPending && (
        <span>
          <CircularProgress aria-label="Loading..." size="sm" />
        </span>
      )}

      {label}
    </Button>
  );
};

export default SubmitButton;
