"use client";

import { FC, FormEvent, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Card, CardHeader, CardBody, CardFooter, Divider } from "@heroui/react";
import { Checkbox } from "@heroui/react";
import Image from "next/image";
import toast from "react-hot-toast";

import SubmitButton from "@/app/components/buttons/SubmitButton";
import TextField from "@/app/components/inputs/TextField";
import DateField from "@/app/components/inputs/DateField";
import SelectField from "@/app/components/inputs/SelectField";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/config/axiosConfig";

interface KYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYC: FC<KYCProps> = ({ email, firstName, lastName }) => {
  const [usePresentAddress, setUsePresentAddress] = useState(false);
  const queryClient = useQueryClient();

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
      try {
        const res = await axiosInstance.post("/user/create", formData);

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

  const usePresentAddressHandler = () => {
    setUsePresentAddress(!usePresentAddress);

    setFieldValue(
      "permanentAddress.houseNumber",
      getFieldValue("presentAddress.houseNumber")
    );
    setFieldValue(
      "permanentAddress.street",
      getFieldValue("presentAddress.street")
    );
    setFieldValue(
      "permanentAddress.village",
      getFieldValue("presentAddress.village")
    );
    setFieldValue(
      "permanentAddress.barangay",
      getFieldValue("presentAddress.barangay")
    );
    setFieldValue(
      "permanentAddress.cityOrTown",
      getFieldValue("presentAddress.cityOrTown")
    );
    setFieldValue(
      "permanentAddress.province",
      getFieldValue("presentAddress.province")
    );
    setFieldValue(
      "permanentAddress.zipCode",
      getFieldValue("presentAddress.zipCode")
    );
    setFieldValue(
      "permanentAddress.country",
      getFieldValue("presentAddress.country")
    );
    setFieldValue("sameAddress", !usePresentAddress);
  };

  return (
    <div className="flex justify-center py-16">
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
            <div className="grid grid-cols-2 gap-4">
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

              <Field name="email">
                {(field) => (
                  <TextField
                    label="Email Address"
                    size="md"
                    field={field}
                    isRequired
                    isDisabled
                  />
                )}
              </Field>

              {/* Present Address Section */}
              <div className="flex flex-col">
                <span className="text-md font-light ml-2 row-span-2">
                  Present Address
                </span>
                <div className="flex flex-col ml-5 gap-2 mt-2">
                  <div className="opacity-0">Filler</div>
                  <Field name="presentAddress.houseNumber">
                    {(field) => (
                      <TextField
                        label="House/Unit Number"
                        size="sm"
                        field={field}
                      />
                    )}
                  </Field>

                  <Field name="presentAddress.street">
                    {(field) => (
                      <TextField label="Street" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="presentAddress.village">
                    {(field) => (
                      <TextField
                        label="Village/Subdivision"
                        size="sm"
                        field={field}
                      />
                    )}
                  </Field>

                  <Field name="presentAddress.barangay">
                    {(field) => (
                      <TextField label="Barangay" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="presentAddress.cityOrTown">
                    {(field) => (
                      <TextField label="City/Town" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="presentAddress.province">
                    {(field) => (
                      <TextField label="Province" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="presentAddress.zipCode">
                    {(field) => (
                      <TextField label="Zip Code" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="presentAddress.country">
                    {(field) => (
                      <TextField label="Country" size="sm" field={field} />
                    )}
                  </Field>
                </div>
              </div>

              {/* Permanent Address Section */}
              <div>
                <span className="text-md font-light ml-2">
                  Permanent Address
                </span>
                <div className="flex flex-col ml-5 gap-2 mt-2">
                  <Field name="sameAddress">
                    {() => (
                      <Checkbox size="sm" onChange={usePresentAddressHandler}>
                        Same as Present Address?
                      </Checkbox>
                    )}
                  </Field>

                  <Field name="permanentAddress.houseNumber">
                    {(field) => (
                      <TextField
                        label="House/Unit Number"
                        size="sm"
                        field={field}
                        isRequired
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.street">
                    {(field) => (
                      <TextField
                        label="Street"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.village">
                    {(field) => (
                      <TextField
                        label="Village/Subdivision"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.barangay">
                    {(field) => (
                      <TextField
                        label="Barangay"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.cityOrTown">
                    {(field) => (
                      <TextField
                        label="City/Town"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.province">
                    {(field) => (
                      <TextField
                        label="Province"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.zipCode">
                    {(field) => (
                      <TextField
                        label="Zip Code"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>

                  <Field name="permanentAddress.country">
                    {(field) => (
                      <TextField
                        label="Country"
                        size="sm"
                        field={field}
                        isDisabled={usePresentAddress ? true : false}
                      />
                    )}
                  </Field>
                </div>
              </div>

              <Field name="contactNumber">
                {(field) => (
                  <TextField
                    label="Contact Number"
                    size="md"
                    field={field}
                    isRequired
                  />
                )}
              </Field>

              <Field name="occupation">
                {(field) => (
                  <TextField label="Occupation" size="md" field={field} />
                )}
              </Field>

              <Field name="title">
                {(field) => <TextField label="Title" size="md" field={field} />}
              </Field>

              <Field name="employer">
                {(field) => (
                  <TextField label="Employer" size="md" field={field} />
                )}
              </Field>

              {/* Employer Address */}
              <div className="flex flex-col col-span-2">
                <span className="text-md font-light ml-2 row-span-2">
                  Employer Address
                </span>
                <div className="grid grid-cols-2 ml-5 gap-2 mt-2">
                  <Field name="employerAddress.unitOrBldg">
                    {(field) => (
                      <TextField
                        label="Unit or Bldg. Name"
                        size="sm"
                        field={field}
                      />
                    )}
                  </Field>

                  <Field name="employerAddress.street">
                    {(field) => (
                      <TextField label="Street" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="employerAddress.barangay">
                    {(field) => (
                      <TextField label="Barangay" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="employerAddress.cityOrTown">
                    {(field) => (
                      <TextField label="City/Town" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="employerAddress.province">
                    {(field) => (
                      <TextField label="Province" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="employerAddress.zipCode">
                    {(field) => (
                      <TextField label="Zip Code" size="sm" field={field} />
                    )}
                  </Field>

                  <Field name="employerAddress.country">
                    {(field) => (
                      <TextField label="Country" size="sm" field={field} />
                    )}
                  </Field>
                </div>
              </div>

              {/* Dependent Beneficiary */}
              <span className="col-span-2 font-medium">
                Dependent Beneficiary
              </span>
              <div className="flex flex-col">
                <span className="text-md font-light ml-2 row-span-2">
                  Beneficiary 1
                </span>
                <div className="flex flex-col ml-5 gap-2 mt-2">
                  <Field name="dependentBeneficiary1.fullName">
                    {(field) => (
                      <TextField
                        label="Beneficiary Full Name"
                        size="sm"
                        field={field}
                      />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary1.dateOfBirth">
                    {(field) => (
                      <DateField
                        label="Date of Birth"
                        size="md"
                        field={field}
                      />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary1.relationship">
                    {(field) => (
                      <TextField label="Relationship" size="sm" field={field} />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary1.designation">
                    {(field) => (
                      <SelectField
                        label="Designation"
                        placeholder="Select a Designation"
                        size="md"
                        field={field}
                        array={[
                          "Primary",
                          "Revocable",
                          "Irrevocable",
                          "Contigent",
                        ]}
                      />
                    )}
                  </Field>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-md font-light ml-2 row-span-2">
                  Beneficiary 2
                </span>
                <div className="flex flex-col ml-5 gap-2 mt-2">
                  <Field name="dependentBeneficiary2.fullName">
                    {(field) => (
                      <TextField
                        label="Beneficiary Full Name"
                        size="sm"
                        field={field}
                      />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary2.dateOfBirth">
                    {(field) => (
                      <DateField
                        label="Date of Birth"
                        size="md"
                        field={field}
                      />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary2.relationship">
                    {(field) => (
                      <TextField label="Relationship" size="sm" field={field} />
                    )}
                  </Field>
                  <Field name="dependentBeneficiary2.designation">
                    {(field) => (
                      <SelectField
                        label="Designation"
                        placeholder="Select a Designation"
                        size="md"
                        field={field}
                        array={[
                          "Primary",
                          "Revocable",
                          "Irrevocable",
                          "Contigent",
                        ]}
                      />
                    )}
                  </Field>
                </div>
              </div>
            </div>
          </CardBody>

          <CardFooter className="flex justify-center items-center mb-5 px-5">
            <SubmitButton
              className="w-full"
              label="Submit"
              isPending={isPending}
            />
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default KYC;
