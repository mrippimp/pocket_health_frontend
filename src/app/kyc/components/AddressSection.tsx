"use client";

import { FC, useState } from "react";

import TextField from "@/app/components/inputs/TextField";
import { Checkbox } from "@heroui/react";

interface AddressSectionProps {
  Field: any;
  getFieldValue: any;
  setFieldValue: any;
}

const AddressSection: FC<AddressSectionProps> = ({
  Field,
  getFieldValue,
  setFieldValue,
}) => {
  const [usePresentAddress, setUsePresentAddress] = useState(false);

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
    <>
      <div className="grid grid-cols-2 gap-4">
        <span className="text-md font-medium ml-2 col-span-2">
          Address Section
        </span>
        {/* Present Address Section */}
        <div className="flex flex-col ml-5 gap-2 mt-2">
          <span className="text-md font-light ml-2 row-span-2">
            Present Address
          </span>
          <div className="flex flex-col gap-2 mt-2">
            <div className="opacity-0">Filler</div>
            <Field name="presentAddress.houseNumber">
              {(field: any) => (
                <TextField label="House/Unit Number" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.street">
              {(field: any) => (
                <TextField label="Street" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.village">
              {(field: any) => (
                <TextField
                  label="Village/Subdivision"
                  size="sm"
                  field={field}
                />
              )}
            </Field>

            <Field name="presentAddress.barangay">
              {(field: any) => (
                <TextField label="Barangay" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.cityOrTown">
              {(field: any) => (
                <TextField label="City/Town" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.province">
              {(field: any) => (
                <TextField label="Province" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.zipCode">
              {(field: any) => (
                <TextField label="Zip Code" size="sm" field={field} />
              )}
            </Field>

            <Field name="presentAddress.country">
              {(field: any) => (
                <TextField label="Country" size="sm" field={field} />
              )}
            </Field>
          </div>
        </div>

        {/* Permanent Address Section */}
        <div className="flex flex-col ml-5 gap-2 mt-2">
          <span className="text-md font-light ml-2 row-span-2">
            Permanent Address
          </span>
          <div className="flex flex-col gap-2 mt-2">
            <Field name="sameAddress">
              {() => (
                <Checkbox size="sm" onChange={usePresentAddressHandler}>
                  Same as Present Address?
                </Checkbox>
              )}
            </Field>

            <Field name="permanentAddress.houseNumber">
              {(field: any) => (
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
              {(field: any) => (
                <TextField
                  label="Street"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.village">
              {(field: any) => (
                <TextField
                  label="Village/Subdivision"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.barangay">
              {(field: any) => (
                <TextField
                  label="Barangay"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.cityOrTown">
              {(field: any) => (
                <TextField
                  label="City/Town"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.province">
              {(field: any) => (
                <TextField
                  label="Province"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.zipCode">
              {(field: any) => (
                <TextField
                  label="Zip Code"
                  size="sm"
                  field={field}
                  isDisabled={usePresentAddress ? true : false}
                />
              )}
            </Field>

            <Field name="permanentAddress.country">
              {(field: any) => (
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
      </div>
    </>
  );
};

export default AddressSection;
