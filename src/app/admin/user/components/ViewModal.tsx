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

const ViewModal: FC<ViewModalProps> = ({
  size,
  isOpen,
  onOpenChange,
  userId,
}) => {
  const { getToken } = useAuth();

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

  const getCivilStatus = (civilStatus: string) => {
    switch (civilStatus) {
      case "single":
        return "Single";
      case "married":
        return "Married";
      case "widowed":
        return "Widowed";
      case "annulled":
        return "Annulled";
      case "legally-separated":
        return "Legally Separated";
      default:
        return civilStatus;
    }
  };

  return (
    <Modal
      size={size}
      isDismissable={false}
      isKeyboardDismissDisabled={true}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      scrollBehavior="inside"
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Policy Holder
            </ModalHeader>
            <div className="w-full h-px mb-4 bg-gray-200"></div>
            {isLoading ? (
              <ModalLoading />
            ) : (
              <ModalBody>
                <span className="text-lg font-medium underline">
                  Basic Information
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="Policy Holder Name"
                    value={`${user?.firstName} ${
                      user.middleName ? user?.middleName : ""
                    } ${user?.lastName}`}
                  />
                  <ViewField
                    label="Date of Birth"
                    value={new Date(user?.dateOfBirth).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  />
                  <ViewField label="Gender" value={user?.gender} />
                  <ViewField
                    label="Civil Status"
                    value={getCivilStatus(user?.civilStatus)}
                  />
                  <ViewField
                    label="TIN / SSS / GSIS"
                    value={user?.governmentID}
                  />
                  <ViewField label="Email Address" value={user?.email} />
                  <ViewField
                    label="Contact Number"
                    value={user?.contactNumber}
                  />
                </div>

                <span className="text-lg font-medium underline">
                  Present Address
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="House/Unit Number"
                    value={user.presentAddress?.houseNumber}
                  />
                  <ViewField
                    label="Street"
                    value={user.presentAddress?.street}
                  />
                  <ViewField
                    label="Village/Subdivision"
                    value={user.presentAddress?.village}
                  />
                  <ViewField
                    label="Barangay"
                    value={user.presentAddress?.barangay}
                  />
                  <ViewField
                    label="City/Town"
                    value={user.presentAddress?.cityOrTown}
                  />
                  <ViewField
                    label="Province"
                    value={user.presentAddress?.province}
                  />
                  <ViewField
                    label="Zip Code"
                    value={user.presentAddress?.zipCode}
                  />
                  <ViewField
                    label="Country"
                    value={user.presentAddress?.country}
                  />
                </div>

                <span className="text-lg font-medium underline">
                  Permanent Address
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="House/Unit Number"
                    value={user.permanentAddress?.houseNumber}
                  />
                  <ViewField
                    label="Street"
                    value={user.permanentAddress?.street}
                  />
                  <ViewField
                    label="Village/Subdivision"
                    value={user.permanentAddress?.village}
                  />
                  <ViewField
                    label="Barangay"
                    value={user.permanentAddress?.barangay}
                  />
                  <ViewField
                    label="City/Town"
                    value={user.permanentAddress?.cityOrTown}
                  />
                  <ViewField
                    label="Province"
                    value={user.permanentAddress?.province}
                  />
                  <ViewField
                    label="Zip Code"
                    value={user.permanentAddress?.zipCode}
                  />
                  <ViewField
                    label="Country"
                    value={user.permanentAddress?.country}
                  />
                </div>

                <span className="text-lg font-medium underline">
                  Employer Information
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="Employer Name"
                    value={user.employer?.name}
                  />
                  <ViewField label="Occupation" value={user?.occupation} />
                  <ViewField label="Title" value={user?.title} />
                </div>

                <span className="text-lg font-medium underline">
                  Employer Address
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="Unit/Building Number"
                    value={user.employerAddress?.unitOrBldg}
                  />
                  <ViewField
                    label="Street"
                    value={user.employerAddress?.street}
                  />
                  <ViewField
                    label="Barangay"
                    value={user.employerAddress?.barangay}
                  />
                  <ViewField
                    label="City/Town"
                    value={user.employerAddress?.cityOrTown}
                  />
                  <ViewField
                    label="Province"
                    value={user.employerAddress?.province}
                  />
                  <ViewField
                    label="Zip Code"
                    value={user.employerAddress?.zipCode}
                  />
                  <ViewField
                    label="Country"
                    value={user.employerAddress?.country}
                  />
                </div>

                <span className="text-lg font-medium underline">
                  Dependent Beneficiary 1
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="Full Name"
                    value={user.dependentBeneficiary1?.fullName}
                  />
                  <ViewField
                    label="Date of Birth"
                    value={
                      user.dependentBeneficiary1?.dateOfBirth
                        ? new Date(
                            user.dependentBeneficiary1?.dateOfBirth
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "-"
                    }
                  />
                  <ViewField
                    label="Relationship"
                    value={user.dependentBeneficiary1?.relationship}
                  />
                  <ViewField
                    label="Designation"
                    value={user.dependentBeneficiary1?.designation}
                  />
                </div>

                <span className="text-lg font-medium underline">
                  Dependent Beneficiary 2
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <ViewField
                    label="Full Name"
                    value={user.dependentBeneficiary2?.fullName}
                  />
                  <ViewField
                    label="Date of Birth"
                    value={
                      user.dependentBeneficiary2?.dateOfBirth
                        ? new Date(
                            user.dependentBeneficiary2?.dateOfBirth
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "-"
                    }
                  />
                  <ViewField
                    label="Relationship"
                    value={user.dependentBeneficiary2?.relationship}
                  />
                  <ViewField
                    label="Designation"
                    value={user.dependentBeneficiary2?.designation}
                  />
                </div>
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
