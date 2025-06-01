import { FC } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/config/axiosConfig";
import { useAuth } from "@clerk/nextjs";
import ModalLoading from "@/components/loadings/ModalLoading";
import toast from "react-hot-toast";

interface DeleteModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  domainId?: string | null;
}

const DeletionModal: FC<DeleteModalProps> = ({
  isOpen,
  onOpenChange,
  domainId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteDomainMutation, isPending } = useMutation({
    mutationFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.delete(`/domain/${domainId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["domains"] });
    },
  });

  return (
    <Modal
      isDismissable={false}
      isKeyboardDismissDisabled={false}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Domain Confirmation
            </ModalHeader>
            <div className="w-full h-px bg-gray-200"></div>
            <ModalBody>
              <p>Are you sure you want to delete this domain?</p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="danger"
                isDisabled={isPending}
                onPress={() => {
                  toast.promise(deleteDomainMutation(), {
                    loading: "Deleting domain...",
                    success: (data) => {
                      onClose();

                      return data.message || "Domain deleted successfully";
                    },
                    error: (error) => {
                      return (
                        error.response?.data?.error || "Failed to delete domain"
                      );
                    },
                  });
                }}
              >
                {isPending ? <ModalLoading size="sm" /> : "Delete"}
              </Button>
              <Button
                color="primary"
                isDisabled={isPending}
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

export default DeletionModal;
