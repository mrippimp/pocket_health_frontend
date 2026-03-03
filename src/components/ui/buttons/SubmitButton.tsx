import { FC } from "react";
import { Button, CircularProgress } from "@heroui/react";

interface SubmitButtonProps {
  className?: string;
  label: string;
  isPending?: boolean;
  isDisabled?: boolean;
  size?: "sm" | "md" | "lg";
}

const SubmitButton: FC<SubmitButtonProps> = ({
  className,
  label,
  isPending,
  isDisabled,
  size = "md",
}) => {
  return (
    <Button
      type="submit"
      color="primary"
      className={className}
      isDisabled={isDisabled ? isDisabled : isPending}
      size={size}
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
