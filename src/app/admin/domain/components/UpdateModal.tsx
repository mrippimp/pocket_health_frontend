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

interface UpdateModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  domainId?: string | null;
}

const UpdateModal: FC<UpdateModalProps> = ({
  isOpen,
  onOpenChange,
  domainId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { data: domain } = useQuery({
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

  const { handleSubmit, Field, reset } = useForm({
    defaultValues: {
      domainName: domain?.name || "",
    },
    onSubmit: async ({ value }) => {
      try {
        await toast.promise(
          updateDomainMutation(value),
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

  const { mutateAsync: updateDomainMutation, isPending } = useMutation({
    mutationFn: async (formData: object) => {
      const token = await getToken();
      try {
        const res = await axiosInstance.put(`/domain/${domainId}`, formData, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        return res.data;
      } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["domains"] });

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
            <ModalHeader className="flex flex-col gap-1">Domain</ModalHeader>
            <div className="w-full h-px bg-gray-200"></div>
            <form onSubmit={submitHandler}>
              <ModalBody>
                <Field name="domainName">
                  {(field: any) => {
                    console.log("field:", field.state);
                    return (
                      <TextField
                        label="Domain Name"
                        size="md"
                        field={field}
                        isRequired
                        isDisabled={isPending}
                      />
                    );
                  }}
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
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default UpdateModal;
