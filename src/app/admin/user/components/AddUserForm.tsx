import { FC, FormEvent } from "react";
import { useForm } from "@tanstack/react-form";
import { Card, CardHeader, CardBody, CardFooter, Divider } from "@heroui/react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";

import TextField from "@/components/ui/inputs/TextField";
import SubmitButton from "@/components/ui/buttons/SubmitButton";
// import SelectField from "@/components/ui/inputs/SelectField";

interface AddUserFormProps {
  addUserHandler: () => void;
}

const AddUserForm: FC<AddUserFormProps> = ({ addUserHandler }) => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  const { handleSubmit, Field } = useForm({
    defaultValues: {
      domain: "",
      link: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await toast.promise(
          addUserMutation(value),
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

  const { mutateAsync: addUserMutation, isPending } = useMutation({
    mutationFn: async (formData: object) => {
      const token = await getToken();

      try {
        const res = await axiosInstance.post(
          "/featured-video/create",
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
      queryClient.invalidateQueries({ queryKey: ["users"] });

      addUserHandler();
    },
  });

  // const { data: domains, isLoading } = useQuery({
  //   queryKey: ["domains"],
  //   queryFn: async () => {
  //     const token = await getToken();

  //     const res = await axiosInstance.get("/domain", {
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     return res.data.domains;
  //   },
  // });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

  return (
    <Card className="w-5/12 mx-auto">
      <form onSubmit={submitHandler}>
        <CardHeader>
          <span className="p-1 font-medium text-md">
            Add Featured Video Form
          </span>
        </CardHeader>
        <Divider />
        <CardBody className="px-4 py-6">
          <div className="flex flex-col gap-4">
            {/* <Field name="domain">
              {(field: any) => (
                <SelectField
                  label="Domain Name"
                  placeholder="Select Domain Name"
                  size="md"
                  field={field}
                  isRequired
                  isDisabled={isLoading}
                  array={domains}
                />
              )}
            </Field> */}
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
          </div>
        </CardBody>
        <Divider />
        <CardFooter className="px-5 mb-5">
          <SubmitButton
            className="w-full"
            label="Submit"
            isPending={isPending}
          />
        </CardFooter>
      </form>
    </Card>
  );
};

export default AddUserForm;
