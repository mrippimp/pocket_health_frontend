import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Image,
} from "@heroui/react";

interface ESignatureModalProps {
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "full";
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  path?: string;
}

const ESignatureModal: FC<ESignatureModalProps> = ({
  size,
  isOpen,
  onOpenChange,
  path,
}) => {
  return (
    <Modal
      size={size}
      isDismissable={false}
      isKeyboardDismissDisabled={true}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Policy Holder E-Signature
            </ModalHeader>
            <div className="w-full h-px mb-4 bg-gray-200"></div>
            <ModalBody>
              <span className="text-lg font-medium underline">E-Signature</span>
              <div className="flex items-center justify-center">
                <Image
                  alt="e-signature"
                  src={
                    process.env.NODE_ENV === "production"
                      ? `${process.env.NEXT_PUBLIC_LIVE_BACKEND_URL}/${path}`
                      : `http://localhost:5000/${path}`
                  }
                  width={200}
                />
              </div>
            </ModalBody>

            <ModalFooter>
              <Button
                color="primary"
                onPress={() => {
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

export default ESignatureModal;
