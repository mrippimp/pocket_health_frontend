"use client";

import { FC, FormEvent } from "react";
import { useForm } from "@tanstack/react-form";
import { Card, CardHeader, CardBody, CardFooter, Divider } from "@heroui/react";
import Image from "next/image";

import SubmitButton from "@/app/components/buttons/SubmitButton";
import TextField from "@/app/components/inputs/TextField";
import DateField from "@/app/components/inputs/DateField";
import SelectField from "@/app/components/inputs/SelectField";

interface KYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYC: FC<KYCProps> = ({ email, firstName, lastName }) => {
  const { handleSubmit, Field } = useForm({
    defaultValues: {
      firstName: firstName,
      middleName: "",
      lastName: lastName,
      dateOfBirth: "",
      gender: "",
      emailAddress: email,
      presentAddress: {
        houseNumber: "",
        street: "",
        barangay: "",
        cityOrTown: "",
        province: "",
        zipCode: "",
        country: "",
      },
      permanentAddress: {
        houseNumber: "",
        street: "",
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
        houseNumber: "",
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
      },
      dependentBeneficiary2: {
        fullName: "",
        dateOfBirth: "",
        relationship: "",
      },
    },
    onSubmit: (values) => {
      const { value } = values;

      console.log("value:", value);
    },
  });

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    handleSubmit();
  };

  return (
    <div className="flex justify-center py-10">
      <Card className="w-7/12">
        <form onSubmit={submitHandler}>
          <CardHeader className="flex flex-col">
            <p className="font-bold text-xl">KYC Form</p>
            <Image
              src="/logo/inlife_logo.png"
              alt="inlife"
              width={100}
              height={50}
            />
          </CardHeader>
          <Divider />
          <CardBody className="p-7">
            <div className="grid grid-cols-2 gap-3">
              <Field name="firstName">
                {(field) => (
                  <TextField
                    label="First Name"
                    size="md"
                    field={field}
                    isRequired
                    isDisabled
                  />
                )}
              </Field>

              <Field name="middleName">
                {(field) => (
                  <TextField label="Middle Name" size="md" field={field} />
                )}
              </Field>

              <Field name="lastName">
                {(field) => (
                  <TextField
                    label="Last Name"
                    size="md"
                    field={field}
                    isRequired
                    isDisabled
                  />
                )}
              </Field>

              <Field name="dateOfBirth">
                {(field) => (
                  <DateField
                    label="Date of Birth"
                    size="md"
                    field={field}
                    isRequired
                  />
                )}
              </Field>

              <Field name="gender">
                {(field) => (
                  <SelectField
                    label="Gender"
                    placeholder="Select your Gender"
                    size="md"
                    field={field}
                    isRequired
                    array={["Male", "Female"]}
                  />
                )}
              </Field>
            </div>
          </CardBody>

          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default KYC;
