import { Button } from "@heroui/react";
import { FC } from "react";

interface MenuButtonProps {
  className?: string;
  label: string;
  sectionId: string;
  onClose?: () => void;
}

const MenuButton: FC<MenuButtonProps> = ({
  label,
  sectionId,
  className,
  onClose,
}) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const onPressHandler = () => {
    scrollToSection(sectionId);
    if (onClose) {
      onClose();
    }
  };

  return (
    <Button
      className={`text-sm bg-transparent ${className}`}
      onPress={onPressHandler}
    >
      {label}
    </Button>
  );
};

export default MenuButton;
