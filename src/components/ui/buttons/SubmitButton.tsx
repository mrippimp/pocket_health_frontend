import { Button, CircularProgress } from "@heroui/react";
import { FC } from "react";

interface SubmitButtonProps {
  className?: string;
  label: string;
  isPending?: boolean;
}

const SubmitButton: FC<SubmitButtonProps> = ({
  className,
  label,
  isPending,
}) => {
  return (
    <Button
      type="submit"
      color="primary"
      className={className}
      isDisabled={isPending}
    >
      <span>
        {isPending && <CircularProgress aria-label="Loading..." size="sm" />}
      </span>
      {label}
    </Button>
  );
};

export default SubmitButton;
