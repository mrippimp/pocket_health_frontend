import { FC } from "react";

import TextField from "@/app/components/inputs/TextField";

interface EmployerSectionProps {
  Field: any;
}

const EmployerSection: FC<EmployerSectionProps> = ({ Field }) => {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-md font-medium ml-2 col-span-2">
        Employer Section
      </span>
      <div className="grid grid-cols-2 gap-4">
        <Field name="occupation">
          {(field: any) => (
            <TextField label="Occupation" size="md" field={field} />
          )}
        </Field>

        <Field name="title">
          {(field: any) => <TextField label="Title" size="md" field={field} />}
        </Field>

        <Field name="employer">
          {(field: any) => (
            <TextField label="Employer" size="md" field={field} />
          )}
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {/* Employer Address */}
        <span className="text-md font-light ml-2 col-span-2">
          Employer Address
        </span>
        <Field name="employerAddress.unitOrBldg">
          {(field: any) => (
            <TextField label="Unit or Bldg. Name" size="sm" field={field} />
          )}
        </Field>

        <Field name="employerAddress.street">
          {(field: any) => <TextField label="Street" size="sm" field={field} />}
        </Field>

        <Field name="employerAddress.barangay">
          {(field: any) => (
            <TextField label="Barangay" size="sm" field={field} />
          )}
        </Field>

        <Field name="employerAddress.cityOrTown">
          {(field: any) => (
            <TextField label="City/Town" size="sm" field={field} />
          )}
        </Field>

        <Field name="employerAddress.province">
          {(field: any) => (
            <TextField label="Province" size="sm" field={field} />
          )}
        </Field>

        <Field name="employerAddress.zipCode">
          {(field: any) => (
            <TextField label="Zip Code" size="sm" field={field} />
          )}
        </Field>

        <Field name="employerAddress.country">
          {(field: any) => (
            <TextField label="Country" size="sm" field={field} />
          )}
        </Field>
      </div>
    </div>
  );
};

export default EmployerSection;
