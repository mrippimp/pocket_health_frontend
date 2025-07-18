import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";

interface ErrorModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  setError: (error: null) => void;
  errorHeader?: string;
  errorBody?: string;
  errorLink?: string;
}

const ErrorModal: FC<ErrorModalProps> = ({
  isOpen,
  onOpenChange,
  errorHeader,
  errorBody,
  errorLink,
  setError,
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
              {errorHeader}
            </ModalHeader>
            <ModalBody>
              <p>
                {errorBody}{" "}
                <a
                  className="text-blue-500 underline"
                  href={errorLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Converter Link
                </a>
              </p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="primary"
                onPress={() => {
                  setError(null);
                  onClose();
                }}
              >
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ErrorModal;
