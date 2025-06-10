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
  employerId?: string | null;
}

const ViewModal: FC<ViewModalProps> = ({
  isOpen,
  onOpenChange,
  employerId,
}) => {
  const { getToken } = useAuth();

  const { data: employer, isLoading } = useQuery({
    queryKey: ["employer", employerId],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/employer/${employerId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.employer;
    },
    enabled: !!employerId && isOpen,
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
            <ModalHeader className="flex flex-col gap-1">Employer</ModalHeader>
            <div className="w-full h-px mb-4 bg-gray-200"></div>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <ModalBody>
                <ViewField label="Employer Name" value={employer.name} />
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
