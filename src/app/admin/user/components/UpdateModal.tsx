import { FC, FormEvent } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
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
import DateField from "@/components/ui/inputs/DateField";
import ESignatureModal from "./ESignatureModal";
import ViewESignatureButton from "@/components/ui/buttons/ViewESignatureButton";
import ESignature from "@/app/kyc/components/ESignature";

interface UpdateModalProps {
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
  userId?: string | null;
}

const gender: any = [
  {
    _id: "male",
    name: "Male",
  },
  {
    _id: "female",
    name: "Female",
  },
];

const designations: any = [
  {
    _id: "primary",
    name: "Primary",
  },
  {
    _id: "revocable",
    name: "Revocable",
  },
  {
    _id: "irrevocable",
    name: "Irrevocable",
  },
  {
    _id: "contingent",
    name: "Contigent",
  },
];

const civilStatus: any = [
  {
    _id: "single",
    name: "Single",
  },
  {
    _id: "married",
    name: "Married",
  },
  {
    _id: "widowed",
    name: "Widowed",
  },
  {
    _id: "annulled",
    name: "Annulled",
  },
  {
    _id: "legally-separated",
    name: "Legally Separated",
  },
];

const UpdateModal: FC<UpdateModalProps> = ({
  size,
  isOpen,
  onOpenChange,
  userId,
}) => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const eSignatureModalDisclosure = useDisclosure();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/user/${userId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.user;
    },
    enabled: !!userId && isOpen,
  });

  const { data: employers } = useQuery({
    queryKey: ["employers"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get(`/employer`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.employers;
    },
    enabled: !!userId && isOpen,
  });

  const { handleSubmit, Field, reset } = useForm({
    defaultValues: {
      firstName: user?.firstName,
      middleName: user?.middleName,
      lastName: user?.lastName,
      dateOfBirth:
        user?.dateOfBirth &&
        new Date(user?.dateOfBirth).toISOString().split("T")[0],
      gender: user?.gender,
      civilStatus: user?.civilStatus,
      governmentID: user?.governmentID,
      email: user?.email,
      contactNumber: user?.contactNumber,
      presentAddress: {
        houseNumber: user?.presentAddress.houseNumber,
        street: user?.presentAddress.street,
        village: user?.presentAddress.village,
        barangay: user?.presentAddress.barangay,
        cityOrTown: user?.presentAddress.cityOrTown,
        province: user?.presentAddress.province,
        zipCode: user?.presentAddress.zipCode,
        country: user?.presentAddress.country,
      },
      permanentAddress: {
        houseNumber: user?.permanentAddress.houseNumber,
        street: user?.permanentAddress.street,
        village: user?.permanentAddress.village,
        barangay: user?.permanentAddress.barangay,
        cityOrTown: user?.permanentAddress.cityOrTown,
        province: user?.permanentAddress.province,
        zipCode: user?.permanentAddress.zipCode,
        country: user?.permanentAddress.country,
      },
      employer: user?.employer._id,
      occupation: user?.occupation,
      title: user?.title,
      employerAddress: {
        unitOrBldg: user?.employerAddress.unitOrBldg,
        street: user?.employerAddress.street,
        barangay: user?.employerAddress.barangay,
        cityOrTown: user?.employerAddress.cityOrTown,
        province: user?.employerAddress.province,
        zipCode: user?.employerAddress.zipCode,
        country: user?.employerAddress.country,
      },
      dependentBeneficiary1: {
        fullName: user?.dependentBeneficiary1?.fullName,
        dateOfBirth:
          user?.dependentBeneficiary1?.dateOfBirth &&
          new Date(user?.dependentBeneficiary1?.dateOfBirth)
            .toISOString()
            .split("T")[0],
        relationship: user?.dependentBeneficiary1?.relationship,
        designation: user?.dependentBeneficiary1?.designation,
      },
      dependentBeneficiary2: {
        fullName: user?.dependentBeneficiary2?.fullName,
        dateOfBirth:
          user?.dependentBeneficiary2?.dateOfBirth &&
          new Date(user?.dependentBeneficiary2?.dateOfBirth)
            .toISOString()
            .split("T")[0],
        relationship: user?.dependentBeneficiary2?.relationship,
        designation: user?.dependentBeneficiary2?.designation,
      },
      eSignature: user?.eSignature?.eSignaturePath,
      policy: user?.policy?.number || undefined,
    },
    onSubmit: async ({ value }) => {
      try {
        await toast.promise(
          updateUserMutation(value),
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

  const { mutateAsync: updateUserMutation, isPending } = useMutation({
    mutationFn: async (values: any) => {
      const token = await getToken();
      const formData = new FormData();

      // Using this approach append because we will gonna use local storage of hostinger
      // Append all fields, including the file (eSignature)
      Object.entries(values).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value); // Only the File object!
        } else if (typeof value === "object" && value !== null) {
          // Flatten nested objects for FormData if needed
          Object.entries(value).forEach(([subKey, subValue]) => {
            formData.append(`${key}[${subKey}]`, subValue ?? "");
          });
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      try {
        const res = await axiosInstance.put(`/user/${userId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        return res.data;
      } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user", userId] });

      reset();
      onOpenChange(false);
    },
  });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

  const onViewESignatureHandler = () => {
    eSignatureModalDisclosure.onOpen();
  };

  const genderSelectedKey = user?.gender || "";
  const civilStatusSelectedKey = user?.civilStatus || "";
  const employerSelectedKey = user?.employer?._id || "";
  const beneficiary1SelectedKey =
    user?.dependentBeneficiary1?.designation || "";
  const beneficiary2SelectedKey =
    user?.dependentBeneficiary2?.designation || "";

  return (
    <>
      <ESignatureModal
        isOpen={eSignatureModalDisclosure.isOpen}
        onOpenChange={eSignatureModalDisclosure.onOpenChange}
        path={user?.eSignature?.eSignaturePath}
      />
      <Modal
        size={size}
        isDismissable={false}
        isKeyboardDismissDisabled={true}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        scrollBehavior="outside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Policy Holder Information
              </ModalHeader>
              <div className="w-full h-px bg-gray-200"></div>
              {isLoading ? (
                <ModalLoading />
              ) : (
                <form onSubmit={submitHandler}>
                  <ModalBody>
                    <span className="text-lg font-medium underline">
                      Policy Information
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="policy">
                        {(field: any) => (
                          <TextField
                            label="Policy Number"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Basic Information
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="firstName">
                        {(field: any) => (
                          <TextField
                            label="First Name"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="middleName">
                        {(field: any) => (
                          <TextField
                            label="Middle Name"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="lastName">
                        {(field: any) => (
                          <TextField
                            label="Last Name"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="dateOfBirth">
                        {(field: any) => (
                          <DateField
                            label="Date of Birth"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="gender">
                        {(field: any) => (
                          <SelectField
                            label="Gender"
                            placeholder="Select your Gender"
                            size="md"
                            field={field}
                            isRequired
                            array={gender}
                            selectedKey={[genderSelectedKey]}
                          />
                        )}
                      </Field>
                      <Field name="civilStatus">
                        {(field: any) => (
                          <SelectField
                            label="Civil Status"
                            placeholder="Select your Civil Status"
                            size="md"
                            field={field}
                            isRequired
                            array={civilStatus}
                            selectedKey={[civilStatusSelectedKey]}
                          />
                        )}
                      </Field>
                      <Field name="governmentID">
                        {(field: any) => (
                          <TextField
                            label="TIN / SSS / GSIS"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="email">
                        {(field: any) => (
                          <TextField
                            label="Email Address"
                            size="md"
                            field={field}
                            isRequired
                            isDisabled
                          />
                        )}
                      </Field>
                      <Field name="contactNumber">
                        {(field: any) => (
                          <TextField
                            label="Contact Number"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Present Address
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="presentAddress.houseNumber">
                        {(field: any) => (
                          <TextField
                            label="House/Unit Number"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.street">
                        {(field: any) => (
                          <TextField
                            label="Street"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.village">
                        {(field: any) => (
                          <TextField
                            label="Village/Subdivision"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.barangay">
                        {(field: any) => (
                          <TextField
                            label="Barangay"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.cityOrTown">
                        {(field: any) => (
                          <TextField
                            label="City/Town"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.province">
                        {(field: any) => (
                          <TextField
                            label="Province"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.zipCode">
                        {(field: any) => (
                          <TextField
                            label="Zip Code"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="presentAddress.country">
                        {(field: any) => (
                          <TextField
                            label="Country"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Permanent Address
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="permanentAddress.houseNumber">
                        {(field: any) => (
                          <TextField
                            label="House/Unit Number"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.street">
                        {(field: any) => (
                          <TextField
                            label="Street"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.village">
                        {(field: any) => (
                          <TextField
                            label="Village/Subdivision"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.barangay">
                        {(field: any) => (
                          <TextField
                            label="Barangay"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.cityOrTown">
                        {(field: any) => (
                          <TextField
                            label="City/Town"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.province">
                        {(field: any) => (
                          <TextField
                            label="Province"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.zipCode">
                        {(field: any) => (
                          <TextField
                            label="Zip Code"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="permanentAddress.country">
                        {(field: any) => (
                          <TextField
                            label="Country"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Employer Information
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="employer">
                        {(field: any) => (
                          <SelectField
                            label="Employer Name"
                            placeholder="Select your Employer"
                            size="md"
                            field={field}
                            isRequired
                            array={employers}
                            selectedKey={[employerSelectedKey]}
                          />
                        )}
                      </Field>
                      <Field name="occupation">
                        {(field: any) => (
                          <TextField
                            label="Occupation"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="title">
                        {(field: any) => (
                          <TextField
                            label="Title"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Employer Address
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="employerAddress.unitOrBldg">
                        {(field: any) => (
                          <TextField
                            label="Unit or Bldg. Name"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.street">
                        {(field: any) => (
                          <TextField
                            label="Street"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.barangay">
                        {(field: any) => (
                          <TextField
                            label="Barangay"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.cityOrTown">
                        {(field: any) => (
                          <TextField
                            label="City/Town"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.province">
                        {(field: any) => (
                          <TextField
                            label="Province"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.zipCode">
                        {(field: any) => (
                          <TextField
                            label="Zip Code"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                      <Field name="employerAddress.country">
                        {(field: any) => (
                          <TextField
                            label="Country"
                            size="md"
                            field={field}
                            isRequired
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Dependent Beneficiary 1
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="dependentBeneficiary1.fullName">
                        {(field: any) => (
                          <TextField
                            label="Beneficiary Full Name"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary1.dateOfBirth">
                        {(field: any) => (
                          <DateField
                            label="Date of Birth"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary1.relationship">
                        {(field: any) => (
                          <TextField
                            label="Relationship"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary1.designation">
                        {(field: any) => (
                          <SelectField
                            label="Designation"
                            placeholder="Select Designation"
                            size="md"
                            field={field}
                            array={designations}
                            selectedKey={[beneficiary1SelectedKey]}
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      Dependent Beneficiary 2
                    </span>
                    <div className="grid grid-cols-2 gap-4">
                      <Field name="dependentBeneficiary2.fullName">
                        {(field: any) => (
                          <TextField
                            label="Beneficiary Full Name"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary2.dateOfBirth">
                        {(field: any) => (
                          <DateField
                            label="Date of Birth"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary2.relationship">
                        {(field: any) => (
                          <TextField
                            label="Relationship"
                            size="md"
                            field={field}
                          />
                        )}
                      </Field>
                      <Field name="dependentBeneficiary2.designation">
                        {(field: any) => (
                          <SelectField
                            label="Designation"
                            placeholder="Select Designation"
                            size="md"
                            field={field}
                            array={designations}
                            selectedKey={[beneficiary2SelectedKey]}
                          />
                        )}
                      </Field>
                    </div>

                    <span className="text-lg font-medium underline">
                      E-Signature
                    </span>
                    <div className="flex flex-col gap-3">
                      <ESignature Field={Field} isRequired={false} />
                      <ViewESignatureButton
                        label="View E-Signature"
                        onPress={() => onViewESignatureHandler()}
                      />
                    </div>
                  </ModalBody>
                  <ModalFooter>
                    <SubmitButton label="Update" isPending={isPending} />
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
    </>
  );
};

export default UpdateModal;
