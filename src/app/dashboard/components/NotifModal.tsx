import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";

interface ModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const NotifModal: FC<ModalProps> = ({ isOpen, onOpenChange }) => {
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
              Hi Doc Notification
            </ModalHeader>
            <ModalBody>
              <p>
                HiDoc App will be back soon! Below is our temporary contact
                information for Outpatient concerns:
              </p>
              <p className="flex flex-col mt-2">
                <span>Call: +63 956-523-40-99</span>{" "}
                <span>Email: haraya.coordinator@gmail.com</span>
              </p>
              <p className="flex flex-col mt-2">
                <span className="font-semibold">For Inpatient concerns:</span>
                <span>Call: +63 956-523-40-99</span>{" "}
                <span>Email: haraya.coordinator@gmail.com</span>
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="primary"
                onPress={() => {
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

export default NotifModal;
