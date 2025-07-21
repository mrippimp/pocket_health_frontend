"use client";

import { FC, FormEvent } from "react";
import { Card, CardHeader, CardBody, CardFooter, Divider } from "@heroui/react";
import Image from "next/image";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";

import SubmitButton from "@/components/ui/buttons/SubmitButton";
import PersonalInfo from "./PersonalInfo";
import AddressSection from "./AddressSection";
import EmployerSection from "./EmployerSection";
import BeneficiarySection from "./BeneficiarySection";
import TermsAndConditions from "./TermsAndConditions";
import ESignature from "./ESignature";

interface KYCCardProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYCCard: FC<KYCCardProps> = ({ email, firstName, lastName }) => {
  const queryClient = useQueryClient();
  const { getToken } = useAuth();

  const { handleSubmit, Field, getFieldValue, setFieldValue } = useForm({
    defaultValues: {
      firstName: firstName,
      middleName: "",
      lastName: lastName,
      dateOfBirth: "",
      gender: "",
      email: email,
      sameAddress: false,
      presentAddress: {
        houseNumber: "",
        street: "",
        village: "",
        barangay: "",
        cityOrTown: "",
        province: "",
        zipCode: "",
        country: "",
      },
      permanentAddress: {
        houseNumber: "",
        street: "",
        village: "",
        barangay: "",
        cityOrTown: "",
        province: "",
        zipCode: "",
        country: "",
      },
      contactNumber: "",
      occupation: "",
      title: "",
      employer: "",
      employerAddress: {
        unitOrBldg: "",
        street: "",
        barangay: "",
        cityOrTown: "",
        province: "",
        zipCode: "",
        country: "",
      },
      dependentBeneficiary1: {
        fullName: "",
        dateOfBirth: "",
        relationship: "",
        designation: "",
      },
      dependentBeneficiary2: {
        fullName: "",
        dateOfBirth: "",
        relationship: "",
        designation: "",
      },
      eSignature: null,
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
        const res = await axiosInstance.post("/user/create", formData, {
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
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

  return (
    <Card className="lg:w-7/12">
      <form onSubmit={submitHandler}>
        <CardHeader className="flex flex-col gap-5">
          <p className="text-3xl font-bold">KYC Form</p>
          <Image
            src="/logo/inlife_logo.png"
            alt="inlife"
            width={200}
            height={200}
            priority
          />
        </CardHeader>
        <Divider />
        <CardBody className="p-4">
          <div className="flex flex-col gap-6">
            {/* Personal Section */}
            <PersonalInfo Field={Field} />

            {/* Address Section */}
            <AddressSection
              Field={Field}
              getFieldValue={getFieldValue}
              setFieldValue={setFieldValue}
            />

            {/* Employer Section */}
            <EmployerSection Field={Field} />

            {/* Dependent Beneficiary */}
            <BeneficiarySection Field={Field} />

            {/* E-Signature */}
            <ESignature Field={Field} isRequired />

            {/* Terms and Conditions */}
            <div className="flex gap-1">
              <TermsAndConditions />
            </div>
          </div>
        </CardBody>

        <CardFooter className="flex items-center justify-center px-5 mb-5">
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

export default KYCCard;
