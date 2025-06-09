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
  featuredVideoId?: string | null;
}

const DeletionModal: FC<DeleteModalProps> = ({
  isOpen,
  onOpenChange,
  featuredVideoId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteFeaturedVideoMutation, isPending } = useMutation({
    mutationFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.delete(
        `/featured-video/${featuredVideoId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["featuredVideos"] });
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
              Featured Video Confirmation
            </ModalHeader>
            <div className="w-full h-px bg-gray-200"></div>
            <ModalBody>
              <p>Are you sure you want to delete this featured video?</p>
            </ModalBody>
            <ModalFooter>
              <Button
                color="danger"
                isDisabled={isPending}
                onPress={() => {
                  toast.promise(deleteFeaturedVideoMutation(), {
                    loading: "Deleting featured video...",
                    success: (data) => {
                      onClose();

                      return (
                        data.message || "Featured Video deleted successfully"
                      );
                    },
                    error: (error) => {
                      return (
                        error.response?.data?.error ||
                        "Failed to delete featured video"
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
