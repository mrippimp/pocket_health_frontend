import { FC, FormEvent } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { useAuth } from "@clerk/nextjs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/config/axiosConfig";
import { useForm } from "@tanstack/react-form";
import toast from "react-hot-toast";
import SubmitButton from "@/components/ui/buttons/SubmitButton";
import TextField from "@/components/ui/inputs/TextField";
import ModalLoading from "@/components/loadings/ModalLoading";

interface UpdateModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  employerId?: string | null;
}

const UpdateModal: FC<UpdateModalProps> = ({
  isOpen,
  onOpenChange,
  employerId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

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

  const { handleSubmit, Field, reset } = useForm({
    defaultValues: {
      name: employer?.name || "",
    },
    onSubmit: async ({ value }) => {
      try {
        await toast.promise(
          updateEmployerMutation(value),
          {
            loading: "Submitting form...",
            success: (data) =>
              data.message || "Request processed successfully!",
            error: (error) =>
              error.response?.data?.error ||
              "Something went wrong. Please try again later.",
          },
          { duration: 3000 }
        );
      } catch (error) {
        console.error(error);
      }
    },
  });

  const { mutateAsync: updateEmployerMutation, isPending } = useMutation({
    mutationFn: async (formData: object) => {
      const token = await getToken();
      try {
        const res = await axiosInstance.put(
          `/employer/${employerId}`,
          formData,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        return res.data;
      } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employers"] });

      reset();
    },
  });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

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
            <div className="w-full h-px bg-gray-200"></div>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <form onSubmit={submitHandler}>
                <ModalBody>
                  <Field name="name">
                    {(field: any) => (
                      <TextField
                        label="Employer Name"
                        size="md"
                        field={field}
                        isRequired
                      />
                    )}
                  </Field>
                </ModalBody>
                <ModalFooter>
                  <SubmitButton
                    label="Update"
                    isPending={isPending}
                    onClose={onClose}
                  />
                  <Button
                    color="danger"
                    onPress={() => {
                      onClose();
                    }}
                  >
                    Cancel
                  </Button>
                </ModalFooter>
              </form>
            )}
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default UpdateModal;
