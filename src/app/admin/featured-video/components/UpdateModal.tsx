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
import SelectField from "@/components/ui/inputs/SelectField";
import ModalLoading from "@/components/loadings/ModalLoading";

interface UpdateModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  featuredVideoId?: string | null;
}

const UpdateModal: FC<UpdateModalProps> = ({
  isOpen,
  onOpenChange,
  featuredVideoId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const { data: featuredVideo, isLoading } = useQuery({
    queryKey: ["featuredVideo", featuredVideoId],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(
        `/featured-video/${featuredVideoId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data.featuredVideo;
    },
    enabled: !!featuredVideoId && isOpen,
  });

  const { data: domains } = useQuery({
    queryKey: ["domains"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/domain`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.domains;
    },
    enabled: !!featuredVideoId && isOpen,
  });

  const { handleSubmit, Field, reset } = useForm({
    defaultValues: {
      domain: featuredVideo?.domain?._id,
      link: featuredVideo?.link,
    },
    onSubmit: async ({ value }) => {
      try {
        await toast.promise(
          updateFeaturedVideoMutation(value),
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

  const { mutateAsync: updateFeaturedVideoMutation, isPending } = useMutation({
    mutationFn: async (formData: object) => {
      const token = await getToken();
      try {
        const res = await axiosInstance.put(
          `/featured-video/${featuredVideoId}`,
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
      queryClient.invalidateQueries({ queryKey: ["featuredVideos"] });

      reset();
    },
  });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

  const selectedKey = featuredVideo?.domain?._id || "";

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
              Featured Video
            </ModalHeader>
            <div className="w-full h-px bg-gray-200"></div>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <form onSubmit={submitHandler}>
                <ModalBody>
                  <Field name="domain">
                    {(field: any) => {
                      return (
                        <SelectField
                          label="Domain Name"
                          placeholder="Select Domain Name"
                          size="md"
                          field={field}
                          isRequired
                          isDisabled={isLoading}
                          array={domains}
                          selectedKey={[selectedKey]}
                        />
                      );
                    }}
                  </Field>
                  <Field name="link">
                    {(field: any) => (
                      <TextField
                        label="Youtube Link"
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
