import { FC } from "react";

import TextField from "@/app/components/inputs/TextField";
import DateField from "@/app/components/inputs/DateField";
import SelectField from "@/app/components/inputs/SelectField";

interface PersonalInfoProps {
  Field: any;
}

const PersonalInfo: FC<PersonalInfoProps> = ({ Field }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <span className="text-md font-medium ml-2 col-span-2">
        Personal Information
      </span>
      <Field name="firstName">
        {(field: any) => (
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
        {(field: any) => (
          <TextField label="Middle Name" size="md" field={field} />
        )}
      </Field>

      <Field name="lastName">
        {(field: any) => (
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
        {(field: any) => (
          <DateField label="Date of Birth" size="md" field={field} isRequired />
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
            array={["Male", "Female"]}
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
  );
};

export default PersonalInfo;
