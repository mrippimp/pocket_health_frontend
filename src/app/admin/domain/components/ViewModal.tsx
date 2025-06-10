import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/config/axiosConfig";
import { useAuth } from "@clerk/nextjs";
import ModalLoading from "@/components/loadings/ModalLoading";
import ViewField from "@/components/ui/inputs/ViewField";

interface ViewModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  domainId?: string | null;
}

const ViewModal: FC<ViewModalProps> = ({ isOpen, onOpenChange, domainId }) => {
  const { getToken } = useAuth();

  const { data: domain, isLoading } = useQuery({
    queryKey: ["domain", domainId],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/domain/${domainId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.domain;
    },
    enabled: !!domainId && isOpen,
  });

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
            <ModalHeader className="flex flex-col gap-1">Domain</ModalHeader>
            <div className="w-full h-px mb-4 bg-gray-200"></div>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <ModalBody>
                <ViewField label="Domain Name" value={domain.name} />
              </ModalBody>
            )}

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

export default ViewModal;
