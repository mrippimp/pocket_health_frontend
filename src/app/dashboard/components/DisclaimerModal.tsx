import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
// import Link from "next/link";

interface ModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  label: string;
  href: string;
}

const DisclaimerModal: FC<ModalProps> = ({
  isOpen,
  onOpenChange,
  label,
  href,
}) => {
  return (
    <Modal
      isDismissable={false}
      isKeyboardDismissDisabled={true}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Hi Doc Disclaimer
            </ModalHeader>
            <ModalBody>
              <p>
                Your Username and Pasword in this portal maybe different from
                your enrolled account at {label}.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="primary"
                onPress={() => {
                  window.open(href, "_blank");
                  onClose();
                }}
              >
                Okay
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default DisclaimerModal;
